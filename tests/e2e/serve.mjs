#!/usr/bin/env node
// Both apps for the browser tests. Only local things: a Docker database, a folder for photos, made-up secrets.
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..'), out = path.join(import.meta.dirname, '.out')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(path.join(out, 'media'), { recursive: true })
const DB = process.env.E2E_DATABASE_URL ?? 'postgres://postgres:postgres@127.0.0.1:54329/e2e'
if (!['127.0.0.1', 'localhost'].includes(new URL(DB).hostname)) throw new Error('Browser tests only run on a local database.')
if (spawnSync('node', [path.join(root, 'scripts/prep.mjs')], { stdio: 'inherit' }).status) process.exit(1)

const clean = { PATH: process.env.PATH, HOME: process.env.HOME, TMPDIR: process.env.TMPDIR ?? '/tmp', CI: process.env.CI ?? '', NEXT_TELEMETRY_DISABLED: '1', ASTRO_TELEMETRY_DISABLED: '1' }
const run = (app, args, env, log) => {
  const c = spawn(path.join(root, 'node_modules/.bin', args[0]), args.slice(1), { cwd: path.join(root, 'apps', app), env: { ...clean, ...env }, stdio: ['ignore', 'pipe', 'pipe'] })
  const file = fs.createWriteStream(path.join(out, log))
  c.stdout.pipe(file); c.stderr.pipe(file)
  return c
}
const all = [
  // the sign-in codes the tests read are in editor.log
  run('editor', ['next', 'dev', '-p', '3100'], { DATABASE_URL: DB, BETTER_AUTH_SECRET: 'browser-tests-only-not-a-real-secret-0123456789', BETTER_AUTH_URL: 'http://localhost:3100', STOREFRONT_URL: 'http://localhost:4322', MEDIA_DRIVER: 'disk', MEDIA_DIR: path.join(out, 'media'), NEXT_DIST_DIR: '.next-e2e', AUTH_RATE_LIMIT: 'off', TRUST_IP_HEADERS: 'on' }, 'editor.log'),
  run('storefront', ['astro', 'dev', '--port', '4322', '--ignore-lock'], { DATABASE_URL: DB, MEDIA_BASE_URL: 'http://localhost:3100/media' }, 'storefront.log'),
]
let closing = false
const stop = (code) => { if (closing) return; closing = true; for (const c of all) c.kill('SIGTERM'); process.exitCode = code }
for (const c of all) c.on('exit', () => stop(1))
process.on('SIGTERM', () => stop(0)); process.on('SIGINT', () => stop(0))
