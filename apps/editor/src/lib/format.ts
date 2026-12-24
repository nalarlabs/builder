import type { Locale } from '@store/schema'

const TAG: Record<Locale, string> = { th: 'th-TH-u-ca-buddhist', id: 'id-ID', en: 'en-GB' }
/** 23 Dec 2026 / 23 ธ.ค. 2569: Thai screens show the Buddhist year. */
export const dateShort = (iso: string, l: Locale) => new Date(iso).toLocaleDateString(TAG[l], { day: 'numeric', month: 'short', year: 'numeric' })
export const timeShort = (iso: string, l: Locale) => new Date(iso).toLocaleTimeString(TAG[l], { hour: '2-digit', minute: '2-digit' })
export function relativeTime(iso: string, l: Locale, justNow: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000, abs = Math.abs(diff)
  if (abs < 60) return justNow
  const f = new Intl.RelativeTimeFormat(TAG[l], { numeric: 'auto' })
  return abs < 3600 ? f.format(Math.round(diff / 60), 'minute') : abs < 86400 ? f.format(Math.round(diff / 3600), 'hour') : f.format(Math.round(diff / 86400), 'day')
}
export async function copyText(t: string): Promise<boolean> { try { await navigator.clipboard.writeText(t); return true } catch { return false } }
