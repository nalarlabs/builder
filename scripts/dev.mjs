#!/usr/bin/env node
// Opens both apps: the editor on http://localhost:3000 and the live stores on http://localhost:4321/s/<address>.
// Settings come from .env in the repo root; they are handed to the apps and never printed.
import { spawn, spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { relay } from './db-relay.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
try { process.loadEnvFile(path.join(root, '.env')) } catch { console.error('No .env file found in the project folder. See docs/setup/4-ACCOUNTS-SETUP.md.'); process.exit(1) }
if (spawnSync('node', [path.join(root, 'scripts/prep.mjs')], { stdio: 'inherit' }).status) process.exit(1)

const env = { ...process.env }
env.STOREFRONT_URL ||= 'http://localhost:4321'
// the store app gets only what it needs
const store = { DATABASE_URL: await relay(env.DATABASE_URL), MEDIA_BASE_URL: env.R2_PUBLIC_URL || 'http://localhost:3000/media', PATH: env.PATH, HOME: env.HOME, TMPDIR: env.TMPDIR ?? '/tmp', TERM: env.TERM ?? 'xterm', ASTRO_TELEMETRY_DISABLED: '1' }
const start = (app, args, e) => spawn(path.join(root, 'node_modules/.bin', args[0]), args.slice(1), { cwd: path.join(root, 'apps', app), env: e, stdio: 'inherit' })
const all = [start('editor', ['next', 'dev', '-p', '3000'], env), start('storefront', ['astro', 'dev', '--port', '4321', '--ignore-lock'], store)]
let closing = false
const stop = (code) => { if (closing) return; closing = true; for (const c of all) c.kill('SIGTERM'); process.exitCode = code }
for (const c of all) c.on('exit', (code) => stop(code ?? 0))
process.on('SIGINT', () => stop(0)); process.on('SIGTERM', () => stop(0))
console.log('\nEditor:  http://localhost:3000\nStores:  http://localhost:4321/s/<store address>\nSign-in codes appear here, in this window. Stop with Ctrl+C.\n')
