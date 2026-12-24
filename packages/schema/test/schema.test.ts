import { describe, expect, it } from 'vitest'
import {
  allSections, buildPublicStore, chatUrl, codeFromPath, imageKeys, isPagePath, pageSections, pageSlug, formatRich, fromPrice, isSlug, isVisible, localizeStore, money, normalizeHandle, parseDoc, parsePrice, parseRich,
  plainText, productPath, productSchema, soldOutState, storeSlug, variantKeys, widthsFor, type OwnPage, type OwnerProduct, type StoreDoc,
} from '../src'

const U = (n: number) => `0f8fad5b-d9cb-469f-a165-70867728950${n}`
const product = (o: Partial<OwnerProduct> = {}): OwnerProduct => ({ id: U(1), code: 'abcd1234', name: 'Soap', description: '', price: 9000, photos: [], hidden: false, hideWhenSoldOut: false, trackStock: false, revision: 1, ...o })
const doc = (): StoreDoc => ({
  name: 'Rin', themeId: 'soft-glow-beauty', language: 'th', extraLanguage: 'en', category: 'beauty', sections: [
    { id: 'h', type: 'header', variant: 'logo-left', scheme: 'scheme-1', props: { menu: ['สินค้า'] }, i18n: { en: { menu: ['Shop'] } } },
    { id: 'a', type: 'hero', variant: 'half', scheme: 'scheme-1', props: { heading: 'สวัสดี', text: '', textHint: 'SECRET-HINT', productId: U(2) }, i18n: { en: { heading: 'Hello' }, id: { heading: 'SECRET-OLD-LANGUAGE' } } },
    { id: 'b', type: 'faq', variant: 'accordion', scheme: 'scheme-1', hidden: true, optional: true, props: { heading: 'SECRET-HIDDEN' }, items: [{ id: 'q', type: 'question', props: { q: 'SECRET-Q', a: '' } }] },
    { id: 'f', type: 'footer', variant: 'columns', scheme: 'scheme-1', props: { about: 'x' } },
  ],
})

describe('money', () => {
  it('shows baht and rupiah the way sellers write them', () => {
    expect([money(129000, 'THB'), money(129050, 'THB'), money(129000, 'IDR')]).toEqual(['฿1,290', '฿1,290.50', 'Rp129.000'])
  })
  it('reads what a seller types', () => {
    expect(['1,290', '฿1290.5', '99.999', 'abc', '0', '-5', ''].map((x) => parsePrice(x, 'THB'))).toEqual([129000, 129050, null, null, null, null, null])
    expect(['15rb', '1,5jt', '45.000,-', '12,5 ribu'].map((x) => parsePrice(x, 'IDR'))).toEqual([15000, 1500000, 45000, 12500])
    expect(['129.000', 'Rp 129000', '1,290,000', '12.5', '0'].map((x) => parsePrice(x, 'IDR'))).toEqual([129000, 129000, 1290000, null, null])
  })
})

describe('products', () => {
  const options = [{ name: 'Color', values: ['Red', 'Blue'] }, { name: 'Size', values: ['S', 'M'] }]
  it('options, prices and stock', () => {
    expect(variantKeys(options)).toEqual(['Red / S', 'Red / M', 'Blue / S', 'Blue / M'])
    expect(fromPrice({ price: 100, options, variantPrices: { 'Red / S': 80 } })).toBe(80)
    expect(fromPrice({ price: 100, options })).toBeNull()
    expect(soldOutState({ trackStock: true, options, variantStock: { 'Red / S': 0, 'Red / M': 1, 'Blue / S': 0 } })).toEqual({ soldOut: false, variants: ['Red / S', 'Blue / S', 'Blue / M'] })
    expect(isVisible(product({ trackStock: true, stock: 0, hideWhenSoldOut: true }))).toBe(false)
    expect(isVisible(product({ trackStock: true, stock: 0 }))).toBe(true)
  })
  it('the server refuses wrong data', () => {
    const ok = { name: 'Soap', price: 9000 }
    expect(productSchema.safeParse(ok).success).toBe(true)
    for (const bad of [{ ...ok, name: ' ' }, { ...ok, price: 0 }, { ...ok, price: 1.5 }, { ...ok, photos: ['https://evil.example/x.png'] }, { ...ok, photos: Array(10).fill(0).map((_, i) => `own:0f8fad5b-d9cb-469f-a165-7086772895${10 + i}:9x9`) },
      { ...ok, options: [{ name: 'S', values: ['a', 'a'] }] }, { ...ok, variantPrices: { nope: 5 } }, { ...ok, trackStock: true }, { ...ok, storeId: 'x' }, { ...ok, options: [{ name: 'S', values: ['a / b'] }] }])
      expect(productSchema.safeParse(bad).success, JSON.stringify(bad)).toBe(false)
  })
})

