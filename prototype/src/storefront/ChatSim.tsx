// Simulated LINE / WhatsApp screen opened by "Order via LINE / WhatsApp" (generic look, no logos).
import { useEffect, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { translate } from '../i18n'
import { money, timeShort } from '../lib/format'
import { PhoneFrame, shopPath } from './shopBase'
import { Icon } from './sections/common'
import { storeSlug } from './storeSlug'
import './shop.css'

export function ChatSim() {
  const { parts, query } = useRoute()
  const asOwner = query.get('as') === 'owner'
  const id = parts[1]
  const app = useApp()
  const L = app.draft.language
  const t = (k: string, v?: Record<string, string | number>) => translate(L, k, v)
  const order = app.orders.find((o) => o.id === id)
  const TH = app.country === 'TH'
  const appName = TH ? 'LINE' : 'WhatsApp'
  const [stage, setStage] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setStage(1), 700)
    const b = setTimeout(() => setStage(2), 2400)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [id])
  const link = order ? `${storeSlug(app.draft.name)}.proseller.shop/o/${order.id}-${(order.number * 7919).toString(36)}` : ''
  const m = (k: string, v: Record<string, string | number>) => t(k, v)
  const msg = order
    ? (() => {
        const sub = order.lines.reduce((n, l) => n + l.price * l.qty, 0)
        const pickup = order.deliveryZone === t('sf.pickup')
        const known = order.deliveryZone != null
        const b = order.buyer
        return [
          t('sf.chat.hello'),
          ...order.lines.map((l) => `${l.qty} × ${l.name}${l.variant ? ` (${l.variant})` : ''} = ${money(l.price * l.qty, app.country)}`),
          m('sf.chat.sub', { amount: money(sub, app.country) }),
          pickup ? t('sf.chat.pickup') : known ? m('sf.chat.delivery', { zone: order.deliveryZone!, amount: order.deliveryFee ? money(order.deliveryFee, app.country) : t('sf.free') }) : t('sf.chat.deliveryTbc'),
          known ? t('sf.chat.total', { total: money(order.total, app.country) }) : t('sf.chat.totalTbc', { total: money(order.total, app.country) }),
          ...(b.phone ? [m('sf.chat.name', { v: b.name }), m('sf.chat.phone', { v: b.phone })] : []),
          ...(b.address ? [m('sf.chat.address', { v: b.address })] : []),
          ...(b.note ? [m('sf.chat.note', { v: b.note })] : []),
          t('sf.chat.order', { n: order.number }),
          link,
        ]
      })()
    : [t('sf.chat.generic')]
  const now = new Date().toISOString()
  const reply = order ? t('sf.chat.reply', { n: order.number }) : t('sf.chat.replyGeneric')
  const back = asOwner && order ? '/dashboard/orders/' + order.id : order ? shopPath('/shop/order/' + order.id) : shopPath('/shop')
  return (
    <PhoneFrame routeKey={'chat' + id}>
      <div className={`chatsim ${TH ? 'line' : 'wa'}`}>
        <header className="chat-top">
          <button className="chat-back" aria-label={t('sf.backToStore')} onClick={() => navigate(back)}><Icon name="left" size={22} /></button>
          <span className="chat-av">{app.draft.name.slice(0, 1)}</span>
          <div className="chat-who"><b>{app.draft.name}</b><small>{appName} ({t('sf.chat.simulated')})</small></div>
        </header>
        <div className="chat-body">
          <p className="chat-day">{t('sf.chat.today')}</p>
          {stage >= 0 && (
            <div className="bubble out">
              {msg.map((m, i) => (i === msg.length - 1 && order ? <a key={i} href={'#' + back}>{m}</a> : <p key={i}>{m}</p>))}
              <span className="bt">{timeShort(now, L)}</span>
            </div>
          )}
          {stage === 1 && <div className="bubble in typing" aria-label={t('sf.chat.typing')}><i /><i /><i /></div>}
          {stage >= 2 && <div className="bubble in"><p>{reply}</p><span className="bt">{timeShort(new Date(Date.now() + 60000).toISOString(), L)}</span></div>}
        </div>
        <div className="chat-bottom">
          <div className="chat-input" aria-hidden="true">{t('sf.chat.type')}</div>
          <button className="sf-btn block" onClick={() => navigate(back)}>{order ? t('sf.chat.viewOrder') : t('sf.backToStore')}</button>
        </div>
      </div>
    </PhoneFrame>
  )
}
