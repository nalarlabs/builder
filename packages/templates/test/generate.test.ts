import { describe, expect, it } from 'vitest'
import { emptyFields } from '@store/schema'
import { CATEGORY_THEME, CATEGORY_TYPE, generateStore, themeById, type Category } from '../src'

const BANNED = /homemade|handmade|hand-made|family kitchen|artisan|small batch|tailor|made by us|same day|1[–-]3 days|within the hour|real people|guarantee|ทำเอง|ทำมือ|ครัวของครอบครัว|วันเดียวกัน|คนจริง|ภายในหนึ่งชั่วโมง|buatan|dapur keluarga|hari yang sama|orang sungguhan|dalam satu jam/i

describe('generateStore starter content', () => {
  for (const category of Object.keys(CATEGORY_THEME) as Category[])
    for (const language of ['en', 'th', 'id'] as const)
      for (const country of ['TH', 'ID'] as const)
        it(`${category} ${language} ${country}: no products, no reviews, no claims, optional sections hidden`, () => {
          const doc = generateStore({ storeName: 'Test', category, country, language })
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

  it('instructions are hints, never live text', () => {
    const INSTRUCTION = /^(write|tulis|เขียน)/i
    for (const category of Object.keys(CATEGORY_THEME) as Category[])
      for (const language of ['en', 'th', 'id'] as const) {
        const doc = generateStore({ storeName: 'T', category, country: 'TH', language })
        for (const sec of doc.sections)
          for (const props of [sec.props, ...(sec.items ?? []).map((i) => i.props)])
            for (const [k, v] of Object.entries(props)) {
              if (typeof v === 'string' && !k.endsWith('Hint')) expect(INSTRUCTION.test(v.trim()), `${sec.type}.${k}: ${v}`).toBe(false)
              if (k.endsWith('Hint')) expect(props[k.slice(0, -4)]).toBe('')
            }
        expect(emptyFields({ ...doc, sections: doc.sections.map((x) => ({ ...x, hidden: false })) }).length).toBeGreaterThan(0)
        expect(emptyFields(doc).every((f) => !!f.field)).toBe(true)
      }
  })
})

describe('streetwear', () => {
  it('starts with a streetwear template', () => {
    expect(CATEGORY_TYPE.streetwear).toBe('streetwear')
    expect(themeById(CATEGORY_THEME.streetwear).type).toBe('streetwear')
    for (const [category, id] of Object.entries(CATEGORY_THEME)) expect(themeById(id).id, category).toBe(id)
  })
})