describe('addresses', () => {
  it('store address', () => {
    expect(storeSlug('Toko Melati')).toBe('toko-melati')
    expect(storeSlug('ร้านมะลิ')).toMatch(/^shop-[a-z0-9]{4}$/)
    expect(storeSlug('admin')).toMatch(/^shop-/)
    expect(['toko-melati', 'ab', '-abc', 'a--b', 'www', 'Abc', 'a.b'].map(isSlug)).toEqual([true, false, false, false, false, false, false])
  })
  it('product address keeps working when the name changes', () => {
    expect(productPath({ name: 'Rose toner!', code: 'k3j9x2ab' })).toBe('/p/rose-toner-k3j9x2ab')
    expect(productPath({ name: 'โทนเนอร์', code: 'k3j9x2ab' })).toBe('/p/k3j9x2ab')
    expect([codeFromPath('rose-toner-k3j9x2ab'), codeFromPath('k3j9x2ab'), codeFromPath('x')]).toEqual(['k3j9x2ab', 'k3j9x2ab', null])
  })
  it('photo sizes', () => expect([widthsFor(200), widthsFor(1080), widthsFor(2048)]).toEqual([[320], [320, 640, 1080], [320, 640, 1080, 1600]]))
})

describe('chat', () => {
  it('cleans what the seller typed', () => {
    expect(['@Rin.Shop', 'rin_shop', 'x', 'a b'].map((x) => normalizeHandle('TH', x))).toEqual(['@rin.shop', 'rin_shop', null, null])
    expect(['0812-3456-7890', '+62 812 3456 7890', '81234567890', '123', 'abc'].map((x) => normalizeHandle('ID', x))).toEqual(['+6281234567890', '+6281234567890', '+6281234567890', null, null])
  })
  it('opens the right app with the message', () => {
    expect(chatUrl({ app: 'whatsapp', handle: '+628123456789' }, 'Halo & hai')).toBe('https://wa.me/628123456789?text=Halo%20%26%20hai')
    expect(chatUrl({ app: 'line', handle: '@rin' }, 'hi')).toBe('https://line.me/R/oaMessage/%40rin/?hi')
    expect(chatUrl({ app: 'line', handle: 'rin' }, 'hi')).toBe('https://line.me/ti/p/~rin')
  })
})

describe('bold and links', () => {
  it('reads, writes and never makes an unsafe link', () => {
    const src = 'Hi **there**\n[shop](https://example.com/a) 5 \\* 3'
    expect(parseRich(src)[0]).toEqual([{ text: 'Hi ' }, { text: 'there', bold: true }])
    expect(plainText(src)).toBe('Hi there\nshop 5 * 3')
    expect(formatRich(parseRich(src))).toBe(src)
    for (const bad of ['[x](javascript:alert(1))', '[x](data:text/html,1)', '[x](//evil)']) expect(parseRich(bad).flat().some((r) => r.href), bad).toBe(false)
    expect(plainText('a ** b')).toBe('a ** b')
  })
})

