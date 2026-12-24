// The answers, and what they turn into. Kept apart from the screens so it can be tested.
import { COUNTRY, currencyOf, normalizeHandle, parsePrice, type Country, type Locale, type Product, type PublicStore, type StoreDoc } from '@store/schema'
import { CATEGORY_THEME, CATEGORY_TYPE, fillExtra, generateStore, planTemplate, suggestedThemes, themeById, type Category, type Theme } from '@store/templates'
import { demoStore } from '@/gallery/demo'

export interface Answers {
  country: Country | null
  name: string
  cats: Category[]
  where: string[] // only helps the seller think; never sent anywhere
  handle: string
  noChat: boolean
  lang: Locale | null
  alsoEn: boolean
  /** photo = key of a picture that is only in this browser yet (photos.ts) */
  prods: { name: string; price: string; photo?: string }[]
  /** A ready-made palette, or null = we choose. */
  palette: string | null
}
export const EMPTY: Answers = { country: null, name: '', cats: [], where: [], handle: '', noChat: false, lang: null, alsoEn: false, prods: [{ name: '', price: '' }], palette: null }
export const MAX_FIRST = 10 // products at sign-up
/** Eight palettes that differ at a glance, each from one of our templates. */
export const FIRST_PALETTES = ['soft-glow-beauty', 'chilli-jar', 'warm-kitchen-food', 'loud-tee', 'calm-home-living', 'primary-room', 'jewel-box', 'concrete']

/** Best guess from the clock of this phone or laptop. The seller sees it and can change it. */
export const guessCountry = (zone: string): Country | null => (zone === 'Asia/Bangkok' ? 'TH' : ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura', 'Asia/Pontianak'].includes(zone) ? 'ID' : null)
export const mainLanguage = (a: Answers): Locale => a.lang ?? COUNTRY[a.country ?? 'TH'].language
export const chatHandle = (a: Answers) => (a.noChat || !a.handle.trim() || !a.country ? null : normalizeHandle(a.country, a.handle))
export const chatOk = (a: Answers) => a.noChat || !a.handle.trim() || !!chatHandle(a)

/** Rows with something typed. price null = not a price. */
export const typedProducts = (a: Answers) => a.prods.map((p) => ({ name: p.name.trim(), price: parsePrice(p.price, currencyOf(a.country ?? 'TH')), photo: p.photo, empty: !p.name.trim() && !p.price.trim() && !p.photo })).filter((p) => !p.empty)
export const rowOk = (a: Answers, i: number) => typedProducts({ ...a, prods: [a.prods[i]] }).every((p) => p.name && p.price)
export const productsOk = (a: Answers) => typedProducts(a).every((p) => p.name && p.price !== null && p.price > 0)

/** The 3 looks to offer: our suggestion first; with a second kind of product the last one comes from that kind. */
export function lookChoices(category: Category, category2?: Category): Theme[] {
  const first = themeById(CATEGORY_THEME[category])
  const rest = suggestedThemes(CATEGORY_TYPE[category], category2 && CATEGORY_TYPE[category2]).filter((t) => t.id !== first.id)
  return [first, ...(rest.length > 2 ? [rest[0], rest[rest.length - 1]] : rest)]
}

export function firstDoc(a: Answers, themeId?: string, keepColours = !!a.palette): StoreDoc {
  const category = a.cats[0] ?? 'other', language = mainLanguage(a)
  const doc = generateStore({ storeName: a.name.trim(), category, category2: a.cats[1], country: a.country ?? 'TH', language, hasChat: !!chatHandle(a), themeId: CATEGORY_THEME[category] })
  if (a.alsoEn && language !== 'en') { doc.extraLanguage = 'en'; fillExtra(doc) }
  if (a.palette && keepColours) doc.paletteId = a.palette
  return themeId && themeId !== doc.themeId ? planTemplate(doc, themeId, keepColours) : doc
}
/** The seller's first products as buyers will see them, before the store exists. */
export const firstProducts = (a: Answers): Product[] => typedProducts(a).flatMap((p, i) => (p.name && p.price ? [{ id: `new-${i}`, code: `new0000${i}`, name: p.name, price: p.price, description: '', photos: p.photo ? [p.photo] : [] }] : []))
/** What a template would look like for these answers. Stand-in products only while there are none of their own. */
export function lookOf(a: Answers, themeId = CATEGORY_THEME[a.cats[0] ?? 'other']): PublicStore {
  const products = firstProducts(a)
  return demoStore({ doc: firstDoc(a), products, country: a.country ?? 'TH', chatHandle: chatHandle(a) ?? undefined, themeId, keepColours: !!a.palette, examples: !products.length, wide: false })
}
