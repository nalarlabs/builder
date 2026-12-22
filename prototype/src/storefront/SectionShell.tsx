import type { ReactNode } from 'react'
import type { Section } from '../types'
import { useApp } from '../state/store'
import { schemeVars } from '../themes'
import { useStore } from './context'

/** Wraps every section: colour scheme, data attributes for the editor overlay, hide rules. */
export function SectionShell({ section, children, className = '', as: Tag = 'section' }: { section: Section; children: ReactNode; className?: string; as?: any }) {
  const doc = useApp((s) => s.draft)
  const live = useApp((s) => s.live)
  const ctx = useStore()
  const d = ctx.doc ?? (ctx.mode === 'live' && live ? live : doc)
  if (section.hidden && ctx.mode !== 'edit') return null
  if (section.hiddenOn?.[ctx.device] && ctx.mode !== 'edit') return null
  const dim = ctx.mode === 'edit' && (section.hidden || section.hiddenOn?.[ctx.device])
  return (
    <Tag
      data-section-id={section.id}
      data-section-type={section.type}
      data-scheme={section.scheme}
      data-sa={section.props?.spaceAbove}
      data-sb={section.props?.spaceBelow}
      data-h={section.props?.height}
      className={`sf-section sf-${section.type} v-${section.variant} ${className}`}
      style={{ ...(schemeVars(d, section.scheme) as any), opacity: dim ? 0.35 : undefined }}
    >
      {children}
    </Tag>
  )
}
