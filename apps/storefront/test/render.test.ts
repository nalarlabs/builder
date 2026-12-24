// A published snapshot drawn as buyers get it: nothing the seller keeps private may be in it.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { productPath } from '@store/schema'
import StorePage from '../src/components/StorePage'
import { viewFor, type Reader } from '../src/lib/view'
import { demoStores, publicCopy } from './demo-data'

const [shop] = demoStores()
shop.products.push({ ...shop.products[0], id: 'secret-product-id', code: 'hidden01', name: 'SECRET-HIDDEN-ITEM', hidden: true, i18n: undefined })
shop.products[1] = { ...shop.products[1], trackStock: true, variantStock: { '30 มล.': 987654, '50 มล.': 1 } }
for (const s of shop.doc.sections) if (s.hidden) s.props.heading = 'SECRET-HIDDEN-SECTION'
const page = (path: string, text: string, x = {}) => ({ id: 'pg-' + path, path, title: 'Guide ' + path, sections: [{ id: 's-' + path, type: 'image-with-text' as const, variant: 'image-left', scheme: 'scheme-1', props: { heading: 'Your size', text } }], ...x })
shop.doc.pages = { own: [page('size-guide', 'Chest 86 cm'), page('quiet', 'Only by link', { noMenu: true }), page('off', 'SECRET-HIDDEN-PAGE', { hidden: true }), page('later', '')] }
const store = publicCopy(shop)
const read: Reader = async () => ({ storeId: 'store-1', version: 7, publishedAt: '2026-12-23T00:00:00.000Z', store })
const get = (path: string, r: Reader = read) => viewFor({ url: new URL('http://localhost:4321' + path), mediaBase: 'http://localhost:3000/media', read: r, build: 'b' })

async function draw(path: string) {
  const v = await get(path)
  if (v.type !== 'page') throw new Error(`${path} gave ${v.type}`)
  return { v, html: renderToStaticMarkup(createElement(StorePage, { ctx: v.ctx, page: v.page })) + JSON.stringify(v.head) }
}

describe('pages of a published shop', () => {
  const rose = store.products[0]
  const paths = ['', '/products', '/en', '/pages/size-guide', '/en/pages/size-guide', `${productPath(rose)}`, '/nothing'].map((p) => '/s/sf-demo-th' + p)
  it('carry no private words', async () => {
    for (const path of paths) {
      const { html } = await draw(path)
      for (const word of ['SECRET-', 'hidden01', 'secret-product-id', '987654', 'trackStock', 'variantStock', 'hideWhenSoldOut', 'revision', 'Hint'])
        expect(html.includes(word), `${word} on ${path}`).toBe(false)
    }
  })
  it('say which page, language and version they are', async () => {
    const { v, html } = await draw('/s/sf-demo-th' + productPath(rose))
    expect(v.status).toBe(200)
    expect(v.etag).toBe(`W/"b-7-th-p${rose.code}"`)
    expect(v.head.canonical).toBe('http://localhost:4321/s/sf-demo-th' + productPath(rose))
    expect(v.head.alternates.map((a) => a.lang)).toEqual(['th', 'en', 'x-default'])
    expect(v.head.jsonLd).toMatchObject({ '@type': 'Product', offers: { price: 290, priceCurrency: 'THB' } })
    expect(html).toContain(rose.name)
  })
  it('send a wrong product name to the right one and say 404 for the rest', async () => {
    expect(await get(`/s/sf-demo-th/p/wrong-${rose.code}`)).toEqual({ type: 'redirect', location: '/s/sf-demo-th' + productPath(rose) })
    expect(await get('/s/sf-demo-th/th')).toEqual({ type: 'redirect', location: '/s/sf-demo-th' })
    expect((await draw('/s/sf-demo-th/p/x-hidden01')).v.status).toBe(404)
    expect((await draw('/s/sf-demo-th/products?page=9')).v.status).toBe(404)
  })
  it('tell nothing about a shop that is not open', async () => {
    const closed: Reader = async () => 'unpublished'
    expect(await get('/s/sf-demo-th/p/a-dmth0001', closed)).toEqual({ type: 'plain', status: 200, kind: 'soon' })
    expect(await get('/s/sf-demo-th', async () => null)).toEqual({ type: 'plain', status: 404, kind: 'noStore' })
  })
})

describe('a page the seller added', () => {
  const at = '/s/sf-demo-th/pages/'
  it('has the same top and bottom, its name as the heading, and its own words', async () => {
    const { v, html } = await draw(at + 'size-guide')
    expect(v.type === 'page' && v.status).toBe(200)
    expect(html.match(/<h1/g)).toHaveLength(1)
    for (const x of ['Guide size-guide</h1>', 'Chest 86 cm', 'sf-hdr', 'sf-footer', '| ' + store.name]) expect(html).toContain(x)
  })
  it('is in the menu of every page, unless the seller took it out', async () => {
    const { html } = await draw('/s/sf-demo-th/products')
    expect(html).toContain('href="/s/sf-demo-th/pages/size-guide"')
    expect(html).not.toContain('pages/quiet')
    expect((await draw(at + 'quiet')).html).toContain('Only by link')
  })
  it('is not there while hidden or empty', async () => {
    for (const p of ['off', 'later', 'never']) { const { v } = await draw(at + p); expect(v.type === 'page' && v.status, p).toBe(404) }
  })
})

