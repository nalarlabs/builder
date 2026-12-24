import { sql } from 'drizzle-orm'
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

export type Db = PostgresJsDatabase<typeof schema>
export type Tx = Parameters<Parameters<Db['transaction']>[0]>[0]

/** prepare: false because Supabase's pooled address hands every transaction to another connection. */
export function connect(url: string, max = 5): { db: Db; close: () => Promise<void> } {
  const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
  const client = postgres(url, { max, prepare: false, idle_timeout: 60, connect_timeout: 10, onnotice: () => {}, ssl: local ? false : 'require' })
  return { db: drizzle(client, { schema }), close: () => client.end({ timeout: 2 }) }
}

/**
 * Runs `work` as one signed-in user: inside, the database itself only shows and changes rows of stores this user belongs to.
 * The role and the user are set for this transaction only, so nothing leaks to the next request on the same connection.
 */
export function withUser<T>(db: Db, userId: string, work: (tx: Tx) => Promise<T>): Promise<T> {
  if (!userId) throw new Error('withUser needs a user')
  return db.transaction(async (tx) => {
    await tx.execute(sql`select set_config('app.user_id', ${userId}, true), set_config('role', 'store_editor', true)`)
    return work(tx)
  })
}
