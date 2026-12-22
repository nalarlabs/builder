// The "Pick a look" screen: what it offers, and that picking equals "Use this template" without undo or toast.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CATEGORY_THEME, type Category } from '../../data/sample'
import { useTemplate } from '../../editor/actions'
import { useApp } from '../../state/store'
import { THEMES } from '../../themes'
import { applyLook, lookChoices } from '../Look'

const CATS = Object.keys(CATEGORY_THEME) as Category[]

describe('lookChoices', () => {
  it('offers 3 different templates, the one the store was built with first', () => {
    for (const a of CATS)
      for (const b of [undefined, ...CATS.filter((c) => c !== a)]) {
        const ids = lookChoices(a, b).map((t) => t.id)
        expect(new Set(ids).size, `${a}+${b}`).toBe(3)
        expect(ids[0]).toBe(CATEGORY_THEME[a])
      }
  })
  it('includes one from the second kind of product', () => {
    expect(lookChoices('beauty', 'food')[2].type).toBe('food')
    expect(lookChoices('homewear', 'food')[2].type).toBe('food')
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
