import { describe, expect, it } from 'vitest'
import { CARD_LAYOUTS, LAYOUTS, PRODUCT_LAYOUTS, SECTION_SPEC, SETTING_VALUES, type Locale, type SectionType } from '@store/schema'
import { THEMES } from '@store/templates'
import { loadEditorMessages } from '@store/language/editor'
import { emptyStarts, missing, uneven, unused } from '../scripts/check-words.mjs'

const words = Object.fromEntries(await Promise.all((['en', 'th', 'id'] as Locale[]).map(async (l) => [l, await loadEditorMessages(l)]))) as Record<Locale, Record<string, string>>

describe('words on the seller\'s screens', () => {
  it('exist in three languages, with nothing extra', () => expect({ missing, emptyStarts, uneven, unused }).toEqual({ missing: [], emptyStarts: [], uneven: [], unused: [] }))
  it('cover every section, field, item, layout and setting', () => {
    const need: string[] = []
    for (const [type, spec] of Object.entries(SECTION_SPEC)) {
      need.push(`editor.sec.${type}`, ...spec.fields.map((f) => 'editor.f.' + f.key), ...(spec.item ? [`editor.item.${spec.item.type}`, `editor.items.${spec.item.type}`, `editor.items.add.${spec.item.type}`, ...spec.item.fields.map((f) => 'editor.f.' + f.key)] : []))
      if (LAYOUTS[type as SectionType].length > 1) need.push(...LAYOUTS[type as SectionType].map((v) => `editor.layout.${type}.${v}`))
    }
    need.push(...CARD_LAYOUTS.map((v) => 'editor.layout.card.' + v), ...PRODUCT_LAYOUTS.map((v) => 'editor.layout.product-page.' + v), ...(SETTING_VALUES.height as string[]).map((v) => 'editor.size.' + v), ...THEMES[0].schemes.map((s) => 'editor.scheme.' + s.id))
    need.push(...['products', 'hero', 'logo', 'addLine', 'addWa', 'publish'].map((k) => 'editor.check.' + k), ...['canvas', 'save', 'publish'].map((k) => 'editor.tip.' + k), ...['popular', 'banners', 'products', 'about', 'trust', 'questions', 'chat', 'photos'].map((k) => 'editor.group.' + k))
    expect([...new Set(need)].map((k) => k.replace(/[.-]/g, '_')).filter((k) => !words.en[k])).toEqual([])
  })
  it('are translated: no English left in Thai or Indonesian', () => {
    // words that are the same in every language: names, brands and short terms sellers use as they are
    const SAME = /^(LINE( ID)?|WhatsApp|ProSeller|Google|Logo|Email|Menu|Instagram \/ Facebook|TikTok Shop|Shopee|Lazada|Tokopedia|Template|Font|English|Bahasa Indonesia|Indonesia|Thailand|Fashion|Desktop|Model|Skincare, make-up)$/i
    const letters = (s: string) => s.replace(/\{[^}]*\}/g, '').replace(/[^A-Za-z]/g, '')
    const left = (l: Locale) => Object.entries(words.en).filter(([k, v]) => !k.startsWith('editor_theme_') && letters(v).length > 2 && words[l][k] === v && !SAME.test(v.trim())).map(([k, v]) => `${k}: ${v}`)
    expect({ th: left('th'), id: left('id') }).toEqual({ th: [], id: [] })
  })
})
