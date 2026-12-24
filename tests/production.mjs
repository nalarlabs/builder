#!/usr/bin/env node
// Proof that the "code in the terminal" shortcut can't exist in production. Run after `npm run build`.
//  1. its code is not in the production build at all
//  2. a running production server without an email service refuses, and prints no code
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..'), app = path.join(root, 'apps/editor'), MARK = 'dev-sign-in-code'
const fail = (m) => { console.error('FAILED: ' + m); process.exitCode = 1 }
if (!fs.existsSync(path.join(app, '.next/BUILD_ID'))) { fail('build first: npm run build'); process.exit() }

let read = 0
for (const f of fs.readdirSync(path.join(app, '.next'), { recursive: true })) {
  const p = path.join(app, '.next', f)
  if (/^(dev|cache)[\\/]/.test(f) || !/\.(js|mjs|cjs|json|html|rsc|map)$/.test(f) || !fs.statSync(p).isFile()) continue
  read++
  if (fs.readFileSync(p, 'utf8').includes(MARK)) fail(`the shortcut is in ${f}`)
}
if (read < 20) fail(`only ${read} files looked at`)
if (!fs.readFileSync(path.join(app, 'src/server/codes/terminal.ts'), 'utf8').includes(MARK)) fail('the marker changed: this test would pass for nothing')

const PORT = 3200, url = `http://localhost:${PORT}`
// as friendly to the shortcut as production can be: local address, no provider, no hosting variables
const env = { PATH: process.env.PATH, HOME: process.env.HOME, NEXT_TELEMETRY_DISABLED: '1', DATABASE_URL: 'postgres://postgres:postgres@127.0.0.1:54329/e2e', BETTER_AUTH_SECRET: 'production-test-only-not-a-real-secret-0123456789', BETTER_AUTH_URL: url }
const server = spawn(path.join(root, 'node_modules/.bin/next'), ['start', '-p', String(PORT)], { cwd: app, env })
let out = ''
server.stdout.on('data', (d) => { out += d }); server.stderr.on('data', (d) => { out += d })
try {
  for (let i = 0; ; i++) { if (await fetch(url + '/signin').then((r) => r.ok, () => false)) break; if (i > 60) throw new Error('the server did not start:\n' + out); await new Promise((r) => setTimeout(r, 500)) }
  const res = await fetch(url + '/api/auth/email-otp/send-verification-otp', { method: 'POST', headers: { 'content-type': 'application/json', origin: url }, body: JSON.stringify({ email: 'production-check@example.com', type: 'sign-in' }) })
  const body = await res.json().catch(() => ({}))
  if (res.status !== 503 || body.code !== 'NO_SENDER') fail(`asking for a code answered ${res.status} ${JSON.stringify(body)}`)
  await new Promise((r) => setTimeout(r, 500))
  if (out.includes(MARK) || /\b\d{6}\b/.test(out)) fail('a code was printed')
} catch (e) { fail(e.message) } finally { server.kill('SIGTERM') }
if (!process.exitCode) console.log(`Production is safe: ${read} built files without the shortcut, and the server refuses to pretend.`)
