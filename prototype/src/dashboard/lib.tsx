// Helpers shared by dashboard screens.
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { useApp, type AppState } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import type { Order, OrderStatus } from '../types'
import { Modal } from '../ui/kit'
import { applyStatus, type ConfirmBy } from '../lib/orders'

export function slugify(name: string) {
  const s = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return s.length >= 3 ? s : 'my-store'
}
export const storeHost = (name: string) => `${slugify(name)}.proseller.shop`

export function copyText(t: string) {
  try { navigator.clipboard?.writeText(t) } catch { /* demo */ }
}

/** Number with the UI locale grouping: 2.000 in Indonesian, 2,000 elsewhere. */
export const useNum = () => {
  const l = useApp((s) => s.uiLocale)
  return (n: number) => n.toLocaleString(l === 'id' ? 'id-ID' : 'en-US')
}

/** Chat app name for the owner's country. */
export const useChatApp = () => useApp((s) => (s.country === 'TH' ? 'LINE' : 'WhatsApp'))
export const useAnyPayment = () => useApp((s) => s.payments.qr || s.payments.card || s.payments.va || s.payments.transfer || s.payments.cod)

export const go = (p: string) => navigate(p)

/** Status badge text and colour (ui-system 37.1). Unpaid is amber, never red. */
export const STATUS: Record<OrderStatus, { key: string; tone: 'warning' | 'success' | 'neutral' | 'info'; check?: boolean }> = {
  waiting_shop: { key: 'dash.st.waiting_shop', tone: 'warning' },
  waiting_payment: { key: 'dash.st.waiting_payment', tone: 'warning' },
  slip_received: { key: 'dash.st.slip_received', tone: 'warning' },
  to_confirm: { key: 'dash.st.to_confirm', tone: 'warning' },
  paid: { key: 'dash.st.paid', tone: 'success', check: true },
  confirmed: { key: 'dash.st.confirmed', tone: 'success', check: true },
  shipped: { key: 'dash.st.shipped', tone: 'neutral' },
  done: { key: 'dash.st.done', tone: 'neutral' },
  cancelled: { key: 'dash.st.cancelled', tone: 'neutral' },
  expired: { key: 'dash.st.expired', tone: 'neutral' },
  returned: { key: 'dash.st.returned', tone: 'neutral' },
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const t = useT()
  const s = STATUS[status]
  return (
    <span className={`badge badge-${s.tone}`}>
      {s.check && <Check size={12} strokeWidth={3} aria-hidden />}
      {t(s.key)}
    </span>
  )
}

export const NEEDS_ACTION: OrderStatus[] = ['waiting_shop', 'slip_received', 'to_confirm']
export const needsAction = (o: Order) => NEEDS_ACTION.includes(o.status)

export function PageHead({ title, lead, actions }: { title: string; lead?: string; actions?: ReactNode }) {
  return (
    <div className="d-pagehead">
      <div style={{ minWidth: 0 }}>
        <h1 className="t-heading">{title}</h1>
        {lead && <p className="t-warm d-lead">{lead}</p>}
      </div>
      {actions && <div className="d-actions">{actions}</div>}
    </div>
  )
}

export function Empty({ icon, title, line, children }: { icon: ReactNode; title: string; line: string; children?: ReactNode }) {
  return (
    <div className="d-empty">
      <div className="d-empty-ic" aria-hidden>{icon}</div>
      <h2 className="d-empty-t">{title}</h2>
      <p className="t-warm">{line}</p>
      {children && <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>{children}</div>}
    </div>
  )
}

export function Copyable({ value, label }: { value: string; label?: string }) {
  const t = useT()
  const [done, setDone] = useState(false)
  return (
    <button className="btn btn-secondary btn-sm" aria-label={label ?? t('dash.copy')} onClick={() => { copyText(value); setDone(true); setTimeout(() => setDone(false), 1500) }}>
      {done ? t('dash.copied') : t('dash.copy')}
    </button>
  )
}

export function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} className="toggle" onClick={() => onChange(!on)} style={disabled ? { opacity: 0.4, cursor: 'not-allowed' } : undefined} />
}

