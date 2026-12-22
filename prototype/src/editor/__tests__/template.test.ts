import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { generateStore } from '../../data/sample'
import { useApp } from '../../state/store'
import { CARD_LAYOUTS, LAYOUTS, PRODUCT_LAYOUTS, cardLayout, productLayout } from '../../storefront/layouts'
import { THEMES, paletteTheme, schemeVars, themeById } from '../../themes'
import type { Product, StoreDoc } from '../../types'
import { planTemplate, toggleHidden, useTemplate } from '../actions'
import { findPlaceholders } from '../Publish'
import { starterSection } from '../catalog'

const base = () => generateStore({ storeName: 'Rin', category: 'beauty', country: 'TH', language: 'th' }).doc
const PHOTO = 'data:image/jpeg;base64,c2VsbGVy'

/** A store where the seller has touched every section. */
function edited(): StoreDoc {
  const doc = base()
  for (const s of doc.sections) {
    s.props.heading = `own heading ${s.id}`
    s.props.text = `own text ${s.id}`
    if ('image' in s.props) s.props.image = PHOTO
    for (const it of s.items ?? []) it.props.own = 'edited'
    if (s.items) s.items.push({ id: `${s.id}-extra`, type: 'extra', props: { text: 'extra item', image: PHOTO } })
    s.scheme = 'scheme-2'
  }
  const grid = doc.sections.find((s) => s.type === 'product-grid')!
  const footerAt = doc.sections.findIndex((s) => s.type === 'footer')
  doc.sections.splice(footerAt, 0, { ...structuredClone(grid), id: 'grid-2', props: { heading: 'My second grid', count: 4 } })
  doc.sections.find((s) => s.type === 'trust-strip')!.hidden = true
  const bar = doc.sections.find((s) => s.type === 'announcement-bar')!
  bar.hidden = false
  return doc
}

describe('planTemplate (try = use)', () => {
  it('does not change the doc it is given', () => {
    const doc = base()
    const before = JSON.stringify(doc)
    planTemplate(doc, THEMES[1].id, false)
    expect(JSON.stringify(doc)).toBe(before)
  })
  it('takes the template colour sets when Keep my colours is off', () => {
    const doc = base()
    doc.sections.find((s) => s.type === 'hero')!.scheme = 'scheme-4'
    const next = planTemplate(doc, 'lip-tint', false).doc
    expect(next.themeId).toBe('lip-tint')
    expect(next.paletteId).toBeUndefined()
    expect(next.sections.find((s) => s.type === 'hero')!.scheme).toBe(themeById('lip-tint').home.find((h) => h.section === 'hero')!.scheme)
  })
  it('keeps the seller colour set when Keep my colours is on', () => {
    const doc = base()
    doc.sections.find((s) => s.type === 'hero')!.scheme = 'scheme-4'
    const next = planTemplate(doc, 'lip-tint', true).doc
    expect(next.paletteId).toBe(doc.themeId)
    expect(next.sections.find((s) => s.type === 'hero')!.scheme).toBe('scheme-4')
  })
})

