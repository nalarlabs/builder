// Small pure helpers for direct payments and product prices on the buyer side.
import type { Country, Order, Product } from '../types'

/** Orders that still wait for money (or for the shop to match a slip). Their unique amounts are "open". */
export const isOpenTransfer = (o: Pick<Order, 'status' | 'uniqueAdd'>) =>
  o.uniqueAdd != null && (o.status === 'waiting_payment' || o.status === 'slip_received')

/**
 * An odd amount added to a transfer so the shop can find it in the bank app.
 * TH: 0.01 to 0.99 baht. ID: 1 to 999 rupiah. Never equal to one still open on another order.
 * `rand` is injectable for tests (returns 0 <= x < 1).
 */
export function uniqueAmount(country: Country, orders: Pick<Order, 'status' | 'uniqueAdd'>[], rand: () => number = Math.random): number {
  const open = new Set(orders.filter(isOpenTransfer).map((o) => o.uniqueAdd as number))
  const max = country === 'TH' ? 99 : 999
  const start = Math.floor(rand() * max) // 0..max-1
  for (let i = 0; i < max; i++) {
    const n = ((start + i) % max) + 1 // 1..max
    const v = country === 'TH' ? n / 100 : n
    if (!open.has(v)) return v
  }
  return country === 'TH' ? 0.01 : 1 // every value is open: only then repeat
}

/** Add the unique amount to a base total without floating-point crumbs (baht to 2 decimals). */
export const addUnique = (base: number, add: number) => Math.round((base + add) * 100) / 100

/** Price for one chosen variant ("M" or "Red / M"). Missing = base price. */
export function variantPrice(p: Pick<Product, 'price' | 'variantPrices'>, variant?: string): number {
  const vp = p.variantPrices
  if (!vp || !variant) return p.price
  if (vp[variant] != null) return vp[variant]
  for (const part of variant.split(' / ')) if (vp[part] != null) return vp[part]
  return p.price
}

/** "From" price: the lowest price when variant prices differ, else null. */
export function fromPrice(p: Pick<Product, 'price' | 'variantPrices'>): number | null {
  const vp = p.variantPrices
  if (!vp) return null
  const all = [p.price, ...Object.values(vp)].filter((n) => typeof n === 'number')
  const min = Math.min(...all)
  return all.some((n) => n !== min) ? min : null
}

/** A product the buyer may see: not hidden, not (hidden when sold out and sold out), never a sample. */
export const isVisibleProduct = (p: Product) => !p.sample && !p.hidden && !(p.hideWhenSoldOut && p.stock === 0)
