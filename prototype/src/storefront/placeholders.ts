// Unwritten text. Contract: a text field the seller has not written yet has value '' and its
// instruction in the sibling prop `<field>Hint` (on section.props or item.props).
// Edit mode shows the hint as a grey placeholder; preview and live show nothing.
import type { Section, StoreDoc } from '../types'

export interface EmptyField { sectionId: string; itemId?: string; field: string }

export const isBlank = (v: unknown) => typeof v !== 'string' || v.trim() === ''

/** Fields that carry a `<field>Hint` and are still empty. */
function emptyIn(props: Record<string, any> | undefined): string[] {
  if (!props) return []
  return Object.keys(props)
    .filter((k) => k.endsWith('Hint') && k.length > 4)
    .map((k) => k.slice(0, -4))
    .filter((f) => isBlank(props[f]))
}

/** Empty hinted fields of the visible (not hidden) sections: what the editor's publish check lists. */
export function emptyFields(doc: StoreDoc): EmptyField[] {
  const out: EmptyField[] = []
  for (const s of doc.sections) {
    if (s.hidden) continue
    for (const field of emptyIn(s.props)) out.push({ sectionId: s.id, field })
    for (const it of s.items ?? []) for (const field of emptyIn(it.props)) out.push({ sectionId: s.id, itemId: it.id, field })
  }
  return out
}

/** FAQ items a buyer may see: both question and answer written. */
export const completeFaqItems = (s: Section) => (s.items ?? []).filter((it) => !isBlank(it.props.q) && !isBlank(it.props.a))

/** Would a buyer see anything in this section? (Edit mode always draws it.) Used by menus too. */
export function hasContent(s: Section): boolean {
  if (s.type === 'faq') return completeFaqItems(s).length > 0
  // a lone heading is not content: it needs a text or a photo
  if (s.type === 'image-with-text') return !isBlank(s.props.text) || (!!s.props.image && !/^ph-|-ph$/.test(s.props.image) && !isBlank(s.props.heading))
  if (s.type === 'testimonials') return (s.items ?? []).length > 0
  return true
}
