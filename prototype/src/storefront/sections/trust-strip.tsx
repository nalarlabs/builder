import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { Icon } from './common'
import type { Section } from '../../types'

function Trust({ section }: { section: Section }) {
  const compact = section.variant === 'compact-bar'
  return (
    <SectionShell section={section} className={compact ? 'sf-trust bar' : 'sf-trust'}>
      <div className={`sf-container ${compact ? 'sf-trust-bar' : 'sf-pad sf-trust-row'}`}>
        {(section.items ?? []).map((it) => (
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
