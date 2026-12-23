import { cookies } from 'next/headers'
import { getRequestConfig } from 'next-intl/server'
import { LOCALES, type Locale } from '@store/schema'
import { loadEditorMessages } from '@store/language/editor'
import { themeStrings } from '@store/templates'

/** The seller's own language: a cookie set by the language menu, English until they choose. */
export const LOCALE_COOKIE = 'ui-locale'
export async function uiLocale(): Promise<Locale> {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value as Locale
  return LOCALES.includes(v) ? v : 'en'
}
export default getRequestConfig(async () => { const locale = await uiLocale(); return { locale, messages: { ...(await loadEditorMessages(locale)), ...themeStrings(locale) }, timeZone: 'Asia/Bangkok' } })
