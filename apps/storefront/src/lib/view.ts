// From a web address to what must be sent back. No Astro or Workers here, so it can be tested on its own.
import { codeFromPath, localizeStore, ownPages, productPath, type Locale, type OwnPage, type Product } from '@store/schema'
import type { LiveStore } from '@store/db/reader'
import { PRODUCTS_PER_PAGE, type StoreCtx, type StoreLink } from '@store/sections'
import { paletteTheme } from '@store/templates'
import { pagePath, parseAddress, parseRoute, prefixFor, type Page } from './address'
import { fontsFor } from './fonts'
import { imageFor } from './images'
import { favicon, jsonLd, metaFor, type MetaPage } from './meta'
import { WORDS } from './words'

export type Reader = (slug: string) => Promise<LiveStore | 'unpublished' | null>
export interface Input { url: URL; rootDomain?: string; mediaBase: string; read: Reader; build: string }

export type StorePageData = { kind: 'home' } | { kind: 'products'; page: number } | { kind: 'product'; product: Product } | { kind: 'own'; page: OwnPage } | { kind: 'message'; title: string; text: string }
export interface Head {
  lang: Locale; title: string; description: string; themeColor: string; favicon: string; fontCss: string; fontPreload?: string
  noindex: boolean; canonical?: string; alternates: { lang: string; href: string }[]
  og: [property: string, content: string][]; twitterCard: 'summary' | 'summary_large_image'; jsonLd: Record<string, unknown> | null
}
export type View =
  | { type: 'redirect'; location: string }
  | { type: 'plain'; status: 200 | 404; kind: 'noStore' | 'soon' }
  | { type: 'text'; status: 200 | 404; contentType: string; body: string }
  | { type: 'page'; status: 200 | 404; etag?: string; ctx: StoreCtx; page: StorePageData; head: Head }

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', th: 'th_TH', id: 'id_ID' }
const text = (body: string, contentType = 'text/plain', status: 200 | 404 = 200): View => ({ type: 'text', status, body, contentType: `${contentType}; charset=utf-8` })
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export async function viewFor({ url, rootDomain, mediaBase, read, build }: Input): Promise<View> {
  const address = parseAddress(url.host, url.pathname, rootDomain)
  if (!address) return { type: 'plain', status: 404, kind: 'noStore' }
  const { slug, rest, base } = address
  // '/s/shop/' is '/s/shop'
  if (base && url.pathname === base + '/') return { type: 'redirect', location: base + url.search }
  // '/s/Shop' typed with a capital is still the shop
  if (base && !url.pathname.startsWith(base)) return { type: 'redirect', location: base + (rest === '/' ? '' : rest) + url.search }
  const live = await read(slug)
  if (live === null) return { type: 'plain', status: 404, kind: 'noStore' }
  if (live === 'unpublished') {
    if (rest === '/robots.txt') return text('User-agent: *\nDisallow: /\n')
    if (rest === '/sitemap.xml') return text('Not found\n', 'text/plain', 404)
    return { type: 'plain', status: 200, kind: 'soon' }
  }

  const main = live.store.language, extra = live.store.extraLanguage
  const route = parseRoute(rest, url.search, main, extra)
  // '/s/shop' rather than '/s/shop/'
  const inStore = (path: string) => (base ? base + (path === '/' ? '' : path.startsWith('/?') ? path.slice(1) : path) : path)
  if ('redirect' in route) return { type: 'redirect', location: inStore(route.redirect) }
  const { locale } = route
  let page: Page = route.page

  const inLocale = (l: Locale) => localizeStore(live.store, l)
  const linkPath = (to: StoreLink, l: Locale): string => {
    const prefix = prefixFor(l, main)
    if (to.to === 'anchor') return inStore(prefix || '/') + '#' + to.id
    if (to.to === 'product') return inStore(prefix + productPath(to.product))
    if (to.to === 'page') return inStore(pagePath({ kind: 'own', path: to.page.path }, prefix))
    return inStore(pagePath(to.to === 'home' ? { kind: 'home' } : { kind: 'products', page: to.page }, prefix))
  }
  const absolute = (path: string) => (/^https?:/.test(path) ? path : url.origin + path)

  if (page.kind === 'robots') return text(`User-agent: *\nAllow: /\nSitemap: ${absolute(inStore('/sitemap.xml'))}\n`)
  if (page.kind === 'sitemap') {
    const urls = (extra ? [main, extra] : [main]).flatMap((l) => [linkPath({ to: 'home' }, l), linkPath({ to: 'products' }, l), ...ownPages(live.store.doc).map((p) => linkPath({ to: 'page', page: p }, l)), ...inLocale(l).products.map((product) => linkPath({ to: 'product', product }, l))])
    return text(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${xml(absolute(u))}</loc><lastmod>${live.publishedAt.slice(0, 10)}</lastmod></url>`).join('\n')}\n</urlset>\n`, 'application/xml')
  }

  const store = inLocale(locale)
  let product: Product | undefined
  if (page.kind === 'product') {
    const code = page.code
    product = store.products.find((p) => p.code === code)
    if (!product) page = { kind: 'notFound' }
    else if (`/p/${page.part}` !== productPath(product) && codeFromPath(page.part) === code) return { type: 'redirect', location: linkPath({ to: 'product', product }, locale) + url.search }
  }
  const wanted = page.kind === 'own' ? page.path : undefined, own = ownPages(store.doc).find((p) => p.path === wanted)
  if (page.kind === 'own' && !own) page = { kind: 'notFound' }
  if (page.kind === 'products' && page.page > Math.max(1, Math.ceil(store.products.length / PRODUCTS_PER_PAGE))) page = { kind: 'notFound' }

  // The same page in another language. A missing page sends people to that language's home.
  const sameIn = (l: Locale): string => {
    if (page.kind === 'product') return linkPath({ to: 'product', product: inLocale(l).products.find((p) => p.id === product!.id)! }, l)
    if (page.kind === 'products') return linkPath({ to: 'products', page: page.page }, l)
    if (page.kind === 'own') return linkPath({ to: 'page', page: own! }, l)
    return linkPath({ to: 'home' }, l)
  }
  const other = extra ? (locale === main ? extra : main) : undefined

  const img = imageFor(live.storeId, mediaBase)
  const ctx: StoreCtx = {
    mode: 'live', doc: store.doc, products: store.products, country: store.country, currency: store.currency, locale,
    ...(other ? { languages: [{ locale: other, href: sameIn(other) }] } : {}),
    chat: store.chat ?? null,
    href: (to) => linkPath(to, locale),
    shareUrl: (p) => absolute(linkPath({ to: 'product', product: p }, locale)),
    img,
  }

  const words = WORDS[locale]
  const metaPage: MetaPage = page.kind === 'product' ? { kind: 'product', product: product! } : page.kind === 'own' ? { kind: 'own', page: own! } : page.kind === 'products' || page.kind === 'home' ? page : { kind: 'notFound', title: words.notFoundTitle }
  const meta = metaFor(store, locale, metaPage, words)
  const found = page.kind !== 'notFound'
  const canonical = found ? absolute(sameIn(locale)) : undefined
  const keys = page.kind === 'product' ? product!.photos : meta.image ? [meta.image] : []
  const images = keys.map((k) => img(k, 1080)).filter((u): u is string => !!u).map(absolute)
  const image = (meta.image && img(meta.image, 1080)) || undefined
  const theme = paletteTheme(store.doc)
  const scheme = theme.schemes[0]
  const fonts = fontsFor(store.doc, locale)

  const og: Head['og'] = [['og:site_name', store.name], ['og:title', meta.title], ['og:description', meta.description], ['og:type', page.kind === 'product' ? 'product' : 'website'], ['og:locale', OG_LOCALE[locale]]]
  if (other) og.push(['og:locale:alternate', OG_LOCALE[other]])
  if (canonical) og.push(['og:url', canonical])
  if (image) og.push(['og:image', absolute(image)])
  if (page.kind === 'product') {
    const data = jsonLd({ store, page: metaPage, url: canonical!, description: meta.description, images }) as { offers: { price: number; priceCurrency: string } }
    og.push(['product:price:amount', String(data.offers.price)], ['product:price:currency', data.offers.priceCurrency])
  }

  const head: Head = {
    lang: locale, title: meta.title, description: meta.description, themeColor: scheme.background,
    favicon: favicon(store.name, theme.palette.primary, scheme.buttonPrimaryBg.toLowerCase() === theme.palette.primary.toLowerCase() ? scheme.buttonPrimaryText : '#ffffff'),
    fontCss: fonts.css, fontPreload: fonts.preload, noindex: !found, canonical,
    alternates: found && other ? [...[main, extra!].map((l) => ({ lang: l as string, href: absolute(sameIn(l)) })), { lang: 'x-default', href: absolute(sameIn(main)) }] : [],
    og, twitterCard: image ? 'summary_large_image' : 'summary',
    jsonLd: found ? jsonLd({ store, page: metaPage, url: canonical!, description: meta.description, images }) : null,
  }

  const data: StorePageData = page.kind === 'product' ? { kind: 'product', product: product! }
    : page.kind === 'own' ? { kind: 'own', page: own! } : page.kind === 'products' ? page : page.kind === 'home' ? { kind: 'home' }
    : { kind: 'message', title: words.notFoundTitle, text: words.notFoundText }
  const key = page.kind === 'product' ? `p${product!.code}` : page.kind === 'products' ? `l${page.page}` : page.kind === 'own' ? `o${own!.id}` : page.kind
  return { type: 'page', status: found ? 200 : 404, ...(found ? { etag: `W/"${build}-${live.version}-${locale}-${key}"` } : {}), ctx, page: data, head }
}
