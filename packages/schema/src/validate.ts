// What the server accepts. The browser is never trusted: every save runs through these.
import { z } from 'zod'
import { SECTION_TYPES, type OwnPage, type Section, type StoreDoc } from './types'
import { isPagePath } from './slug'
import { SECTION_SPEC, SETTING_VALUES, MAX_MENU, MAX_PAGES, MAX_SECTIONS, isTextKind, type FieldSpec } from './spec'
import { CARD_LAYOUTS, LAYOUTS, PRODUCT_LAYOUTS } from './layouts'
import { MAX_PHOTOS, OWN_KEY, isStoredImageKey } from './images'
import { cleanText } from './doc'
import { MAX_OPTIONS, MAX_VARIANTS, variantKeys } from './product'

export const localeSchema = z.enum(['en', 'th', 'id'])
export const countrySchema = z.enum(['TH', 'ID'])
const id = z.string().regex(/^[A-Za-z0-9_-]{1,40}$/)
const themeId = z.string().regex(/^[a-z0-9-]{2,40}$/)
// letters from any language; tabs and other control characters become spaces
const words = (max: number) => z.string().max(max * 2 + 200).transform(cleanText).pipe(z.string().max(max))

function fieldSchema(f: FieldSpec): z.ZodType {
  if (f.kind === 'image') return z.string().max(120).refine(isStoredImageKey, 'not a picture key')
  if (f.kind === 'product') return z.union([z.uuid(), z.literal('')])
  return words(f.max * 2) // the editor warns at max; the server only stops abuse
}
function settingSchema(k: string): z.ZodType {
  const v = SETTING_VALUES[k]
  if (v === 'menu') return z.array(words(40)).max(MAX_MENU)
  return z.union(v.map((x) => z.literal(x)) as [z.ZodLiteral, z.ZodLiteral])
}
function propsSchema(fields: FieldSpec[], settings: string[] = []) {
  const shape: Record<string, z.ZodType> = {}
  for (const f of fields) { shape[f.key] = fieldSchema(f).optional(); if (isTextKind(f.kind)) shape[f.key + 'Hint'] = words(300).optional() }
  for (const s of settings) shape[s] = settingSchema(s).optional()
  return z.strictObject(shape)
}
function overlaySchema(fields: FieldSpec[], settings: string[] = []) {
  const shape: Record<string, z.ZodType> = {}
  for (const f of fields) if (isTextKind(f.kind)) shape[f.key] = fieldSchema(f).optional()
  if (settings.includes('menu')) shape.menu = settingSchema('menu').optional()
  return z.partialRecord(localeSchema, z.strictObject(shape)).optional()
}
const sectionSchemas = SECTION_TYPES.map((type) => {
  const sp = SECTION_SPEC[type]
  const item = sp.item && z.strictObject({ id, type: z.literal(sp.item.type), props: propsSchema(sp.item.fields, sp.item.settings), i18n: overlaySchema(sp.item.fields) })
  return z.strictObject({
    id, type: z.literal(type), variant: z.enum(LAYOUTS[type] as [string]), scheme: z.enum(['scheme-1', 'scheme-2', 'scheme-3', 'scheme-4']),
    hiddenOn: z.strictObject({ phone: z.boolean().optional(), desktop: z.boolean().optional() }).optional(),
    hidden: z.boolean().optional(), off: z.boolean().optional(), optional: z.boolean().optional(), auto: z.string().max(20_000).optional(),
    props: propsSchema(sp.fields, sp.settings), i18n: overlaySchema(sp.fields, sp.settings),
    items: item ? z.array(item).max(sp.item!.max).optional() : z.undefined().optional(),
  })
})
const anySection = z.discriminatedUnion('type', sectionSchemas as unknown as [(typeof sectionSchemas)[0]])
const pageTitle = words(60).refine((s) => s.trim().length > 0, 'page name is empty')
const ownPage = z.strictObject({
  id, path: z.string().refine(isPagePath, 'not a page address'), title: pageTitle,
  i18n: z.partialRecord(localeSchema, z.strictObject({ title: words(60).optional() })).optional(),
  noMenu: z.boolean().optional(), hidden: z.boolean().optional(), sections: z.array(anySection).max(MAX_SECTIONS),
})
export const docSchema = z.strictObject({
  name: words(60).refine((s) => s.trim().length > 0, 'name is empty'),
  themeId, corners: z.enum(['sharp', 'soft', 'round']).optional(), spacing: z.enum(['compact', 'comfortable', 'airy']).optional(),
  buttons: z.enum(['filled', 'outline']).optional(), card: z.enum(CARD_LAYOUTS).optional(), paletteId: themeId.optional(), fontId: themeId.optional(),
  category: z.string().max(40).optional(), language: localeSchema, extraLanguage: localeSchema.optional(),
  sections: z.array(anySection).min(1).max(MAX_SECTIONS + 10),
  seo: z.strictObject({ title: words(70).optional(), description: words(200).optional() }).optional(),
  pages: z.strictObject({ product: z.strictObject({ layout: z.enum(PRODUCT_LAYOUTS).optional(), related: z.boolean().optional() }).optional(), own: z.array(ownPage).max(MAX_PAGES).optional() }).optional(),
}).superRefine((d, ctx) => {
  const secs = d.sections as unknown as Section[]
  const own = (d.pages?.own ?? []) as unknown as OwnPage[]
  const ids = [...secs, ...own.flatMap((p) => p.sections)].flatMap((s) => [s.id, ...(s.items ?? []).map((i) => i.id)]).concat(own.map((p) => p.id))
  if (new Set(ids).size !== ids.length) ctx.addIssue({ code: 'custom', message: 'two parts share an id' })
  for (const t of ['header', 'footer'] as const) if (secs.filter((s) => s.type === t).length !== 1) ctx.addIssue({ code: 'custom', message: `needs exactly one ${t}` })
  if (own.some((p) => p.id === 'home' || p.id === 'product')) ctx.addIssue({ code: 'custom', message: 'not a page id' })
  if (new Set(own.map((p) => p.path)).size !== own.length) ctx.addIssue({ code: 'custom', message: 'two pages share an address' })
  if (own.some((p) => p.sections.some((s) => ['announcement-bar', 'header', 'footer'].includes(s.type)))) ctx.addIssue({ code: 'custom', message: 'the top and bottom are shared' })
  if (d.extraLanguage === d.language) ctx.addIssue({ code: 'custom', message: 'same language twice' })
})
export const parseDoc = (x: unknown) => docSchema.safeParse(x) as unknown as { success: true; data: StoreDoc } | { success: false; error: z.ZodError }

