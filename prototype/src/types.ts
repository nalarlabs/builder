// Shared data model for the prototype. Every screen reads and writes these shapes
// through the Zustand store in src/state/store.ts. Fake data only: no backend.

export type Locale = 'en' | 'th' | 'id'
export type Country = 'TH' | 'ID'
export type Device = 'desktop' | 'phone'

export type SectionType =
  | 'announcement-bar'
  | 'header'
  | 'hero'
  | 'trust-strip'
  | 'product-grid'
  | 'featured-product'
  | 'collection-list'
  | 'image-with-text'
  | 'testimonials'
  | 'faq'
  | 'chat-order-banner'
  | 'gallery'
  | 'footer'

export interface Item {
  id: string
  type: string // e.g. 'message', 'heading', 'button', 'testimonial', 'question', 'point'
  props: Record<string, any>
}

export interface Section {
  id: string
  type: SectionType
  variant: string // layout id from store-themes.md 3.11, e.g. 'split'
  scheme: string // 'scheme-1'..'scheme-4'
  hiddenOn?: { phone?: boolean; desktop?: boolean }
  hidden?: boolean
  props: Record<string, any> // simple text fields: heading, text, buttonLabel, image (ArtKey)...
  items?: Item[]
}

export type CornerPreset = 'sharp' | 'soft' | 'round'
export type SpacingPreset = 'compact' | 'comfortable' | 'airy'
export type ButtonStyle = 'filled' | 'outline'

export interface StoreDoc {
  name: string
  themeId: string
  corners?: CornerPreset // undefined = theme default
  spacing?: SpacingPreset
  buttons?: ButtonStyle
  paletteId?: string // undefined = theme palette
  language: Locale // main store language
  extraLanguage?: Locale
  sections: Section[] // home page
  pages?: PageSettings // store pages (product, cart, checkout); missing = defaults
}

/** Simple per-page settings for the store pages. Missing values use the defaults in lib/pages.ts. */
export interface PageSettings {
  product?: { reviews?: boolean; delivery?: boolean; badges?: boolean; buyNow?: boolean; related?: boolean }
  cart?: { note?: string; freeBar?: boolean }
  checkout?: { badges?: boolean; thanks?: string }
}

export type ArtKey = string // see src/data/art.tsx

export interface Product {
  id: string
  name: string
  price: number // whole baht or rupiah (prices in the prototype have no decimals)
  compareAt?: number
  description: string
  art: ArtKey
  options?: { name: string; values: string[] }[]
  stock?: number // undefined = not tracked
  weightG: number
  sample?: boolean
}

export type OrderingMode = 'checkout_chat' | 'checkout' | 'chat'
export type PaymentMethod = 'qr' | 'card' | 'va' | 'transfer' | 'cod' | 'chat'

export interface PaymentSettings {
  gateway?: string // 'omise' | 'stripe' | 'paysolutions' | 'midtrans' | 'doku'
  qr: boolean
  card: boolean
  va: boolean
  transfer: boolean
  cod: boolean
  codFee?: number
  bank?: { bank: string; accountName: string; accountNumber: string }
}

export interface DeliveryZone {
  id: string
  name: string
  covers: string
  firstKg: number
  extraKg?: number
  eta: string
  on: boolean
}

export interface DeliverySettings {
  set: boolean // false until the owner saves delivery once
  originCity: string
  zones: DeliveryZone[]
  freeAbove?: number // undefined = off
  pickup: boolean
}

export type OrderStatus =
  | 'waiting_shop' // chat order, not confirmed yet
  | 'waiting_payment' // QR / VA / card not paid yet, or transfer without slip
  | 'slip_received'
  | 'to_confirm' // COD, needs chat reconfirmation
  | 'paid'
  | 'confirmed' // COD reconfirmed
  | 'shipped'
  | 'done'
  | 'cancelled'
  | 'expired'
  | 'returned'

export interface OrderLine {
  productId: string
  name: string
  variant?: string
  qty: number
  price: number
}

export interface Order {
  id: string
  number: number
  createdAt: string // ISO
  source: 'checkout' | 'chat' | 'manual'
  lines: OrderLine[]
  deliveryZone?: string
  deliveryFee: number
  codFee?: number
  total: number
  payment: PaymentMethod
  status: OrderStatus
  counted: boolean // counts toward the plan's checkouts
  test?: boolean // placed from editor preview: never counted
  buyer: { name: string; phone: string; address?: string; note?: string }
}

export type PlanId = 'free' | 'starter' | 'pro' | 'growth'

export interface Selection {
  sectionId?: string
  itemId?: string
  field?: string // text field being edited in place
}
