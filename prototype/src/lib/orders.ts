// Checkout counter rules (PRD 7.9, business-model.md 2). Pure functions so they are easy to test.
import type { Order, OrderStatus, PlanId, Country } from '../types'
import { PLAN_LIMITS, PLAN_PRICES } from '../data/sample'

/** Statuses that mean "confirmed": the order counts as a checkout from here on. */
const COUNTING: OrderStatus[] = ['paid', 'confirmed', 'shipped', 'done']

export type ConfirmBy = 'buyer' | 'owner' | 'partner'

/**
 * Move an order to a new status and keep the counter right.
 * `by` says who made the change. A COD order is only "confirmed" by the buyer (link or "Buyer confirmed");
 * an owner pressing plain Confirm on a COD order stays "to_confirm" and never counts (AC-CNT-3b).
 */
export function applyStatus(order: Order, status: OrderStatus, by?: ConfirmBy, at: string = new Date().toISOString()): Order {
  if (order.payment === 'cod' && status === 'confirmed' && by === 'owner') status = 'to_confirm'
  const next: Order = { ...order, status }
  if (status === 'paid' || status === 'confirmed') {
    const who: ConfirmBy | undefined = by ?? (order.confirmedBy ? undefined : order.payment === 'cod' ? 'buyer' : order.autoConfirmed ? 'partner' : undefined)
    if (who) next.confirmedBy = { by: who, at }
  }
  if (order.test || order.source === 'manual') return { ...next, counted: false } // AC-CNT-7
  if (COUNTING.includes(status)) next.counted = true // AC-CNT-1..4
  if (status === 'cancelled' || status === 'expired') next.counted = false // AC-CNT-5 (prototype: always within 7 days)
  if (status === 'returned') next.counted = false // AC-CNT-6 (20% cap not simulated)
  return next
}

/** Month's bill: plan price + overage, capped at the next plan (AC-PLAN-2). */
export function monthBill(plan: PlanId, used: number, country: Country): { price: number; overage: number; total: number; capped: boolean } {
  const P = PLAN_PRICES[country]
  const price = P[plan]
  const limit = PLAN_LIMITS[plan]
  const extra = Math.max(0, used - limit)
  if (plan === 'free') return { price: 0, overage: 0, total: 0, capped: false }
  if (plan === 'growth') {
    const overage = extra * P.above
    return { price, overage, total: price + overage, capped: false }
  }
  const nextPlan: PlanId = plan === 'starter' ? 'pro' : 'growth'
  const raw = price + extra * P.overage
  const cap = P[nextPlan]
  return { price, overage: Math.min(raw, cap) - price, total: Math.min(raw, cap), capped: raw >= cap }
}

/** Which buyer-facing status to show for owner-only statuses (PRD AC-OSP-2b). */
export function buyerStatus(s: OrderStatus): OrderStatus {
  if (s === 'done' || s === 'returned') return 'shipped'
  if (s === 'expired') return 'cancelled'
  return s
}

/** Staff seats per plan (plain line on each plan card). */
export const PLAN_STAFF: Record<PlanId, number> = { free: 0, starter: 1, pro: 3, growth: 10 }

/**
 * "Which plan fits me?" (PRC-05): the cheapest plan that fits `orders` a month and `staff` extra people.
 * Free only fits up to its limit. A lower plan whose bill has hit its cap is skipped (the next plan is the honest answer).
 * Only a suggestion: this never changes the plan.
 */
export function recommendPlan(orders: number, staff: number, country: Country): { plan: PlanId; total: number } {
  const order: PlanId[] = ['free', 'starter', 'pro', 'growth']
  let best: { plan: PlanId; total: number } | null = null
  for (const plan of order) {
    if (PLAN_STAFF[plan] < staff) continue
    if (plan === 'free') { if (orders > PLAN_LIMITS.free) continue; best = { plan, total: 0 }; continue }
    const b = monthBill(plan, orders, country)
    if (b.capped && plan !== 'growth') continue
    if (!best || b.total < best.total) best = { plan, total: b.total }
  }
  return best ?? { plan: 'growth', total: monthBill('growth', orders, country).total }
}
