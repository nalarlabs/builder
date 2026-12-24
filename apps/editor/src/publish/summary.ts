// Plain rules behind publishing and version history. No screen code here, so they can be tested.
import type { SummaryLine } from '@store/db'
import { allSections, emptyFields, hasContent, ownPages, pageReady, publicProducts, type OwnPage, type EmptyField, type OwnerProduct, type Section, type StoreDoc } from '@store/schema'
import type { T } from '@/lib/words'
import type { VersionInfo } from '@/server/stores'

/** Every kind of "what changed" line. Each has its words under pub_line_<key>. */
export const LINE_KEYS = ['first', 'name', 'chat', 'template', 'look', 'seo', 'language', 'section_added', 'section_changed', 'section_removed', 'section_hidden', 'order', 'page_added', 'page_changed', 'page_removed', 'page_hidden', 'products_added', 'products_changed', 'products_removed', 'products_order', 'restored']

export function lineWords({ key, values = {} }: SummaryLine, t: T): string {
  // a version saved by a newer app may hold a line this one does not know
  if (!LINE_KEYS.includes(key)) return t('pub.line.look')
  if (key.startsWith('section_')) return t(`pub.line.${key}`, { name: t(`editor.sec.${values.type}`) })
  if (key === 'template') return t('pub.line.template', { name: t(`editor.theme.${values.theme}`) })
  return t(`pub.line.${key}`, values)
}
/** One short line for the version list: the first three changes, then how many more. */
export function summaryText(lines: SummaryLine[], t: T): string {
  const words = [...new Set(lines.map((l) => lineWords(l, t)))]
  return words.slice(0, 3).join(', ') + (words.length > 3 ? ` +${words.length - 3}` : '')
}

export interface Checks { empty: EmptyField[]; noProducts: boolean; noChat: boolean; bare: boolean; unseen: Section[]; emptyPages: OwnPage[] }
/** Things worth a look before publishing. None of them blocks. */
export function quickChecks(x: { draft: StoreDoc; products: OwnerProduct[]; chatHandle: string }): Checks {
  const seen = new Set<string>(), emptyPages = ownPages(x.draft).filter((p) => !p.hidden && !pageReady(p))
  for (const p of emptyPages) for (const s of p.sections) seen.add(s.id) // the page says it once
  return {
    // one line per section: the first empty text in it
    empty: emptyFields(x.draft).filter((e) => !seen.has(e.sectionId) && !!seen.add(e.sectionId)),
    noProducts: publicProducts(x.products).length === 0,
    noChat: !x.chatHandle,
    bare: !x.draft.sections.some((s) => !s.hidden && !['announcement-bar', 'header', 'footer'].includes(s.type) && hasContent(s)),
    // on the page in the editor, but there is nothing of the seller's in it yet
    emptyPages,
    unseen: allSections(x.draft).filter((s) => s.type === 'collection-list' && !s.hidden && !hasContent(s)),
  }
}
/** The version that was live before this one. The list is newest first. */
export function previousVersion(list: VersionInfo[]): VersionInfo | undefined {
  const at = list.findIndex((v) => v.live)
  return at < 0 ? undefined : list[at + 1]
}
