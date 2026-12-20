import { useEffect, useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import type { Section } from '../../types'

function Announcement({ section }: { section: Section }) {
  const ctx = useStore()
  const items = section.items ?? []
  const [i, setI] = useState(0)
  const rotating = section.variant === 'rotating' && ctx.mode !== 'edit' && items.length > 1
  useEffect(() => {
    if (!rotating || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 4000)
    return () => clearInterval(id)
  }, [rotating, items.length])
  const shown = rotating ? [items[i % items.length]] : items
  return (
    <SectionShell section={section} className="sf-ann">
      <div className="sf-container sf-ann-in">
        {shown.map((it) => (
          <Txt key={it.id} as="p" className="sf-ann-msg" sectionId={section.id} itemId={it.id} field="text" value={it.props.text} />
        ))}
      </div>
    </SectionShell>
  )
}
registerSection('announcement-bar', Announcement)
