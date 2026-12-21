import { describe, expect, it } from 'vitest'
import { generateStore } from '../../data/sample'
import { THEMES } from '../../themes'
import { planTemplate } from '../actions'
import { findPlaceholders } from '../Publish'
import { starterSection } from '../catalog'

const base = () => generateStore({ storeName: 'Rin', category: 'beauty', country: 'TH', language: 'th' }).doc

describe('planTemplate (try = use)', () => {
  it('does not change the doc it is given', () => {
    const doc = base()
    const before = JSON.stringify(doc)
    planTemplate(doc, THEMES[1].id, false)
    expect(JSON.stringify(doc)).toBe(before)
  })
  it('takes the template colour sets when Keep my colours is off', () => {
    const doc = base()
    const hero = doc.sections.find((s) => s.type === 'hero')!
    hero.scheme = 'scheme-4'
    const p = planTemplate(doc, THEMES[2].id, false)
    expect(p.doc.themeId).toBe(THEMES[2].id)
    expect(p.replacedColours).toContain('hero')
    expect(p.doc.sections.find((s) => s.type === 'hero')!.scheme).not.toBe('scheme-4')
  })
  it('keeps the seller colour set when Keep my colours is on', () => {
    const doc = base()
    doc.sections.find((s) => s.type === 'hero')!.scheme = 'scheme-4'
    const p = planTemplate(doc, THEMES[2].id, true)
    expect(p.keptColours).toContain('hero')
    expect(p.doc.sections.find((s) => s.type === 'hero')!.scheme).toBe('scheme-4')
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
})
