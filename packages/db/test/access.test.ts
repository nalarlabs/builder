// The database's own guard: even a query with no "where" only sees the asking user's stores.
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { getTableConfig, type PgTable } from 'drizzle-orm/pg-core'
import { eq, sql } from 'drizzle-orm'
import { connect, tables as T, withUser, type Tx } from '../src'
import { readLiveStore } from '../src/reader'
import { URL_UNIT, available, newUser } from './util'

const doc = { name: 'A', themeId: 'x', language: 'th', sections: [] } as never
const code = () => randomUUID().replace(/-/g, '').slice(0, 8)

describe.skipIf(!available)('store access', () => {
  const { db, close } = connect(URL_UNIT, 4)
  let ann = '', bob = '', shopA = '', shopB = ''
  const slug = (id: string) => 't-' + id.slice(0, 8)
  const make = async (user: string) => {
    const id = randomUUID()
    await withUser(db, user, async (tx) => {
      await tx.insert(T.stores).values({ id, slug: slug(id), country: 'TH', chatHandle: '@private', createdBy: user })
      await tx.insert(T.storeMembers).values({ storeId: id, userId: user })
      await tx.insert(T.drafts).values({ storeId: id, doc, updatedBy: user })
      const p = randomUUID()
      await tx.insert(T.products).values({ id: p, storeId: id, code: code(), name: 'P', price: 100 })
      await tx.insert(T.productOptions).values({ productId: p, storeId: id, position: 0, name: 'Size', choices: ['S'] })
      await tx.insert(T.productVariants).values({ productId: p, storeId: id, key: 'S' })
      await tx.insert(T.images).values({ id: randomUUID(), storeId: id, width: 1, height: 1, bytes: 1, createdBy: user })
    })
    return id
  }
  beforeAll(async () => { ann = await newUser(db, T); bob = await newUser(db, T); shopA = await make(ann); shopB = await make(bob) })
  afterAll(close)
  const fails = (work: (tx: Tx) => Promise<unknown>, user = bob) => expect(withUser(db, user, work)).rejects.toThrow()

  it('every table has row-level security, and the public roles have no rights', async () => {
    const rows = await db.execute(sql`select c.relname, c.relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'app' and c.relkind = 'r'`)
    expect(rows.length).toBe(14)
    expect(rows.filter((r) => !r.relrowsecurity)).toEqual([])
    const open = await db.execute(sql`select table_name, grantee from information_schema.role_table_grants where table_schema = 'app' and grantee in ('PUBLIC', 'anon', 'authenticated', 'service_role', 'store_reader')`)
    expect([...open]).toEqual([])
  })
  it('the TypeScript tables match the database', async () => {
    const cols = await db.execute(sql`select table_name, column_name, is_nullable from information_schema.columns where table_schema = 'app'`)
    const inDb = cols.map((c) => `${c.table_name}.${c.column_name}:${c.is_nullable}`).sort()
    const inTs = Object.values(T).filter((t) => typeof t === 'object' && Symbol.for('drizzle:IsDrizzleTable') in t).flatMap((t) => {
      const c = getTableConfig(t as PgTable)
      return c.columns.map((x) => `${c.name}.${x.name}:${x.notNull ? 'NO' : 'YES'}`)
    }).sort()
    expect(inTs).toEqual(inDb)
  })
  it('a seller sees only their own rows in every table', async () => {
    await withUser(db, bob, async (tx) => {
      expect((await tx.select().from(T.stores)).map((s) => s.id)).toEqual([shopB])
      for (const t of [T.storeMembers, T.drafts, T.products, T.productOptions, T.productVariants, T.images] as const)
        expect((await tx.select({ storeId: t.storeId }).from(t)).map((r) => r.storeId), getTableConfig(t).name).toEqual([shopB])
    })
  })
  it('a seller cannot change, delete or add anything in another store', async () => {
    await withUser(db, bob, async (tx) => {
      expect(await tx.update(T.drafts).set({ revision: 99 }).where(eq(T.drafts.storeId, shopA)).returning()).toEqual([])
      expect(await tx.update(T.stores).set({ slug: 'taken-over' }).where(eq(T.stores.id, shopA)).returning()).toEqual([])
      expect(await tx.delete(T.products).where(eq(T.products.storeId, shopA)).returning()).toEqual([])
    })
    await fails((tx) => tx.insert(T.products).values({ id: randomUUID(), storeId: shopA, code: code(), name: 'X', price: 1 }))
    await fails((tx) => tx.insert(T.storeMembers).values({ storeId: shopA, userId: bob }))
    await fails((tx) => tx.insert(T.stores).values({ id: randomUUID(), slug: 'for-ann', country: 'TH', createdBy: ann }))
    await fails((tx) => tx.insert(T.images).values({ id: randomUUID(), storeId: shopA, width: 1, height: 1, bytes: 1, createdBy: bob }))
    // moving an own product into another store
    await fails((tx) => tx.update(T.products).set({ storeId: shopA }))
  })
  it('the editor role cannot reach sign-in tables, change versions or delete stores', async () => {
    for (const t of [T.users, T.sessions, T.accounts, T.verifications, T.rateLimits, T.codeSends]) await fails((tx) => tx.select().from(t as typeof T.users))
    await fails((tx) => tx.delete(T.stores).where(eq(T.stores.id, shopB)))
    await fails((tx) => tx.delete(T.publishedVersions))
    await fails((tx) => tx.update(T.publishedVersions).set({ number: 5 }))
    await fails((tx) => tx.execute(sql`select * from app.live_store('x')`))
  })
  it('the user does not stick to the connection', async () => {
    const one = connect(URL_UNIT, 1)
    await withUser(one.db, bob, async (tx) => tx.select().from(T.stores))
    const [r] = await one.db.execute(sql`select current_user as u, current_setting('app.user_id', true) as id`)
    expect([r.u, r.id || null]).toEqual(['postgres', null])
    await one.close()
  })
  it('the public store reads only what was published', async () => {
    expect(await readLiveStore(URL_UNIT, slug(shopA))).toBe('unpublished')
    expect(await readLiveStore(URL_UNIT, 'no-such-store')).toBeNull()
    const v = randomUUID()
    await withUser(db, ann, async (tx) => {
      await tx.insert(T.publishedVersions).values({ id: v, storeId: shopA, number: 1, doc, snapshot: { v: 1, name: 'Public A' } as never, draftRevision: 1, contentRev: 1, publishedBy: ann })
      await tx.update(T.stores).set({ liveVersionId: v }).where(eq(T.stores.id, shopA))
    })
    expect(await readLiveStore(URL_UNIT, slug(shopA))).toMatchObject({ storeId: shopA, version: 1, store: { v: 1, name: 'Public A' } })
    // a store can't point at another store's version
    await fails((tx) => tx.update(T.stores).set({ liveVersionId: v }).where(eq(T.stores.id, shopB)))
    const c = connect(URL_UNIT, 1)
    for (const q of ['select * from app.stores', 'select * from app.drafts', 'select * from app.published_versions', 'select * from app.users'])
      await expect(c.db.transaction(async (tx) => { await tx.execute(sql`select set_config('role', 'store_reader', true)`); await tx.execute(sql.raw(q)) }), q).rejects.toThrow()
    await c.close()
  })
})
