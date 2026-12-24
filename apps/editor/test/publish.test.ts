import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { THEMES, themeStrings } from '@store/templates'
import { SECTION_TYPES, buildPublicStore, type OwnerProduct, type StoreDoc } from '@store/schema'
import { LINE_KEYS, lineWords, previousVersion, quickChecks, summaryText } from '@/publish/summary'
import { listChanges } from '@/state/changes'
import type { T } from '@/lib/words'
import type { VersionInfo } from '@/server/stores'

const read = (file: string): Record<string, string> => JSON.parse(readFileSync(new URL(`../../../packages/language/messages/app/${file}.json`, import.meta.url), 'utf8'))
const words = (l: 'en' | 'th' | 'id'): Record<string, string> => ({ ...read(`base.${l}`), ...read(`editor.${l}`), ...read(`pub.${l}`), ...themeStrings(l) })
/** Like useT, and it fails on a missing word. */
const tFor = (l: 'en' | 'th' | 'id'): T => {
  const all = words(l)
  return (key, vars = {}) => {
    const k = key.replace(/[.-]/g, '_')
    if (!all[k]) throw new Error(`no word ${k} in ${l}`)
    return Object.entries(vars).reduce((s, [n, v]) => s.replaceAll(`{${n}}`, String(v)), all[k])
  }
}

describe('what changed, in words', () => {
  it.each(['en', 'th', 'id'] as const)('has words for every kind of line in %s', (l) => {
    const t = tFor(l)
    for (const key of LINE_KEYS) {
      if (key.startsWith('section_')) for (const type of SECTION_TYPES) expect(lineWords({ key, values: { type } }, t)).toContain(t(`editor.sec.${type}`))
      else if (key === 'template') for (const th of THEMES) expect(lineWords({ key, values: { theme: th.id } }, t)).toContain(t(`editor.theme.${th.id}`))
      else expect(lineWords({ key, values: { n: 2 } }, t)).toBeTruthy()
    }
  })
  it('has the same words in all three languages', () => {
    const keys = (l: string) => Object.keys(read(`pub.${l}`)).sort()
    expect(keys('th')).toEqual(keys('en'))
    expect(keys('id')).toEqual(keys('en'))
  })
  it('falls back for a line it does not know', () => expect(lineWords({ key: 'later' }, tFor('en'))).toBe('New look'))
  it('shows three changes and counts the rest', () => {
    const lines = ['name', 'chat', 'look', 'seo', 'order'].map((key) => ({ key }))
    expect(summaryText(lines, tFor('en'))).toBe('New store name, Chat contact changed, New look +2')
  })
})

const doc = (sections: StoreDoc['sections']): StoreDoc => ({ name: 'Shop', themeId: 'soft-glow-beauty', language: 'en', sections })
const section = (id: string, props: Record<string, string>, hidden?: boolean) => ({ id, type: 'hero', variant: 'half', scheme: 'scheme-1', props, hidden }) as StoreDoc['sections'][number]
const product = (hidden: boolean) => ({ id: 'p', code: 'c', name: 'Tee', description: '', price: 100, photos: [], hidden, hideWhenSoldOut: false, trackStock: false, revision: 1 }) as OwnerProduct

describe('quick checks', () => {
  it('lists each section with empty text once, and not hidden sections', () => {
    const draft = doc([section('a', { headingHint: 'x', textHint: 'y' }), section('b', { headingHint: 'x' }, true), section('c', { headingHint: 'x', heading: 'Hi' })])
    expect(quickChecks({ draft, products: [product(false)], chatHandle: '@shop' })).toEqual({ empty: [{ sectionId: 'a', field: 'heading' }], noProducts: false, noChat: false, bare: false, unseen: [], emptyPages: [] })
  })
  it('says when buyers would see no products and cannot chat', () => {
    expect(quickChecks({ draft: doc([]), products: [product(true)], chatHandle: '' })).toEqual({ empty: [], noProducts: true, noChat: true, bare: true, unseen: [], emptyPages: [] })
  })
  it('names a page with nothing on it once, not every empty text in it', () => {
    const draft = doc([section('a', { heading: 'Hi' })])
    draft.pages = { own: [{ id: 'p', path: 'size-guide', title: 'Size guide', sections: [{ ...section('b', { textHint: 'x' }), type: 'image-with-text' }] }] }
    const c = quickChecks({ draft, products: [product(false)], chatHandle: '@shop' })
    expect([c.empty, c.emptyPages.map((p) => p.id)]).toEqual([[], ['p']])
  })
})

describe('what changed', () => {
  const live = (sections: StoreDoc['sections']) => buildPublicStore({ country: 'TH', doc: doc(sections), products: [] })
  it('says hidden for a hidden section and removed for a deleted one', () => {
    const was = live([section('a', { heading: 'A' }), section('b', { heading: 'B' })])
    const draft = doc([section('a', { heading: 'A' }, true)])
    expect(listChanges(buildPublicStore({ country: 'TH', doc: draft, products: [] }), was, draft).map((l) => l.key)).toEqual(['section_hidden', 'section_removed'])
  })
  it('names the pages that came, changed and went', () => {
    const page = (id: string, text: string, hidden?: boolean) => ({ id, path: id, title: id, ...(hidden ? { hidden } : {}), sections: [{ ...section('s-' + id, { text }), type: 'image-with-text' as const }] })
    const all = (own: ReturnType<typeof page>[]): StoreDoc => ({ ...doc([section('a', { heading: 'A' })]), pages: { own } }), pub = (d: StoreDoc) => buildPublicStore({ country: 'TH', doc: d, products: [] })
    const draft = all([page('kept', 'new words'), page('off', 'x', true), page('added', 'x')])
    expect(listChanges(pub(draft), pub(all([page('kept', 'x'), page('off', 'x'), page('gone', 'x')])), draft)).toEqual([['page_changed', 'kept'], ['page_added', 'added'], ['page_hidden', 'off'], ['page_removed', 'gone']].map(([key, name]) => ({ key, values: { name } })))
  })
})

describe('the version before the live one', () => {
  const v = (number: number, live = false) => ({ number, live }) as VersionInfo
  it('is the next one in the list', () => expect(previousVersion([v(3, true), v(2), v(1)])?.number).toBe(2))
  it('is missing after the first publish', () => expect(previousVersion([v(1, true)])).toBeUndefined())
  it('is missing before any publish', () => expect(previousVersion([])).toBeUndefined())
})
