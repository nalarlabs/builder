import { describe, expect, it } from 'vitest'
import { CARD_LAYOUTS, LAYOUTS, PRODUCT_LAYOUTS, cardLayout, parseDoc, productLayout, type StoreDoc } from '@store/schema'
import { THEMES, generateStore, newItem, paletteTheme, planTemplate, schemeVars, themeById } from '../src'

const base = () => generateStore({ storeName: 'Rin', category: 'beauty', country: 'TH', language: 'th' })
const PHOTO = 'own:0f8fad5b-d9cb-469f-a165-70867728950e:1200x900'

/** A store where the seller has touched every section. */
function edited(): StoreDoc {
  const doc = base()
  for (const s of doc.sections) {
    if ('heading' in s.props) s.props.heading = `own heading ${s.id}`
    if ('text' in s.props) s.props.text = `own text ${s.id}`
    if ('image' in s.props) s.props.image = PHOTO
    if (s.type === 'featured-product') s.props.productId = '0f8fad5b-d9cb-469f-a165-70867728950e'
    if (s.items) s.items.push({ id: `${s.id}-extra`, type: s.type === 'testimonials' ? 'testimonial' : s.items[0].type, props: newItem(s.type, 'th') })
    s.scheme = 'scheme-2'
  }
  const grid = doc.sections.find((s) => s.type === 'product-grid')!
  const footerAt = doc.sections.findIndex((s) => s.type === 'footer')
  doc.sections.splice(footerAt, 0, { ...structuredClone(grid), id: 'grid-2', props: { heading: 'My second grid', count: 4 } })
  doc.sections.find((s) => s.type === 'trust-strip')!.hidden = true
  doc.sections.find((s) => s.type === 'announcement-bar')!.hidden = false
  return doc
}

describe('planTemplate (try = use)', () => {
  it('does not change the document it is given', () => {
    const doc = base(), before = JSON.stringify(doc)
    planTemplate(doc, THEMES[1].id, false)
    expect(JSON.stringify(doc)).toBe(before)
  })
  it('takes the template colours, or keeps the seller\'s with "Keep my colours"', () => {
    const doc = base()
    doc.sections.find((s) => s.type === 'hero')!.scheme = 'scheme-4'
    const a = planTemplate(doc, 'lip-tint', false), b = planTemplate(doc, 'lip-tint', true)
    expect([a.themeId, a.paletteId]).toEqual(['lip-tint', undefined])
    expect(a.sections.find((s) => s.type === 'hero')!.scheme).toBe(themeById('lip-tint').home.find((h) => h.section === 'hero')!.scheme)
    expect([b.paletteId, b.sections.find((s) => s.type === 'hero')!.scheme]).toEqual([doc.themeId, 'scheme-4'])
  })
})

describe('switching through all 24 templates', () => {
  for (const keep of [false, true])
    it(`never loses content or sections (keep colours ${keep ? 'on' : 'off'})`, () => {
      const start = edited()
      expect(parseDoc(start).success).toBe(true)
      const content = (d: StoreDoc) => Object.fromEntries(d.sections.map((s) => [s.id, JSON.stringify([s.type, s.props, s.items ?? []])]))
      const before = content(start), colours = schemeVars(start, 'scheme-1')
      let doc = start
      for (const t of THEMES) {
        doc = planTemplate(doc, t.id, keep)
        expect(parseDoc(doc).success, `${t.id}: the server would refuse this`).toBe(true)
        expect(doc.themeId).toBe(t.id)
        expect(content(doc), `${t.id}: content`).toEqual(before)
        for (const s of start.sections.filter((x) => !x.hidden)) expect(doc.sections.find((x) => x.id === s.id)!.hidden, `${t.id}: hid ${s.type}`).toBeFalsy()
        const sets = paletteTheme(doc).schemes.map((x) => x.id)
        for (const s of doc.sections) {
          expect(LAYOUTS[s.type], `${t.id} ${s.type}`).toContain(s.variant)
          expect(sets, `${t.id} ${s.type}`).toContain(s.scheme)
        }
        expect(CARD_LAYOUTS).toContain(cardLayout(doc, themeById(t.id)))
        expect(PRODUCT_LAYOUTS).toContain(productLayout(doc, themeById(t.id)))
        if (keep) expect(schemeVars(doc, 'scheme-1')).toEqual(colours)
        const order = doc.sections.map((s) => s.type)
        expect([order[0], order[1], order[order.length - 1]], t.id).toEqual(['announcement-bar', 'header', 'footer'])
      }
    })
  it('does not switch a section back on after the seller hid it', () => {
    let doc = planTemplate(edited(), 'soft-glow-beauty', false)
    const f = doc.sections.find((s) => s.type === 'featured-product')!
    Object.assign(f, { hidden: true, off: true })
    for (const t of THEMES) { doc = planTemplate(doc, t.id, false); expect(doc.sections.find((s) => s.id === f.id)!.hidden, t.id).toBe(true) }
  })
})
