// Settings > Ordering (PRD 7.1, AC-ORD-1..3, AC-DLV-7).
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import type { OrderingMode } from '../types'
import { useAnyPayment, useChatApp } from './lib'

export function SetOrdering() {
  const t = useT()
  const s = useApp()
  const chatApp = useChatApp()
  const anyPay = useAnyPayment()
  const hasChat = !!s.chatHandle
  const hasDelivery = s.delivery.set

  const modes: { key: OrderingMode; block?: { text: string; to: string } }[] = [
    { key: 'checkout_chat', block: !anyPay ? { text: t('dash.ord.needPay'), to: '/dashboard/settings/payments' } : !hasDelivery ? { text: t('dash.ord.needDelivery'), to: '/dashboard/settings/delivery' } : !hasChat ? { text: t('dash.ord.needChat', { app: chatApp }), to: '/dashboard/settings/store' } : undefined },
    { key: 'checkout', block: !anyPay ? { text: t('dash.ord.needPay'), to: '/dashboard/settings/payments' } : !hasDelivery ? { text: t('dash.ord.needDelivery'), to: '/dashboard/settings/delivery' } : undefined },
    { key: 'chat', block: !hasChat ? { text: t('dash.ord.needChat', { app: chatApp }), to: '/dashboard/settings/store' } : undefined },
  ]

  return (
    <>
      <div>
        <h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.ord.title')}</h2>
        <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.ord.lead')}</p>
      </div>
      <div className="d-stack" role="radiogroup" aria-label={t('dash.ord.title')}>
        {modes.map((m) => {
          const on = s.orderingMode === m.key
          const blocked = !!m.block
          return (
            <div key={m.key}>
              <button role="radio" aria-checked={on} aria-disabled={blocked && !on} className="d-radio" onClick={() => { if (blocked) return; s.setOrderingMode(m.key); s.toast(t('dash.toast.saved')) }}>
                <span className="d-dot" />
                <span style={{ minWidth: 0 }}>
                  <b style={{ fontWeight: 600, fontSize: 15 }}>{t('dash.ord.m.' + m.key, { app: chatApp })}</b>
                  <span className="t-warm" style={{ display: 'block', marginTop: 2 }}>{t('dash.ord.m.' + m.key + '.line', { app: chatApp })}</span>
                  <span className="d-sub" style={{ display: 'block', marginTop: 6 }}>{t('dash.ord.fits')} {t('dash.ord.m.' + m.key + '.fits')}</span>
                </span>
              </button>
              {blocked && (
                <p className="d-sub" style={{ margin: '6px 4px 0' }}>
                  {m.block!.text} <button className="d-link" onClick={() => navigate(m.block!.to)}>{t('dash.ord.fix')}</button>
                </p>
              )}
            </div>
          )
        })}
      </div>
      {s.orderingMode !== 'checkout' && !hasChat && <div className="d-banner"><div className="body">{t('dash.ord.warnChat', { app: chatApp })}</div></div>}
      <p className="d-note" style={{ margin: 0 }}>{t('dash.ord.note')}</p>
    </>
  )
}
