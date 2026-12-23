// Every layout a section can have. One list for all templates: a seller can change one section's
// layout and keep everything else. First id = safest choice. Rules: docs/design/template-framework.md.
import type { Section, SectionType, StoreDoc } from './types'

export const LAYOUTS: Record<SectionType, string[]> = {
  'announcement-bar': ['static', 'rotating'],
  header: ['logo-left', 'logo-center', 'stacked'],
  hero: ['half', 'cover', 'frame', 'shelf', 'words', 'product-spotlight'],
  'trust-strip': ['icons-row', 'compact-bar'],
  'product-grid': ['grid', 'grid-large', 'carousel', 'lead', 'list', 'campaign'],
  'featured-product': ['side-by-side', 'stacked', 'band', 'poster'],
  'collection-list': ['tiles', 'panels', 'circles'],
  'image-with-text': ['image-left', 'image-right', 'overlay', 'overlap', 'window', 'letter'],
  testimonials: ['cards', 'quote-single', 'carousel'],
  faq: ['accordion', 'two-column'],
  'chat-order-banner': ['bar', 'card', 'floating-button'],
  gallery: ['grid', 'strip', 'mosaic'],
  footer: ['columns', 'simple', 'centered'],
}
/** Two layouts belong to the whole store: every product card matches, every product page matches. */
export const CARD_LAYOUTS = ['plain', 'boxed', 'tag', 'caption', 'strip', 'center'] as const
export const PRODUCT_LAYOUTS = ['side', 'wall', 'sheet', 'center'] as const
export type CardLayout = (typeof CARD_LAYOUTS)[number]
export type ProductLayout = (typeof PRODUCT_LAYOUTS)[number]

export const layoutId = (type: SectionType, v: string) => (LAYOUTS[type].includes(v) ? v : LAYOUTS[type][0])
export const withLayout = (s: Section): Section => { const v = layoutId(s.type, s.variant); return v === s.variant ? s : { ...s, variant: v } }
type L = { layouts: Record<string, string> }
export const cardLayout = (doc: StoreDoc, theme: L) => (doc.card ?? theme.layouts.card) as CardLayout
export const productLayout = (doc: StoreDoc, theme: L) => (doc.pages?.product?.layout ?? theme.layouts['product-page']) as ProductLayout
