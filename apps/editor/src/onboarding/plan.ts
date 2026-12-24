// The answers, and what they turn into. Kept apart from the screens so it can be tested.
import { COUNTRY, currencyOf, normalizeHandle, parsePrice, type Country, type Locale, type StoreDoc } from '@store/schema'
import { CATEGORY_THEME, CATEGORY_TYPE, fillExtra, generateStore, planTemplate, suggestedThemes, themeById, type Category, type Theme } from '@store/templates'

export interface Answers {
  country: Country | null
  name: string
  cats: Category[]
  where: string[] // only helps the seller think; never sent anywhere
  handle: string
  noChat: boolean
  lang: Locale | null
  alsoEn: boolean
  prods: { name: string; price: string }[]
}
export const EMPTY: Answers = { country: null, name: '', cats: [], where: [], handle: '', noChat: false, lang: null, alsoEn: false, prods: [{ name: '', price: '' }] }

/** Best guess from the clock of this phone or laptop. The seller sees it and can change it. */
export const guessCountry = (zone: string): Country | null => (zone === 'Asia/Bangkok' ? 'TH' : ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura', 'Asia/Pontianak'].includes(zone) ? 'ID' : null)
export const mainLanguage = (a: Answers): Locale => a.lang ?? COUNTRY[a.country ?? 'TH'].language
export const chatHandle = (a: Answers) => (a.noChat || !a.handle.trim() || !a.country ? null : normalizeHandle(a.country, a.handle))
export const chatOk = (a: Answers) => a.noChat || !a.handle.trim() || !!chatHandle(a)

/** Rows with something typed. price null = not a price. */
export const typedProducts = (a: Answers) => a.prods.map((p) => ({ name: p.name.trim(), price: parsePrice(p.price, currencyOf(a.country ?? 'TH')), empty: !p.name.trim() && !p.price.trim() })).filter((p) => !p.empty)
export const rowOk = (a: Answers, i: number) => typedProducts({ ...a, prods: [a.prods[i]] }).every((p) => p.name && p.price)
export const productsOk = (a: Answers) => typedProducts(a).every((p) => p.name && p.price !== null && p.price > 0)

/** The 3 looks to offer: our suggestion first; with a second kind of product the last one comes from that kind. */
export function lookChoices(category: Category, category2?: Category): Theme[] {
  const first = themeById(CATEGORY_THEME[category])
  const rest = suggestedThemes(CATEGORY_TYPE[category], category2 && CATEGORY_TYPE[category2]).filter((t) => t.id !== first.id)
  return [first, ...(rest.length > 2 ? [rest[0], rest[rest.length - 1]] : rest)]
}

export function firstDoc(a: Answers, themeId?: string, keepColours = false): StoreDoc {
  const category = a.cats[0] ?? 'other', language = mainLanguage(a)
  const doc = generateStore({ storeName: a.name.trim(), category, category2: a.cats[1], country: a.country ?? 'TH', language, hasChat: !!chatHandle(a), themeId: CATEGORY_THEME[category] })
  if (a.alsoEn && language !== 'en') { doc.extraLanguage = 'en'; fillExtra(doc) }
  return themeId && themeId !== doc.themeId ? planTemplate(doc, themeId, keepColours) : doc
}
