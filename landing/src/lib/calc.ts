import { SCHEDULES, type Category, type Country, type FeeId, type Marketplace } from '../data/fees'

export type Input = {
  country: Country
  marketplace: Marketplace
  /** 'own' = the seller types the rate from their own statement. */
  category: Category | 'own'
  price: number
  orders: number
  /** Percent, for example 12.5. Used only when the seller types their own rate. */
  ownRate?: number
  /** Percent of sales spent on optional programmes and ads. */
  extraRate?: number
}

export type Line = {
  id: FeeId | 'own' | 'extra'
  /** Fraction of sales, or null for a fixed fee per order. */
  rate: number | null
  /** Fixed amount per order, or the per-item cap when it was reached. */
  perOrder: number | null
  capped: boolean
  small: boolean
  waived: boolean
  amount: number
}

export type Result = { sales: number; lines: Line[]; total: number; share: number; perOrder: number }

/** True when we have confirmed fees, so the seller does not need to type a rate. */
export const hasSchedule = (country: Country, marketplace: Marketplace) => SCHEDULES[country][marketplace] !== null

// 1.07 x 150 and friends pick up tiny binary errors; settle them before rounding to whole money.
const whole = (n: number) => Math.round(Number(n.toFixed(6)))

/**
 * One order = one item. Each line is rounded to whole baht or rupiah and the total is the sum of
 * the lines shown, so a seller can add them up by hand and get the same number.
 */
export function estimate(input: Input): Result {
  const { country, marketplace, category, price, orders } = input
  const sales = whole(price * orders)
  const lines: Line[] = []
  const line = (l: Partial<Line> & Pick<Line, 'id' | 'amount'>) =>
    lines.push({ rate: null, perOrder: null, capped: false, small: false, waived: false, ...l, amount: whole(l.amount) })

  const schedule = SCHEDULES[country][marketplace]
  if (category === 'own' || !schedule) {
    const rate = (input.ownRate ?? 0) / 100
    line({ id: 'own', rate, amount: price * orders * rate })
  } else {
    for (const fee of schedule.fees) {
      if (fee.kind === 'order') {
        const waived = fee.freeUpToOrders !== undefined && orders <= fee.freeUpToOrders
        line({ id: fee.id, perOrder: fee.amount, waived, amount: waived ? 0 : fee.amount * orders })
        continue
      }
      const small = !!fee.small && (fee.small.inclusive ? sales <= fee.small.salesBelow : sales < fee.small.salesBelow)
      const table = small ? fee.small!.rate : fee.rate
      const rate = typeof table === 'number' ? table : table[category]
      const capped = fee.capPerItem !== undefined && price * rate > fee.capPerItem
      line({
        id: fee.id, rate, small, capped,
        perOrder: capped ? fee.capPerItem! : null,
        amount: (capped ? fee.capPerItem! : price * rate) * orders,
      })
    }
  }
  if (input.extraRate) line({ id: 'extra', rate: input.extraRate / 100, amount: price * orders * (input.extraRate / 100) })

  const total = lines.reduce((sum, l) => sum + l.amount, 0)
  return { sales, lines, total, share: sales ? total / sales : 0, perOrder: orders ? total / orders : 0 }
}
