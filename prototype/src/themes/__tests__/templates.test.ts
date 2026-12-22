// The 24 templates as data: the set, how different they are, contrast, Thai fonts, starter copy, old layout ids.
import { describe, expect, it } from 'vitest'
import { CATEGORY_THEME, CONTENT, generateStore, type Category } from '../../data/sample'
import { starterSection } from '../../editor/catalog'
import { planTemplate } from '../../editor/templates'
import { CARD_LAYOUTS, LAYOUTS, PRODUCT_LAYOUTS, layoutId, withLayout } from '../../storefront/layouts'
import type { SectionType } from '../../types'
import { fontStack, hasFont } from '../fonts'
import { SELLER_TYPES, THEMES, type Theme } from '..'

describe('the set of templates', () => {
  it('has 24, 3 per seller type: one calm, one bold, one warm or playful', () => {
    expect(THEMES).toHaveLength(24)
    expect(new Set(THEMES.map((t) => t.id)).size).toBe(24)
    for (const type of SELLER_TYPES) {
      const moods = THEMES.filter((t) => t.type === type).map((t) => (t.mood === 'playful' ? 'warm' : t.mood)).sort()
      expect(moods, type).toEqual(['bold', 'calm', 'warm'])
    }
  })

  it('only uses layouts that exist', () => {
    for (const t of THEMES) {
      for (const [type, id] of Object.entries(t.layouts)) {
        const list: readonly string[] = type === 'card' ? CARD_LAYOUTS : type === 'product-page' ? PRODUCT_LAYOUTS : LAYOUTS[type as SectionType]
        expect(list, `${t.id}.${type}`).toContain(id)
      }
      for (const h of t.home) expect(t.schemes.map((s) => s.id), `${t.id} ${h.section}`).toContain(h.scheme)
    }
  })

  it('every pair differs in at least 3 layouts a buyer sees', () => {
    const look = (t: Theme, k: string) => (k === 'image-with-text' && ['image-left', 'image-right'].includes(t.layouts[k]) ? 'image-side' : t.layouts[k])
    const close: string[] = []
    for (let i = 0; i < THEMES.length; i++)
      for (let j = i + 1; j < THEMES.length; j++) {
        const [a, b] = [THEMES[i], THEMES[j]]
        const inB = new Set(b.home.map((h) => h.section as string))
        const shown = [...a.home.map((h) => h.section as string).filter((s) => inB.has(s)), 'card', 'product-page']
        const n = shown.filter((k) => look(a, k) !== look(b, k)).length
        if (n < 3) close.push(`${a.id} / ${b.id}: ${n}`)
      }
    expect(close).toEqual([])
  })
})

// WCAG 2 contrast, written again here so the test does not trust scripts/colour.mjs.
function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16)
    const [r, g, bl] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('colour sets are readable', () => {
  it('text and buttons 4.5, control borders and button shapes 3', () => {
    const bad: string[] = []
    for (const t of THEMES)
      for (const s of t.schemes) {
        const need = (label: string, fg: string, bg: string, min: number) => {
          const r = contrast(fg, bg)
          if (r < min) bad.push(`${t.id} ${s.id} ${label} ${r.toFixed(2)} < ${min}`)
        }
        for (const [bgName, bg] of [['background', s.background], ['surface', s.surface]]) {
          need(`text on ${bgName}`, s.text, bg, 4.5)
          need(`muted on ${bgName}`, s.textMuted, bg, 4.5)
          need(`heading on ${bgName}`, s.heading, bg, 4.5)
          need(`link on ${bgName}`, s.link, bg, 4.5)
          need(`sale price on ${bgName}`, s.saleText, bg, 4.5)
        }
        need('button label', s.buttonPrimaryText, s.buttonPrimaryBg, 4.5)
        need('second button label', s.buttonSecondaryText, s.background, 4.5)
        need('badge label', s.badgeText, s.badgeBg, 4.5)
        // `border` is a decorative divider and is left out on purpose.
        need('button shape', s.buttonPrimaryBg, s.background, 3)
        need('second button border', s.buttonSecondaryBorder, s.background, 3)
        need('input border', s.inputBorder, s.background, 3)
      }
    expect(bad).toEqual([])
  })
})

