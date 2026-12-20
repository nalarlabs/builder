#!/usr/bin/env node
// Checks that the accounts in .env work: Supabase API, Supabase Postgres and Cloudflare R2.
// Prints only OK / FAIL (with a short, value-free reason) per check. Never prints, logs or
// echoes any key, password or connection string. No npm dependencies (Node 22+).
//
// Usage:  node scripts/check-env.mjs

import net from 'node:net';
import tls from 'node:tls';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
try {
  process.loadEnvFile(envPath);
} catch {
  // No .env file: the checks below report the missing variables.
}

// Format problems in .env, described by variable name and problem type only (never values).
function envFormatProblems() {
  let text;
  try {
    text = fs.readFileSync(envPath, 'utf8');
  } catch {
    return [];
  }
  if (text.startsWith('{\\rtf')) return ['.env was saved as rich text (RTF); save it as plain text'];
  const problems = [];
  const seen = new Map();
  text.split(/\r?\n/).forEach((line, i) => {
    const t = line.trim();
    if (!t || t.startsWith('#')) return;
    const m = t.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/);
    if (!m) {
      problems.push(`line ${i + 1} is not NAME=value (a value may have wrapped onto a new line)`);
      return;
    }
    const [, name, value] = m;
    if (seen.has(name)) problems.push(`${name} is set twice (lines ${seen.get(name)} and ${i + 1}); keep one`);
    else seen.set(name, i + 1);
    if (/[^\x20-\x7e]/.test(value)) problems.push(`${name} has non-plain characters (curly quotes or similar)`);
    if (/^\s|\s$/.test(value.replace(/\s+#.*$/, '')) && value.trim()) problems.push(`${name} has spaces around the value`);
    if (/^["'].*["']$/.test(value.trim())) problems.push(`${name} is wrapped in quotes; remove them`);
  });
  return problems;
}

const env = (name) => (process.env[name] ?? '').trim();
const TIMEOUT_MS = 10_000;
let failures = 0;

function report(ok, label, reason = '', { optional = false } = {}) {
  if (!ok && !optional) failures++;
  const status = ok ? 'OK  ' : 'FAIL';
  console.log(`${status}  ${label}${reason ? `  (${reason})` : ''}`);
}

function missing(...names) {
  const m = names.filter((n) => !env(n));
  return m.length ? `missing ${m.join(', ')}` : '';
}

// A safe, value-free description of an error.
function why(err) {
  if (err?.safe) return err.safe;
  if (err?.name === 'TimeoutError' || err?.name === 'AbortError') return 'timed out';
  if (err?.code) return `network error ${err.code}`;
  if (err?.cause?.code) return `network error ${err.cause.code}`;
  return 'unexpected error';
}

const safeError = (safe) => Object.assign(new Error(safe), { safe });

// What kind of value something looks like, without revealing it.
function describeValue(v) {
  const same = Object.keys(process.env).filter((k) => /^(SUPABASE|DATABASE|DIRECT|R2|CLOUDFLARE|BETTER)_/.test(k) && process.env[k]?.trim() === v && k !== 'DATABASE_URL');
  if (same.length) return `it is identical to ${same.join(', ')}`;
  if (/^https?:\/\//.test(v)) return 'it looks like a web address (https://), not a database connection string';
  if (/^sb_(publishable|secret)_/.test(v)) return 'it looks like a Supabase API key';
  if (/^(host|user|password|dbname|port)=/.test(v)) return 'it is in key=value form; copy the URI form instead';
  if (/^(jdbc|Host=|Server=)/i.test(v)) return 'it is a JDBC/.NET form; copy the URI form instead';
  return `it is ${v.length} characters long with no "://" in it${v.includes('@') ? '' : ' and no @'}`;
}

// Where a connection string points (host suffix and port only).
function describeTarget(connectionString) {
  try {
    const u = new URL(connectionString);
    const h = u.hostname;
    const kind = h.endsWith('.pooler.supabase.com') ? 'the Supabase pooler'
      : /^db\.[a-z0-9]+\.supabase\.co$/.test(h) ? 'the direct Supabase host'
      : !h || h === 'localhost' || h.startsWith('127.') ? 'this computer (host missing or localhost)'
      : 'a non-Supabase host';
    return `points to ${kind}, port ${u.port || '5432'}`;
  } catch {
    return '';
  }
}

// ---------------------------------------------------------------------------
// Supabase API
// ---------------------------------------------------------------------------

async function supabaseGet(urlPath, key) {
  let base;
  try {
    base = new URL(env('SUPABASE_URL'));
  } catch {
    throw safeError('SUPABASE_URL is not a valid URL');
  }
  const res = await fetch(new URL(urlPath, base), {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await res.arrayBuffer();
  return res.status;
}

async function checkSupabaseApi() {
  const label = 'Supabase API (publishable key)';
  const m = missing('SUPABASE_URL', 'SUPABASE_PUBLISHABLE_KEY');
  if (m) return report(false, label, m);
  try {
    const status = await supabaseGet('/auth/v1/settings', env('SUPABASE_PUBLISHABLE_KEY'));
    report(status === 200, label, status === 200 ? '' : `HTTP ${status}`);
  } catch (err) {
    report(false, label, why(err));
  }
}

async function checkSupabaseSecret() {
  const label = 'Supabase API (secret key, admin access)';
  const m = missing('SUPABASE_URL', 'SUPABASE_SECRET_KEY');
  if (m) return report(false, label, m);
  try {
    const status = await supabaseGet('/auth/v1/admin/users?page=1&per_page=1', env('SUPABASE_SECRET_KEY'));
    report(status === 200, label, status === 200 ? '' : `HTTP ${status}`);
  } catch (err) {
    report(false, label, why(err));
  }
}

// ---------------------------------------------------------------------------
// Postgres: a minimal client (TLS + SCRAM-SHA-256 / MD5) that runs `select 1`
// ---------------------------------------------------------------------------

class PgConn {
  constructor(socket) {
    this.socket = socket;
    this.buf = Buffer.alloc(0);
    this.waiters = [];
    this.error = null;
    socket.on('data', (d) => {
      this.buf = Buffer.concat([this.buf, d]);
      this.flush();
    });
    const fail = (e) => {
      this.error = e ?? safeError('connection closed');
      this.flush();
    };
    socket.on('error', fail);
    socket.on('close', () => fail());
  }

  flush() {
    while (this.waiters.length) {
      if (this.buf.length >= 5) {
        const len = this.buf.readInt32BE(1);
        if (this.buf.length >= len + 1) {
          const type = String.fromCharCode(this.buf[0]);
          const body = this.buf.subarray(5, len + 1);
          this.buf = this.buf.subarray(len + 1);
          this.waiters.shift().resolve({ type, body });
          continue;
        }
      }
      if (this.error) this.waiters.shift().reject(this.error);
      else break;
    }
  }

  next() {
    return new Promise((resolve, reject) => {
      this.waiters.push({ resolve, reject });
      this.flush();
    });
  }

  send(type, body) {
    const head = Buffer.alloc(type ? 5 : 4);
    if (type) head.write(type, 0);
    head.writeInt32BE(body.length + 4, type ? 1 : 0);
    this.socket.write(Buffer.concat([head, body]));
  }
}

const cstr = (s) => Buffer.from(`${s}\0`, 'utf8');

function pgErrorCode(body) {
  // ErrorResponse fields: type byte + cstring. Report only the SQLSTATE code.
  let i = 0;
  while (i < body.length && body[i] !== 0) {
    const field = String.fromCharCode(body[i]);
    const end = body.indexOf(0, i + 1);
    const value = body.toString('utf8', i + 1, end);
    if (field === 'C') {
      const hints = { '28P01': 'wrong password', '28000': 'user not allowed', '3D000': 'database not found', XX000: 'pooler rejected the login' };
      return `server error ${value}${hints[value] ? `: ${hints[value]}` : ''}`;
    }
    i = end + 1;
  }
  return 'server error';
}

function connectSocket(host, port) {
  return new Promise((resolve, reject) => {
    const s = net.connect({ host, port });
    s.once('connect', () => resolve(s));
    s.once('error', reject);
  });
}

async function pgSelectOne(connectionString) {
  let url;
  try {
    url = new URL(connectionString);
  } catch {
    // Describe the shape of the problem without echoing the value.
    const hints = [];
    if (!/^postgres(ql)?:\/\//.test(connectionString)) {
      const at = connectionString.search(/postgres(ql)?:\/\//);
      hints.push(at > 0
        ? `should start with postgresql:// but has ${at} extra character(s) in front of it`
        : `should start with postgresql:// and does not contain it at all; ${describeValue(connectionString)}`);
    }
    if (/\s/.test(connectionString)) hints.push('contains a space or line break');
    if (/["']/.test(connectionString)) hints.push('contains quote marks');
    if (/[[\]]/.test(connectionString)) hints.push('contains [ or ], so the [YOUR-PASSWORD] brackets may still be there');
    if ((connectionString.match(/@/g) || []).length > 1) hints.push('has more than one @, so percent-encode @ in the password as %40');
    if (/[#?/]/.test(connectionString.replace(/^postgres(ql)?:\/\//, '').split('@')[0] ?? '')) hints.push('password has # ? or /, which must be percent-encoded');
    throw safeError(`not a valid connection string${hints.length ? `: ${hints.join('; ')}` : ''}`);
  }
  if (!/^postgres(ql)?:$/.test(url.protocol)) throw safeError('not a postgres:// connection string');
  const user = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  if (!password || password.includes('YOUR-PASSWORD')) throw safeError('password not filled in');
  // Checked before connecting: a wrong password counts toward Supabase's automatic IP ban.
  if (/^\[.*\]$/.test(password)) throw safeError('password is still inside [ ] brackets; remove the brackets');
  const database = decodeURIComponent(url.pathname.slice(1)) || 'postgres';
  const host = url.hostname.replace(/^\[|\]$/g, '');
  const port = Number(url.port || 5432);

  const raw = await connectSocket(host, port);
  try {
    // Ask for TLS (SSLRequest).
    const sslReq = Buffer.alloc(8);
    sslReq.writeInt32BE(8, 0);
    sslReq.writeInt32BE(80877103, 4);
    raw.write(sslReq);
    const answer = await new Promise((resolve, reject) => {
      raw.once('data', (d) => resolve(String.fromCharCode(d[0])));
      raw.once('error', reject);
    });
    if (answer !== 'S') throw safeError('server refused TLS');
    // Like sslmode=require: encrypted, without pinning Supabase's own CA.
    const socket = tls.connect({ socket: raw, servername: host, rejectUnauthorized: false });
    await new Promise((resolve, reject) => {
      socket.once('secureConnect', resolve);
      socket.once('error', reject);
    });
    const conn = new PgConn(socket);

    conn.send(null, Buffer.concat([
      Buffer.from([0, 3, 0, 0]), // protocol 3.0
      cstr('user'), cstr(user), cstr('database'), cstr(database), Buffer.from([0]),
    ]));

    let scram = null;
    for (;;) {
      const { type, body } = await conn.next();
      if (type === 'E') throw safeError(pgErrorCode(body));
      if (type === 'Z') break; // ReadyForQuery
      if (type !== 'R') continue; // ParameterStatus, BackendKeyData, notices
      const code = body.readInt32BE(0);
      if (code === 0) continue; // AuthenticationOk
      if (code === 3) {
        conn.send('p', cstr(password));
      } else if (code === 5) {
        const salt = body.subarray(4, 8);
        const inner = crypto.createHash('md5').update(password + user).digest('hex');
        const outer = crypto.createHash('md5').update(Buffer.concat([Buffer.from(inner), salt])).digest('hex');
        conn.send('p', cstr(`md5${outer}`));
      } else if (code === 10) {
        if (!body.toString('utf8', 4).split('\0').includes('SCRAM-SHA-256')) throw safeError('unsupported auth method');
        const nonce = crypto.randomBytes(18).toString('base64');
        const clientFirstBare = `n=*,r=${nonce}`;
        const first = Buffer.from(`n,,${clientFirstBare}`);
        const len = Buffer.alloc(4);
        len.writeInt32BE(first.length);
        conn.send('p', Buffer.concat([cstr('SCRAM-SHA-256'), len, first]));
        scram = { nonce, clientFirstBare };
      } else if (code === 11) {
        const serverFirst = body.toString('utf8', 4);
        const attrs = Object.fromEntries(serverFirst.split(',').map((kv) => [kv[0], kv.slice(2)]));
        if (!attrs.r?.startsWith(scram.nonce)) throw safeError('SCRAM nonce mismatch');
        const salted = crypto.pbkdf2Sync(password.normalize('NFKC'), Buffer.from(attrs.s, 'base64'), Number(attrs.i), 32, 'sha256');
        const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();
        const clientKey = hmac(salted, 'Client Key');
        const storedKey = crypto.createHash('sha256').update(clientKey).digest();
        const finalNoProof = `c=biws,r=${attrs.r}`;
        const authMessage = `${scram.clientFirstBare},${serverFirst},${finalNoProof}`;
        const signature = hmac(storedKey, authMessage);
        const proof = Buffer.from(clientKey.map((b, i) => b ^ signature[i])).toString('base64');
        scram.serverSignature = hmac(hmac(salted, 'Server Key'), authMessage).toString('base64');
        conn.send('p', Buffer.from(`${finalNoProof},p=${proof}`));
      } else if (code === 12) {
        const v = body.toString('utf8', 4).split(',').find((x) => x.startsWith('v='))?.slice(2);
        if (v !== scram?.serverSignature) throw safeError('server signature did not verify');
      } else {
        throw safeError('unsupported auth method');
      }
    }

    conn.send('Q', cstr('select 1'));
    let gotRow = false;
    for (;;) {
      const { type, body } = await conn.next();
      if (type === 'E') throw safeError(pgErrorCode(body));
      if (type === 'D') gotRow = true;
      if (type === 'Z') break;
    }
    conn.send('X', Buffer.alloc(0));
    socket.end();
    if (!gotRow) throw safeError('query returned no row');
  } finally {
    raw.destroy();
  }
}

async function withTimeout(promise) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(safeError('timed out')), TIMEOUT_MS);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

async function checkPostgres(varName, label, { optional = false, ipv6Note = false } = {}) {
  const m = missing(varName);
  if (m) return report(false, label, m, { optional });
  try {
    await withTimeout(pgSelectOne(env(varName)));
    report(true, label);
  } catch (err) {
    let reason = why(err);
    if (!err?.safe) {
      const target = describeTarget(env(varName));
      if (target) reason += `; ${target}`;
    }
    if (ipv6Note && /ENOTFOUND|EHOSTUNREACH|ENETUNREACH|EADDRNOTAVAIL|timed out/.test(reason)) {
      reason += '; expected on IPv4-only networks, not counted';
      return report(false, label, reason, { optional: true });
    }
    report(false, label, reason, { optional });
  }
}

// ---------------------------------------------------------------------------
// Cloudflare R2 (S3 API, AWS Signature V4)
// ---------------------------------------------------------------------------

async function r2Request(method, key, body = Buffer.alloc(0)) {
  let endpoint;
  try {
    endpoint = new URL(env('R2_ENDPOINT'));
  } catch {
    throw safeError('R2_ENDPOINT is not a valid URL');
  }
  const bucket = env('R2_BUCKET');
  const canonicalUri = `/${encodeURIComponent(bucket)}/${key.split('/').map(encodeURIComponent).join('/')}`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const day = amzDate.slice(0, 8);
  const payloadHash = crypto.createHash('sha256').update(body).digest('hex');
  const host = endpoint.host;
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = [
    method, canonicalUri, '',
    `host:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`,
    signedHeaders, payloadHash,
  ].join('\n');
  const scope = `${day}/auto/s3/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256', amzDate, scope,
    crypto.createHash('sha256').update(canonicalRequest).digest('hex'),
  ].join('\n');
  const hmac = (k, d) => crypto.createHmac('sha256', k).update(d).digest();
  let signingKey = hmac(`AWS4${env('R2_SECRET_ACCESS_KEY')}`, day);
  for (const part of ['auto', 's3', 'aws4_request']) signingKey = hmac(signingKey, part);
  const signature = crypto.createHmac('sha256', signingKey).update(stringToSign).digest('hex');

  const res = await fetch(`${endpoint.protocol}//${host}${canonicalUri}`, {
    method,
    body: method === 'PUT' ? body : undefined,
    headers: {
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${env('R2_ACCESS_KEY_ID')}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  return { status: res.status, body: Buffer.from(await res.arrayBuffer()) };
}

async function checkR2() {
  const label = 'Cloudflare R2 (write, read, delete in bucket)';
  const m = missing('R2_ENDPOINT', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET');
  if (m) return report(false, label, m);
  // R2 S3 credentials are hex: Access Key ID 32 characters, Secret Access Key 64.
  if (!/^[0-9a-f]{32}$/i.test(env('R2_ACCESS_KEY_ID'))) {
    const v = env('R2_ACCESS_KEY_ID');
    const hexRun = v.match(/[0-9a-f]{32}/i);
    const extra = hexRun ? `; it contains a 32-character key plus ${v.length - 32} extra character(s)${v.includes('=') ? ', including "="' : ''}${/\s/.test(v) ? ', including spaces' : ''}` : '; no 32-character key found in it';
    return report(false, label, `R2_ACCESS_KEY_ID should be 32 hex characters, it has ${v.length}${extra}`);
  }
  if (!/^[0-9a-f]{64}$/i.test(env('R2_SECRET_ACCESS_KEY'))) {
    return report(false, label, `R2_SECRET_ACCESS_KEY should be 64 hex characters, it has ${env('R2_SECRET_ACCESS_KEY').length}`);
  }
  const s3Code = (res) => res.body.toString('utf8').match(/<Code>([A-Za-z]+)<\/Code>/)?.[1];
  const key = `_healthcheck/check-env-${Date.now()}.txt`;
  const content = Buffer.from('ok');
  try {
    const put = await r2Request('PUT', key, content);
    if (put.status !== 200) return report(false, label, `write failed, HTTP ${put.status}${s3Code(put) ? ` ${s3Code(put)}` : ''}`);
    const get = await r2Request('GET', key);
    if (get.status !== 200 || !get.body.equals(content)) return report(false, label, `read failed, HTTP ${get.status}`);
    const del = await r2Request('DELETE', key);
    if (del.status !== 204 && del.status !== 200) return report(false, label, `delete failed, HTTP ${del.status}`);
    report(true, label);
  } catch (err) {
    report(false, label, why(err));
  }
}

function checkAccountId() {
  const label = 'Cloudflare Account ID matches R2 endpoint';
  const m = missing('CLOUDFLARE_ACCOUNT_ID', 'R2_ENDPOINT');
  if (m) return report(false, label, m);
  const id = env('CLOUDFLARE_ACCOUNT_ID');
  if (!/^[0-9a-f]{32}$/i.test(id)) return report(false, label, 'Account ID should be 32 hex characters');
  let host = '';
  try {
    host = new URL(env('R2_ENDPOINT')).hostname;
  } catch {
    return report(false, label, 'R2_ENDPOINT is not a valid URL');
  }
  const same = host.split('.')[0].toLowerCase() === id.toLowerCase();
  report(same, label, same ? '' : 'they differ');
}

function checkBetterAuth() {
  const label = 'BETTER_AUTH_SECRET is set (32+ characters)';
  const m = missing('BETTER_AUTH_SECRET');
  if (m) return report(false, label, m);
  report(env('BETTER_AUTH_SECRET').length >= 32, label, env('BETTER_AUTH_SECRET').length >= 32 ? '' : 'too short');
}

// ---------------------------------------------------------------------------

console.log('Checking .env (values are never printed)\n');
{
  const problems = envFormatProblems();
  report(problems.length === 0, '.env file format', problems.join('; '));
}
await checkSupabaseApi();
await checkSupabaseSecret();
await checkPostgres('DATABASE_URL', 'Supabase Postgres, pooled (port 6543)');
await checkPostgres('DIRECT_URL', 'Supabase Postgres, direct (port 5432)', { ipv6Note: true });
checkAccountId();
await checkR2();
checkBetterAuth();
console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
