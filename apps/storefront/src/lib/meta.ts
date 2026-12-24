// Title, description, shared-link picture and the structured data search engines read.
import { isPlaceholder, plainText, str, variantKeys, variantPrice, fromMinor, money, type OwnPage, type Product, type PublicStore } from '@store/schema'

/** Cuts at about `max` characters without splitting a letter from its marks (Thai) and, where there are spaces, not mid-word. */
export function cut(text: string, max = 155, locale = 'en'): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  let out = ''
  for (const { segment } of new Intl.Segmenter(locale, { granularity: 'grapheme' }).segment(t)) {
    if (out.length + segment.length > max - 1) break
    out += segment
  }
  // Thai has few spaces: cut at a word the segmenter knows instead
  let end = 0
  for (const w of new Intl.Segmenter(locale, { granularity: 'word' }).segment(t)) {
    const e = w.index + w.segment.length
    if (e > out.length) break
    end = e
  }
  return (end > max * 0.6 ? out.slice(0, end) : out).replace(/[\s.,;:·|-]+$/, '') + '…'
}

const join = (...parts: string[]) => parts.map((p) => plainText(p).trim()).filter(Boolean).join(' · ')
export const priceOf = (p: Product) => {
  const keys = variantKeys(p.options)
  return keys.length ? Math.min(...keys.map((k) => variantPrice(p, k))) : p.price
}
const hero = (s: PublicStore) => s.doc.sections.find((x) => x.type === 'hero')

export type MetaPage = { kind: 'home' } | { kind: 'products'; page: number } | { kind: 'product'; product: Product } | { kind: 'own'; page: OwnPage } | { kind: 'notFound'; title: string }

/** `store` is already in the page's language. */
export function metaFor(store: PublicStore, locale: string, page: MetaPage, words: { products: string; page: string }): { title: string; description: string; image?: string } {
  const h = hero(store)
  const about = join(str(h?.props.heading), str(h?.props.text))
  const heroImage = h && !isPlaceholder(h.props.image) ? str(h.props.image) : undefined
  if (page.kind === 'product') {
    const p = page.product
    return { title: `${p.name} | ${store.name}`, description: cut(join(money(priceOf(p), store.currency), p.description), 155, locale), image: p.photos[0] ?? heroImage }
  }
  if (page.kind === 'own') {
    // the first words the seller wrote on it, and its first photo
    const holders = page.page.sections.flatMap((s) => [s.props, ...(s.items ?? []).map((i) => i.props)])
    const said = holders.map((p) => join(str(p.text), str(p.a))).filter(Boolean).join(' ')
    const photo = holders.map((p) => p.image).find((k) => typeof k === 'string' && k.startsWith('own:')) as string | undefined
    return { title: `${page.page.title} | ${store.name}`, description: cut(said || join(page.page.title, store.name), 155, locale), image: photo ?? heroImage }
  }
  if (page.kind === 'notFound') return { title: `${page.title} | ${store.name}`, description: cut(about || store.name, 155, locale) }
  if (page.kind === 'products') {
    const n = page.page > 1 ? ` (${words.page} ${page.page})` : ''
    return { title: `${words.products}${n} | ${store.name}`, description: cut(join(store.name, about), 155, locale), image: heroImage }
  }
  const seo = locale === store.language ? store.doc.seo : undefined
  return { title: seo?.title || store.name, description: cut(plainText(seo?.description || '') || about || store.name, 155, locale), image: heroImage }
}

/** First letter for the favicon. Thai vowels written before their consonant are skipped. */
export function initial(name: string): string {
  for (const { segment } of new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(name)) {
    const c = segment.replace(/^[เแโใไ]+/, '')
    if (/^[\p{L}\p{N}]/u.test(c)) return [...c][0].toUpperCase()
  }
  return '•'
}
export function favicon(name: string, background: string, color: string): string {
  const letter = initial(name).replace(/[<>&]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${background}"/><text x="32" y="44" font-family="system-ui,sans-serif" font-size="36" font-weight="700" text-anchor="middle" fill="${color}">${letter}</text></svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

/** Safe inside <script type="application/ld+json">. */
export const jsonForHtml = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')

export function jsonLd(x: { store: PublicStore; page: MetaPage; url: string; description: string; images: string[] }): Record<string, unknown> | null {
  const { store, page, url, description, images } = x
  if (page.kind === 'home') return { '@context': 'https://schema.org', '@type': 'Store', name: store.name, url, description, ...(images.length ? { image: images[0] } : {}), currenciesAccepted: store.currency }
  if (page.kind !== 'product') return null
  const p = page.product
  return {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, description, ...(images.length ? { image: images } : {}),
    offers: { '@type': 'Offer', url, price: fromMinor(priceOf(p), store.currency), priceCurrency: store.currency, availability: `https://schema.org/${p.soldOut ? 'OutOfStock' : 'InStock'}` },
  }
}
