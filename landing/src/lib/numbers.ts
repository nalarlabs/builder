import { CURRENCY, type Country } from '../data/fees'

export type Lang = 'th' | 'id' | 'en'
const LOCALE: Record<Lang, string> = { th: 'th-TH-u-nu-latn', id: 'id-ID', en: 'en-GB' }

/**
 * Reads money and counts the way sellers type them: "1.500", "1,500", "1500", "Rp 1.500.000", "99,50".
 * A dot or comma followed by exactly three digits is a thousands mark; anything else is a decimal.
 * Indonesian short forms work too: "120rb", "1,5jt". Returns null when it is not a number.
 */
export function readAmount(text: string): number | null {
  const t = text.replace(/[\s฿]|rp\.?/gi, '')
  const short = /^(\d+(?:[.,]\d+)?)(rb|ribu|k|jt|juta)$/i.exec(t)
  if (short) return Math.round(Number(short[1].replace(',', '.')) * (/^j/i.test(short[2]) ? 1e6 : 1e3))
  if (!/^\d[\d.,]*$/.test(t)) return null
  const n = t.replace(/[.,](?=\d{3}(?:[.,]|$))/g, '').replace(',', '.')
  return /^\d+(\.\d*)?$/.test(n) ? Number(n) : null
}

/** Reads a percent. Both "8,25" and "8.25" are decimals; there are no thousands in a percent. */
export function readPercent(text: string): number | null {
  const t = text.replace(/[\s%]/g, '').replace(',', '.')
  return /^(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : null
}

export function money(n: number, country: Country, lang: Lang, digits = 0): string {
  const num = new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)
  return CURRENCY[country] === 'THB' ? `฿${num}` : `Rp${num}`
}

export const count = (n: number, lang: Lang) => new Intl.NumberFormat(LOCALE[lang]).format(n)

export const percent = (fraction: number, lang: Lang, digits = 2) =>
  `${new Intl.NumberFormat(LOCALE[lang], { maximumFractionDigits: digits }).format(Number((fraction * 100).toFixed(6)))}%`
