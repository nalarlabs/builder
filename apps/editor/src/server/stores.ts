import 'server-only'
import { randomBytes, randomUUID } from 'node:crypto'
import { and, asc, desc, eq, inArray, sql } from 'drizzle-orm'
import type { AnyPgColumn } from 'drizzle-orm/pg-core'
import { withUser, tables as T, type SummaryLine, type Tx } from '@store/db'
import {
  MAX_PRODUCTS, buildPublicStore, currencyOf, imageKeys, isSlug, parseDoc, parseOwnKey, storeSlug, type Country, type Locale, type OwnerProduct, type ProductInput, type PublicStore, type StoreDoc,
} from '@store/schema'
import { db } from './db'
import { Problem, notFound } from './errors'

// Every function here takes the signed-in seller first and starts with own(): the store must be theirs.
// The database checks the same thing again (row-level security), so a forgotten check shows nothing.

const as = <R>(seller: string, work: (tx: Tx) => Promise<R>) => withUser(db(), seller, work)
type StoreRow = typeof T.stores.$inferSelect

async function own(tx: Tx, storeId: string, seller: string, lock = false): Promise<StoreRow> {
  if (lock) await tx.select({ id: T.stores.id }).from(T.stores).where(eq(T.stores.id, storeId)).for('update')
  const [r] = await tx.select({ s: T.stores }).from(T.stores).innerJoin(T.storeMembers, and(eq(T.storeMembers.storeId, T.stores.id), eq(T.storeMembers.userId, seller))).where(eq(T.stores.id, storeId))
  if (!r) throw notFound() // the same answer for "not yours" and "does not exist"
  return r.s
}
const isTaken = (e: unknown, name: string) => { const c = ((e as { cause?: unknown }).cause ?? e) as { code?: string; constraint_name?: string }; return c.code === '23505' && !!c.constraint_name?.includes(name) }

export interface StoreInfo { id: string; slug: string; country: Country; chatHandle: string; contentRev: number; publishedOnce: boolean }
const info = (s: StoreRow): StoreInfo => ({ id: s.id, slug: s.slug, country: s.country, chatHandle: s.chatHandle ?? '', contentRev: s.contentRev, publishedOnce: !!s.firstPublishedAt })

export const myStores = (seller: string) => as(seller, async (tx) =>
  (await tx.select({ id: T.stores.id, slug: T.stores.slug, name: sql<string>`${T.drafts.doc}->>'name'` }).from(T.stores)
    .innerJoin(T.storeMembers, and(eq(T.storeMembers.storeId, T.stores.id), eq(T.storeMembers.userId, seller)))
    .innerJoin(T.drafts, eq(T.drafts.storeId, T.stores.id)).orderBy(asc(T.stores.createdAt))))

