import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { useApp } from '../../state/store'
import { useStoreT } from '../../i18n'
import { Icon, useChat, useDoc, useMenuLinks } from './common'
import { FooterDetails } from '../shopInfo'
import type { Section } from '../../types'

function Footer({ section }: { section: Section }) {
  const ctx = useStore()
  const t = useStoreT()
  const doc = useDoc()
  const chat = useChat()
  const pay = useApp((s) => s.payments)
  const mode = useApp((s) => s.orderingMode)
  const plan = useApp((s) => s.plan)
  const country = useApp((s) => s.country)
  const v = section.variant
  const methods = mode === 'chat' ? [] : [
    (pay.qr || pay.direct) && (country === 'TH' ? 'PromptPay' : 'QRIS'),
    pay.card && t('sf.pm.card'),
    pay.va && t('sf.pm.va'),
    pay.transfer && t('sf.pm.transfer'),
    pay.cod && t('sf.pm.cod'),
  ].filter(Boolean) as string[]
  const hdr = doc.sections.find((s) => s.type === 'header')
  const menu = useMenuLinks((hdr?.props.menu as string[]) ?? [])
  const links = (
    <div className="sf-flinks">
      {menu.map((m, i) => <button key={i} className="sf-nav-link" onClick={() => ctx.go({ to: 'anchor', id: m.anchor })}>{m.label}</button>)}
    </div>
  )
  const about = <Txt as="p" className="sf-about" sectionId={section.id} field="about" value={section.props.about} />
  const pays = methods.length > 0 && (
    <div className="sf-pays" aria-label={t('sf.payWith')}>
      <span className="sf-muted">{t('sf.payWith')}</span>
      {methods.map((m) => <span key={m} className="sf-chip">{m}</span>)}
    </div>
  )
  const details = <FooterDetails editing={ctx.mode === 'edit'} />
  const contact = chat.show && (
    <button className="sf-link" onClick={() => ctx.go({ to: 'chat' })}><Icon name="chat" size={16} /> {chat.app}{chat.ok ? ` ${chat.handle}` : ''}</button>
  )
  return (
    <SectionShell section={section} as="footer" className="sf-footer">
      <div className="sf-container sf-fpad">
        {v === 'columns' ? (
          <div className="sf-fcols">
            <div><p className="sf-h sf-h3 sf-fname">{doc.name}</p>{about}</div>
            <div>{links}</div>
            <div>{contact}{details}{pays}</div>
          </div>
        ) : v === 'simple' ? (
          <div className="sf-fsimple"><p className="sf-h sf-h3 sf-fname">{doc.name}</p>{links}{contact}{details}{pays}</div>
        ) : (
          <div className="sf-fcenter"><p className="sf-h sf-h2 sf-fname">{doc.name}</p>{about}{links}{contact}{details}{pays}</div>
        )}
        <div className="sf-fbase">
          <span className="sf-muted">© {doc.name}</span>
          {plan === 'free' && <span className="sf-made">{t('sf.madeWith')}</span>}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('footer', Footer)
