import { randomUUID } from 'node:crypto'
import { beforeAll, describe, expect, it } from 'vitest'
import { available, newUser } from './setup'
import { tables as T } from '@store/db'
import { readLiveStore } from '@store/db/reader'
import { ownKey, productSchema, type ProductInput } from '@store/schema'
import { generateStore } from '@store/templates'
import { db } from '../src/server/db'
import * as S from '../src/server/stores'

const p = (o: Partial<ProductInput> = {}) => productSchema.parse({ name: 'Soap', price: 9000, ...o })
const live = (slug: string) => readLiveStore(process.env.DATABASE_URL!, slug)
const code = (c: string) => expect.objectContaining({ code: c })

describe.skipIf(!available)('a seller\'s store', () => {
  let ann = '', bob = '', a = { id: '', slug: '' }, b = { id: '', slug: '' }
  const doc = (storeName: string) => generateStore({ storeName, category: 'beauty', country: 'TH', language: 'th', hasChat: true })
  beforeAll(async () => {
    ann = await newUser(db(), T); bob = await newUser(db(), T)
    a = await S.createStore(ann, { country: 'TH', chatHandle: '@annshop', doc: doc('Same Name') })
    b = await S.createStore(bob, { country: 'ID', chatHandle: null, doc: doc('Same Name') })
  })

  it('two shops with one name get different addresses, and a seller gets one store', async () => {
    expect(a.slug).not.toBe(b.slug)
    await expect(S.createStore(ann, { country: 'TH', chatHandle: null, doc: doc('Second') })).rejects.toEqual(expect.objectContaining({ code: 'has_store', extra: { storeId: a.id } }))
    const cat = await newUser(db(), T)
    const both = await Promise.allSettled([1, 2, 3].map(() => S.createStore(cat, { country: 'TH', chatHandle: null, doc: doc('Click click') })))
    expect(both.filter((x) => x.status === 'fulfilled')).toHaveLength(1)
  })

  it('another seller gets "not found" from every function', async () => {
    const mine = await S.addProduct(ann, a.id, p())
    const calls: Promise<unknown>[] = [
      S.loadEditor(bob, a.id), S.revisions(bob, a.id), S.saveDraft(bob, a.id, doc('Hacked'), 1), S.slugState(bob, a.id, 'free-name'), S.changeStore(bob, a.id, { chatHandle: '@bob' }),
      S.addProduct(bob, a.id, p()), S.changeProduct(bob, a.id, mine.id, p(), 1), S.hideProduct(bob, a.id, mine.id, true), S.deleteProduct(bob, a.id, mine.id), S.orderProducts(bob, a.id, [mine.id]),
      S.mayUpload(bob, a.id), S.addImage(bob, a.id, { id: randomUUID(), width: 100, height: 100, bytes: 1 }), S.publish(bob, a.id, 1, []), S.restore(bob, a.id, 1, 1), S.versions(bob, a.id), S.versionSnapshot(bob, a.id, 1), S.nameVersion(bob, a.id, 1, 'x'),
    ]
    for (const r of await Promise.allSettled(calls)) expect(r).toEqual({ status: 'rejected', reason: code('not_found') })
    // through their own store they can't reach the product either
    await expect(S.changeProduct(bob, b.id, mine.id, p({ name: 'Hacked' }), 1)).rejects.toEqual(code('not_found'))
    await expect(S.deleteProduct(bob, b.id, mine.id)).rejects.toEqual(code('not_found'))
    await S.orderProducts(bob, b.id, [mine.id])
    const now = (await S.loadEditor(ann, a.id)).products.find((x) => x.id === mine.id)!
    expect([now.name, now.hidden]).toEqual(['Soap', false])
    await S.deleteProduct(ann, a.id, mine.id)
  })

  it('two tabs: the older save is refused and nothing is lost', async () => {
    const { draft } = await S.loadEditor(ann, a.id)
    const one = structuredClone(draft.doc), two = structuredClone(draft.doc)
    one.name = 'Tab one'; two.name = 'Tab two'
    const r = await Promise.allSettled([S.saveDraft(ann, a.id, one, draft.revision), S.saveDraft(ann, a.id, two, draft.revision)])
    expect(r.filter((x) => x.status === 'fulfilled')).toHaveLength(1)
    expect((r.find((x) => x.status === 'rejected') as PromiseRejectedResult).reason).toEqual(code('newer_draft'))
    const now = await S.loadEditor(ann, a.id)
    expect([now.draft.revision, ['Tab one', 'Tab two'].includes(now.draft.doc.name)]).toEqual([draft.revision + 1, true])
    const product = await S.addProduct(ann, a.id, p())
    await S.changeProduct(ann, a.id, product.id, p({ name: 'First' }), product.revision)
    await expect(S.changeProduct(ann, a.id, product.id, p({ name: 'Late' }), product.revision)).rejects.toEqual(expect.objectContaining({ code: 'newer_product' }))
    await S.deleteProduct(ann, a.id, product.id)
  })

  it('photos must be this store\'s own', async () => {
    const id = randomUUID()
    await S.addImage(ann, a.id, { id, width: 1200, height: 900, bytes: 5 })
    const key = ownKey(id, 1200, 900)
    await expect(S.addProduct(bob, b.id, p({ photos: [key] }))).rejects.toEqual(code('invalid'))
    await expect(S.addProduct(ann, a.id, p({ photos: [ownKey(id, 1200, 901)] }))).rejects.toEqual(code('invalid'))
    const { draft } = await S.loadEditor(bob, b.id)
    draft.doc.sections.find((s) => s.type === 'hero')!.props.image = key
    await expect(S.saveDraft(bob, b.id, draft.doc, draft.revision)).rejects.toEqual(code('invalid'))
    const ok = await S.addProduct(ann, a.id, p({ photos: [key] }))
    expect(ok.photos).toEqual([key])
    await S.deleteProduct(ann, a.id, ok.id)
  })

  it('options, stock and order survive a round trip', async () => {
    const full = p({ name: 'Tee', compareAt: 12000, options: [{ name: 'Size', values: ['S', 'M'] }], variantPrices: { M: 9900 }, trackStock: true, variantStock: { S: 0, M: 4 }, i18n: { en: { name: 'Tee EN' } } })
    const x = await S.addProduct(ann, a.id, full), y = await S.addProduct(ann, a.id, p({ name: 'Newest' }))
    expect(x).toMatchObject({ name: 'Tee', compareAt: 12000, options: full.options, variantPrices: { M: 9900 }, variantStock: { S: 0, M: 4 }, i18n: { en: { name: 'Tee EN' } } })
    expect((await S.loadEditor(ann, a.id)).products.map((z) => z.name)).toEqual(['Newest', 'Tee'])
    expect((await S.orderProducts(ann, a.id, [x.id, y.id])).products.map((z) => z.name)).toEqual(['Tee', 'Newest'])
  })

  it('the live store changes only on Publish, and shows nothing private', async () => {
    const x = await S.addProduct(ann, a.id, p({ name: 'Hidden secret', hidden: true }))
    expect(await live(a.slug)).toBe('unpublished')
    const { draft } = await S.loadEditor(ann, a.id)
    await expect(S.publish(ann, a.id, draft.revision - 1, [])).rejects.toEqual(code('newer_draft'))
    await S.publish(ann, a.id, draft.revision, [{ key: 'first' }])
    const first = await live(a.slug)
    if (!first || first === 'unpublished') throw new Error('not live')
    const text = JSON.stringify(first)
    expect(text).not.toMatch(/Hidden secret|@example\.com|variantStock|trackStock|Hint/)
    expect(text).not.toContain(ann)
    // everything the seller does next stays private
    await S.hideProduct(ann, a.id, x.id, false)
    await S.changeStore(ann, a.id, { chatHandle: '@newhandle' })
    draft.doc.name = 'Changed name'
    const saved = await S.saveDraft(ann, a.id, draft.doc, draft.revision)
    expect(await live(a.slug)).toEqual(first)
    await S.publish(ann, a.id, saved.revision, [])
    const second = await live(a.slug)
    expect(JSON.stringify(second)).toMatch(/Hidden secret.*|@newhandle/)
    expect(second).toMatchObject({ version: 2, store: { name: 'Changed name', chat: { handle: '@newhandle' } } })
  })

  it('a second publish with nothing new makes no new version, and there is a limit per hour', async () => {
    const seller = await newUser(db(), T), st = await S.createStore(seller, { country: 'TH', chatHandle: null, doc: doc('Many') })
    const first = await S.publish(seller, st.id, 1, [])
    const more = await Promise.all(Array.from({ length: 10 }, () => S.publish(seller, st.id, 1, [])))
    expect(more.every((m) => m.live.number === first.live.number)).toBe(true)
    let base = 1
    const go = async () => { base = (await S.saveDraft(seller, st.id, { ...doc('Many'), name: `Shop ${base}` }, base)).revision; return S.publish(seller, st.id, base, []) }
    for (let i = 1; i < S.MAX_PUBLISHES_HOUR; i++) await go()
    await expect(go()).rejects.toEqual(code('too_many_publishes'))
  })
  it('restore brings the old design back, keeps today\'s products and leaves the versions alone', async () => {
    const before = await S.loadEditor(ann, a.id)
    await S.addProduct(ann, a.id, p({ name: 'Made later' }))
    const r = await S.restore(ann, a.id, 1, before.draft.revision)
    expect(r.live.number).toBe(3)
    const now = await live(a.slug)
    expect(now).toMatchObject({ version: 3, store: { doc: { name: r.draft.doc.name } } })
    expect(r.draft.doc.name).not.toBe('Changed name')
    expect(JSON.stringify(now)).toContain('Made later')
    expect((await S.versions(ann, a.id)).map((v) => [v.number, v.live, v.restoredFrom])).toEqual([[3, true, 1], [2, false, null], [1, false, null]])
  })

  it('the address is free, taken or not allowed, and locked after the first publish', async () => {
    expect(await S.slugState(bob, b.id, a.slug)).toBe('taken')
    expect(await S.slugState(bob, b.id, 'admin')).toBe('bad')
    expect(await S.slugState(bob, b.id, b.slug)).toBe('ok')
    await expect(S.changeStore(bob, b.id, { slug: a.slug })).rejects.toEqual(code('slug_taken'))
    const fresh = 'bob-' + randomUUID().slice(0, 8)
    expect((await S.changeStore(bob, b.id, { slug: fresh })).slug).toBe(fresh)
    await expect(S.changeStore(ann, a.id, { slug: 'ann-' + randomUUID().slice(0, 8) })).rejects.toEqual(code('slug_locked'))
  })
})
