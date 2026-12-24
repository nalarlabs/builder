// The public copy of a store. Built by naming what may go out, never by removing what may not.
import type { Country, I18n, Item, Locale, OwnPage, OwnerProduct, Props, PublicStore, Section, StoreDoc } from './types'
import { SECTION_SPEC, isTextKind, type FieldSpec } from './spec'
import { chatFor } from './chat'
import { allSections, completeFaqItems, ownPages, ownTiles, pageReady } from './doc'
import { currencyOf } from './money'
import { publicProducts } from './product'

function pick(props: Props, fields: FieldSpec[], settings: string[] = []): Props {
  const out: Props = {}
  for (const k of [...fields.map((f) => f.key), ...settings]) if (props[k] !== undefined && props[k] !== '') out[k] = props[k]
  return out
}
function pickI18n(i18n: I18n | undefined, l: Locale | undefined, fields: FieldSpec[], settings: string[] = []): I18n | undefined {
  const o = l && i18n?.[l]
  if (!l || !o) return undefined
  const allowed = new Set([...fields.filter((f) => isTextKind(f.kind)).map((f) => f.key), ...settings.filter((s) => s === 'menu')])
  const kept = Object.fromEntries(Object.entries(o).filter(([k, v]) => allowed.has(k) && v.length))
  return Object.keys(kept).length ? { [l]: kept } : undefined
}
function publicSection(s: Section, l?: Locale): Section {
  const spec = SECTION_SPEC[s.type]
  const i18n = pickI18n(s.i18n, l, spec.fields, spec.settings)
  const item = (i: Item): Item => {
    const x = pickI18n(i.i18n, l, spec.item!.fields)
    return { id: i.id, type: i.type, props: pick(i.props, spec.item!.fields, spec.item!.settings), ...(x ? { i18n: x } : {}) }
  }
  return {
    id: s.id, type: s.type, variant: s.variant, scheme: s.scheme,
    ...(s.hiddenOn?.phone || s.hiddenOn?.desktop ? { hiddenOn: { ...(s.hiddenOn.phone ? { phone: true } : {}), ...(s.hiddenOn.desktop ? { desktop: true } : {}) } } : {}),
    props: pick(s.props, spec.fields, spec.settings),
    ...(spec.item ? { items: (s.type === 'faq' ? completeFaqItems(s) : s.items ?? []).map(item) } : {}),
    ...(i18n ? { i18n } : {}),
  }
}
const publicSections = (all: Section[], l?: Locale) => all.filter((s) => !s.hidden && !(s.hiddenOn?.phone && s.hiddenOn?.desktop)).map((s) => publicSection(s, l))
function publicPage(p: OwnPage, l?: Locale): OwnPage {
  const title = l && p.i18n?.[l]?.title?.trim()
  return { id: p.id, path: p.path, title: p.title, ...(title ? { i18n: { [l]: { title } } } : {}), ...(p.noMenu ? { noMenu: true } : {}), sections: publicSections(p.sections, l) }
}
export function publicDoc(d: StoreDoc): StoreDoc {
  const out: StoreDoc = { name: d.name, themeId: d.themeId, language: d.language, sections: publicSections(d.sections, d.extraLanguage) }
  for (const k of ['corners', 'spacing', 'buttons', 'card', 'paletteId', 'fontId', 'extraLanguage'] as const) if (d[k]) (out as unknown as Record<string, unknown>)[k] = d[k]
  if (d.seo?.title?.trim() || d.seo?.description?.trim()) out.seo = { ...(d.seo.title?.trim() ? { title: d.seo.title.trim() } : {}), ...(d.seo.description?.trim() ? { description: d.seo.description.trim() } : {}) }
  const p = d.pages?.product
  if (p) out.pages = { product: { ...(p.layout ? { layout: p.layout } : {}), ...(p.related === false ? { related: false } : {}) } }
  const own = ownPages(d).filter((x) => !x.hidden && pageReady(x)).map((x) => publicPage(x, d.extraLanguage))
  if (own.length) out.pages = { ...out.pages, own }
  return out
}
export function buildPublicStore(x: { country: Country; chatHandle?: string | null; doc: StoreDoc; products: OwnerProduct[] }): PublicStore {
  const doc = publicDoc(x.doc)
  const products = publicProducts(x.products).map((p) => {
    const t = doc.extraLanguage && p.i18n?.[doc.extraLanguage]
    const { i18n: _drop, ...rest } = p
    return t && (t.name || t.description) ? { ...rest, i18n: { [doc.extraLanguage!]: { ...(t.name ? { name: t.name } : {}), ...(t.description ? { description: t.description } : {}) } } } : rest
  })
  for (const s of allSections(doc)) if (s.type === 'collection-list') s.items = ownTiles(s)
  for (const x of [doc, ...ownPages(doc)]) x.sections = x.sections.filter((s) => s.type !== 'collection-list' || s.items!.length)
  // a section may point at a product that is hidden: buyers get no trace of it
  const ids = new Set(products.map((p) => p.id))
  for (const s of allSections(doc)) if (typeof s.props.productId === 'string' && !ids.has(s.props.productId)) delete s.props.productId
  const chat = chatFor(x.country, x.chatHandle)
  return { v: 1, name: doc.name, country: x.country, currency: currencyOf(x.country), language: doc.language, ...(doc.extraLanguage ? { extraLanguage: doc.extraLanguage } : {}), ...(chat ? { chat } : {}), doc, products }
}
