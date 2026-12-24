#!/usr/bin/env node
// A throwaway Postgres in Docker for tests. Never touches the shared dev database.
//   node scripts/test-db.mjs up     start it (or reuse it) and apply the migrations
//   node scripts/test-db.mjs fresh  the same with empty databases
//   node scripts/test-db.mjs down   remove it
import { execFileSync, spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const NAME = 'webbuilder-test-db', PORT = 54329
const url = (db) => `postgres://postgres:postgres@127.0.0.1:${PORT}/${db}`
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docker = (...a) => execFileSync('docker', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
const psql = (db, q) => docker('exec', NAME, 'psql', '-U', 'postgres', '-d', db, '-v', 'ON_ERROR_STOP=1', '-qAtc', q)
const cmd = process.argv[2] ?? 'up'
const running = docker('ps', '-aq', '-f', `name=^${NAME}$`)
if (cmd === 'down') { if (running) docker('rm', '-f', NAME); console.log('Test database removed.'); process.exit(0) }
if (!running) docker('run', '-d', '--name', NAME, '-p', `127.0.0.1:${PORT}:5432`, '-e', 'POSTGRES_PASSWORD=postgres', '--tmpfs', '/var/lib/postgresql/data', 'postgres:17', '-c', 'fsync=off', '-c', 'max_connections=200')
else docker('start', NAME)
for (let i = 0; ; i++) {
  if (spawnSync('docker', ['exec', NAME, 'pg_isready', '-h', '127.0.0.1', '-U', 'postgres']).status === 0) break
  if (i > 60) { console.error('Test database did not start.'); process.exit(1) }
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500)
}
// "unit" for vitest, "e2e" for the browser tests
for (const db of ['unit', 'e2e']) {
  const has = psql('postgres', `select 1 from pg_database where datname='${db}'`)
  if (has && cmd === 'fresh') psql('postgres', `drop database ${db} with (force)`)
  if (!has || cmd === 'fresh') psql('postgres', `create database ${db}`)
  const r = spawnSync('node', ['packages/db/scripts/migrate.mjs', '--url', url(db)], { cwd: root, encoding: 'utf8' })
  if (r.status) { console.error(r.stdout, r.stderr); process.exit(1) }
}
console.log(`Test databases ready on port ${PORT}: unit, e2e`)
