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
  auto?: string // set when a template (not the seller) switched this section on: its content at that moment
  off?: boolean // the seller hid this section: a new template must not switch it on again
  optional?: boolean // V1: ships hidden with the template; the phone editor can switch it on (founder decision 6)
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
  card?: string // product card layout for the whole store; undefined = the template's (storefront/layouts.ts)
  paletteId?: string // template whose colours are kept ("Keep my colours"); undefined = the template's own
  category?: string // what the seller sells, for fitting pictures and templates
  language: Locale // main store language
  extraLanguage?: Locale
  sections: Section[] // home page
  pages?: PageSettings // store pages (product, cart, checkout); missing = defaults
}

/** Simple per-page settings for the store pages. Missing values use the defaults in lib/pages.ts. */
export interface PageSettings {
  product?: { layout?: string; reviews?: boolean; delivery?: boolean; badges?: boolean; buyNow?: boolean; related?: boolean }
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
  hidden?: boolean // V1: Show / Hide switch; hidden products never appear on the store
  photos?: string[] // V1: owner photos as data URLs, max 9, first is the cover; empty = placeholder
  hideWhenSoldOut?: boolean // V1: off by default
  variantPrices?: Record<string, number> // V1: price per option value ("M", "Red / M"); missing = base price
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
  // V1 "Get paid directly" (founder decision 9). TH: PromptPay number and/or bank. ID: static QRIS image and/or bank.
  direct?: boolean // "Get paid directly" switched on
  promptpay?: string // TH: phone or ID-card number
  qrisImage?: string // ID: data URL of the seller's own static QRIS sticker
  accountName?: string // name buyers see: "Paying to <shop> (<accountName>)"
  // V1 demo "Get paid automatically" (fake partner sub-account). Free plan: 1% per auto-confirmed payment.
  partner?: 'pending' | 'active'
}

export interface DeliveryZone {
  id: string
  name: string
  covers: string
  price?: number // V1: flat price per parcel (default mode)
  firstKg: number
  extraKg?: number
  eta: string
  on: boolean
}

export interface DeliverySettings {
  set: boolean // false until the owner saves delivery once
  mode?: 'parcel' | 'weight' // V1: default 'parcel' (founder decision 12)
  originCity: string // '' = not chosen yet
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
  counted: boolean // counts toward the plan's orders
  test?: boolean // placed from editor preview: never counted
  buyer: { name: string; phone: string; address?: string; note?: string }
  // V1 payments
  uniqueAdd?: number // odd amount added to transfer / direct-QR orders (TH satang as baht fraction, ID rupiah); included in total
  slip?: string // buyer's slip, data URL or 'demo'
  slipDuplicateOf?: number // order number that already used the same slip
  autoConfirmed?: boolean // paid through the (demo) partner: "Paid by itself"
  platformFee?: number // Free plan: 1% of total on auto-confirmed payments
  confirmedBy?: { by: 'buyer' | 'owner' | 'partner'; at: string }
}

export type PlanId = 'free' | 'starter' | 'pro' | 'growth'

export interface Selection {
  sectionId?: string
  itemId?: string
  field?: string // text field being edited in place
}
