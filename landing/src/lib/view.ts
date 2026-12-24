// Turns a result into the words and numbers on screen. Shared by the built page and the live calculator.
import { FEES_CHECKED_ON, SCHEDULES, type Country, type Marketplace } from '../data/fees'
import type { CalcCopy } from '../i18n/types'
import type { Result } from './calc'
import { count, money, percent, type Lang } from './numbers'

const put = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '')

export const EXAMPLE_PRICE: Record<Country, number> = { TH: 350, ID: 120_000 }
export const EXAMPLE_ORDERS = 120

export const marketplaceName = (m: Marketplace, country: Country, t: CalcCopy) =>
  m === 'tiktok' && country === 'ID' ? t.tiktokIndonesia : t.marketplaces[m]

/** Links to the official pages behind the rates, named in the reader's language. */
export const sourceLinks = (m: Marketplace, country: Country, t: CalcCopy) =>
  (SCHEDULES[country][m]?.sources ?? []).map((s) => ({ url: s.url, label: `${marketplaceName(m, country, t)}: ${t.fees[s.fee]}` }))

export function view(result: Result, input: { country: Country; orders: number }, lang: Lang, t: CalcCopy) {
  const { country, orders } = input
  const baht = (n: number, digits = 0) => money(n, country, lang, digits)
  const perOrder = country === 'TH' ? Number(result.perOrder.toFixed(result.perOrder < 100 ? 1 : 0)) : Math.round(result.perOrder)
  return {
    total: baht(result.total),
    share: put(t.share, {
      share: percent(result.share, lang, 1),
      perOrder: baht(perOrder, Number.isInteger(perOrder) ? 0 : 1),
    }),
    sales: baht(result.sales),
    rows: result.lines.map((l) => ({
      label: t.fees[l.id],
      how: l.waived
        ? t.waived
        : l.perOrder !== null
          ? `${baht(l.perOrder, Number.isInteger(l.perOrder) ? 0 : 2)} × ${count(orders, lang)} ${t.ordersUnit}`
          : `${percent(l.rate ?? 0, lang)} × ${baht(result.sales)}`,
      amount: baht(l.amount),
    })),
    notes: [
      ...(result.lines.some((l) => l.id === 'extra' || l.id === 'own') ? [] : [t.extraNote]),
      ...(result.share > 0.5 ? [t.highNote] : []),
      ...(result.lines.some((l) => l.small) ? [t.smallNote] : []),
      ...(result.lines.some((l) => l.capped) ? [t.cappedNote] : []),
    ],
    spoken: put(t.spoken, { total: baht(result.total) }),
  }
}

const DATE_LOCALE: Record<Lang, string> = { th: 'th-TH-u-ca-buddhist-nu-latn', id: 'id-ID', en: 'en-GB' }
export const checkedDate = (lang: Lang) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(FEES_CHECKED_ON)).replace(/พ\.ศ\.\s*/, '')
