// Puts the two demo shops (and one not yet published) into the local e2e database. Safe to run twice.
//   npx jiti apps/storefront/test/seed-demo.ts
import { randomUUID } from 'node:crypto'
import postgres from 'postgres'
import { demoStores, publicCopy, type Demo } from './demo-data'

const url = process.env.SEED_DATABASE_URL ?? 'postgres://postgres:postgres@127.0.0.1:54329/e2e'
const { hostname } = new URL(url)
if (hostname !== '127.0.0.1' && hostname !== 'localhost') throw new Error('The demo shops only go into a local database.')

const [th, id] = demoStores()
const soon: Demo = { ...demoStores()[1], slug: 'sf-demo-soon' }
soon.products = []
const sql = postgres(url, { max: 1, onnotice: () => {} })
await sql.begin(async (tx) => {
  for (const [d, publish] of [[th, true], [id, true], [soon, false]] as const) {
    const user = `seed-${d.slug}`, store = randomUUID(), version = randomUUID()
    await tx`delete from app.stores where slug = ${d.slug}`
    await tx`delete from app.users where id = ${user}`
    await tx`insert into app.users (id, email) values (${user}, ${d.slug + '@example.com'})`
    await tx`insert into app.stores (id, slug, country, chat_handle, created_by) values (${store}, ${d.slug}, ${d.country}, ${d.chatHandle}, ${user})`
    await tx`insert into app.store_members (store_id, user_id) values (${store}, ${user})`
    await tx`insert into app.drafts (store_id, doc, updated_by) values (${store}, ${tx.json(d.doc as never)}, ${user})`
    for (const [i, p] of d.products.entries()) {
      // product codes are unique in the database: the unpublished shop has none
      await tx`insert into app.products (id, store_id, code, name, description, price_minor, compare_at_minor, photos, track_stock, stock, translations, position)
        values (${p.id}, ${store}, ${p.code}, ${p.name}, ${p.description}, ${p.price}, ${p.compareAt ?? null}, ${p.photos}, ${p.trackStock}, ${p.stock ?? null}, ${p.i18n ? tx.json(p.i18n as never) : null}, ${i})`
    }
    if (!publish) continue
    await tx`insert into app.published_versions (id, store_id, number, doc, snapshot, draft_revision, content_rev, published_by)
      values (${version}, ${store}, 1, ${tx.json(d.doc as never)}, ${tx.json(publicCopy(d) as never)}, 1, 1, ${user})`
    await tx`update app.stores set live_version_id = ${version}, first_published_at = now() where id = ${store}`
  }
})
await sql.end()
console.log('Seeded sf-demo-th, sf-demo-id and sf-demo-soon (not published).')
