// Shapes shared by the editor, the store and the database.
export type Locale = 'en' | 'th' | 'id'
export type Country = 'TH' | 'ID'
export type Currency = 'THB' | 'IDR'
export type Device = 'desktop' | 'phone'
export const LOCALES: Locale[] = ['en', 'th', 'id']

export const COUNTRY: Record<Country, { currency: Currency; language: Locale; chatApp: 'LINE' | 'WhatsApp'; dial: string }> = {
  TH: { currency: 'THB', language: 'th', chatApp: 'LINE', dial: '66' },
  ID: { currency: 'IDR', language: 'id', chatApp: 'WhatsApp', dial: '62' },
}

export const SECTION_TYPES = [
  'announcement-bar', 'header', 'hero', 'trust-strip', 'product-grid', 'featured-product', 'collection-list',
  'image-with-text', 'testimonials', 'faq', 'chat-order-banner', 'gallery', 'footer',
] as const
export type SectionType = (typeof SECTION_TYPES)[number]

/** Words in the extra language, next to the main ones. A missing word falls back to the main language. */
export type Overlay = Record<string, string | string[]>
export type I18n = Partial<Record<Locale, Overlay>>

export type PropValue = string | number | boolean | string[] | undefined
export type Props = Record<string, PropValue>

export interface Item {
  id: string
  type: string
  props: Props
  i18n?: I18n
}

export interface Section {
  id: string
  type: SectionType
  variant: string // layout id, see layouts.ts
  scheme: string // 'scheme-1'..'scheme-4'
  hiddenOn?: { phone?: boolean; desktop?: boolean }
  hidden?: boolean
  auto?: string // set when a template (not the seller) switched this section on: its content at that moment
  off?: boolean // the seller hid this section: a new template must not switch it on again
  optional?: boolean // ships hidden with the template; the phone editor can switch it on
  props: Props
  items?: Item[]
  i18n?: I18n
}

export type CornerPreset = 'sharp' | 'soft' | 'round'
export type SpacingPreset = 'compact' | 'comfortable' | 'airy'
export type ButtonStyle = 'filled' | 'outline'

/** A page the seller added. The top and bottom of the store are shared: they stay in StoreDoc.sections. */
export interface OwnPage {
  id: string
  path: string // /pages/<path>; made once, so a new name never breaks a shared link
  title: string
  i18n?: Partial<Record<Locale, { title?: string }>>
  noMenu?: boolean // not in the menu
  hidden?: boolean // buyers can't open it
  sections: Section[]
}

export interface StoreDoc {
  name: string
  themeId: string
  corners?: CornerPreset
  spacing?: SpacingPreset
  buttons?: ButtonStyle
  card?: string
  paletteId?: string // "Keep my colours"
  fontId?: string // template whose fonts are used instead of the template's own
  category?: string
  language: Locale
  extraLanguage?: Locale
  sections: Section[]
  pages?: { product?: { layout?: string; related?: boolean }; own?: OwnPage[] }
  seo?: { title?: string; description?: string } // home page title and text for Google and shared links; empty = made from the store
}

/** What a buyer may know about a product. */
export interface Product {
  id: string
  code: string // short public id used in the address
  name: string
  description: string
  price: number // minor units: satang for THB, whole rupiah for IDR
  compareAt?: number
  photos: string[] // image keys, first is the cover
  options?: { name: string; values: string[] }[]
  variantPrices?: Record<string, number> // "M" or "Red / M"; missing = base price
  soldOut?: boolean
  soldOutVariants?: string[]
  i18n?: Partial<Record<Locale, { name?: string; description?: string }>>
}

/** What the seller keeps about a product. Extra fields never reach the store. */
export interface OwnerProduct extends Product {
  hidden: boolean
  hideWhenSoldOut: boolean
  trackStock: boolean
  stock?: number // no options
  variantStock?: Record<string, number>
  revision: number
}

export interface Chat { app: 'line' | 'whatsapp'; handle: string }

/** Everything the public store may read. Written once per publish. */
export interface PublicStore {
  v: 1
  name: string
  country: Country
  currency: Currency
  language: Locale
  extraLanguage?: Locale
  chat?: Chat
  doc: StoreDoc
  products: Product[]
}