const THAI_FAMILIES = ['Anuphan', 'Noto Sans Thai', 'Noto Serif Thai', 'IBM Plex Sans Thai', 'Mitr', 'Sarabun', 'Fahkwang', 'K2D', 'Pridi', 'Krub', 'Bai Jamjuree', 'Kanit', 'Kodchasan', 'Trirong', 'Taviraj', 'Niramit', 'Prompt', 'Mali', 'Maitree', 'Chonburi', 'Chakra Petch', 'Itim', 'Sriracha']

describe('fonts', () => {
  it('every heading and body font has a Thai font in its stack', () => {
    for (const t of THEMES)
      for (const name of [t.style.heading.font, t.style.body.font]) {
        expect(hasFont(name), `${t.id} ${name}`).toBe(true)
        const families = fontStack(name).split(',').map((f) => f.trim().replace(/'/g, ''))
        expect(families.some((f) => THAI_FAMILIES.includes(f)), `${t.id}: ${fontStack(name)}`).toBe(true)
      }
  })
})

// Delivery time, reply speed, how goods are made, guarantees, free delivery, "genuine", "best".
const PROMISES = /homemade|handmade|hand-made|family kitchen|artisan|small batch|tailor|made by us|same day|next day|1[–-][23] days|within (the|an) hour|real people|guarantee|free (shipping|delivery|returns)|fast (delivery|shipping|reply)|authentic|100%|best[- ]sell|ทำเอง|ทำมือ|ครัวของครอบครัว|วันเดียวกัน|คนจริง|ภายในหนึ่งชั่วโมง|ส่งฟรี|ส่งด่วน|ส่งไว|ตอบไว|ของแท้|รับประกัน|ขายดี|buatan|dapur keluarga|hari yang sama|orang sungguhan|dalam satu jam|gratis ongkir|kirim cepat|balas cepat|dijamin|garansi|terlaris/i

describe('sample text', () => {
  it('makes no promises and holds no reviews, in every category, language and section type', () => {
    for (const category of Object.keys(CATEGORY_THEME) as Category[]) {
      expect(CONTENT[category].reviews, category).toEqual([])
      for (const language of ['en', 'th', 'id'] as const)
        for (const country of ['TH', 'ID'] as const) {
          const { doc } = generateStore({ storeName: 'T', category, country, language })
          const added = (Object.keys(LAYOUTS) as SectionType[]).map((type) => starterSection(type, doc, country, []))
          for (const s of [...doc.sections, ...added]) {
            expect(JSON.stringify([s.props, s.items]), `${category} ${language} ${country} ${s.type}`).not.toMatch(PROMISES)
            if (s.type === 'testimonials') for (const i of s.items ?? []) expect([i.props.quote, i.props.name]).toEqual(['', ''])
          }
        }
    }
  })
})

describe('stores saved with old layout ids', () => {
  const OLD: [SectionType, string, string][] = [['hero', 'full-image', 'cover'], ['hero', 'split', 'half'], ['hero', 'centered-text', 'words'], ['collection-list', 'list', 'tiles']]
  it.each(OLD)('%s "%s" becomes "%s"', (type, old, now) => {
    expect(layoutId(type, old)).toBe(now)
    const { doc } = generateStore({ storeName: 'T', category: 'beauty', country: 'TH', language: 'th' })
    const section = doc.sections.find((s) => s.type === type)!
    section.variant = old
    expect(withLayout(section).variant).toBe(now)
    for (const t of THEMES) expect(LAYOUTS[type]).toContain(planTemplate(doc, t.id, false).doc.sections.find((s) => s.id === section.id)!.variant)
  })
})
