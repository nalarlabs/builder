import { describe, expect, it } from 'vitest'
import { parseDoc } from '@store/schema'
import { THEMES } from '@store/templates'
import { EMPTY, FIRST_PALETTES, firstDoc, firstProducts, lookOf, productsOk, typedProducts, type Answers } from '../src/onboarding/plan'

const PHOTO = 'own:0f8fad5b-d9cb-469f-a165-70867728950e:1200x900'
const a = (x: Partial<Answers> = {}): Answers => ({ ...EMPTY, country: 'TH', name: 'Rin', cats: ['beauty'], ...x })
describe('sign-up answers', () => {
  it('a photo needs a name and a price before it is a product', () => {
    expect(typedProducts(a())).toEqual([])
    expect(productsOk(a({ prods: [{ name: '', price: '', photo: PHOTO }] }))).toBe(false)
    const done = a({ prods: [{ name: 'Soap', price: '90', photo: PHOTO }] })
    expect([productsOk(done), firstProducts(done)[0].photos]).toEqual([true, [PHOTO]])
  })
  it('chosen colours stay with every look; without a choice each look brings its own', () => {
    expect(new Set(FIRST_PALETTES).size).toBe(8)
    for (const id of FIRST_PALETTES) expect(THEMES.some((t) => t.id === id), id).toBe(true)
    const mine = a({ palette: 'jewel-box' })
    expect([firstDoc(mine).paletteId, firstDoc(mine, 'lip-tint').paletteId, firstDoc(mine, 'lip-tint', false).paletteId, firstDoc(a(), 'lip-tint').paletteId]).toEqual(['jewel-box', 'jewel-box', undefined, undefined])
    expect(parseDoc(firstDoc(mine, 'lip-tint')).success).toBe(true)
    expect(lookOf(mine, 'lip-tint').doc.paletteId).toBe('jewel-box')
  })
  it('shows their own products, and examples only while there are none', () => {
    expect(lookOf(a({ prods: [{ name: 'Soap', price: '90' }] })).products.map((p) => p.name)).toEqual(['Soap'])
    expect(lookOf(a()).products.length).toBeGreaterThan(3)
  })
})
