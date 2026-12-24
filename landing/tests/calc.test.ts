import { describe, expect, it } from 'vitest'
import { CATEGORIES, MARKETPLACES, SCHEDULES, type Country } from '../src/data/fees'
import { estimate, type Input } from '../src/lib/calc'

const run = (i: Input) => {
  const r = estimate(i)
  return { sales: r.sales, lines: r.lines.map((l) => l.amount), total: r.total }
}

// The numbers on the right were worked out by hand in docs/fees.md, not copied from the code.
describe('hand-worked examples', () => {
  it('1. Shopee Thailand, clothes, ฿350 x 120', () =>
    expect(run({ country: 'TH', marketplace: 'shopee', category: 'clothes', price: 350, orders: 120 }))
      .toEqual({ sales: 42000, lines: [7190, 1348, 128], total: 8666 }))
  it('2. Shopee Thailand, small seller: beauty, ฿200 x 50, no platform fee', () =>
    expect(run({ country: 'TH', marketplace: 'shopee', category: 'beauty', price: 200, orders: 50 }))
      .toEqual({ sales: 10000, lines: [1445, 321, 0], total: 1766 }))
  it('3. TikTok Shop Thailand, shoes and bags, ฿3,000 x 200: growth fee stops at ฿199', () =>
    expect(run({ country: 'TH', marketplace: 'tiktok', category: 'shoesBags', price: 3000, orders: 200 }))
      .toEqual({ sales: 600000, lines: [70620, 39800, 19260, 214], total: 129894 }))
  it('4. Shopee Indonesia, clothes, Rp120.000 x 120', () =>
    expect(run({ country: 'ID', marketplace: 'shopee', category: 'clothes', price: 120000, orders: 120 }))
      .toEqual({ sales: 14400000, lines: [1188000, 150000], total: 1338000 }))
  it('5. TikTok Shop / Tokopedia, beauty, Rp1.000.000 x 10: dynamic commission stops at Rp60.000', () =>
    expect(run({ country: 'ID', marketplace: 'tiktok', category: 'beauty', price: 1000000, orders: 10 }))
      .toEqual({ sales: 10000000, lines: [925000, 600000, 12500], total: 1537500 }))
  it('6. TikTok Shop / Tokopedia, snacks, Rp50.000 x 300, with 5% ads', () =>
    expect(run({ country: 'ID', marketplace: 'tiktok', category: 'snacks', price: 50000, orders: 300, extraRate: 5 }))
      .toEqual({ sales: 15000000, lines: [1500000, 975000, 375000, 750000], total: 3600000 }))
  it('7. Lazada with the seller’s own rate, 12.5% of ฿500 x 80', () =>
    expect(run({ country: 'TH', marketplace: 'lazada', category: 'own', price: 500, orders: 80, ownRate: 12.5 }))
      .toEqual({ sales: 40000, lines: [5000], total: 5000 }))
})

describe('edges', () => {
  const th = { country: 'TH', category: 'clothes' } as const
  it('platform fee starts at order 101', () => {
    expect(estimate({ ...th, marketplace: 'shopee', price: 500, orders: 100 }).lines[2]).toMatchObject({ waived: true, amount: 0 })
    expect(estimate({ ...th, marketplace: 'shopee', price: 500, orders: 101 }).lines[2]).toMatchObject({ waived: false, amount: 108 })
  })
  it('small-seller line: Shopee includes ฿10,000, TikTok Shop does not', () => {
    expect(estimate({ ...th, marketplace: 'shopee', price: 100, orders: 100 }).lines[0]).toMatchObject({ small: true, rate: 0.1552 })
    expect(estimate({ ...th, marketplace: 'shopee', price: 101, orders: 100 }).lines[0]).toMatchObject({ small: false, rate: 0.1712 })
    expect(estimate({ ...th, marketplace: 'tiktok', price: 100, orders: 100 }).lines[1]).toMatchObject({ small: false, rate: 0.0803 })
    expect(estimate({ ...th, marketplace: 'tiktok', price: 99, orders: 100 }).lines[1]).toMatchObject({ small: true, rate: 0.0749 })
  })
  it('a cap is not applied at exactly the cap', () =>
    expect(estimate({ country: 'ID', marketplace: 'tiktok', category: 'clothes', price: 750000, orders: 1 }).lines[1]).toMatchObject({ capped: false, amount: 60000 }))
  it('zero orders gives zeros, not NaN', () =>
    expect(estimate({ ...th, marketplace: 'shopee', price: 100, orders: 0 })).toMatchObject({ total: 0, share: 0, perOrder: 0 }))
  it('the total always equals the lines shown, for every combination', () => {
    for (const country of ['TH', 'ID'] as Country[]) for (const marketplace of MARKETPLACES) for (const category of CATEGORIES)
      for (const price of [1, 99.5, 333, 2500, 777777]) for (const orders of [1, 37, 101, 2500]) {
        const r = estimate({ country, marketplace, category, price, orders, ownRate: 10, extraRate: 1.3 })
        expect(r.lines.reduce((s, l) => s + l.amount, 0)).toBe(r.total)
        expect(r.lines.every((l) => Number.isInteger(l.amount) && l.amount >= 0)).toBe(true)
      }
  })
  it('unconfirmed marketplaces have no rates in the data', () => {
    expect(SCHEDULES.TH.lazada).toBeNull()
    expect(SCHEDULES.ID.lazada).toBeNull()
  })
})
