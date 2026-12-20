// Manual (record only) order: a free record that never counts as a checkout (PRD AC-CNT-7).
import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { Field, Modal, Toggle } from '../ui/kit'

export function ManualOrderDialog({ onClose }: { onClose: () => void }) {
  const t = useT()
  const app = useApp()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [lines, setLines] = useState<{ pid: string; qty: string }[]>([{ pid: app.products[0]?.id ?? '', qty: '1' }])
  const [pay, setPay] = useState<'cod' | 'transfer'>('transfer')
  const [paid, setPaid] = useState(true)
  const [err, setErr] = useState('')
  const total = lines.reduce((a, l) => a + (app.products.find((p) => p.id === l.pid)?.price ?? 0) * (Number(l.qty) || 0), 0)

  function save() {
    if (!name.trim()) return setErr(t('dash.manual.errName'))
    const ol = lines
      .map((l) => ({ p: app.products.find((p) => p.id === l.pid), qty: Math.max(1, Number(l.qty) || 1) }))
      .filter((x) => x.p)
      .map((x) => ({ productId: x.p!.id, name: x.p!.name, qty: x.qty, price: x.p!.price }))
    if (!ol.length) return setErr(t('dash.manual.errItems'))
    const o = app.placeOrder({ source: 'manual', lines: ol, deliveryFee: 0, total, payment: pay, status: paid ? 'paid' : 'waiting_payment', buyer: { name: name.trim(), phone: phone.trim() } })
    app.toast(t('dash.manual.saved', { n: o.number }))
    onClose()
    navigate('/dashboard/orders/' + o.id)
  }

  return (
    <Modal title={t('dash.manual.title')} onClose={onClose} footer={<><button className="btn btn-text" onClick={onClose}>{t('core.cancel')}</button><button className="btn btn-primary" onClick={save}>{t('core.save')}</button></>}>
      <div className="d-stack">
        <p className="t-warm" style={{ margin: 0 }}>{t('dash.manual.lead')}</p>
        <Field label={t('dash.manual.name')}><input className="input" value={name} onChange={(e) => { setName(e.target.value); setErr('') }} autoFocus /></Field>
        <Field label={t('dash.manual.phone')} help={t('dash.prod.optional')}><input className="input" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
        <div className="field">
          <span className="t-label">{t('dash.manual.items')}</span>
          {lines.map((l, i) => (
            <div className="row" key={i}>
              <select className="select" value={l.pid} onChange={(e) => setLines((ls) => ls.map((x, j) => (j === i ? { ...x, pid: e.target.value } : x)))} aria-label={t('dash.manual.items')}>
                {app.products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input className="input" style={{ width: 64 }} inputMode="numeric" value={l.qty} aria-label={t('dash.manual.qty')} onChange={(e) => setLines((ls) => ls.map((x, j) => (j === i ? { ...x, qty: e.target.value.replace(/\D/g, '') } : x)))} />
              {lines.length > 1 && <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => setLines((ls) => ls.filter((_, j) => j !== i))}><Trash2 size={16} /></button>}
            </div>
          ))}
          <button className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setLines((ls) => [...ls, { pid: app.products[0]?.id ?? '', qty: '1' }])}><Plus size={14} />{t('dash.manual.addItem')}</button>
        </div>
        <Field label={t('dash.manual.pay')}>
          <select className="select" value={pay} onChange={(e) => setPay(e.target.value as 'cod' | 'transfer')}>
            <option value="transfer">{t('dash.pm.transfer')}</option>
            <option value="cod">{t('dash.manual.cash')}</option>
          </select>
        </Field>
        <div className="d-between"><span className="t-label">{t('dash.manual.paid')}</span><Toggle checked={paid} onChange={setPaid} label={t('dash.manual.paid')} /></div>
        <div className="d-between"><span className="d-sub">{t('dash.manual.total')}</span><b>{money(total, app.country)}</b></div>
        <p className="d-note" style={{ margin: 0 }}>{t('dash.manual.free')}</p>
        {err && <p className="err" role="alert" style={{ margin: 0 }}>{err}</p>}
      </div>
    </Modal>
  )
}
