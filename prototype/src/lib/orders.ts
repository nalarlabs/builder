// Checkout counter rules (PRD 7.9, business-model.md 2). Pure functions so they are easy to test.
import type { Order, OrderStatus, PlanId, Country } from '../types'
import { PLAN_LIMITS, PLAN_PRICES } from '../data/sample'

/** Statuses that mean "confirmed": the order counts as a checkout from here on. */
const COUNTING: OrderStatus[] = ['paid', 'confirmed', 'shipped', 'done']

export function applyStatus(order: Order, status: OrderStatus): Order {
  const next: Order = { ...order, status }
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
