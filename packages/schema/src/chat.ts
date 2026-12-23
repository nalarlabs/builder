// The chat button: opens the seller's LINE or WhatsApp with the product name and link typed in.
import type { Chat, Country } from './types'

/** The seller's LINE ID or WhatsApp number in one clean form. null = it can't be right. */
export function normalizeHandle(country: Country, raw: string): string | null {
  const v = raw.trim()
  if (country === 'TH') return /^@?[a-z0-9][a-z0-9._-]{2,29}$/i.test(v) ? v.toLowerCase() : null
  let d = v.replace(/[\s().-]/g, '').replace(/^\+/, '').replace(/^00/, '')
  if (d.startsWith('0')) d = '62' + d.slice(1)
  else if (d.startsWith('8')) d = '62' + d
  return /^62\d{8,13}$/.test(d) || /^(?!62)[1-9]\d{8,14}$/.test(d) ? '+' + d : null
}
export const chatFor = (country: Country, handle?: string | null): Chat | undefined =>
  handle ? { app: country === 'TH' ? 'line' : 'whatsapp', handle } : undefined

/** LINE takes a typed message only for shop accounts (@name). A personal ID opens the chat without it. */
export const chatTakesMessage = (c: Chat) => c.app === 'whatsapp' || c.handle.startsWith('@')
export function chatUrl(c: Chat, message = ''): string {
  const text = encodeURIComponent(message)
  if (c.app === 'whatsapp') return `https://wa.me/${c.handle.replace(/\D/g, '')}${text ? `?text=${text}` : ''}`
  if (c.handle.startsWith('@')) return text ? `https://line.me/R/oaMessage/${encodeURIComponent(c.handle)}/?${text}` : `https://line.me/R/ti/p/${encodeURIComponent(c.handle)}`
  return `https://line.me/ti/p/~${encodeURIComponent(c.handle)}`
}
