import { describe, expect, it } from 'vitest'
import { parseAddress, parseRoute, pagePath } from '../src/lib/address'

describe('store on a path', () => {
  it('reads the shop and the rest', () => {
    expect(parseAddress('localhost:4321', '/s/my-shop')).toEqual({ slug: 'my-shop', rest: '/', base: '/s/my-shop' })
    expect(parseAddress('localhost:4321', '/s/my-shop/en/p/x-abcd1234')).toEqual({ slug: 'my-shop', rest: '/en/p/x-abcd1234', base: '/s/my-shop' })
  })
  it('knows a shop typed with capitals', () => {
    expect(parseAddress('localhost', '/S/My-Shop')).toEqual({ slug: 'my-shop', rest: '/', base: '/s/my-shop' })
    expect(parseRoute('/Products', '', 'th')).toEqual({ redirect: '/products' })
    expect(parseRoute('/en/P/Soap-abcd1234', '', 'th', 'en')).toEqual({ redirect: '/en/p/soap-abcd1234' })
  })
  it('refuses everything else', () => {
    for (const p of ['/', '/s', '/s/', '/s//x', '/s/../etc', '/s/%2e%2e', '/s/a', '/s/a--b', '/s/admin', '/shop/my-shop'])
      expect(parseAddress('localhost', p), p).toBeNull()
  })
})
describe('store on a subdomain', () => {
  const root = 'stores.example'
  it('reads the shop from the host', () => {
    expect(parseAddress('My-Shop.stores.example:443', '/products', root)).toEqual({ slug: 'my-shop', rest: '/products', base: '' })
    expect(parseAddress('my-shop.stores.example.', '/', root)?.slug).toBe('my-shop')
  })
  it('refuses other hosts and the path form', () => {
    for (const h of ['stores.example', 'a.b.stores.example', 'my-shopstores.example', 'my-shop.stores.example.evil.test', 'www.stores.example', ''])
      expect(parseAddress(h, '/', root), h).toBeNull()
    expect(parseAddress('other.test', '/s/my-shop', root)).toBeNull()
  })
})
describe('pages and languages', () => {
  const r = (rest: string, search = '') => parseRoute(rest, search, 'th', 'en')
  it('knows the pages in both languages', () => {
    expect(r('/')).toEqual({ locale: 'th', page: { kind: 'home' } })
    expect(r('/en')).toEqual({ locale: 'en', page: { kind: 'home' } })
    expect(r('/products', '?page=2')).toEqual({ locale: 'th', page: { kind: 'products', page: 2 } })
    expect(r('/en/p/rose-toner-abcd1234')).toEqual({ locale: 'en', page: { kind: 'product', code: 'abcd1234', part: 'rose-toner-abcd1234' } })
    expect(r('/en/pages/size-guide')).toEqual({ locale: 'en', page: { kind: 'own', path: 'size-guide' } })
    expect(pagePath({ kind: 'own', path: 'size-guide' }, '/en')).toBe('/en/pages/size-guide')
    expect(r('/robots.txt')).toMatchObject({ page: { kind: 'robots' } })
  })
  it('keeps one spelling per page', () => {
    expect(r('/th')).toEqual({ redirect: '/' })
    expect(r('/th/products', '?page=2')).toEqual({ redirect: '/products?page=2' })
    expect(r('/products/')).toEqual({ redirect: '/products' })
    expect(r('/products', '?page=1')).toEqual({ redirect: '/products' })
    expect(r('/en/products', '?page=abc')).toEqual({ redirect: '/en/products' })
  })
  it('does not find the rest', () => {
    for (const p of ['/nothing', '/p/short', '/p/a/b', '/id', '/en/en', '/english'])
      expect(r(p), p).toMatchObject({ page: { kind: 'notFound' } })
    expect(parseRoute('/en', '', 'th')).toMatchObject({ locale: 'th', page: { kind: 'notFound' } })
  })
  it('never redirects off the site', () => {
    for (const p of ['//evil.test/', '/th//evil.test', '//evil.test//']) {
      const out = r(p)
      if ('redirect' in out) expect(out.redirect.startsWith('//'), p).toBe(false)
    }
  })
  it('writes paths', () => {
    expect(pagePath({ kind: 'home' })).toBe('/')
    expect(pagePath({ kind: 'products', page: 3 }, '/en')).toBe('/en/products?page=3')
  })
})
