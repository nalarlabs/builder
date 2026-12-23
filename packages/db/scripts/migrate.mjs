#!/usr/bin/env node
// Applies supabase/migrations/*.sql in order, each in one transaction, and remembers them where the
// Supabase tool does, so `supabase db push` keeps working. Never prints an address or a password.
//   node packages/db/scripts/migrate.mjs --check   look only: what is in the database, what would run
//   node packages/db/scripts/migrate.mjs           run what is missing
//   ... --url <address>                            another database (tests). Without it: DIRECT_URL, then DATABASE_URL, from .env
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import postgres from 'postgres'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const dir = path.join(root, 'supabase/migrations')
const at = process.argv.indexOf('--url')
const check = process.argv.includes('--check')
let urls = at > 0 ? [process.argv[at + 1]] : []
if (!urls.length) {
  try { process.loadEnvFile(path.join(root, '.env')) } catch { /* no .env */ }
  urls = [process.env.DIRECT_URL, process.env.DATABASE_URL].filter(Boolean)
}
if (!urls.length) { console.error('No database address. Set DIRECT_URL or DATABASE_URL in .env.'); process.exit(1) }

/** The direct address needs IPv6. Fall back to the pooled one when this network has none. */
async function connect() {
  let last
  for (const url of urls) {
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
    const sql = postgres(url, { max: 1, prepare: false, connect_timeout: 10, onnotice: () => {}, ssl: local ? false : 'require' })
    try { await sql`select 1`; return sql } catch (e) { last = e; await sql.end({ timeout: 1 }).catch(() => {}) }
  }
  throw new Error(`Could not connect (${last?.code ?? 'unknown reason'}).`)
}

const files = fs.readdirSync(dir).filter((f) => /^\d{14}_[\w-]+\.sql$/.test(f)).sort()
let sql
try {
  sql = await connect()
  const [{ v }] = await sql`select current_setting('server_version') as v`
  const tables = await sql`select n.nspname as schema, count(*)::int as tables from pg_class c join pg_namespace n on n.oid = c.relnamespace where c.relkind in ('r','p') and n.nspname not like 'pg\_%' and n.nspname <> 'information_schema' group by 1 order by 1`
  console.log(`Postgres ${v}. Tables: ${tables.map((t) => `${t.schema} ${t.tables}`).join(', ') || 'none'}`)
  const [{ has }] = await sql`select to_regclass('supabase_migrations.schema_migrations') is not null as has`
  const done = has ? (await sql`select version from supabase_migrations.schema_migrations`).map((r) => r.version) : []
  const todo = files.filter((f) => !done.includes(f.slice(0, 14)))
  console.log(`Already applied: ${done.length}. To apply: ${todo.join(', ') || 'nothing'}`)
  if (!check) {
    if (!has) await sql.unsafe('create schema if not exists supabase_migrations; create table if not exists supabase_migrations.schema_migrations (version text not null primary key, statements text[], name text)')
    for (const f of todo) {
      const text = fs.readFileSync(path.join(dir, f), 'utf8')
      await sql.begin(async (tx) => {
        await tx.unsafe("select pg_advisory_xact_lock(724411)")
        if ((await tx`select 1 from supabase_migrations.schema_migrations where version = ${f.slice(0, 14)}`).length) return
        await tx.unsafe(text)
        await tx`insert into supabase_migrations.schema_migrations (version, statements, name) values (${f.slice(0, 14)}, ${[text]}, ${f.slice(15, -4)})`
      })
      console.log(`Applied ${f}`)
    }
  }
} catch (e) {
  console.error('Failed:', e.code ? `${e.code} ${e.severity ? e.message : ''}` : e.message)
  process.exitCode = 1
} finally { await sql?.end({ timeout: 2 }) }