describe('documents', () => {
  it('accepts a good one and refuses unknown parts', () => {
    expect(parseDoc(doc()).success).toBe(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- broken on purpose
    const bad: ((d: any) => void)[] = [
      (d) => { d.sections[1].props.image = 'https://evil.example/x.png' }, (d) => { d.sections[1].props.onload = 'x' }, (d) => { d.sections.pop() },
      (d) => { d.sections[1].id = 'h' }, (d) => { d.sections[1].variant = 'nope' }, (d) => { d.secret = 1 }, (d) => { d.extraLanguage = 'th' }, (d) => { d.sections[1].props.heading = 'x'.repeat(500) }, (d) => { d.name = '' },
    ]
    const tabbed = doc(); tabbed.sections[1].props.heading = '•\tGlow\r\nmore'
    const ok = parseDoc(tabbed)
    expect(ok.success && ok.data.sections[1].props.heading).toBe('• Glow\nmore') // pasted from Word
    for (const b of bad) { const d = doc(); b(d); expect(parseDoc(d).success, b.toString()).toBe(false) }
  })
})

describe('the public copy', () => {
  const pub = buildPublicStore({ country: 'TH', chatHandle: '@rin', doc: doc(), products: [
    product({ trackStock: true, stock: 7341, i18n: { en: { name: 'Soap EN' }, id: { name: 'SECRET-OLD-LANGUAGE' } } }),
    product({ id: U(2), code: 'zzzz9999', name: 'SECRET-PRODUCT', hidden: true }),
  ] })
  const text = JSON.stringify(pub)
  it('holds nothing private', () => {
    expect(text).not.toMatch(/SECRET|7341|hideWhenSoldOut|trackStock|revision|optional|auto|"hidden"|Hint/)
    expect(text).not.toContain(U(2))
  })
  it('shows the extra language, with the main one where a word is missing', () => {
    const en = localizeStore(pub, 'en')
    expect([en.doc.sections[0].props.menu, en.doc.sections[1].props.heading, en.products[0].name, en.doc.sections[2].props.about]).toEqual([['Shop'], 'Hello', 'Soap EN', 'x'])
    expect(localizeStore(pub, 'th')).toBe(pub)
  })
})

describe('pages the seller adds', () => {
  const PHOTO = `own:${U(5)}:800x600`
  const page = (id: string, x: Partial<OwnPage> = {}, props: OwnPage['sections'][number]['props'] = { heading: 'h', text: 'words' }): OwnPage => ({ id, path: id, title: 'หน้า ' + id, sections: [{ id: 's-' + id, type: 'image-with-text', variant: 'image-left', scheme: 'scheme-1', props }], ...x })
  const withPages = (...own: OwnPage[]): StoreDoc => ({ ...doc(), pages: { own } })
  it('are checked like the rest', () => {
    expect(parseDoc(withPages(page('p1'), page('p2'))).success).toBe(true)
    const bad: [string, StoreDoc][] = [
      ['two with one address', withPages(page('p1'), page('p2', { path: 'p1' }))],
      ['no name', withPages(page('p1', { title: '  ' }))],
      ['a strange address', withPages(page('p1', { path: '../x' }))],
      ['an id of a built-in page', withPages(page('home'))],
      ['a section id used at home', withPages(page('p1', { sections: [{ ...page('p1').sections[0], id: 'a' }] }))],
      ['its own footer', withPages(page('p1', { sections: [{ ...doc().sections[3], id: 'f2' }] }))],
      ['too many', withPages(...Array.from({ length: 21 }, (_, i) => page('p' + i)))],
    ]
    for (const [why, d] of bad) expect(parseDoc(d).success, why).toBe(false)
  })
  it('stay private while hidden or empty, and never show a hint', () => {
    const d = withPages(page('p1', { i18n: { en: { title: 'One' }, id: { title: 'SECRET-LANGUAGE' } } }), page('p2', { hidden: true, title: 'SECRET-PAGE' }), page('p3', { title: 'SECRET-EMPTY' }, { heading: 'x', text: '', textHint: 'SECRET-HINT' }))
    const s = buildPublicStore({ country: 'TH', doc: d, products: [] })
    expect(JSON.stringify(s)).not.toContain('SECRET')
    expect(s.doc.pages?.own?.map((p) => p.path)).toEqual(['p1'])
    expect(localizeStore(s, 'en').doc.pages?.own?.[0].title).toBe('One')
  })
  it('are left out of a store that has none', () => expect(buildPublicStore({ country: 'TH', doc: doc(), products: [] }).doc.pages).toBeUndefined())
  it('count when photos are checked and drawn', () => {
    const d = withPages(page('p1', {}, { image: PHOTO }))
    expect(imageKeys(d)).toContain(PHOTO)
    expect(pageSections(d, d.pages!.own![0]).map((s) => s.type)).toEqual(['header', 'image-with-text', 'footer'])
    expect(allSections(d)).toHaveLength(5)
  })
  it('get an address from their name', () => {
    expect([pageSlug('Size guide!', []), pageSlug('Size guide', ['size-guide']), pageSlug('ตารางไซซ์', [], 'size-guide')]).toEqual(['size-guide', 'size-guide-2', 'size-guide'])
    expect([isPagePath('a-b-2'), isPagePath('A'), isPagePath('a--b'), isPagePath('')]).toEqual([true, false, false, false])
  })
})
