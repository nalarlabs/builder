// From answers to a recommendation and a store: the ranking, where each answer is saved, and that picking another
// template equals "Use this template" without undo or toast.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EMPTY_DETAILS, useShopDetails } from '../../dashboard/shopDetails'
import { CATEGORY_THEME, CATEGORY_TYPE, type Category } from '../../data/sample'
import { useTemplate } from '../../editor/actions'
import { planTemplate } from '../../editor/templates'
import { useApp } from '../../state/store'
import { THEMES } from '../../themes'
import { FEELS, hasFeel, rankTemplates } from '../../themes/match'
import { NO_ANSWERS, type Answers } from '../answers'
import { applyLook, buildStore, matchesFor } from '../build'

const CATS = Object.keys(CATEGORY_THEME) as Category[]
const answers = (p: Partial<Answers>): Answers => ({ ...NO_ANSWERS, ...p })
const top = (p: Partial<Answers>) => matchesFor(answers(p))[0]

describe('ranking', () => {
  it('lists every template once, best score first', () => {
    for (const category of CATS) {
      const m = rankTemplates({ category })
      expect(new Set(m.map((x) => x.theme.id)).size).toBe(THEMES.length)
      expect(m.map((x) => x.score)).toEqual(m.map((x) => x.score).sort((a, b) => b - a))
    }
  })
  it('without a feel, recommends the usual template for what they sell', () => {
    for (const category of CATS) expect(rankTemplates({ category })[0].theme.id, category).toBe(CATEGORY_THEME[category])
  })
  it('with a feel, recommends that feel for what they sell; a second kind never wins', () => {
    for (const category of CATS)
      for (const category2 of [undefined, ...CATS.filter((c) => c !== category)])
        for (const feel of FEELS) {
          const { theme } = rankTemplates({ category, category2, feel })[0]
          if (category !== 'other') expect(theme.type, `${category}+${category2}`).toBe(CATEGORY_TYPE[category])
          if (category !== 'other') expect(hasFeel(theme.mood, feel), `${category} ${feel}`).toBe(true)
        }
  })
  it('the first 3 always include the other templates for what they sell', () => {
    for (const category of CATS.filter((c) => c !== 'other')) expect(rankTemplates({ category }).slice(0, 3).every((m) => m.theme.type === CATEGORY_TYPE[category]), category).toBe(true)
  })
  it('listens to their own words, in three languages', () => {
    for (const about of ['Birthday cakes for small parties', 'Kue ulang tahun', 'เค้กวันเกิด']) expect(top({ cats: ['food'], about }).theme.id, about).toBe('bake-list')
    expect(top({ cats: ['food'], prods: [{ name: 'Sambal bawang', price: '1' }] }).theme.id).toBe('chilli-jar')
    expect(top({ cats: ['other'], otherText: 'plants and pots' }).theme.id).toBe('garden-corner')
    expect(top({ cats: ['other'], otherText: 'plants and pots' }).word).toBe('plant')
  })
  it('matches whole words only', () => {
    expect(matchesFor(answers({ cats: ['streetwear'], about: 'Pink shopping and capable steel' })).filter((m) => m.word)).toEqual([])
  })
})

describe('buildStore', () => {
  beforeEach(() => { useApp.getState().setCountry('ID'); useShopDetails.getState().setDetails(EMPTY_DETAILS) })
  const FULL = answers({
    name: 'Dapur Melati', about: 'Kue ulang tahun untuk pesta kecil', city: 'Bandung', cats: ['food'], feel: 'calm', where: ['shopee', 'instagram'],
    links: { shopee: 'shopee.co.id/dapurmelati', tokopedia: 'left over' }, handle: '0812 3456 7890', alsoEn: true, prods: [{ name: 'Bolu pandan', price: '45000' }, { name: 'No price', price: '' }],
  })
  it('saves every answer where the seller would otherwise type it again', () => {
    buildStore(FULL, 'bake-list')
    const s = useApp.getState(), d = useShopDetails.getState().details
    expect([s.draft.name, s.draft.themeId, s.draft.category, s.draft.language, s.draft.extraLanguage]).toEqual(['Dapur Melati', 'bake-list', 'food', 'id', 'en'])
    expect([s.chatHandle, s.delivery.originCity, s.delivery.set]).toEqual(['+6281234567890', 'Bandung', false])
    expect(s.products.map((p) => [p.name, p.price])).toEqual([['Bolu pandan', 45000]])
    expect([d.businessName, d.city, d.links.shopee, d.links.tokopedia, d.phone]).toEqual(['Dapur Melati', 'Bandung', 'shopee.co.id/dapurmelati', '', ''])
    expect([s.past.length, s.changesSincePublish, s.live]).toEqual([0, 0, null])
  })
  it('shows the About text in every template, also after switching', () => {
    const shown = (sections: any[]) => sections.filter((x) => x.type === 'image-with-text' && !x.hidden && x.props.text === FULL.about).length
    for (const t of THEMES) {
      buildStore(FULL, t.id)
      const { draft } = useApp.getState()
      expect(shown(draft.sections), t.id).toBe(1)
      for (const other of THEMES) expect(shown(planTemplate(draft, other.id, false).doc.sections), `${t.id} > ${other.id}`).toBe(1)
      expect(draft.sections[draft.sections.length - 1].type).toBe('footer')
    }
  })
  it('picked by hand with no answers: a neutral shop of the template\'s own kind', () => {
    for (const t of THEMES) {
      buildStore(answers({ path: 'manual' }), t.id)
      const { draft } = useApp.getState()
      expect([draft.themeId, CATEGORY_TYPE[draft.category as Category], draft.name]).toEqual([t.id, t.type, 'Toko Saya'])
    }
    expect(useShopDetails.getState().details).toEqual(EMPTY_DETAILS)
  })
})

describe('applyLook', () => {
  afterEach(() => { vi.useRealTimers() })
  it('ends in the same store as "Use this template", with no undo step and no toast', () => {
    vi.useFakeTimers()
    const make = () => useApp.getState().startStore({ storeName: 'T', category: 'beauty', country: 'TH', language: 'th' })
    for (const t of THEMES) {
      make()
      useTemplate(t.id, false)
      const used = useApp.getState().draft
      vi.runAllTimers()
      make()
      applyLook(t.id)
      const s = useApp.getState()
      expect(s.draft, t.id).toEqual(used)
      expect([s.past.length, s.changesSincePublish, s.toasts.length]).toEqual([0, 0, 0])
    }
  })
})
