import type { Country, Locale } from '../types'

/** ฿1,290 / Rp129.000. No decimals (localization.md 6). Grouping follows the currency, not the UI language. */
export function money(amount: number, country: Country): string {
  const frac = Number.isInteger(amount) ? 0 : 2 // e.g. ฿0.90 per checkout above Growth
  if (country === 'TH') return '฿' + amount.toLocaleString('en-US', { minimumFractionDigits: frac, maximumFractionDigits: frac })
  return 'Rp' + amount.toLocaleString('id-ID', { minimumFractionDigits: frac, maximumFractionDigits: frac })
}

/** Dates: Thai UI shows the Buddhist year (founder decision). */
export function dateShort(iso: string, locale: Locale): string {
  const d = new Date(iso)
  const tag = locale === 'th' ? 'th-TH-u-ca-buddhist' : locale === 'id' ? 'id-ID' : 'en-GB'
  return d.toLocaleDateString(tag, { day: 'numeric', month: 'short', year: 'numeric' })
}

export function timeShort(iso: string, locale: Locale): string {
  const d = new Date(iso)
  const tag = locale === 'th' ? 'th-TH' : locale === 'id' ? 'id-ID' : 'en-GB'
  return d.toLocaleTimeString(tag, { hour: '2-digit', minute: '2-digit' })
}

export const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 9)