export async function createStore(seller: string, x: { country: Country; chatHandle: string | null; doc: unknown }): Promise<{ id: string; slug: string }> {
  const ok = parseDoc(x.doc)
  if (!ok.success) throw new Problem(422, 'invalid')
  const base = storeSlug(ok.data.name)
  for (let i = 0; i < 8; i++) {
    const slug = i === 0 ? base : `${base.slice(0, 33).replace(/-+$/, '')}-${randomBytes(3).toString('hex').slice(0, i < 4 ? 2 : 6)}`
    const id = randomUUID()
    try {
      await as(seller, async (tx) => {
        // Part 1: one store per seller. The lock keeps a double click from making two.
        await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${'store:' + seller}, 0))`)
        const [has] = await tx.select({ id: T.storeMembers.storeId }).from(T.storeMembers).where(eq(T.storeMembers.userId, seller)).limit(1)
        if (has) throw new Problem(409, 'has_store', { storeId: has.id })
        await tx.insert(T.stores).values({ id, slug, country: x.country, chatHandle: x.chatHandle, createdBy: seller })
        await tx.insert(T.storeMembers).values({ storeId: id, userId: seller })
        await tx.insert(T.drafts).values({ storeId: id, doc: ok.data, updatedBy: seller })
      })
      return { id, slug }
    } catch (e) { if (!isTaken(e, 'slug')) throw e }
  }
  throw new Problem(409, 'slug_taken')
}

/** All products of a store, or just one. The three parts are asked for at once. */
async function loadProducts(tx: Tx, storeId: string, id?: string): Promise<OwnerProduct[]> {
  const only = (store: AnyPgColumn, product: AnyPgColumn) => (id ? and(eq(store, storeId), eq(product, id)) : eq(store, storeId))
  const [rows, options, variants] = await Promise.all([
    tx.select().from(T.products).where(only(T.products.storeId, T.products.id)).orderBy(asc(T.products.position), desc(T.products.createdAt)),
    tx.select().from(T.productOptions).where(only(T.productOptions.storeId, T.productOptions.productId)).orderBy(asc(T.productOptions.position)),
    tx.select().from(T.productVariants).where(only(T.productVariants.storeId, T.productVariants.productId)),
  ])
  return rows.map((p) => {
    const o = options.filter((x) => x.productId === p.id), v = variants.filter((x) => x.productId === p.id)
    const prices = v.filter((x) => x.price !== null), stock = v.filter((x) => x.stock !== null)
    return {
      id: p.id, code: p.code, name: p.name, description: p.description, price: p.price, photos: p.photos, hidden: p.hidden, hideWhenSoldOut: p.hideWhenSoldOut, trackStock: p.trackStock, revision: p.revision,
      ...(p.compareAt ? { compareAt: p.compareAt } : {}), ...(p.stock !== null ? { stock: p.stock } : {}), ...(p.translations ? { i18n: p.translations } : {}),
      ...(o.length ? { options: o.map((x) => ({ name: x.name, values: x.choices })) } : {}),
      ...(prices.length ? { variantPrices: Object.fromEntries(prices.map((x) => [x.key, x.price!])) } : {}),
      ...(stock.length ? { variantStock: Object.fromEntries(stock.map((x) => [x.key, x.stock!])) } : {}),
    }
  })
}

export interface EditorState {
  store: StoreInfo
  draft: { doc: StoreDoc; revision: number; updatedAt: string }
  products: OwnerProduct[]
  live: { number: number; publishedAt: string; snapshot: PublicStore } | null
}
export const loadEditor = (seller: string, storeId: string): Promise<EditorState> => as(seller, async (tx) => {
  const s = await own(tx, storeId, seller)
  const [[d], [v], products] = await Promise.all([
    tx.select().from(T.drafts).where(eq(T.drafts.storeId, storeId)),
    s.liveVersionId ? tx.select({ number: T.publishedVersions.number, at: T.publishedVersions.publishedAt, snapshot: T.publishedVersions.snapshot }).from(T.publishedVersions).where(eq(T.publishedVersions.id, s.liveVersionId)) : [],
    loadProducts(tx, storeId),
  ])
  return { store: info(s), draft: { doc: d.doc, revision: d.revision, updatedAt: d.updatedAt.toISOString() }, products, live: v ? { number: v.number, publishedAt: v.at.toISOString(), snapshot: v.snapshot } : null }
})
/** Small and quick: has another tab or phone saved something newer? */
export const revisions = (seller: string, storeId: string) => as(seller, async (tx) => {
  const s = await own(tx, storeId, seller)
  const [d] = await tx.select({ revision: T.drafts.revision, updatedAt: T.drafts.updatedAt }).from(T.drafts).where(eq(T.drafts.storeId, storeId))
  return { revision: d.revision, updatedAt: d.updatedAt.toISOString(), contentRev: s.contentRev }
})

/** Photos may only come from this store's own uploads. */
async function checkPhotos(tx: Tx, storeId: string, keys: string[]) {
  const wanted = new Map(keys.map((k) => { const p = parseOwnKey(k); if (!p) throw new Problem(422, 'invalid', { fields: ['photos'] }); return [p.id, p] }))
  if (!wanted.size) return
  const rows = await tx.select({ id: T.images.id, width: T.images.width, height: T.images.height }).from(T.images).where(and(eq(T.images.storeId, storeId), inArray(T.images.id, [...wanted.keys()])))
  if (rows.length !== wanted.size || rows.some((r) => wanted.get(r.id)!.width !== r.width || wanted.get(r.id)!.height !== r.height)) throw new Problem(422, 'invalid', { fields: ['photos'] })
}

/** Saves the draft only if nobody saved since `base`. Otherwise says so and changes nothing. */
export async function saveDraft(seller: string, storeId: string, input: unknown, base: number) {
  const doc = parseDoc(input)
  if (!doc.success) throw new Problem(422, 'invalid', { fields: doc.error.issues.slice(0, 5).map((i) => i.path.join('.')) })
  return as(seller, async (tx) => {
    await own(tx, storeId, seller)
    await checkPhotos(tx, storeId, imageKeys(doc.data))
    const [d] = await tx.update(T.drafts).set({ doc: doc.data, revision: base + 1, updatedAt: new Date(), updatedBy: seller }).where(and(eq(T.drafts.storeId, storeId), eq(T.drafts.revision, base))).returning({ revision: T.drafts.revision, updatedAt: T.drafts.updatedAt })
    if (d) return { revision: d.revision, updatedAt: d.updatedAt.toISOString() }
    const [now] = await tx.select({ revision: T.drafts.revision, updatedAt: T.drafts.updatedAt }).from(T.drafts).where(eq(T.drafts.storeId, storeId))
    throw new Problem(409, 'newer_draft', { revision: now.revision, updatedAt: now.updatedAt.toISOString() })
  })
}

const bump = (tx: Tx, storeId: string) => tx.update(T.stores).set({ contentRev: sql`${T.stores.contentRev} + 1` }).where(eq(T.stores.id, storeId)).returning({ contentRev: T.stores.contentRev })

export async function slugState(seller: string, storeId: string, slug: string): Promise<'ok' | 'bad' | 'taken'> {
  if (!isSlug(slug)) return 'bad'
  return as(seller, async (tx) => { await own(tx, storeId, seller); const [r] = await tx.execute<{ t: boolean }>(sql`select app.slug_taken(${slug}, ${storeId}::uuid) as t`); return r.t ? 'taken' : 'ok' })
}
export async function changeStore(seller: string, storeId: string, x: { slug?: string; chatHandle?: string | null }): Promise<StoreInfo> {
  if (x.slug !== undefined && !isSlug(x.slug)) throw new Problem(422, 'slug_bad')
  try {
    return await as(seller, async (tx) => {
      const s = await own(tx, storeId, seller, true)
      // links people already shared must keep working
      if (x.slug !== undefined && x.slug !== s.slug && s.firstPublishedAt) throw new Problem(409, 'slug_locked')
      await tx.update(T.stores).set({ ...(x.slug !== undefined ? { slug: x.slug } : {}), ...(x.chatHandle !== undefined ? { chatHandle: x.chatHandle } : {}) }).where(eq(T.stores.id, storeId))
      await bump(tx, storeId)
      return info(await own(tx, storeId, seller))
    })
  } catch (e) { if (isTaken(e, 'slug')) throw new Problem(409, 'slug_taken'); throw e }
}

// ---------- products ----------
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789' // no 0/o, 1/l/i: people read these out loud
const newCode = () => Array.from(randomBytes(8), (b) => LETTERS[b % LETTERS.length]).join('')

async function writeParts(tx: Tx, storeId: string, productId: string, p: ProductInput, isNew = false) {
  if (!isNew) await Promise.all([tx.delete(T.productOptions).where(eq(T.productOptions.productId, productId)), tx.delete(T.productVariants).where(eq(T.productVariants.productId, productId))])
  if (p.options?.length) await tx.insert(T.productOptions).values(p.options.map((o, position) => ({ productId, storeId, position, name: o.name.trim(), choices: o.values })))
  const keys = [...new Set([...Object.keys(p.variantPrices ?? {}), ...Object.keys(p.variantStock ?? {})])]
  if (keys.length) await tx.insert(T.productVariants).values(keys.map((key) => ({ productId, storeId, key, price: p.variantPrices?.[key] ?? null, stock: p.trackStock ? p.variantStock?.[key] ?? null : null })))
}
const columns = (p: ProductInput) => ({
  name: p.name.trim(), description: p.description.trim(), price: p.price, compareAt: p.compareAt ?? null, photos: p.photos, hidden: p.hidden, hideWhenSoldOut: p.hideWhenSoldOut,
  trackStock: p.trackStock, stock: p.trackStock && !p.options?.length ? p.stock ?? 0 : null, translations: p.i18n ?? null, updatedAt: new Date(),
})
const one = async (tx: Tx, storeId: string, id: string) => (await loadProducts(tx, storeId, id))[0]

export const addProduct = (seller: string, storeId: string, p: ProductInput) => as(seller, async (tx) => {
  await own(tx, storeId, seller, true)
  const [c] = await tx.select({ n: sql<number>`count(*)::int`, first: sql<number>`coalesce(min(${T.products.position}), 0)::int` }).from(T.products).where(eq(T.products.storeId, storeId))
  if (c.n >= MAX_PRODUCTS) throw new Problem(409, 'too_many_products', { max: MAX_PRODUCTS })
  await checkPhotos(tx, storeId, p.photos)
  const id = randomUUID()
  await tx.insert(T.products).values({ id, storeId, code: newCode(), position: c.first - 1, ...columns(p) })
  await writeParts(tx, storeId, id, p, true)
  await bump(tx, storeId)
  return one(tx, storeId, id)
})
export const changeProduct = (seller: string, storeId: string, id: string, p: ProductInput, base: number) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  await checkPhotos(tx, storeId, p.photos)
  const [r] = await tx.update(T.products).set({ ...columns(p), revision: base + 1 }).where(and(eq(T.products.id, id), eq(T.products.storeId, storeId), eq(T.products.revision, base))).returning({ id: T.products.id })
  if (!r) {
    const now = await one(tx, storeId, id)
    if (!now) throw notFound()
    throw new Problem(409, 'newer_product', { product: now })
  }
  await writeParts(tx, storeId, id, p)
  await bump(tx, storeId)
  return one(tx, storeId, id)
})
export const hideProduct = (seller: string, storeId: string, id: string, hidden: boolean) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  const [r] = await tx.update(T.products).set({ hidden, revision: sql`${T.products.revision} + 1`, updatedAt: new Date() }).where(and(eq(T.products.id, id), eq(T.products.storeId, storeId))).returning({ id: T.products.id })
  if (!r) throw notFound()
  await bump(tx, storeId)
  return one(tx, storeId, id)
})
export const deleteProduct = (seller: string, storeId: string, id: string) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  const [r] = await tx.delete(T.products).where(and(eq(T.products.id, id), eq(T.products.storeId, storeId))).returning({ id: T.products.id })
  if (!r) throw notFound()
  await bump(tx, storeId)
})
export const orderProducts = (seller: string, storeId: string, ids: string[]) => as(seller, async (tx) => {
  await own(tx, storeId, seller, true)
  // products another tab added meanwhile are not in the list: they keep their place in front
  await tx.execute(sql`update app.products p set position = o.n from unnest(${sql.param(ids)}::uuid[]) with ordinality as o(id, n) where p.id = o.id and p.store_id = ${storeId}::uuid`)
  await bump(tx, storeId)
  return { products: await loadProducts(tx, storeId) }
})

// ---------- photos ----------
export const MAX_IMAGES = 3000
export const mayUpload = (seller: string, storeId: string) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  const [c] = await tx.select({ n: sql<number>`count(*)::int`, hour: sql<number>`count(*) filter (where ${T.images.createdAt} > now() - interval '1 hour')::int` }).from(T.images).where(eq(T.images.storeId, storeId))
  if (c.n >= MAX_IMAGES || c.hour >= 400) throw new Problem(429, 'too_many_photos')
})
export const addImage = (seller: string, storeId: string, x: { id: string; width: number; height: number; bytes: number }) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  await tx.insert(T.images).values({ ...x, storeId, createdBy: seller })
})

// ---------- publish ----------
export const MAX_PUBLISHES_HOUR = 60
export interface VersionInfo { number: number; publishedAt: string; name: string | null; summary: SummaryLine[]; restoredFrom: number | null; live: boolean }

async function goLive(tx: Tx, s: StoreRow, seller: string, x: { doc: StoreDoc; revision: number; summary: SummaryLine[]; restoredFrom?: number }) {
  const products = await loadProducts(tx, s.id)
  const snapshot = buildPublicStore({ country: s.country, chatHandle: s.chatHandle, doc: x.doc, products })
  const [last] = await tx.select({ n: sql<number>`coalesce(max(${T.publishedVersions.number}), 0)::int` }).from(T.publishedVersions).where(eq(T.publishedVersions.storeId, s.id))
  const id = randomUUID(), number = last.n + 1, publishedAt = new Date()
  await tx.insert(T.publishedVersions).values({ id, storeId: s.id, number, doc: x.doc, snapshot, draftRevision: x.revision, contentRev: s.contentRev, summary: x.summary, restoredFrom: x.restoredFrom ?? null, publishedAt, publishedBy: seller })
  await tx.update(T.stores).set({ liveVersionId: id, ...(s.firstPublishedAt ? {} : { firstPublishedAt: publishedAt }) }).where(eq(T.stores.id, s.id))
  return { number, publishedAt: publishedAt.toISOString(), snapshot }
}
const notTooOften = async (tx: Tx, storeId: string) => {
  const v = T.publishedVersions, [c] = await tx.select({ n: sql<number>`count(*)::int` }).from(v).where(and(eq(v.storeId, storeId), sql`${v.publishedAt} > now() - interval '1 hour'`))
  if (c.n >= MAX_PUBLISHES_HOUR) throw new Problem(429, 'too_many_publishes')
}
/** The one place where the public store changes: everything in one step, or nothing. */
export const publish = (seller: string, storeId: string, base: number, summary: SummaryLine[]) => as(seller, async (tx) => {
  const s = await own(tx, storeId, seller, true)
  const [d] = await tx.select().from(T.drafts).where(eq(T.drafts.storeId, storeId)).for('update')
  if (d.revision !== base) throw new Problem(409, 'newer_draft', { revision: d.revision, updatedAt: d.updatedAt.toISOString() })
  const v = T.publishedVersions
  if (s.liveVersionId) {
    // a second click, or nothing new: the version that is live already is the answer
    const [now] = await tx.select({ number: v.number, at: v.publishedAt, snapshot: v.snapshot, draftRevision: v.draftRevision, contentRev: v.contentRev }).from(v).where(eq(v.id, s.liveVersionId))
    if (now.draftRevision === d.revision && now.contentRev === s.contentRev) return { live: { number: now.number, publishedAt: now.at.toISOString(), snapshot: now.snapshot } }
  }
  await notTooOften(tx, storeId)
  return { live: await goLive(tx, s, seller, { doc: d.doc, revision: d.revision, summary }) }
})
/** "Restore and publish": the old design becomes the draft and goes live. Products and prices stay as they are now. */
export const restore = (seller: string, storeId: string, number: number, base: number) => as(seller, async (tx) => {
  const s = await own(tx, storeId, seller, true)
  const [v] = await tx.select({ doc: T.publishedVersions.doc }).from(T.publishedVersions).where(and(eq(T.publishedVersions.storeId, storeId), eq(T.publishedVersions.number, number)))
  if (!v) throw notFound()
  await notTooOften(tx, storeId)
  const [d] = await tx.update(T.drafts).set({ doc: v.doc, revision: base + 1, updatedAt: new Date(), updatedBy: seller }).where(and(eq(T.drafts.storeId, storeId), eq(T.drafts.revision, base))).returning()
  if (!d) throw new Problem(409, 'newer_draft')
  const live = await goLive(tx, s, seller, { doc: v.doc, revision: d.revision, summary: [{ key: 'restored', values: { n: number } }], restoredFrom: number })
  return { live, draft: { doc: d.doc, revision: d.revision, updatedAt: d.updatedAt.toISOString() } }
})
export const versions = (seller: string, storeId: string): Promise<VersionInfo[]> => as(seller, async (tx) => {
  const s = await own(tx, storeId, seller)
  const v = T.publishedVersions
  const rows = await tx.select({ id: v.id, number: v.number, at: v.publishedAt, name: v.name, summary: v.summary, from: v.restoredFrom }).from(v).where(eq(v.storeId, storeId)).orderBy(desc(v.number)).limit(50)
  return rows.map((r) => ({ number: r.number, publishedAt: r.at.toISOString(), name: r.name, summary: r.summary, restoredFrom: r.from, live: r.id === s.liveVersionId }))
})
/** What a version looked like, for its picture and the preview. */
export const versionSnapshot = (seller: string, storeId: string, number: number) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  const [v] = await tx.select({ snapshot: T.publishedVersions.snapshot }).from(T.publishedVersions).where(and(eq(T.publishedVersions.storeId, storeId), eq(T.publishedVersions.number, number)))
  if (!v) throw notFound()
  return v.snapshot
})
export const nameVersion = (seller: string, storeId: string, number: number, name: string | null) => as(seller, async (tx) => {
  await own(tx, storeId, seller)
  const [v] = await tx.update(T.publishedVersions).set({ name }).where(and(eq(T.publishedVersions.storeId, storeId), eq(T.publishedVersions.number, number))).returning({ n: T.publishedVersions.number })
  if (!v) throw notFound()
})

/** The language of the seller's own screens. Sign-in tables are outside the editor role, so this runs as the server. */
export const setLocale = (seller: string, locale: Locale) => db().update(T.users).set({ locale, updatedAt: new Date() }).where(eq(T.users.id, seller)).then(() => undefined)
export { currencyOf }
