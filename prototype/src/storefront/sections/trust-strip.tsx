import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useApp } from '../../state/store'
import { useStore } from '../context'
import { usePayMethods } from '../payMethods'
import { isBlank } from '../placeholders'
import { Icon, useChat } from './common'
import type { Section } from '../../types'

function Trust({ section }: { section: Section }) {
  const compact = section.variant === 'compact-bar'
  const mode = useApp((s) => s.orderingMode)
  // Chat only: no on-site payment promises (CHK-03)
  const ctx = useStore()
  const methods = usePayMethods()
  const chat = useChat()
  const delivery = useApp((s) => s.delivery)
  const edit = ctx.mode === 'edit'
  // Only promise what the seller has set up: payment points need a payment method, delivery points need delivery or pick-up.
  const items = (section.items ?? []).filter((it) => {
    const ic = it.props.icon
    if (mode === 'chat' && ['qr', 'cash', 'card', 'lock'].includes(ic)) return false
    if (edit) return true
    if (isBlank(it.props.title)) return false
    if (['qr', 'cash', 'card', 'lock', 'shield'].includes(ic) && !methods.length) return false
    if (ic === 'check' && !methods.length && !chat.ok) return false
    if (ic === 'truck' && !delivery.set && !delivery.pickup) return false
    return true
  })
  if (!edit && !items.length) return null
  return (
    <SectionShell section={section} className={compact ? 'sf-trust bar' : 'sf-trust'}>
      <div className={`sf-container ${compact ? 'sf-trust-bar' : 'sf-pad sf-trust-row'}`}>
        {items.map((it) => (
          <div key={it.id} className="sf-point" data-item-id={it.id}>
            <span className="sf-point-ic"><Icon name={it.props.icon} size={compact ? 18 : 24} /></span>
            <Txt as="p" sectionId={section.id} itemId={it.id} field="title" value={it.props.title} hint={it.props.titleHint} />
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
registerSection('trust-strip', Trust)