/** Dates, with "today" in the demo being the real date. */
export function nextMonthStart(): Date {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth() + 1, 1)
}

/** Change an order's status and record who did it (owner, buyer or partner). Optional patch is applied first. */
export function setStatusBy(id: string, status: OrderStatus, by: ConfirmBy, patch?: Partial<Order>) {
  useApp.setState((s) => ({ orders: s.orders.map((o) => (o.id === id ? applyStatus({ ...o, ...patch }, status, by) : o)) }))
}

/** "What counts?" one-tap box (PRC-02). Opened from the plan page, the dashboard usage card and Orders. */
export function WhatCountsLink({ className = 'd-link' }: { className?: string }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{t('dash.wc.link')}</button>
      {open && (
        <Modal title={t('dash.wc.title')} onClose={() => setOpen(false)} footer={<button className="btn btn-primary" onClick={() => setOpen(false)}>{t('core.close')}</button>}>
          <div className="d-stack" style={{ gap: 14 }}>
            {(['counts', 'never', 'back'] as const).map((k) => (
              <div key={k}>
                <b style={{ fontWeight: 600 }}>{t(`dash.wc.${k}.h`)}</b>
                <ul style={{ margin: '4px 0 0', paddingLeft: 20 }}>
                  {[1, 2, 3, 4, 5].map((i) => { const x = t(`dash.wc.${k}.${i}`); return x.startsWith('dash.wc.') || !x ? null : <li key={i}>{x}</li> })}
                </ul>
              </div>
            ))}
            <p className="t-helper" style={{ margin: 0 }}>{t('dash.wc.note')}</p>
          </div>
        </Modal>
      )}
    </>
  )
}

/** TRU-03: "We never hold your money" plus a "How payments work" box. */
export function NeverHold() {
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <>
      <p className="d-note" style={{ margin: 0 }}>
        <Check size={14} aria-hidden /><span><b style={{ fontWeight: 600 }}>{t('dash.hold.never')}</b> {t('dash.hold.line')} <button type="button" className="d-link" onClick={() => setOpen(true)}>{t('dash.hold.how')}</button></span>
      </p>
      {open && (
        <Modal title={t('dash.hold.how')} onClose={() => setOpen(false)} footer={<button className="btn btn-primary" onClick={() => setOpen(false)}>{t('core.close')}</button>}>
          <ol className="d-steps">{[1, 2, 3, 4].map((i) => <li key={i}>{t('dash.hold.s' + i)}</li>)}</ol>
          <p className="t-helper" style={{ margin: '8px 0 0' }}>{t('dash.hold.fee')}</p>
        </Modal>
      )}
    </>
  )
}

/** Orders that never count toward the plan (tag shown only on these). */
export const notInCount = (o: Order) => o.source === 'manual' || o.test === true || o.status === 'cancelled' || o.status === 'expired' || o.status === 'returned'

export interface SetupItem { key: 'products' | 'payments' | 'delivery' | 'chat' | 'look' | 'publish'; done: boolean; labelKey: string; n?: number }

/** Setup checklist (ONB-07): ticks only real actions. Shared by the dashboard Home and the editor. */
export function setupChecklist(s: Pick<AppState, 'products' | 'payments' | 'delivery' | 'chatHandle' | 'changesSincePublish' | 'live'>): SetupItem[] {
  const own = s.products.filter((p) => !p.sample).length
  const p = s.payments
  return [
    { key: 'products', done: own >= 1, labelKey: own >= 1 ? 'dash.check.productsN' : 'dash.check.products', n: own },
    { key: 'payments', done: !!(p.qr || p.transfer || p.cod || p.direct), labelKey: 'dash.check.pay' },
    { key: 'delivery', done: !!s.delivery.set, labelKey: 'dash.check.delivery' },
    { key: 'chat', done: s.chatHandle !== '', labelKey: 'dash.check.chat' },
    { key: 'look', done: s.changesSincePublish > 0 || s.live !== null, labelKey: 'dash.check.look' },
    { key: 'publish', done: s.live !== null, labelKey: 'dash.check.publish' },
  ]
}
