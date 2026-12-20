// Store page settings (product, cart, checkout): defaults applied when the doc has none (older saved state).
import type { StoreDoc } from '../types'

export interface ProductPageSettings { reviews: boolean; delivery: boolean; badges: boolean; buyNow: boolean; related: boolean }
export interface CartPageSettings { note: string; freeBar: boolean }
export interface CheckoutPageSettings { badges: boolean; thanks: string } // thanks '' = the default sentence

export function pageSettings(doc: StoreDoc) {
  const p = doc.pages ?? {}
  const pr = p.product ?? {}, c = p.cart ?? {}, co = p.checkout ?? {}
  return {
    product: { reviews: pr.reviews ?? false, delivery: pr.delivery ?? true, badges: pr.badges ?? true, buyNow: pr.buyNow ?? true, related: pr.related ?? true } as ProductPageSettings,
    cart: { note: c.note ?? '', freeBar: c.freeBar ?? true } as CartPageSettings,
    checkout: { badges: co.badges ?? true, thanks: co.thanks ?? '' } as CheckoutPageSettings,
  }
}
