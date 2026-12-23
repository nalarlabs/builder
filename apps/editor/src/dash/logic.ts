// The rules behind Home, Products and Settings. No DOM here, so they can be unit tested.
import {
  MAX_PRODUCTS, MAX_VARIANTS, cleanText, money, parseOwnKey, parsePrice, productSchema, variantKeys,
  type Country, type Currency, type Locale, type OwnerProduct, type ProductInput, type StoreDoc,
} from '@store/schema'
import { fillExtra } from '@store/templates'

export const WANT_PRODUCTS = 3

export interface Step { key: 'logo' | 'photo' | 'products' | 'chat' | 'publish'; done: boolean; to: string }
/** The setup checklist: only things really done are ticked. A step the design has no place for is left out. */
export function checklist(x: { doc: StoreDoc; products: number; chatHandle: string; live: boolean }): Step[] {
  const find = (type: 'header' | 'hero') => x.doc.sections.find((s) => s.type === type)
  const step = (key: Step['key'], done: boolean, to: string): Step => ({ key, done, to })
  const header = find('header'), hero = find('hero')
  return [
    ...(header ? [step('logo', !!parseOwnKey(header.props.logo), 'editor')] : []),
    ...(hero ? [step('photo', !!parseOwnKey(hero.props.image), 'editor')] : []),
    step('products', x.products >= WANT_PRODUCTS, 'products/new'),
    step('chat', !!x.chatHandle, 'settings'),
    step('publish', x.live, 'editor?publish=1'),
  ]
}

/** 129000 → "1,290" (THB) or "129.000" (IDR): what goes inside a price box. */
export const priceText = (minor: number, c: Currency) => money(minor, c).replace(/^(฿|Rp)/, '')

export const atLimit = (count: number) => count >= MAX_PRODUCTS

export const matches = (p: OwnerProduct, q: string) => {
  const n = q.trim().toLocaleLowerCase()
  return !n || [p.name, ...Object.values(p.i18n ?? {}).map((x) => x.name ?? '')].some((s) => s.toLocaleLowerCase().includes(n))
}

export function move<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list
  const out = [...list]
  out.splice(to, 0, ...out.splice(from, 1))
  return out
}

// ---------- the product form ----------
export interface Option { name: string; values: string[] }
export interface Variant { price?: string; stock?: string }
export interface Form {
  name: string; description: string; price: string; compareAt: string
  options: Option[]; variants: Record<string, Variant>
  track: boolean; stock: string; hideSold: boolean; hidden: boolean
  name2: string; description2: string
}

export function formOf(p: OwnerProduct | undefined, c: Currency, extra?: Locale): Form {
  const variants: Record<string, Variant> = {}
  for (const k of variantKeys(p?.options)) {
    const price = p?.variantPrices?.[k], stock = p?.variantStock?.[k]
    variants[k] = { ...(price !== undefined && price !== p?.price ? { price: priceText(price, c) } : {}), ...(stock !== undefined ? { stock: String(stock) } : {}) }
  }
  const other = extra ? p?.i18n?.[extra] : undefined
  return {
    name: p?.name ?? '', description: p?.description ?? '', price: p ? priceText(p.price, c) : '', compareAt: p?.compareAt ? priceText(p.compareAt, c) : '',
    options: p?.options?.map((o) => ({ name: o.name, values: [...o.values] })) ?? [], variants,
    track: !!p?.trackStock, stock: p?.stock !== undefined ? String(p.stock) : '', hideSold: !!p?.hideWhenSoldOut, hidden: !!p?.hidden,
    name2: other?.name ?? '', description2: other?.description ?? '',
  }
}

/** A typed value as the server takes it; " / " separates options in a combination, so it can't be inside one. */
export const cleanValue = (s: string) => clean(s).trim().replace(/\s+\/\s+/g, '/')
const clean = cleanText
export const digits = (s: string) => s.replace(/\D/g, '').slice(0, 7)

/** The options that really make combinations. */
export const usedOptions = (options: Option[]) => options.filter((o) => o.values.length)

