// Database tests run against the local Docker Postgres only (npm run db:test:up).
import net from 'node:net'
import { randomUUID } from 'node:crypto'
import { connect } from '../src'

export const URL_UNIT = process.env.TEST_DATABASE_URL ?? 'postgres://postgres:postgres@127.0.0.1:54329/unit'
if (!/@(localhost|127\.0\.0\.1):/.test(URL_UNIT)) throw new Error('Tests may only use a local database.')
export const available = await new Promise<boolean>((ok) => {
  const u = new URL(URL_UNIT)
  const s = net.connect(Number(u.port), u.hostname, () => { s.end(); ok(true) }).on('error', () => ok(false))
})
if (!available && process.env.CI) throw new Error('The test database must run in CI.')
if (!available) console.warn('Database tests skipped: run `npm run db:test:up` first.')
export const open = () => connect(URL_UNIT, 4)
export const newUser = async (db: ReturnType<typeof connect>['db'], T: typeof import('../src').tables) => {
  const id = randomUUID()
  await db.insert(T.users).values({ id, email: `${id}@example.com` })
  return id
}
