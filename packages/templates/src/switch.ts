// Switching templates. One function for both "Try" and "Use this template", so the result of Use always equals the try.
// Rule: the look changes, the content never does. Every section, text, photo and product stays in the store.
import { hasContent, layoutId, ownPages, type Section, type SectionType, type StoreDoc } from '@store/schema'
import { themeById } from './themes'

/** What a section says, without its look: used to see whether the seller changed it. */
export const contentOf = (s: Section) => JSON.stringify([s.props, s.items ?? []])

const homeScheme = (themeId: string, type: SectionType) => themeById(themeId).home.find((h) => h.section === type)?.scheme
/** Sections a template may switch on by itself: they show products, photos or facts, never unwritten text. */
const SELF_FILLING: SectionType[] = ['featured-product', 'collection-list', 'trust-strip', 'gallery', 'image-with-text']

export function planTemplate(doc: StoreDoc, themeId: string, keepColours: boolean): StoreDoc {
  const th = themeById(themeId)
  const next = structuredClone(doc)
  next.themeId = themeId
  // Keep my colours: the store keeps the colours it has now; fonts, shapes and layouts change.
  if (keepColours) next.paletteId = doc.paletteId ?? doc.themeId
  else delete next.paletteId
  // The new template brings its own card, product page and shapes.
  delete next.card
  if (next.pages?.product) delete next.pages.product.layout
  delete next.corners
  delete next.fontId
  delete next.spacing

  const home = th.home.map((h) => h.section)
  const seen = new Set<SectionType>()
  for (const s of next.sections) {
    s.variant = layoutId(s.type, th.layouts[s.type] ?? s.variant)
    const own = s.scheme !== homeScheme(doc.themeId, s.type) && homeScheme(doc.themeId, s.type) !== undefined
    if (!(keepColours && own)) s.scheme = homeScheme(themeId, s.type) ?? s.scheme
    if (!th.schemes.some((x) => x.id === s.scheme)) s.scheme = th.schemes[0].id
    // Only the first section of a type follows the template; extra ones are the seller's own.
    const first = !seen.has(s.type)
    seen.add(s.type)
    if (!first) continue
    if (home.includes(s.type)) {
      if (s.hidden && !s.off && s.optional && SELF_FILLING.includes(s.type) && (s.type === 'collection-list' || hasContent(s))) { s.hidden = false; s.auto = contentOf(s) }
    } else if (!s.hidden && s.auto !== undefined && s.auto === contentOf(s)) { s.hidden = true; s.optional = true; delete s.auto } // switched on by a template, never touched
  }
  // The seller's own pages get the new layouts too; nothing on them is moved, added or hidden.
  for (const s of ownPages(next).flatMap((p) => p.sections)) {
    s.variant = layoutId(s.type, th.layouts[s.type] ?? s.variant)
    if (!th.schemes.some((x) => x.id === s.scheme)) s.scheme = th.schemes[0].id
  }
  // Order: promo bar on top and footer last, always; between them the template's order; sections it does not use come after, before the footer, in their old order.
  const at = (s: Section, i: number) => { if (s.type === 'footer') return 1e6; if (s.type === 'announcement-bar') return -1; const k = home.indexOf(s.type); return k >= 0 && next.sections.findIndex((x) => x.type === s.type) === i ? k : 1000 + i }
  const rank = new Map(next.sections.map((s, i) => [s.id, at(s, i)]))
  next.sections.sort((a, b) => rank.get(a.id)! - rank.get(b.id)!)
  return next
}
