import type { CSSProperties, ReactNode } from 'react'
import type { Section } from '@store/schema'
import { schemeVars } from '@store/templates'
import { useStore } from './context'

export const ANCHORS: string[] = ['product-grid', 'image-with-text', 'faq']

/** Wraps every section: colours, spacing and "hide on phone / desktop" (done in CSS, so one page fits every screen). */
export function SectionShell({ section: s, children, className = '', as: Tag = 'section' }: { section: Section; children: ReactNode; className?: string; as?: 'section' | 'header' | 'footer' }) {
  const ctx = useStore()
  if (s.hidden && ctx.mode !== 'edit') return null
  const off = [s.hiddenOn?.phone && 'phone', s.hiddenOn?.desktop && 'desktop'].filter(Boolean).join(' ')
  // Links to #product-grid, #image-with-text and #faq land on the first section of that type.
  const anchor = ANCHORS.includes(s.type) && ctx.doc.sections.find((x) => x.type === s.type && !x.hidden)?.id === s.id
  return (
    <Tag
      id={`s-${s.id}`}
      data-section-id={ctx.mode === 'edit' ? s.id : undefined}
      data-section-type={s.type}
      data-off={off || undefined}
      data-hidden={s.hidden || undefined}
      data-scheme={s.scheme}
      data-sa={s.props.spaceAbove as string}
      data-sb={s.props.spaceBelow as string}
      data-h={s.props.height as string}
      className={`sf-section sf-${s.type} v-${s.variant} ${className}`.trim()}
      style={schemeVars(ctx.doc, s.scheme) as CSSProperties}
    >
      {anchor && <span id={s.type} className="sf-anchor" />}
      {children}
    </Tag>
  )
}
