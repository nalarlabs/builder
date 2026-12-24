import { describe, expect, it } from 'vitest'
import { LAYOUTS, SECTION_SPEC, SECTION_TYPES, isTextKind, type Country, type Locale, type SectionType } from '@store/schema'
import { CATEGORY_THEME, THEMES, generateStore, type Category } from '@store/templates'
import { HomePage, MessagePage, PRODUCTS_PER_PAGE, ProductPage, ProductsPage, SectionView } from '../src'
import { CHAT, count, ctx, docOf, draw, live, nesting, product, products, section } from './helpers'

const textFields = (fields: { key: string; kind: Parameters<typeof isTextKind>[0] }[]) => fields.filter((f) => isTextKind(f.kind)).map((f) => f.key)

describe('the editor can reach every text', () => {
  for (const type of SECTION_TYPES) for (const layout of LAYOUTS[type]) {
    it(`${type} / ${layout}`, () => {
      const spec = SECTION_SPEC[type]
      for (const filled of [false, true]) {
        const fill = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, filled ? `words ${k}` : '']))
        const items = spec.item && [{ id: 'it1', type: spec.item.type, props: fill(textFields(spec.item.fields)) }]
        const s = section(type, layout, fill(textFields(spec.fields)), items)
        for (const chat of [CHAT.TH, null]) for (const list of [products(3), []]) {
          const html = draw(ctx(docOf([s]), { mode: 'edit', chat, products: list }), <SectionView section={s} />)
          for (const k of textFields(spec.fields)) expect(html, k).toContain(`data-field="${k}"`)
          for (const k of textFields(spec.item?.fields ?? [])) expect(html, k).toMatch(new RegExp(`data-field="${k}" data-item-id="it1"`))
          expect(html).toContain(`data-section-id="s-${type}"`)
          expect(nesting(html, 'a')).toBeLessThanOrEqual(1)
          expect(nesting(html, 'p')).toBeLessThanOrEqual(1)
        }
      }
    })
  }
  it('keeps FAQ answers open and marks menu, name and pictures', () => {
    const faq = section('faq', 'accordion', { heading: 'Q' }, [{ id: 'q1', type: 'question', props: { q: 'Why?', a: 'So.' } }])
    const hero = section('hero', 'half', { heading: 'Hi', image: 'hero-beauty' })
    const head = section('header', 'logo-left', { menu: ['Shop'] })
    const doc = docOf([head, hero, section('product-grid'), faq])
    const edit = draw(ctx(doc, { mode: 'edit' }), <HomePage />)
    expect(edit).not.toContain('<details class="sf-qa"')
    expect(edit).toContain('class="sf-nav-link"')
    expect(edit).toContain('data-store-name')
    expect(edit).toContain('data-img-field="image"')
    const out = draw(ctx(doc), <HomePage />)
    expect(out).toContain('<details class="sf-qa"')
    expect(out).not.toMatch(/data-img-field|data-item-id|data-section-id/)
  })
})

