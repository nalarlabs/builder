// Which payment methods a buyer can really use, from the seller's settings. Nothing on = empty list.
import { useApp } from '../state/store'
import type { Country, PaymentSettings } from '../types'

export type PayKey = 'qr' | 'va' | 'card' | 'transfer' | 'cod'

export function payMethods(pay: PaymentSettings, country: Country, orderingMode: string): PayKey[] {
  if (orderingMode === 'chat') return []
  const TH = country === 'TH'
  const partner = pay.partner === 'active'
  const qr = partner || (pay.qr && !pay.direct) || (!!pay.direct && !!(TH ? pay.promptpay : pay.qrisImage))
  const order: PayKey[] = TH ? ['qr', 'card', 'transfer', 'cod'] : ['qr', 'va', 'card', 'transfer', 'cod']
  return order.filter((m) => (m === 'qr' ? qr : !!(pay as any)[m]))
}

export function usePayMethods(): PayKey[] {
  const pay = useApp((s) => s.payments)
  const country = useApp((s) => s.country)
  const mode = useApp((s) => s.orderingMode)
  return payMethods(pay, country, mode)
}
