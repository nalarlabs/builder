// Buyer-side changes to an existing order that the store has no action for yet (slip, paid by partner).
// They go through useApp.setState so they persist like any other order change.
import { useApp } from '../state/store'
import type { Order } from '../types'

const patch = (id: string, fn: (o: Order) => Order) => useApp.setState((s) => ({ orders: s.orders.map((o) => (o.id === id ? fn(o) : o)) }))

/** The buyer uploaded a slip: keep it, mark the order "slip received", flag a slip already used on another order. */
export function attachSlip(id: string, dataUrl: string) {
  const s = useApp.getState()
  const dupe = dataUrl !== 'demo' ? s.orders.find((o) => o.id !== id && o.slip === dataUrl && o.slip !== 'demo') : undefined
  patch(id, (o) => ({ ...o, slip: dataUrl, slipDuplicateOf: dupe?.number }))
  useApp.getState().setOrderStatus(id, 'slip_received')
}

/** Money arrived through the (demo) partner or gateway: paid by itself. The Free plan owes 1% (PAY-11). */
export function markPaidByItself(id: string) {
  useApp.getState().setOrderStatus(id, 'paid')
  const s = useApp.getState()
  const partner = s.payments.partner === 'active'
  patch(id, (o) => ({
    ...o,
    autoConfirmed: true,
    confirmedBy: partner ? { by: 'partner', at: new Date().toISOString() } : o.confirmedBy,
    platformFee: partner && s.plan === 'free' ? Math.round(o.total) / 100 : o.platformFee,
  }))
}

/** Demo only: the shop checks the transfer and confirms it. */
export function markPaidByShop(id: string) {
  useApp.getState().setOrderStatus(id, 'paid')
  patch(id, (o) => ({ ...o, confirmedBy: { by: 'owner', at: new Date().toISOString() } }))
}

export const readFileAsDataUrl = (f: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result))
    r.onerror = () => reject(r.error)
    r.readAsDataURL(f)
  })
