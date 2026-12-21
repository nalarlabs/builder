import { describe, expect, it } from 'vitest'
import { CATEGORY_THEME, generateStore, type Category } from '../sample'

const BANNED = /homemade|handmade|hand-made|family kitchen|artisan|small batch|tailor|made by us|same day|1[–-]3 days|within the hour|real people|guarantee|ทำเอง|ทำมือ|ครัวของครอบครัว|วันเดียวกัน|คนจริง|ภายในหนึ่งชั่วโมง|buatan|dapur keluarga|hari yang sama|orang sungguhan|dalam satu jam/i

describe('generateStore starter content', () => {
  for (const category of Object.keys(CATEGORY_THEME) as Category[])
    for (const language of ['en', 'th', 'id'] as const)
      for (const country of ['TH', 'ID'] as const)
        it(`${category} ${language} ${country}: no products, no reviews, no claims, optional sections hidden`, () => {
          const { doc, products } = generateStore({ storeName: 'Test', category, country, language })
          expect(products).toEqual([])
          const text = JSON.stringify(doc.sections)
          expect(text).not.toMatch(BANNED)
          const reviews = doc.sections.find((s) => s.type === 'testimonials')!
          expect(reviews.hidden && reviews.optional && !(reviews.items ?? []).length).toBe(true)
          for (const type of ['faq', 'chat-order-banner'] as const) {
            const s = doc.sections.find((x) => x.type === type)!
            expect(s.hidden && s.optional).toBe(true)
          }
          expect(doc.sections.some((s) => s.type === 'image-with-text' && s.optional && s.hidden)).toBe(true)
        })

  it('own products are the only products', () => {
    const { products } = generateStore({ storeName: 'T', category: 'beauty', country: 'TH', language: 'th', products: [{ name: 'USB cable', price: 99 }] })
    expect(products.map((p) => p.name)).toEqual(['USB cable'])
    expect(products[0].sample).toBeUndefined()
    expect(products[0].art.startsWith('beauty')).toBe(false)
  })
})
