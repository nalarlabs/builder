// UI strings. Each area owns one file (core, editor, storefront, onboarding, dashboard) so
// people can work in parallel. Keys are namespaced by area: 'editor.publish'.
// Thai and Indonesian strings are AI drafts (founder decision, localization.md 12.4).
// Indonesian voice: friendly-professional "kamu". Thai: neutral polite.
import { useApp } from '../state/store'
import type { Locale } from '../types'
import core from './core'
import editor from './editor'
import storefront from './storefront'
import onboarding from './onboarding'
import dashboard from './dashboard'
import gallery from './gallery'

export type Dict = Record<Locale, Record<string, string>>

const ALL: Dict = { en: {}, th: {}, id: {} }
for (const d of [core, editor, storefront, onboarding, dashboard, gallery] as Dict[]) {
  for (const l of ['en', 'th', 'id'] as Locale[]) Object.assign(ALL[l], d[l])
}

export function translate(locale: Locale, key: string, vars?: Record<string, string | number>): string {
  let s = ALL[locale][key] ?? ALL.en[key] ?? key
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v))
  return s
}

/** Editor / dashboard chrome: follows the owner's UI language. */
export function useT() {
  const locale = useApp((s) => s.uiLocale)
  return (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars)
}

/** Storefront system text (Add to cart, Checkout…): follows the store's language, not the UI language. */
export function useStoreT() {
  const locale = useApp((s) => s.draft.language)
  return (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars)
}
