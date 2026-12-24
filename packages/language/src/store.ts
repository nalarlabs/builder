// The words the store itself says ("Sold out", "Menu"), in the store's language. Compiled by Paraglide: npm run prep.
import type { Locale } from '@store/schema'
import * as messages from './paraglide/messages.js'

type Vars = Record<string, string | number>
type Message = (vars: Vars, options: { locale: Locale }) => string
export type StoreT = (key: string, vars?: Vars) => string
const all = messages as unknown as Record<string, Message>

export const storeT = (locale: Locale): StoreT => (key, vars = {}) => {
  const m = all[key]
  if (!m) { if (process.env.NODE_ENV !== 'production') throw new Error(`No store text "${key}"`); return '' }
  return m(vars, { locale })
}
