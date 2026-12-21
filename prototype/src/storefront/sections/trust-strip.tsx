import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useApp } from '../../state/store'
import { Icon } from './common'
import type { Section } from '../../types'

function Trust({ section }: { section: Section }) {
  const compact = section.variant === 'compact-bar'
  const mode = useApp((s) => s.orderingMode)
  // Chat only: no on-site payment promises (CHK-03)
  const items = (section.items ?? []).filter((it) => mode !== 'chat' || !['qr', 'cash', 'card', 'lock'].includes(it.props.icon))
  return (
    <SectionShell section={section} className={compact ? 'sf-trust bar' : 'sf-trust'}>
      <div className={`sf-container ${compact ? 'sf-trust-bar' : 'sf-pad sf-trust-row'}`}>
        {items.map((it) => (
          <div key={it.id} className="sf-point" data-item-id={it.id}>
            <span className="sf-point-ic"><Icon name={it.props.icon} size={compact ? 18 : 24} /></span>
            <Txt as="p" sectionId={section.id} itemId={it.id} field="title" value={it.props.title} />
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
registerSection('trust-strip', Trust)