const PAY = /\b(pay|paid|payment|cart|checkout|buy now|add to|cod|bayar|pembayaran|keranjang)\b|ชำระ|จ่ายเงิน|ตะกร้า|โอนเงิน|เก็บเงิน|พร้อมเพย์/i
/** What a buyer reads or hears. */
const words = (html: string) => [html.replace(/<[^>]*>/g, ' '), ...[...html.matchAll(/(?:aria-label|title|alt|data-text|data-copy)="([^"]*)"/g)].map((m) => m[1])].join(' ')

function clean(html: string, at: string) {
  expect(html, at).not.toMatch(/data-field|data-hint|data-section-id|data-item-id|data-img-field|sf-hint|sf-unwritten/)
  expect(count(html, /<button(?![^>]*data-gal)/g), at).toBe(0)
  expect(words(html).match(PAY)?.[0], at).toBeUndefined()
  expect(nesting(html, 'a'), at).toBeLessThanOrEqual(1)
  expect(nesting(html, 'p'), at).toBeLessThanOrEqual(1)
  expect(count(html, /<h1[\s>]/g), at).toBe(1)
  expect(count(html, /<main[\s>]/g), at).toBe(1)
}

describe('live stores from all templates', () => {
  const cats = Object.keys(CATEGORY_THEME) as Category[]
  for (const [i, theme] of THEMES.entries()) {
    it(theme.id, () => {
      for (const country of ['TH', 'ID'] as Country[]) {
        const language: Locale = i % 3 === 0 ? 'en' : country === 'TH' ? 'th' : 'id'
        const doc = live(generateStore({ storeName: 'Baan Shop', category: cats[i % cats.length], country, language, hasChat: true, themeId: theme.id }))
        const c = ctx(doc, { country, products: [product(1, { options: [{ name: 'Size', values: ['S', 'M'] }], photos: ['beauty-1', 'beauty-2'] }), product(2), product(3)], languages: [{ locale: language === 'en' ? 'th' : 'en', href: '/x' }] })
        const hints = doc.sections.flatMap((s) => Object.entries(s.props).filter(([k]) => k.endsWith('Hint')))
        expect(hints).toEqual([])
        clean(draw(c, <HomePage />), `${country} home`)
        clean(draw(c, <ProductsPage page={1} />), `${country} products`)
        clean(draw(c, <ProductPage product={c.products[0]} />), `${country} product`)
        clean(draw(c, <MessagePage title="Hello" home />), `${country} message`)
        // the draft, hints and all, shows none of them to a preview either
        const draft = generateStore({ storeName: 'Baan Shop', category: 'beauty', country, language, themeId: theme.id })
        const preview = draw(ctx(draft, { mode: 'preview', country }), <HomePage />)
        expect(preview).not.toMatch(/data-hint|data-field|sf-hint/)
      }
    })
  }
})

describe('unsafe text', () => {
  it('comes out as text', () => {
    const bad = '"><img src=x onerror=alert(1)><script>alert(2)</script> [click](javascript:alert(3))'
    const sections = SECTION_TYPES.map((t: SectionType) => {
      const spec = SECTION_SPEC[t]
      const fill = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, bad]))
      return section(t, LAYOUTS[t][0], { ...fill(textFields(spec.fields)), ...(t === 'header' ? { menu: [bad] } : {}) }, spec.item && [{ id: `i-${t}`, type: spec.item.type, props: fill(textFields(spec.item.fields)) }])
    })
    const p = product(1, { name: bad, description: bad, options: [{ name: bad, values: [bad, '</script>'] }] })
    const c = ctx({ ...docOf(sections), name: bad }, { products: [p] })
    for (const html of [draw(c, <HomePage />), draw(c, <ProductPage product={p} />), draw(c, <MessagePage title={bad} text={bad} />)]) {
      expect(html).not.toMatch(/<img src=x|<script>alert|href="javascript:/)
      expect(count(html, /<\/script>/g)).toBe(count(html, /<script /g))
    }
  })
})

