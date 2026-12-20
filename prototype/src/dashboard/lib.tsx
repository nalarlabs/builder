// Helpers shared by dashboard screens.
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import type { Order, OrderStatus } from '../types'

export function slugify(name: string) {
  const s = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return s.length >= 3 ? s : 'my-store'
}
export const storeHost = (name: string) => `${slugify(name)}.proseller.shop`

export function copyText(t: string) {
  try { navigator.clipboard?.writeText(t) } catch { /* demo */ }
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
