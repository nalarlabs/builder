import type { Country, Currency } from './types'

const EXPONENT: Record<Currency, number> = { THB: 2, IDR: 0 }
const STYLE: Record<Currency, { tag: string; sign: string }> = { THB: { tag: 'en-US', sign: '฿' }, IDR: { tag: 'id-ID', sign: 'Rp' } }

/** ฿1,290 / Rp129.000. Satang show only when there are some. Grouping follows the currency, not the language. */
export function money(minor: number, currency: Currency): string {
  const e = EXPONENT[currency], { tag, sign } = STYLE[currency]
  const frac = minor % 10 ** e === 0 ? 0 : e
  return sign + (minor / 10 ** e).toLocaleString(tag, { minimumFractionDigits: frac, maximumFractionDigits: frac })
}
/** Whole baht or rupiah (as in our sample data) to minor units. */
export const toMinor = (major: number, currency: Currency) => Math.round(major * 10 ** EXPONENT[currency])
export const fromMinor = (minor: number, currency: Currency) => minor / 10 ** EXPONENT[currency]
export const MAX_PRICE: Record<Currency, number> = { THB: 100_000_000_00, IDR: 100_000_000_000 }

/** What a seller typed, as minor units. null = not a price. "1,290" and "1.290" both read as 1290 where that is the custom. */
export function parsePrice(text: string, currency: Currency): number | null {
  let s = text.replace(/[฿\s\u00a0]|Rp\.?|THB|IDR|,-$/gi, '')
  if (!s) return null
  // '15rb' and '1,5jt' are how prices are written in Indonesian chats
  const short = currency === 'IDR' && /^(\d{1,4})(?:[.,](\d{1,2}))?(rb|ribu|k|jt|juta)$/i.exec(s)
  if (short) s = String(Math.round(Number(`${short[1]}.${short[2] ?? 0}`) * (/^j/i.test(short[3]) ? 1_000_000 : 1000)))
  if (currency === 'IDR') s = s.replace(/[.,](?=\d{3}(?:\D|$))/g, '')
  else s = s.replace(/,(?=\d{3}(?:\D|$))/g, '')
  if (currency === 'IDR' ? !/^\d+$/.test(s) : !/^\d+(?:\.\d{1,2})?$/.test(s)) return null
  const n = toMinor(Number(s), currency)
  return Number.isSafeInteger(n) && n > 0 && n <= MAX_PRICE[currency] ? n : null
}
export const currencyOf = (c: Country): Currency => (c === 'TH' ? 'THB' : 'IDR')
