import { describe, expect, it } from 'vitest'
import { buildPublicStore, parseDoc, type Locale } from '@store/schema'
import { PAGES_ALL, PAGES_FOR, PAGE_WORDS, fillExtra, generateStore, planTemplate, starterPage, themeById, type Category, type PageKind } from '../src'

const kinds = Object.keys(PAGE_WORDS) as PageKind[]
const store = (language: Locale = 'th', category: Category = 'beauty') => generateStore({ storeName: 'Rin', category, country: language === 'id' ? 'ID' : 'TH', language, hasChat: true })
const add = (doc: ReturnType<typeof store>, list = kinds, chat = true) => { for (const k of list) ((doc.pages ??= {}).own ??= []).push(starterPage(k, doc, doc.language === 'id' ? 'ID' : 'TH', chat)); return doc }

describe('ready-made pages', () => {
  it('are offered for every kind of shop, and all can be reached', () => {
    const reach = new Set([...Object.values(PAGES_FOR).flat(), ...PAGES_ALL])
    expect(kinds.filter((k) => !reach.has(k))).toEqual([])
  })
  it('all fit in one store, in every language', () => {
    for (const l of ['th', 'id', 'en'] as const) { const r = parseDoc(add(store(l))); expect(r.success ? '' : JSON.stringify(r.error.issues.slice(0, 3)), l).toBe('') }
  })
  it('go online only with something true on them', () => {
    const live = (chat: boolean) => buildPublicStore({ country: 'TH', doc: add(store(), kinds, chat), products: [] }).doc.pages?.own?.map((p) => p.path) ?? []
    // a product grid is always true; the other two only describe the chat button
    expect(live(true)).toEqual(['new-collection', 'how-to-order', 'contact'])
    expect(live(false)).toEqual(['new-collection'])
  })
  it('get a second language, now or when it is switched on later', () => {
    const doc = store(); doc.extraLanguage = 'en'
    const p = starterPage('size-guide', doc, 'TH', true)
    expect([p.title, p.i18n?.en?.title, p.sections[0].i18n?.en?.heading]).toEqual(['ตารางไซซ์', 'Size guide', 'Find your size'])
    const later = add(store(), ['returns']); later.extraLanguage = 'en'; fillExtra(later)
    expect(later.pages!.own![0].i18n?.en?.title).toBe('Returns')
  })
  it('follow a new template and keep every word', () => {
    const doc = add(store()), next = planTemplate(doc, 'loud-tee', false), words = (d: typeof doc) => d.pages!.own!.map((p) => [p.id, p.path, p.title, p.sections.map((s) => [s.id, s.props, s.items])])
    expect(words(next)).toEqual(words(doc))
    for (const s of next.pages!.own!.flatMap((p) => p.sections)) expect(s.variant).toBe(themeById('loud-tee').layouts[s.type])
    expect(parseDoc(next).success).toBe(true)
  })
})
