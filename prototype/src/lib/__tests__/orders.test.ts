import { describe, it, expect } from 'vitest'
import { applyStatus, monthBill, recommendPlan } from '../orders'
import type { Order } from '../../types'

const base: Order = { id: 'o1', number: 1001, createdAt: '', source: 'checkout', lines: [], deliveryFee: 0, total: 100, payment: 'cod', status: 'to_confirm', counted: false, buyer: { name: 'A', phone: '1' } }

describe('orders counting', () => {
  it('COD is not counted until reconfirmed', () => {
    expect(applyStatus(base, 'to_confirm').counted).toBe(false)
    expect(applyStatus(base, 'confirmed').counted).toBe(true)
  })
  it('test and manual orders never count', () => {
    expect(applyStatus({ ...base, test: true }, 'paid').counted).toBe(false)
    expect(applyStatus({ ...base, source: 'manual' }, 'paid').counted).toBe(false)
  })
  it('Free is never charged', () => {
    expect(monthBill('free', 500, 'TH').total).toBe(0)
  })
  it('Starter overage capped at Pro', () => {
    expect(monthBill('starter', 180, 'TH').total).toBe(480)
    expect(monthBill('starter', 10000, 'TH').total).toBe(890)
  })
  it('owner Confirm on a COD order never counts (AC-CNT-3b)', () => {
    const o = applyStatus({ ...base, status: 'waiting_shop' }, 'confirmed', 'owner')
    expect(o.status).toBe('to_confirm')
    expect(o.counted).toBe(false)
  })
  it('COD counts when the buyer confirms, and records who and when', () => {
    const o = applyStatus(base, 'confirmed', 'buyer', '2026-12-21T07:02:00.000Z')
    expect(o.counted).toBe(true)
    expect(o.confirmedBy).toEqual({ by: 'buyer', at: '2026-12-21T07:02:00.000Z' })
  })
  it('a transfer marked paid by the owner counts and records the owner', () => {
    const o = applyStatus({ ...base, payment: 'transfer', status: 'slip_received' }, 'paid', 'owner')
    expect(o.counted).toBe(true)
    expect(o.confirmedBy?.by).toBe('owner')
  })
  it('cancelled orders are given back', () => {
    const paid = applyStatus({ ...base, payment: 'transfer' }, 'paid', 'owner')
    expect(applyStatus(paid, 'cancelled').counted).toBe(false)
  })
})

describe('monthBill and recommendPlan', () => {
  const cases: [number, string, number, number][] = [
    // orders, plan, THB bill, IDR bill
    [10, 'free', 0, 0],
    [15, 'free', 0, 0],
    [16, 'starter', 390, 149000],
    [150, 'starter', 390, 149000],
    [180, 'starter', 480, 179000],
    [250, 'starter', 690, 249000],
    [600, 'pro', 890, 349000],
    [700, 'pro', 1190, 449000],
    [2000, 'growth', 1890, 749000],
    [3000, 'growth', 2790, 1049000],
  ]
  for (const [n, plan, th, id] of cases) {
    it(`${n} orders a month`, () => {
      expect(recommendPlan(n, 0, 'TH')).toEqual({ plan, total: th })
      expect(recommendPlan(n, 0, 'ID')).toEqual({ plan, total: id })
    })
  }
  it('staff can push the answer up a plan', () => {
    expect(recommendPlan(100, 2, 'TH').plan).toBe('pro')
  })
})
