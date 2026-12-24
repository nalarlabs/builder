#!/usr/bin/env node
// One-time setup of the public test version. The owner runs it: it copies keys from .env straight to Vercel and Cloudflare.
// Never prints a key, a password or an address that holds one. Safe to run again.
//   node scripts/live-setup.mjs [path to .env]
import { spawnSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import postgres from 'postgres'

const root = path.resolve(import.meta.dirname, '..'), file = path.join(root, 'scripts/live.json'), live = JSON.parse(fs.readFileSync(file, 'utf8'))
const LINK = 'builder-store-db', LOGIN = 'store_live'
const stop = (m) => { console.error(`\nStopped: ${m}`); process.exit(1) }
const run = (cmd, args, input) => { const r = spawnSync(cmd, args, { input: input ?? '', encoding: 'utf8', cwd: root }); return { ok: r.status === 0, out: r.stdout ?? '', missing: r.error?.code === 'ENOENT' } }
/** The JSON in a tool's answer, which may have a line of notes around it. */
const json = (s, want = () => true) => {
  for (const m of s.matchAll(/^[[{]/gm)) for (const end of [s.length, s.lastIndexOf('}') + 1, s.lastIndexOf(']') + 1, s.indexOf('\n', m.index)]) {
    try { const v = JSON.parse(s.slice(m.index, end)); if (want(v)) return v } catch { /* try the next piece */ }
  }
  return null
}

try { process.loadEnvFile(process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, '.env')) } catch { stop('no .env file found. Add its path at the end of the command.') }
const env = process.env, need = ['DATABASE_URL', 'DIRECT_URL', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_ENDPOINT', 'R2_BUCKET', 'RESEND_API_KEY', 'EMAIL_FROM']
const empty = need.filter((n) => !env[n]?.trim())
if (empty.length) stop(`these are missing in .env: ${empty.join(', ')}`)

// 1. signed in?
if (!json(run('cf', ['auth', 'whoami']).out, (v) => 'authenticated' in v)?.authenticated) stop('sign in to Cloudflare first: cf auth login')
const V = ['--scope', live.vercelTeam]
if (!run('vercel', ['env', 'ls', 'production', '--project', live.vercelProject, ...V]).ok) stop('sign in to Vercel first: vercel login')
console.log('Signed in to Cloudflare and Vercel.')

// 2. the live stores get their own database login, which can read published stores and nothing else
const links = json(run('cf', ['hyperdrive', 'list']).out, Array.isArray) ?? stop('could not read the database links from Cloudflare')
let id = links.find((l) => l.name === LINK)?.id
if (!id) {
  const password = crypto.randomBytes(30).toString('hex')
  let sql
  for (const url of [env.DIRECT_URL, env.DATABASE_URL]) { // the direct address needs IPv6
    const s = postgres(url, { max: 1, prepare: false, connect_timeout: 10, onnotice: () => {}, ssl: 'require' })
    try { await s`select 1`; sql = s; break } catch { await s.end({ timeout: 1 }).catch(() => {}) }
  }
  if (!sql) stop('could not reach the database')
  try {
    const [{ has }] = await sql`select exists (select 1 from pg_roles where rolname = ${LOGIN}) as has`
    await sql.unsafe(`${has ? 'alter' : 'create'} role ${LOGIN} login noinherit password '${password}'`)
    await sql.unsafe(`grant store_reader to ${LOGIN}`)
  } catch (e) { stop(`the database refused the new login (${e.code ?? 'unknown'})`) } finally { await sql.end({ timeout: 2 }) }
  const d = new URL(env.DIRECT_URL)
  // no answer cache: a store must change the moment its owner publishes
  const body = { name: LINK, origin: { scheme: 'postgres', host: d.hostname, port: Number(d.port || 5432), database: d.pathname.slice(1) || 'postgres', user: LOGIN, password }, caching: { disabled: true }, origin_connection_limit: 10 }
  const made = json(run('cf', ['hyperdrive', 'create', '--body', JSON.stringify(body)]).out, (v) => v.id || v.result?.id)
  id = made?.id ?? made?.result?.id
  if (!id) stop('Cloudflare did not make the database link')
}
live.hyperdriveId = id
fs.writeFileSync(file, JSON.stringify(live, null, 2) + '\n')
console.log('Database link for the live stores: ready.')

// 3. settings of the editor
const put = (name, value, secret) => { if (!run('vercel', ['env', 'add', name, '--environment', 'production', '--force', '--yes', secret ? '--sensitive' : '--no-sensitive', '--project', live.vercelProject, ...V], value).ok) stop(`Vercel did not accept ${name}`); console.log(`  ${name}: saved`) }
console.log('Settings of the editor on Vercel:')
const there = run('vercel', ['env', 'ls', 'production', '--project', live.vercelProject, ...V]).out
if (!/\bBETTER_AUTH_SECRET\b/.test(there)) put('BETTER_AUTH_SECRET', crypto.randomBytes(48).toString('base64url'), true) // its own, not the laptop's
for (const n of ['DATABASE_URL', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'RESEND_API_KEY']) put(n, env[n].trim(), true)
for (const n of ['R2_ENDPOINT', 'R2_BUCKET', 'EMAIL_FROM']) put(n, env[n].trim(), false)
put('BETTER_AUTH_URL', live.editorUrl, false); put('STOREFRONT_URL', live.storefrontUrl, false)
console.log('\nDone. Tell Claude: "setup is done".')
