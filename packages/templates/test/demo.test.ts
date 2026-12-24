import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import type { StoreDoc } from '@store/schema'
import { THEMES, assetPath, demoProducts, generateStore, planTemplate, withDemoPhotos } from '../src'
import { DEMO_ID } from '../src/demo-id'

const assets = path.join(import.meta.dirname, '../assets')
const exists = (key: string) => fs.existsSync(path.join(assets, assetPath(key)!.replace('/_s/', '')))
const keys = (d: StoreDoc) => d.sections.flatMap((s) => [s.props.image, ...(s.items ?? []).map((i) => i.props.image)]).filter((k): k is string => typeof k === 'string' && k.startsWith('photo:'))
const store = (language: 'id' | 'th' | 'en', country: 'ID' | 'TH', category: 'food' | 'other' = 'food') => generateStore({ storeName: 'Rin', category, country, language, hasChat: true })
const list = (d: StoreDoc) => d.sections.find((s) => s.type === 'collection-list')!

describe('stand-ins for the template gallery', () => {
  it('has its own set for every template, and every picture exists', () => {
    expect(Object.keys(DEMO_ID).sort()).toEqual(THEMES.map((t) => t.id).sort())
    for (const { id: themeId } of THEMES) for (const country of ['ID', 'TH'] as const) for (const wide of [true, false]) {
      const language = country === 'ID' ? 'id' : 'th', d = planTemplate(store(language, country), themeId, false)
      const all = [...keys(withDemoPhotos(d, { category: 'food', themeId, country, wide })), ...demoProducts({ category: 'food', themeId, country, language }).flatMap((p) => p.photos)]
      expect(all.length).toBeGreaterThan(8)
      expect(all.filter((k) => !exists(k)), `${themeId} ${country}`).toEqual([])
      expect(all.every((k) => k.startsWith(`photo:${themeId}`)), themeId).toBe(country === 'ID')
    }
  })
  it('says what the template’s own products are, and leaves the seller’s words alone', () => {
    const at = { category: 'food', themeId: 'lip-tint', country: 'ID' } as const
    const d = planTemplate(store('id', 'ID'), 'lip-tint', false), hero = (x: StoreDoc) => x.sections.find((s) => s.type === 'hero')!.props.heading
    const shown = withDemoPhotos(d, at)
    expect(hero(shown)).toBe('Skincare untuk setiap hari')
    expect(list(shown).items!.map((i) => i.props.name)).toEqual(['Warna merah', 'Warna peach', 'Perona pipi'])
    d.sections.find((s) => s.type === 'hero')!.props.heading = 'Dapur Bu Sari'
    list(d).items![0].props.name = 'Rendang'
    const mine = withDemoPhotos(d, at)
    expect(hero(mine)).toBe('Dapur Bu Sari')
    expect(list(mine).items![0].props.name).toBe('Rendang')
  })
  it('keeps the general pictures for Thai stores', () => {
    const p = demoProducts({ category: 'food', themeId: 'chilli-jar', country: 'TH', language: 'th' })[0]
    expect([p.name, p.photos[0]]).toEqual(['น้ำพริกเผา', 'photo:food-1'])
  })
})
