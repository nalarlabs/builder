import { describe, it, expect } from 'vitest'
import { applyStatus, monthBill } from '../orders'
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
})