/** Each error is a word key. */
export interface Errors { name?: string; price?: string; compareAt?: string; options?: string; variants?: string; stock?: string; other?: string }
export type Result = { input: ProductInput; errors?: undefined } | { input?: undefined; errors: Errors }

export function toInput(f: Form, x: { photos: string[]; currency: Currency; extra?: Locale; old?: OwnerProduct }): Result {
  const errors: Errors = {}
  const name = clean(f.name).trim()
  if (!name) errors.name = 'dash.prod.errName'
  const price = parsePrice(f.price, x.currency)
  if (price === null) errors.price = 'dash.prod.errPrice'
  const compareAt = f.compareAt.trim() ? parsePrice(f.compareAt, x.currency) : undefined
  if (compareAt === null) errors.compareAt = 'dash.prod.errPrice'
  else if (compareAt !== undefined && price !== null && compareAt <= price) errors.compareAt = 'dash.prod.errWas'

  // '30ml' and '30ML' are one value, 'Size' and 'size' one option
  const low = (s: string) => s.trim().toLocaleLowerCase()
  const options = usedOptions(f.options).map((o) => ({ name: clean(o.name).trim(), values: o.values }))
  const keys = variantKeys(options)
  if (options.some((o) => !o.name)) errors.options = 'dash.prod.errOptName'
  else if (new Set(options.map((o) => low(o.name))).size !== options.length) errors.options = 'dash.prod.errOptTwice'
  else if (options.some((o) => new Set(o.values.map(low)).size !== o.values.length)) errors.options = 'dash.prod.errValTwice'
  else if (keys.length > MAX_VARIANTS) errors.options = 'dash.prod.tooMany'

  const variantPrices: Record<string, number> = {}, variantStock: Record<string, number> = {}
  if (!errors.options) for (const k of keys) {
    const v = f.variants[k]
    if (v?.price?.trim()) {
      const n = parsePrice(v.price, x.currency)
      if (n === null) errors.variants = 'dash.prod.errPrice'
      else if (n !== price) variantPrices[k] = n
    }
    if (f.track) {
      if (v?.stock) variantStock[k] = Math.min(Number(v.stock), 1_000_000)
      else errors.stock = 'dash.prod.errStock'
    }
  }
  if (f.track && !keys.length && !f.stock) errors.stock = 'dash.prod.errStock'
  if (Object.keys(errors).length) return { errors }

  const i18n = { ...x.old?.i18n }
  if (x.extra) {
    const n = clean(f.name2).trim(), d = clean(f.description2).trim()
    if (n || d) i18n[x.extra] = { ...(n ? { name: n } : {}), ...(d ? { description: d } : {}) }
    else delete i18n[x.extra]
  }
  const parsed = productSchema.safeParse({
    name, description: clean(f.description).trim(), price, photos: x.photos, hidden: f.hidden, trackStock: f.track, hideWhenSoldOut: f.track && f.hideSold,
    ...(compareAt ? { compareAt } : {}),
    ...(options.length ? { options } : {}),
    ...(Object.keys(variantPrices).length ? { variantPrices } : {}),
    ...(f.track && keys.length ? { variantStock } : {}),
    ...(f.track && !keys.length ? { stock: Math.min(Number(f.stock), 1_000_000) } : {}),
    ...(Object.keys(i18n).length ? { i18n } : {}),
  })
  return parsed.success ? { input: parsed.data } : { errors: { other: 'err.invalid' } }
}

// ---------- store languages ----------
export const storeLanguages = (country: Country): Locale[] => [country === 'TH' ? 'th' : 'id', 'en']
/** Changes which language is which. Texts stay as they are; choosing the extra one as main swaps the two. */
export function setLanguages(d: StoreDoc, main: Locale, extra: Locale | undefined) {
  const next = extra === main ? (d.language !== main ? d.language : undefined) : extra
  d.language = main
  if (next) { d.extraLanguage = next; fillExtra(d) }
  else delete d.extraLanguage
}
