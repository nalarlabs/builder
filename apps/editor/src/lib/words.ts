'use client'
import { useCallback } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@store/schema'

export type Vars = Record<string, string | number>
export type T = (key: string, vars?: Vars) => string
/** Words for the seller's own screens. Dots in code are underscores in packages/language/messages/app: core.done reads core_done. */
export function useT(): T {
  const t = useTranslations()
  return useCallback((key, vars) => t(key.replace(/[.-]/g, '_') as never, vars as never), [t])
}
export const useUiLocale = () => useLocale() as Locale
/** For code outside components (toasts from actions). StoreApp keeps it on the current language. */
let now: T = (k) => k
export const setWords = (t: T) => { now = t }
export const tt: T = (k, v) => now(k, v)
