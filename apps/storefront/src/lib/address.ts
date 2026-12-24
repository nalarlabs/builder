// Where a request points: which store, and which page inside it.
import { codeFromPath, isPagePath, isSlug, type Locale } from '@store/schema'

/** base = what every link inside the store starts with ('' on a subdomain, '/s/<slug>' on a path). rest = the path after it. */
export interface Address { slug: string; rest: string; base: string }

const hostName = (h: string) => h.trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')

export function parseAddress(host: string, pathname: string, rootDomain?: string): Address | null {
  const root = rootDomain?.trim() ? hostName(rootDomain) : ''
  if (root) {
    const h = hostName(host)
    const slug = h.endsWith('.' + root) ? h.slice(0, -root.length - 1) : ''
    return isSlug(slug) ? { slug, rest: pathname || '/', base: '' } : null
  }
  const m = /^\/s\/([^/]+)(\/.*)?$/i.exec(pathname), slug = m?.[1].toLowerCase()
  return m && slug && isSlug(slug) ? { slug, rest: m[2] || '/', base: `/s/${slug}` } : null
}

export type Page =
  | { kind: 'home' }
  | { kind: 'products'; page: number }
  | { kind: 'product'; code: string; part: string }
  | { kind: 'own'; path: string }
  | { kind: 'robots' }
  | { kind: 'sitemap' }
  | { kind: 'notFound' }
export type Route = { locale: Locale; page: Page } | { redirect: string }

export const prefixFor = (locale: Locale, main: Locale) => (locale === main ? '' : `/${locale}`)
/** The path inside a store for one page. Home without a prefix is '/'. */
export function pagePath(page: { kind: 'home' } | { kind: 'products'; page?: number } | { kind: 'product'; path: string } | { kind: 'own'; path: string }, prefix = ''): string {
  if (page.kind === 'home') return prefix || '/'
  if (page.kind === 'product') return prefix + page.path
  if (page.kind === 'own') return `${prefix}/pages/${page.path}`
  return `${prefix}/products${page.page && page.page > 1 ? `?page=${page.page}` : ''}`
}

/** Reads the path inside a store. `redirect` is also inside the store (the caller puts `base` in front). */
export function parseRoute(rest: string, search: string, main: Locale, extra?: Locale): Route {
  const query = new URLSearchParams(search)
  let path = rest || '/'
  if (path === '/robots.txt') return { locale: main, page: { kind: 'robots' } }
  if (path === '/sitemap.xml') return { locale: main, page: { kind: 'sitemap' } }
  // '//other.site' must never come back out of a redirect
  if (path.includes('//')) return { locale: main, page: { kind: 'notFound' } }
  // one spelling per page: no trailing slash
  if (path.length > 1 && path.endsWith('/')) return { redirect: (path.replace(/\/+$/, '') || '/') + search }

  let locale = main
  const first = path.split('/')[1]
  if (first === main) return { redirect: (path.slice(main.length + 1) || '/') + search }
  if (extra && first === extra) { locale = extra; path = path.slice(extra.length + 1) || '/' }

  if (path === '/') return { locale, page: { kind: 'home' } }
  if (path === '/products') {
    const raw = query.get('page')
    if (raw === null) return { locale, page: { kind: 'products', page: 1 } }
    const n = /^[1-9]\d{0,4}$/.test(raw) ? Number(raw) : 1
    return n > 1 ? { locale, page: { kind: 'products', page: n } } : { redirect: pagePath({ kind: 'products' }, prefixFor(locale, main)) }
  }
  if (path !== path.toLowerCase()) return { redirect: rest.toLowerCase() + search } // typed with capitals
  const own = /^\/pages\/([^/]+)$/.exec(path)
  if (own && isPagePath(own[1])) return { locale, page: { kind: 'own', path: own[1] } }
  const m = /^\/p\/([^/]+)$/.exec(path)
  const code = m && codeFromPath(m[1])
  return { locale, page: m && code ? { kind: 'product', code, part: m[1] } : { kind: 'notFound' } }
}
