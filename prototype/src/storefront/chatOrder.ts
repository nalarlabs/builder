// Chat orders: the "Who is this for?" step, delivery for a chat order, placing the order.
import { create } from 'zustand'
import { useApp } from '../state/store'
import type { Country, DeliverySettings, Order, Product } from '../types'
import type { CartLine } from './cart'
import { buildLines } from './orderLines'
import { quote } from './delivery'
import { guessPlace, quoteProvince } from './address'

/** Items waiting for the "Who is this for?" step. Not persisted: a refresh simply goes back to the store. */
export const usePendingChat = create<{ items: CartLine[] | null; fromCart: boolean; set: (items: CartLine[], fromCart: boolean) => void; clear: () => void }>((set) => ({
  items: null, fromCart: false, set: (items, fromCart) => set({ items, fromCart }), clear: () => set({ items: null, fromCart: false }),
}))

/** "Who is this for?" is ON unless the owner turned it off (setting not in the store yet: absent = on). */
export const chatAsksDetails = () => (useApp.getState() as unknown as { chatAskDetails?: boolean }).chatAskDetails !== false

export interface ChatBuyer { name: string; phone: string; address?: string; pickup?: boolean; note?: string }

/** Delivery price for a chat order from the owner's rates. null = cannot tell yet ("to be confirmed"). */
export function chatDelivery(country: Country, d: DeliverySettings, products: Product[], items: CartLine[], subtotal: number, b?: Pick<ChatBuyer, 'address' | 'pickup'>): { fee: number; zone: string } | { fee: null } | 'pickup' {
  if (b?.pickup) return 'pickup'
  if (!d.set || !b?.address) return { fee: null }
  const place = guessPlace(country, b.address)
  if (!place) return { fee: null }
  const weight = items.reduce((n, l) => n + (products.find((p) => p.id === l.productId)?.weightG ?? 500) * l.qty, 0)
  const q = quote(country, d, quoteProvince(country, place.province), place.city, weight, subtotal)
  return q ? { fee: q.fee, zone: q.zone.name } : { fee: null }
}

export function placeChatOrder(items: CartLine[], buyer: ChatBuyer | undefined, opts: { test: boolean; defaultName: string; pickupLabel: string }): Order | null {
  const app = useApp.getState()
  const lines = buildLines(app.products, items)
  if (!lines.length) return null
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0)
  const del = chatDelivery(app.country, app.delivery, app.products, items, subtotal, buyer)
  const fee = del === 'pickup' ? 0 : del.fee ?? 0
  const deliveryZone = del === 'pickup' ? opts.pickupLabel : del.fee == null ? undefined : (del as { zone: string }).zone
  return app.placeOrder({
    source: 'chat', lines, deliveryFee: fee, deliveryZone, total: subtotal + fee, payment: 'chat', status: 'waiting_shop', test: opts.test,
    buyer: { name: buyer?.name.trim() || opts.defaultName, phone: buyer?.phone.trim() ?? '', address: buyer?.pickup ? undefined : buyer?.address?.trim() || undefined, note: buyer?.note?.trim() || undefined },
  })
}
