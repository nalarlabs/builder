import type { Category, FeeId, Marketplace } from '../data/fees'

export type CalcCopy = {
  marketplaces: Record<Marketplace, string>
  /** TikTok Shop and Tokopedia share one seller account and one fee list in Indonesia. */
  tiktokIndonesia: string
  fees: Record<FeeId | 'own' | 'extra', string>
  ordersUnit: string
  waived: string
  smallNote: string
  extraNote: string
  highNote: string
  cappedNote: string
  unconfirmed: string
  share: string
  total: string
  needRate: string
  fixField: string
  errorPrice: string
  errorOrders: string
  errorRate: string
  spoken: string
}

export type Copy = {
  title: string
  description: string
  skip: string
  draft: string
  nativeRead: string
  languages: string
  headerCta: string
  hero: {
    /** The highlighted words sit between the two halves of the first sentence. */
    before: string; mark: string; after: string; second: string
    sub: string; cta: string; ctaFees: string; ctaTalk: string; status: string
    /** Signs over the two shops: the marketplace shop stays open, the own store is not ready yet. */
    stillOpen: string; soon: string
    market: { name: string; line: string; yours: string; alt: string }
    own: { name: string; line: string; alt: string }
  }
  templates: { heading: string; intro: string; strip: string; alt: string; items: Record<string, string> }
  how: { heading: string; soon: string; steps: { title: string; body: string }[] }
  calc: {
    heading: string; intro: string; noscript: string
    country: string; countries: { TH: string; ID: string }
    marketplace: string; category: string; categories: Record<Category, string>; ownCategory: string
    price: string; priceHint: string; orders: string
    ownRate: string; ownRateHint: string
    extra: string; extraHint: string
    result: string; sales: string; workings: string; amount: string
    notIncluded: string; checked: string; sources: string
    honestHeading: string; honest: string[]
    ui: CalcCopy
  }
  faq: { heading: string; items: { q: string; a: string }[] }
  join: {
    heading: string; intro: string; preview: string
    want: string; talk: string; talkNote: string; wait: string; waitNote: string
    name: string; contact: string; contactHint: string
    send: string; done: string; missing: string
  }
  footer: { marks: string; privacy: string }
}
