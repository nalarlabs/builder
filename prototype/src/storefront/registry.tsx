// Section registry: one renderer per section type. The SAME components render the editor canvas,
// the preview and the live store (product principle 2, editor-spec 1.2 rule 1).
//
// Contract for every section component:
//  - receives { section } (see src/types.ts) and reads the store/products via useApp().
//  - renders inside <SectionShell> (adds data-section-id, colour scheme vars, hide rules).
//  - all owner text goes through <Txt sectionId field itemId value/>; items carry data-item-id.
//  - layout responds to the store width with @container store (...) queries, never @media,
//    so the 390px phone frame in the editor looks exactly like a real phone.
//  - buttons call useStore().go(...) and never navigate themselves.
import type { ComponentType } from 'react'
import type { Section, SectionType } from '../types'
import { SectionShell } from './SectionShell'
import { withLayout } from './layouts'

export type SectionComponent = ComponentType<{ section: Section }>

const registry: Partial<Record<SectionType, SectionComponent>> = {}

export function registerSection(type: SectionType, c: SectionComponent) {
  registry[type] = c
}

function Placeholder({ section }: { section: Section }) {
  return (
    <SectionShell section={section}>
      <div style={{ padding: 48, textAlign: 'center', opacity: 0.6 }}>{section.type}</div>
    </SectionShell>
  )
}

export function SectionView({ section }: { section: Section }) {
  const C = registry[section.type] ?? Placeholder
  return <C section={withLayout(section)} />
}
