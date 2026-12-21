import { useEffect, useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { useApp } from '../../state/store'
import { useStoreT } from '../../i18n'
import { money } from '../../lib/format'
import { isBlank } from '../placeholders'
import type { Section } from '../../types'

function Announcement({ section }: { section: Section }) {
  const ctx = useStore()
  const t = useStoreT()
  const freeAbove = useApp((s) => s.delivery.freeAbove)
  const country = useApp((s) => s.country)
  // DLV-03: free-delivery text reads the saved rule. Rule off = no such text.
  const FREE = /free (delivery|shipping)|ส่งฟรี|ฟรีค่าส่ง|gratis ongkir|free ongkir|bebas ongkir/i
  const all = section.items ?? []
  const items = all.filter((it) => (!FREE.test(String(it.props.text ?? '')) || freeAbove != null) && (ctx.mode === 'edit' || !isBlank(it.props.text)))
  const hidden = all.length - items.length
  const freeText = (it: { props: Record<string, any> }) => (FREE.test(String(it.props.text ?? '')) ? t('sf.freeAbove', { amount: money(freeAbove!, country) }) : null)
  const [i, setI] = useState(0)
  const rotating = section.variant === 'rotating' && ctx.mode !== 'edit' && items.length > 1
  useEffect(() => {
    if (!rotating || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 4000)
    return () => clearInterval(id)
  }, [rotating, items.length])
  const shown = rotating ? [items[i % items.length]] : items
  if (!shown.length && ctx.mode !== 'edit') return null
  return (
    <SectionShell section={section} className="sf-ann">
      <div className="sf-container sf-ann-in">
        {hidden > 0 && ctx.mode === 'edit' && <p className="sf-ann-hint">{t('sf.freeOffHint')}</p>}
        {shown.map((it) => freeText(it) ? <p key={it.id} className="sf-ann-msg">{freeText(it)}</p> : (
          <Txt key={it.id} as="p" className="sf-ann-msg" sectionId={section.id} itemId={it.id} field="text" value={it.props.text} hint={it.props.textHint} />
        ))}
      </div>
    </SectionShell>
  )
}
registerSection('announcement-bar', Announcement)
