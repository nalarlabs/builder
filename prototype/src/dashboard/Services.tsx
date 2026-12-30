// The other ProSeller services from our landing page. Nothing here works inside the web builder:
// each button only says what the service does and offers to contact us.
import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChartColumnIncreasing, Layers, Link2, Megaphone, MessageCircle, Store, Truck, Workflow } from '../ui/icons'
import { Modal } from '../ui/kit'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { contactUrl } from '../data/contact'

const SERVICES = [
  { key: 'mkt', icon: Link2 },
  { key: 'pos', icon: Store },
  { key: 'inv', icon: Layers },
  { key: 'ship', icon: Truck },
  { key: 'flow', icon: Workflow },
  { key: 'ads', icon: Megaphone },
  { key: 'anl', icon: ChartColumnIncreasing },
] as const

type Key = (typeof SERVICES)[number]['key']

export function ServicesNav() {
  const t = useT()
  const [open, setOpen] = useState<Key | null>(null)
  const close = useCallback(() => setOpen(null), [])
  return (
    <>
      <nav className="d-nav d-services" aria-labelledby="d-svc-title">
        <h2 id="d-svc-title">{t('dash.svc.title')}</h2>
        {SERVICES.map((s) => (
          <button key={s.key} type="button" aria-haspopup="dialog" onClick={() => setOpen(s.key)}>
            <s.icon size={18} />
            <span>{t(`dash.svc.${s.key}`)}</span>
          </button>
        ))}
      </nav>
      {/* outside the sidebar: the sidebar is its own layer, so the page would cover a dialog drawn inside it */}
      {open && createPortal(<div className="ui"><ServiceDialog service={open} onClose={close} /></div>, document.body)}
    </>
  )
}

function ServiceDialog({ service, onClose }: { service: Key; onClose: () => void }) {
  const t = useT()
  const toast = useApp((s) => s.toast)
  const name = t(`dash.svc.${service}`)
  const url = contactUrl(t('dash.svc.msg', { service: name }))
  const label = <><MessageCircle size={16} />{t('dash.svc.cta')}</>
  return (
    <Modal
      title={name}
      onClose={onClose}
      footer={url
        ? <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer" onClick={onClose} autoFocus>{label}</a>
        : <button className="btn btn-primary" autoFocus onClick={() => { toast(t('dash.share.demo', { app: 'WhatsApp' })); onClose() }}>{label}</button>}
    >
      <p style={{ margin: 0 }}>{t(`dash.svc.${service}.line`)}</p>
      <p className="t-warm" style={{ margin: '8px 0 0' }}>{t('dash.svc.ask')}</p>
    </Modal>
  )
}