const cents = z.number().int().positive().max(1e13)
const stock = z.number().int().min(0).max(1_000_000)
export const productSchema = z.strictObject({
  name: words(120).refine((s) => s.trim().length > 0, 'name is empty'),
  description: words(5000).default(''),
  price: cents, compareAt: cents.optional(),
  photos: z.array(z.string().regex(OWN_KEY)).max(MAX_PHOTOS).default([]),
  options: z.array(z.strictObject({ name: words(30).refine((s) => !!s.trim()), values: z.array(words(40).refine((s) => !!s.trim() && !s.includes(' / '))).min(1).max(50) })).max(MAX_OPTIONS).optional(),
  variantPrices: z.record(z.string().max(140), cents).optional(),
  hidden: z.boolean().default(false), hideWhenSoldOut: z.boolean().default(false),
  trackStock: z.boolean().default(false), stock: stock.optional(), variantStock: z.record(z.string().max(140), stock).optional(),
  i18n: z.partialRecord(localeSchema, z.strictObject({ name: words(120).optional(), description: words(5000).optional() })).optional(),
}).superRefine((p, ctx) => {
  const bad = (message: string, path: string) => ctx.addIssue({ code: 'custom', message, path: [path] })
  const keys = variantKeys(p.options)
  if (keys.length > MAX_VARIANTS) bad('too many options', 'options')
  if (new Set(keys).size !== keys.length || new Set(p.options?.map((o) => o.name)).size !== (p.options?.length ?? 0)) bad('option used twice', 'options')
  const known = new Set(keys)
  for (const k of [...Object.keys(p.variantPrices ?? {}), ...Object.keys(p.variantStock ?? {})]) if (!known.has(k)) { bad('unknown option', 'options'); break }
  if (new Set(p.photos).size !== p.photos.length) bad('photo used twice', 'photos')
  if (p.trackStock && (keys.length ? keys.some((k) => p.variantStock?.[k] === undefined) : p.stock === undefined)) bad('stock is empty', 'stock')
})
export type ProductInput = z.infer<typeof productSchema>
