// Every fee the calculator uses. Sources and checks: docs/fees.md. Change a rate here and there together.
// Rates are fractions of the item price after seller discounts, tax included.

export type Country = 'TH' | 'ID'
export type Marketplace = 'shopee' | 'tiktok' | 'lazada'
export type Category = 'clothes' | 'shoesBags' | 'beauty' | 'snacks' | 'home' | 'phoneCases'

export type FeeId = 'sale' | 'commission' | 'admin' | 'growth' | 'dynamic' | 'payment' | 'order' | 'infra'

export type PercentFee = {
  kind: 'percent'
  id: FeeId
  rate: number | Record<Category, number>
  /** Most this fee can be on one item, in the local currency. */
  capPerItem?: number
  /** Lower rate the marketplace gives when the month's sales are small. */
  small?: { salesBelow: number; inclusive: boolean; rate: number | Record<Category, number> }
}
export type OrderFee = {
  kind: 'order'
  id: FeeId
  amount: number
  /** No fee when the shop has this many orders a month or fewer. */
  freeUpToOrders?: number
}
export type Fee = PercentFee | OrderFee

export type Schedule = { fees: Fee[]; sources: { fee: FeeId; url: string }[] }

/** The day a person or agent last opened every source page. */
export const FEES_CHECKED_ON = '2026-12-23'

export const CATEGORIES: Category[] = ['clothes', 'shoesBags', 'beauty', 'snacks', 'home', 'phoneCases']
export const MARKETPLACES: Marketplace[] = ['shopee', 'tiktok', 'lazada']
export const CURRENCY: Record<Country, 'THB' | 'IDR'> = { TH: 'THB', ID: 'IDR' }

const each = (rate: number, except: Partial<Record<Category, number>> = {}): Record<Category, number> => ({
  clothes: rate, shoesBags: rate, beauty: rate, snacks: rate, home: rate, phoneCases: rate, ...except,
})

/** null = we could not confirm the fees on an official page, so the seller types their own rate. */
export const SCHEDULES: Record<Country, Record<Marketplace, Schedule | null>> = {
  TH: {
    shopee: {
      fees: [
        {
          kind: 'percent', id: 'sale',
          rate: each(0.1605, { clothes: 0.1712, shoesBags: 0.1712 }),
          small: { salesBelow: 10_000, inclusive: true, rate: each(0.1445, { clothes: 0.1552, shoesBags: 0.1552 }) },
        },
        { kind: 'percent', id: 'payment', rate: 0.0321 },
        { kind: 'order', id: 'infra', amount: 1.07, freeUpToOrders: 100 },
      ],
      sources: [
        { fee: 'sale', url: 'https://help.shopee.co.th/portal/4/article/77254' },
        { fee: 'payment', url: 'https://seller.shopee.co.th/edu/article/404' },
        { fee: 'infra', url: 'https://shopee.co.th/m/PlatformInfrastructureFee' },
      ],
    },
    tiktok: {
      fees: [
        { kind: 'percent', id: 'commission', rate: each(0.107, { clothes: 0.1177, shoesBags: 0.1177 }) },
        {
          kind: 'percent', id: 'growth', capPerItem: 199,
          rate: each(0.0803, { phoneCases: 0.0696 }),
          small: { salesBelow: 10_000, inclusive: false, rate: each(0.0749, { phoneCases: 0.0642 }) },
        },
        { kind: 'percent', id: 'payment', rate: 0.0321 },
        { kind: 'order', id: 'infra', amount: 1.07, freeUpToOrders: 100 },
      ],
      sources: [
        { fee: 'commission', url: 'https://seller-th.tiktok.com/university/essay?knowledge_id=6837808312370945&lang=en' },
        { fee: 'growth', url: 'https://seller-th.tiktok.com/university/essay?knowledge_id=4831419884979969&lang=en' },
        { fee: 'payment', url: 'https://seller-th.tiktok.com/university/essay?knowledge_id=10011830&lang=en' },
        { fee: 'infra', url: 'https://seller-th.tiktok.com/university/essay?knowledge_id=4832028500215569&lang=en' },
      ],
    },
    lazada: null,
  },
  ID: {
    shopee: {
      fees: [
        { kind: 'percent', id: 'admin', rate: { clothes: 0.0825, shoesBags: 0.09, beauty: 0.0825, snacks: 0.1, home: 0.1, phoneCases: 0.1 } },
        { kind: 'order', id: 'order', amount: 1250 },
      ],
      sources: [
        { fee: 'admin', url: 'https://seller.shopee.co.id/edu/article/15965' },
        { fee: 'order', url: 'https://seller.shopee.co.id/edu/article/25787' },
      ],
    },
    tiktok: {
      fees: [
        { kind: 'percent', id: 'commission', rate: { clothes: 0.0925, shoesBags: 0.1, beauty: 0.0925, snacks: 0.1, home: 0.1, phoneCases: 0.1 } },
        { kind: 'percent', id: 'dynamic', capPerItem: 60_000, rate: { clothes: 0.08, shoesBags: 0.08, beauty: 0.07, snacks: 0.065, home: 0.08, phoneCases: 0.03 } },
        { kind: 'order', id: 'order', amount: 1250 },
      ],
      sources: [
        { fee: 'commission', url: 'https://seller-id.tokopedia.com/university/essay?knowledge_id=5411650459305729&lang=en' },
        { fee: 'dynamic', url: 'https://seller-id.tokopedia.com/university/essay?knowledge_id=6385751723132688&lang=en' },
        { fee: 'order', url: 'https://seller-id.tokopedia.com/university/essay?knowledge_id=2767365667784464&lang=en' },
      ],
    },
    lazada: null,
  },
}