describe('chat and products', () => {
  const p = product(1, { options: [{ name: 'Size', values: ['S', 'M'] }, { name: 'Colour', values: ['Red / dark', 'Blue'] }], variantPrices: { 'S / Blue': 15000 }, soldOutVariants: ['S / Red / dark'] })
  const doc = docOf([section('header', 'logo-left', { menu: [] }), section('product-grid'), section('footer')])
  const variants = (html: string) => JSON.parse(/data-variants="">(.*?)<\/script>/s.exec(html)![1])

  it('puts name, option and link in the message', () => {
    const html = draw(ctx(doc, { products: [p] }), <ProductPage product={p} />)
    const data = variants(html)
    expect(data['S / Blue']).toEqual({ price: '฿150', msg: 'Hi! I am asking about Item 1 (S / Blue)\nhttps://baan.example/p/item-1-code0001' })
    expect(data['S / Red / dark'].out).toBe(true)
    // starts on the first option that can still be bought
    expect(html).toMatch(/checked="" value="Blue"/)
    expect(html).toContain('data-chat-base="https://line.me/R/oaMessage/%40baanshop/?"')
    expect(html).toContain(`href="https://line.me/R/oaMessage/%40baanshop/?${encodeURIComponent(data['S / Blue'].msg)}"`)
    expect(html).toContain('target="_blank" rel="noopener"')
  })
  it('gives a personal LINE ID the message to copy', () => {
    const html = draw(ctx(doc, { chat: { app: 'line', handle: 'ploy.shop' } }), <ProductPage product={product(1)} />)
    expect(html).toContain('href="https://line.me/ti/p/~ploy.shop"')
    expect(html).toContain('data-copy="Hi! I am asking about Item 1\n')
    expect(html).toContain('aria-live="polite"')
    expect(html).not.toContain('data-chat-base')
  })
  it('uses WhatsApp in Indonesia', () => {
    const html = draw(ctx(doc, { country: 'ID' }), <ProductPage product={product(1)} />)
    expect(html).toContain('https://wa.me/628123456789?text=')
    expect(html).toContain('Rp12.000')
  })
  it('says sold out and offers no button', () => {
    const gone = product(1, { soldOut: true })
    const html = draw(ctx(doc, { products: [gone] }), <ProductPage product={gone} />)
    expect(html).toContain('Sold out')
    expect(html).not.toContain('data-buy=""')
  })
  it('shows buyers no chat button without a handle, and the seller why', () => {
    const all = docOf([section('header'), section('hero', 'half', { heading: 'Hi', button2Label: 'Chat' }), section('chat-order-banner', 'floating-button', { heading: 'h' }), section('footer')])
    const c = ctx(all, { chat: null })
    for (const html of [draw(c, <HomePage />), draw(c, <ProductPage product={product(1)} />)]) expect(html).not.toMatch(/wa\.me|line\.me|data-chat|Order via/)
    expect(draw(ctx(all, { chat: null, mode: 'edit' }), <HomePage />)).toContain('Add your LINE ID')
  })
  it('draws the floating button on the home page only', () => {
    const c = ctx(docOf([section('chat-order-banner', 'floating-button', { heading: 'h' })]))
    expect(draw(c, <HomePage />)).toContain('sf-fab-wrap')
    expect(draw(c, <ProductsPage page={1} />)).not.toContain('sf-fab-wrap')
  })
  it('copes with no products and with one', () => {
    const none = draw(ctx(doc, { products: [] }), <HomePage />)
    expect(none).toContain('New products coming soon')
    expect(none).not.toContain('See all products')
    expect(draw(ctx(doc, { products: [] }), <ProductsPage page={1} />)).toContain('New products coming soon')
    const one = draw(ctx(doc, { products: products(1) }), <HomePage />)
    expect(count(one, /<article/g)).toBe(1)
    expect(one).toContain('g-few')
    expect(draw(ctx(doc, { products: products(1) }), <ProductPage product={product(1)} />)).not.toContain('sf-related')
  })
  it('pages through 100 products', () => {
    const c = ctx(doc, { products: products(100) })
    const home = draw(c, <HomePage />)
    expect(count(home, /<article/g)).toBe(8)
    expect(home).toContain('href="/products"')
    const first = draw(c, <ProductsPage page={1} />), last = draw(c, <ProductsPage page={99} />)
    expect(count(first, /<article/g)).toBe(PRODUCTS_PER_PAGE)
    expect(first).toContain('rel="next" href="/products?page=2"')
    expect(first).not.toContain('rel="prev"')
    expect(count(last, /<article/g)).toBe(4)
    expect(last).toContain('rel="prev" href="/products?page=4"')
    expect(last).not.toContain('rel="next"')
  })
  it('serves own photos in several sizes, the first hero picture first', () => {
    const own = 'own:0f8fad5b-d9cb-469f-a165-70867728950e:900x1600'
    const html = draw(ctx(docOf([section('hero', 'cover', { heading: 'Hi', image: own })])), <HomePage />)
    expect(html).toContain('tall')
    expect(html).toMatch(/srcSet="\/media\/0f8fad5b\/320.webp 320w, \/media\/0f8fad5b\/640.webp 640w, \/media\/0f8fad5b\/1080.webp 1080w"/i)
    expect(html).toMatch(/width="900" height="1600"/)
    expect(html).toMatch(/fetchpriority="high"/i)
  })
  it('hides by CSS, never by leaving out', () => {
    const s = { ...section('faq', 'accordion', { heading: 'Q' }, [{ id: 'q', type: 'question', props: { q: 'a', a: 'b' } }]), hiddenOn: { phone: true } }
    expect(draw(ctx(docOf([s])), <HomePage />)).toContain('data-off="phone"')
    expect(draw(ctx(docOf([{ ...s, hidden: true }])), <HomePage />)).not.toContain('sf-faq')
    expect(draw(ctx(docOf([{ ...s, hidden: true }]), { mode: 'edit' }), <HomePage />)).toContain('data-hidden="true"')
  })
})

describe('an empty text in the editor', () => {
  it('has nothing inside, so its hint shows: short and long texts', () => {
    const html = draw(ctx(docOf([section('faq', 'accordion', { heading: '', headingHint: 'Heading' }, [{ id: 'q1', type: 'question', props: { q: 'Why?', a: '', aHint: 'Write your answer' } }])]), { mode: 'edit' }), <HomePage />)
    for (const hint of ['Heading', 'Write your answer']) expect(html).toMatch(new RegExp(`data-hint="${hint}"></`))
  })
})
