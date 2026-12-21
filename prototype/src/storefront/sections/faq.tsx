import { useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Icon } from './common'
import { completeFaqItems } from '../placeholders'
import type { Section } from '../../types'

function Faq({ section }: { section: Section }) {
  const ctx = useStore()
  const [open, setOpen] = useState<string | null>(null)
  const items = ctx.mode === 'edit' ? section.items ?? [] : completeFaqItems(section)
  if (ctx.mode !== 'edit' && !items.length) return null
  const acc = section.variant === 'accordion'
  return (
    <SectionShell section={section} className="sf-faq">
      <div className={`sf-container sf-pad ${acc ? '' : 'sf-faq-two'}`}>
        <Txt as="h2" className={`sf-h sf-h2 ${acc ? 'sf-sec-title' : ''}`} sectionId={section.id} field="heading" value={section.props.heading} hint={section.props.headingHint} />
        <div className="sf-qa-list">
          {items.map((it) => {
            const isOpen = !acc || ctx.mode === 'edit' || open === it.id
            return (
              <div key={it.id} className="sf-qa" data-item-id={it.id}>
                {acc ? (
                  <button className="sf-qa-q" aria-expanded={isOpen} onClick={() => setOpen(open === it.id ? null : it.id)}>
                    <Txt sectionId={section.id} itemId={it.id} field="q" value={it.props.q} hint={it.props.qHint} />
                    <span className={`sf-chev ${isOpen ? 'open' : ''}`}><Icon name="down" /></span>
                  </button>
                ) : (
                  <Txt as="h3" className="sf-qa-q2" sectionId={section.id} itemId={it.id} field="q" value={it.props.q} hint={it.props.qHint} />
                )}
                {isOpen && <Txt as="p" className="sf-qa-a" sectionId={section.id} itemId={it.id} field="a" value={it.props.a} hint={it.props.aHint} />}
              </div>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('faq', Faq)
