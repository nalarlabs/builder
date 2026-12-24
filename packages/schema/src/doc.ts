// Rules about a store document: what is still empty, what a buyer sees, and the copy in the extra language.
import type { I18n, Locale, OwnPage, Product, Props, PublicStore, Section, StoreDoc } from './types'
import { SECTION_SPEC, isTextKind } from './spec'
import { isPlaceholder, parseOwnKey } from './images'

const TOP = ['announcement-bar', 'header']
export const ownPages = (doc: StoreDoc): OwnPage[] => doc.pages?.own ?? []
/** Every section of the store: Home first (with the shared top and bottom), then each page of the seller's. */
export const allSections = (doc: StoreDoc): Section[] => [...doc.sections, ...ownPages(doc).flatMap((p) => p.sections)]
/** What one page shows, top to bottom. No page = Home. */
export function pageSections(doc: StoreDoc, page?: OwnPage): Section[] {
  if (!page) return doc.sections
  const all = doc.sections
  let a = 0, b = all.length
  while (a < b && TOP.includes(all[a].type)) a++
  while (b > a && all[b - 1].type === 'footer') b--
  return [...all.slice(0, a), ...page.sections, ...all.slice(b)]
}
/** A page of ours starts with nothing but hints. Buyers get it once something is on it; a chat button alone is no page. */
export const pageReady = (p: OwnPage) => p.sections.some((s) => !s.hidden && !(s.hiddenOn?.phone && s.hiddenOn?.desktop) && s.type !== 'chat-order-banner' && hasContent(s))

export interface EmptyField { sectionId: string; itemId?: string; field: string }
export const isBlank = (v: unknown) => typeof v !== 'string' || v.trim() === ''
/** Pasted text can hold tabs and Windows line ends. They become spaces and plain new lines. */
export const cleanText = (s: string) => s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ')
export const str = (v: unknown) => (typeof v === 'string' ? v : '')

/** Fields that carry a `<field>Hint` and are still empty. Buyers never see them. */
function emptyIn(props: Props): string[] {
  return Object.keys(props).filter((k) => k.endsWith('Hint') && k.length > 4).map((k) => k.slice(0, -4)).filter((f) => isBlank(props[f]))
}
export function emptyFields(doc: StoreDoc): EmptyField[] {
  return shownSections(doc).flatMap((s) => [
    ...emptyIn(s.props).map((field) => ({ sectionId: s.id, field })),
    ...(s.items ?? []).flatMap((it) => emptyIn(it.props).map((field) => ({ sectionId: s.id, itemId: it.id, field }))),
  ])
}
const shownSections = (doc: StoreDoc) => [...doc.sections, ...ownPages(doc).filter((p) => !p.hidden).flatMap((p) => p.sections)].filter((s) => !s.hidden)
export const completeFaqItems = (s: Section) => (s.items ?? []).filter((it) => !isBlank(it.props.q) && !isBlank(it.props.a))

/** Tiles with the seller's own photo. The sample ones name goods the shop may not sell, so buyers never get them. */
export const ownTiles = (s: Section) => (s.items ?? []).filter((it) => !!parseOwnKey(it.props.image))

/** Would a buyer see anything in this section? The editor always draws it. */
export function hasContent(s: Section): boolean {
  if (s.type === 'faq') return completeFaqItems(s).length > 0
  if (s.type === 'image-with-text') return !isBlank(s.props.text) || (!!parseOwnKey(s.props.image) && !isBlank(s.props.heading)) // a drawn sample picture is not their story
  if (s.type === 'collection-list') return ownTiles(s).length > 0
  if (s.type === 'testimonials') return (s.items ?? []).some((i) => !isBlank(i.props.quote))
  if (s.type === 'gallery') return (s.items ?? []).some((i) => !isPlaceholder(i.props.image))
  return true
}

const over = (props: Props, i18n: I18n | undefined, l: Locale): Props => {
  const o = i18n?.[l]
  if (!o) return props
  const out = { ...props }
  for (const [k, v] of Object.entries(o)) {
    if (Array.isArray(v)) out[k] = (Array.isArray(props[k]) ? (props[k] as string[]) : []).map((x, i) => v[i]?.trim() || x)
    else if (v.trim()) out[k] = v
  }
  return out
}
/** The document in one language. A field without a translation keeps the main language. */
export function localizeDoc(doc: StoreDoc, l: Locale): StoreDoc {
  if (l === doc.language) return doc
  const words = (all: Section[]) => all.map((s) => ({ ...s, props: over(s.props, s.i18n, l), ...(s.items ? { items: s.items.map((i) => ({ ...i, props: over(i.props, i.i18n, l) })) } : {}) }))
  return { ...doc, sections: words(doc.sections), ...(doc.pages?.own ? { pages: { ...doc.pages, own: doc.pages.own.map((p) => ({ ...p, title: p.i18n?.[l]?.title?.trim() || p.title, sections: words(p.sections) })) } } : {}) }
}
export function localizeProduct(p: Product, l: Locale): Product {
  const o = p.i18n?.[l]
  return o ? { ...p, name: o.name?.trim() || p.name, description: o.description?.trim() || p.description } : p
}
export function localizeStore(s: PublicStore, l: Locale): PublicStore {
  return l === s.language ? s : { ...s, doc: localizeDoc(s.doc, l), products: s.products.map((p) => localizeProduct(p, l)) }
}

/** Texts written in the main language with no words yet in the extra one. */
export function missingTranslations(doc: StoreDoc): EmptyField[] {
  const l = doc.extraLanguage
  if (!l) return []
  return shownSections(doc).flatMap((s) => {
    const spec = SECTION_SPEC[s.type]
    const need = (keys: string[], props: Props, i18n?: I18n) => keys.filter((k) => !isBlank(props[k]) && isBlank(i18n?.[l]?.[k]))
    return [
      ...need(spec.fields.filter((x) => isTextKind(x.kind)).map((x) => x.key), s.props, s.i18n).map((field) => ({ sectionId: s.id, field })),
      ...(s.items ?? []).flatMap((it) => need((spec.item?.fields ?? []).filter((x) => isTextKind(x.kind)).map((x) => x.key), it.props, it.i18n).map((field) => ({ sectionId: s.id, itemId: it.id, field }))),
    ]
  })
}
/** Every photo of the seller's that a document uses. */
export const imageKeys = (doc: StoreDoc): string[] => allSections(doc).flatMap((s) => [s.props, ...(s.items ?? []).map((i) => i.props)]).flatMap((p) => [p.image, p.logo]).filter((k): k is string => typeof k === 'string' && k.startsWith('own:'))
export const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 9)
