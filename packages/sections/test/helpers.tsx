import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactNode } from 'react'
import { LAYOUTS, currencyOf, productPath, publicDoc, type Chat, type Country, type Locale, type Product, type Section, type SectionType, type StoreDoc } from '@store/schema'
import { StoreProvider, type StoreCtx } from '../src'

export const product = (n: number, extra: Partial<Product> = {}): Product => ({ id: `p${n}`, code: `code${String(n).padStart(4, '0')}`, name: `Item ${n}`, description: 'Soft cotton.', price: 12000, photos: [], ...extra })
export const products = (n: number) => Array.from({ length: n }, (_, i) => product(i + 1))
export const CHAT: Record<Country, Chat> = { TH: { app: 'line', handle: '@baanshop' }, ID: { app: 'whatsapp', handle: '+628123456789' } }

export function ctx(doc: StoreDoc, over: Partial<StoreCtx> = {}): StoreCtx {
  const country = over.country ?? 'TH'
  return {
    mode: 'live', doc, products: products(3), country, currency: currencyOf(country), locale: doc.language, chat: CHAT[country],
    href: (to) => (to.to === 'home' ? '/' : to.to === 'products' ? `/products${to.page && to.page > 1 ? `?page=${to.page}` : ''}` : to.to === 'product' ? productPath(to.product) : to.to === 'page' ? `/pages/${to.page.path}` : `/#${to.id}`),
    shareUrl: (p) => `https://baan.example${productPath(p)}`,
    img: (key, width) => (key.startsWith('own:') ? `/media/${key.slice(4, 12)}/${width}.webp` : `/_s/art/${key}.webp`),
    ...over,
  }
}
export const draw = (c: StoreCtx, node: ReactNode) => renderToStaticMarkup(<StoreProvider value={c}>{node}</StoreProvider>)
export const live = (doc: StoreDoc) => publicDoc(doc)

export const section = (type: SectionType, variant = LAYOUTS[type][0], props: Section['props'] = {}, items?: Section['items']): Section => ({ id: `s-${type}`, type, variant, scheme: 'scheme-1', props, ...(items ? { items } : {}) })
export const docOf = (sections: Section[], language: Locale = 'en'): StoreDoc => ({ name: 'Baan Shop', themeId: 'soft-glow-beauty', language, sections })

/** Deepest <a> and <p> nesting: both must stay at 1. */
export function nesting(html: string, tag: 'a' | 'p') {
  let depth = 0, max = 0
  for (const m of html.matchAll(new RegExp(`<(/?)${tag}[\\s>]`, 'g'))) { depth += m[1] ? -1 : 1; max = Math.max(max, depth) }
  return max
}
export const count = (html: string, re: RegExp) => [...html.matchAll(re)].length