describe('switching through all 24 templates', () => {
  beforeAll(() => { vi.useFakeTimers() }) // useTemplate shows a toast with a timer
  afterAll(() => { vi.useRealTimers() })

  const products: Product[] = [{ id: 'p1', name: 'Soap', price: 90, description: 'mine', art: 'ph-1', weightG: 200, photos: [PHOTO] }]

  for (const keep of [false, true])
    it(`never loses content, sections or products (keep colours ${keep ? 'on' : 'off'})`, () => {
      const start = edited()
      useApp.setState({ draft: start, products, past: [], future: [] })
      const content = (d: StoreDoc) => Object.fromEntries(d.sections.map((s) => [s.id, JSON.stringify([s.type, s.props, s.items ?? []])]))
      const before = content(start)
      const colours = schemeVars(start, 'scheme-1')
      for (const t of THEMES) {
        useTemplate(t.id, keep)
        const doc = useApp.getState().draft
        expect(doc.themeId).toBe(t.id)
        expect(doc.sections.map((s) => s.id).sort(), `${t.id}: sections`).toEqual(start.sections.map((s) => s.id).sort())
        expect(content(doc), `${t.id}: content`).toEqual(before)
        for (const s of start.sections.filter((x) => !x.hidden)) expect(doc.sections.find((x) => x.id === s.id)!.hidden, `${t.id}: hid ${s.type}`).toBeFalsy()
        expect(useApp.getState().products).toEqual(products)
        const colourSets = paletteTheme(doc).schemes.map((x) => x.id)
        for (const s of doc.sections) {
          expect(LAYOUTS[s.type], `${t.id} ${s.type}`).toContain(s.variant)
          expect(colourSets, `${t.id} ${s.type}`).toContain(s.scheme)
        }
        expect(CARD_LAYOUTS).toContain(cardLayout(doc, themeById(t.id)))
        expect(PRODUCT_LAYOUTS).toContain(productLayout(doc, themeById(t.id)))
        if (keep) {
          expect(doc.paletteId).toBe(start.themeId)
          expect(schemeVars(doc, 'scheme-1')).toEqual(colours)
        }
      }
    })

  // Kept apart from the content test, so one problem does not hide another.
  for (const keep of [false, true])
    it(`keeps the promo bar on top, then the header, and the footer last (keep colours ${keep ? 'on' : 'off'})`, () => {
      let doc = edited()
      const wrong: string[] = []
      for (const t of THEMES) {
        doc = planTemplate(doc, t.id, keep).doc
        const order = doc.sections.map((s) => s.type)
        if (order[0] !== 'announcement-bar' || order[1] !== 'header' || order[order.length - 1] !== 'footer') wrong.push(`${t.id}: ${order.join(', ')}`)
      }
      expect(wrong).toEqual([])
    })
})

describe('sample text makes no promises', () => {
  it('starter sections have no delivery or reply-time claims and are flagged as placeholders', () => {
    const doc = base()
    for (const ty of ['trust-strip', 'faq', 'testimonials', 'chat-order-banner', 'hero'] as const) {
      const s = starterSection(ty, doc, 'TH', [])
      expect(JSON.stringify(s)).not.toMatch(/1–2|within the hour|ภายใน|dalam satu jam|dalam 1–2/)
    }
    const d2 = { ...doc, sections: [...doc.sections, starterSection('faq', doc, 'TH', [])] }
    expect(findPlaceholders(d2).length).toBeGreaterThan(0)
  })

  it('does not switch a section back on after the seller hid it', () => {
    vi.useFakeTimers()
    useApp.setState({ draft: planTemplate(edited(), 'soft-glow-beauty', false).doc, past: [], future: [] })
    const f = useApp.getState().draft.sections.find((s) => s.type === 'featured-product')!
    if (f.hidden) toggleHidden(f.id)
    toggleHidden(f.id)
    for (const t of THEMES) { useTemplate(t.id, false); expect(useApp.getState().draft.sections.find((s) => s.id === f.id)!.hidden, t.id).toBe(true) }
    vi.useRealTimers()
  })
})

describe('restoring an old version', () => {
  it('brings back its whole look, not only the parts it names', () => {
    const app = useApp.getState
    app().startStore({ storeName: 'Rin', category: 'fashion', country: 'TH', language: 'th' } as never)
    const first = JSON.stringify(app().draft)
    app().publish()
    useTemplate('jewel-box', false)
    app().updateDraft((d) => { d.card = 'boxed'; d.pages = { ...d.pages, product: { ...d.pages?.product, layout: 'wall' } } })
    app().publish()
    app().restoreAndPublish(app().versions.length - 1)
    expect(JSON.parse(JSON.stringify(app().live))).toEqual(JSON.parse(first))
  })
})
