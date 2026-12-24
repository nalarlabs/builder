import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import type { OwnerProduct, StoreDoc } from '@store/schema'
import { checklist, formOf, matches, move, priceText, setLanguages, toInput, type Form } from '../src/dash/logic'

const root = path.resolve(import.meta.dirname, '../../..')
const th = { photos: [], currency: 'THB' as const }
const form = (x: Partial<Form>): Form => ({ ...formOf(undefined, 'THB'), name: 'Toner', price: '290', ...x })
const product = (x: Partial<OwnerProduct>): OwnerProduct => ({ id: 'p', code: 'abcdefgh', name: 'Toner', description: '', price: 29000, photos: [], hidden: false, hideWhenSoldOut: false, trackStock: false, revision: 1, ...x })

describe('product form', () => {
  it('needs a name and a price', () => {
    expect(toInput(form({ name: ' ', price: 'abc' }), th).errors).toEqual({ name: 'dash.prod.errName', price: 'dash.prod.errPrice' })
  })
  it('reads prices in the currency of the shop', () => {
    expect(toInput(form({ price: '1,290.50' }), th).input?.price).toBe(129050)
    expect(toInput(form({ price: '129.000' }), { photos: [], currency: 'IDR' }).input?.price).toBe(129000)
    expect(priceText(129000, 'THB')).toBe('1,290')
    expect(priceText(129000, 'IDR')).toBe('129.000')
  })
  it('wants the old price to be higher', () => {
    expect(toInput(form({ compareAt: '200' }), th).errors?.compareAt).toBe('dash.prod.errWas')
  })
  it('keeps only the combination prices that differ from the price', () => {
    const r = toInput(form({ options: [{ name: 'Size', values: ['S', 'M', 'L'] }], variants: { S: { price: '290' }, M: { price: '350' }, gone: { price: '1' } } }), th)
    expect(r.input?.variantPrices).toEqual({ M: 35000 })
  })
  it('asks for every stock number when stock is tracked', () => {
    const options = [{ name: 'Size', values: ['S', 'M'] }]
    expect(toInput(form({ track: true, options, variants: { S: { stock: '2' } } }), th).errors?.stock).toBe('dash.prod.errStock')
    expect(toInput(form({ track: true, options, variants: { S: { stock: '2' }, M: { stock: '0' } } }), th).input?.variantStock).toEqual({ S: 2, M: 0 })
    expect(toInput(form({ track: true, stock: '' }), th).errors?.stock).toBe('dash.prod.errStock')
    expect(toInput(form({ track: true, stock: '0' }), th).input?.stock).toBe(0)
  })
  it('drops an option with no values and stops at 100 combinations', () => {
    expect(toInput(form({ options: [{ name: 'Size', values: [] }] }), th).input?.options).toBeUndefined()
    const many = Array.from({ length: 11 }, (_, i) => String(i))
    expect(toInput(form({ options: [{ name: 'A', values: many }, { name: 'B', values: many }] }), th).errors?.options).toBe('dash.prod.tooMany')
  })
  it('cleans pasted tabs and keeps other translations', () => {
    const old = product({ i18n: { id: { name: 'Toner ID' } } })
    const r = toInput(form({ description: 'a\tb\r\nc', name2: 'Rose toner' }), { ...th, extra: 'en', old })
    expect(r.input?.description).toBe('a b\nc')
    expect(r.input?.i18n).toEqual({ id: { name: 'Toner ID' }, en: { name: 'Rose toner' } })
  })
  it('gives back what a saved product holds', () => {
    const p = product({ compareAt: 39000, options: [{ name: 'Size', values: ['S', 'M'] }], variantPrices: { M: 35000 }, trackStock: true, variantStock: { S: 1, M: 0 } })
    expect(toInput(formOf(p, 'THB'), th).input).toMatchObject({ price: 29000, compareAt: 39000, variantPrices: { M: 35000 }, variantStock: { S: 1, M: 0 } })
  })
})

describe('home, list and settings', () => {
  const doc = (logo: string) => ({ name: 'Shop', language: 'th', sections: [{ type: 'header', props: { logo } }, { type: 'hero', props: { image: 'hero-beauty' } }] }) as unknown as StoreDoc
  it('ticks only what the seller really did', () => {
    const steps = checklist({ doc: doc('own:00000000-0000-0000-0000-000000000000:10x10'), products: 2, chatHandle: '@a', live: false })
    expect(steps.filter((s) => s.done).map((s) => s.key)).toEqual(['logo', 'chat'])
  })
  it('searches both languages and moves items', () => {
    expect(matches(product({ i18n: { en: { name: 'Rose' } } }), 'ros')).toBe(true)
    expect(matches(product({}), 'soap')).toBe(false)
    expect(move([1, 2, 3], 2, 0)).toEqual([3, 1, 2])
    expect(move([1, 2], 0, 5)).toEqual([1, 2])
  })
  it('swaps the two languages when the second becomes the main one', () => {
    const d = { language: 'th', extraLanguage: 'en', sections: [] } as unknown as StoreDoc
    setLanguages(d, 'en', 'en')
    expect([d.language, d.extraLanguage]).toEqual(['en', 'th'])
    setLanguages(d, 'en', undefined)
    expect(d.extraLanguage).toBeUndefined()
  })
})

describe('words', () => {
  const words = (l: string) => JSON.parse(readFileSync(path.join(root, `packages/language/messages/app/dash.${l}.json`), 'utf8')) as Record<string, string>
  const base = Object.keys(JSON.parse(readFileSync(path.join(root, 'packages/language/messages/app/base.en.json'), 'utf8')))
  it('has the same keys in all three languages', () => {
    for (const l of ['th', 'id']) expect(Object.keys(words(l))).toEqual(Object.keys(words('en')))
  })
  it('has every word the screens name', () => {
    const have = new Set([...Object.keys(words('en')), ...base])
    const dir = path.join(root, 'apps/editor/src/dash')
    const used = readdirSync(dir).filter((f) => /\.tsx?$/.test(f)).flatMap((f) => [...readFileSync(path.join(dir, f), 'utf8').matchAll(/'((?:dash|core|err)\.[\w.]*\w)'/g)].map((m) => m[1].replace(/\./g, '_')))
    expect(used.filter((k) => !have.has(k))).toEqual([])
  })
})
