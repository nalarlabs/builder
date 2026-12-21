// Order detail with the right next step for each status (PRD 7.3, 7.7, 9; flows K and L).
import { useState } from 'react'
import { ArrowLeft, Copy, MessageCircle, Check, ReceiptText, AlertTriangle } from 'lucide-react'
import { useApp } from '../state/store'
import { translate, useT } from '../i18n'
import { navigate } from '../lib/router'
import { dateShort, money, timeShort } from '../lib/format'
import { Art } from '../data/art'
import { Field, Modal } from '../ui/kit'
import type { Order, OrderStatus, PaymentMethod } from '../types'
import { useD } from './dstore'
import type { ConfirmBy } from '../lib/orders'
import { StatusBadge, copyText, setStatusBy, storeHost, useChatApp } from './lib'
import { payLabelKey, sourceKey } from './Orders'

const CANCELABLE: OrderStatus[] = ['waiting_shop', 'waiting_payment', 'slip_received', 'to_confirm', 'paid', 'confirmed']

export function OrderDetail({ id }: { id: string }) {
  const t = useT()
  const app = useApp()
  const chatApp = useChatApp()
  const hasChat = app.chatHandle !== ''
  const meta = useD((d) => d.orderMeta[id])
  const setMeta = useD((d) => d.setMeta)
  const o = app.orders.find((x) => x.id === id)
  const [method, setMethod] = useState<'qr' | 'transfer' | 'cod' | ''>('')
  const [slip, setSlip] = useState(false)
  const [ship, setShip] = useState(false)
  const [tracking, setTracking] = useState('')
  const [courier, setCourier] = useState('')
  const [cancel, setCancel] = useState(false)
  const [reason, setReason] = useState('buyer')
  const [paidAsk, setPaidAsk] = useState(false)

  if (!o) {
    return <div className="d-card pad"><p>{t('dash.orders.notFound')}</p><button className="btn btn-secondary" onClick={() => navigate('/dashboard/orders')}>{t('core.back')}</button></div>
  }
  const TH = app.country === 'TH'
  const qrName = TH ? 'PromptPay QR' : 'QRIS'
  const pay = app.payments
  const L = app.draft.language
  const tm = (k: string, v?: Record<string, string | number>) => translate(L, k, v)
  const link = `https://${storeHost(app.draft.name)}/o/${o.id}`

  function apply(status: OrderStatus, patch?: Partial<Pick<Order, 'payment' | 'autoConfirmed' | 'platformFee'>>, by: ConfirmBy = 'owner') {
    setStatusBy(id, status, by, patch)
    app.toast(t('dash.toast.updated'))
  }
  const expect = money(o.total, app.country)
  const autoPay = (o.payment === 'qr' || o.payment === 'va' || o.payment === 'card') && (!!pay.gateway || pay.partner === 'active' || !!o.autoConfirmed)
  const simPaid = () => apply('paid', { autoConfirmed: true, platformFee: app.plan === 'free' ? Math.round(o.total) / 100 : undefined }, 'partner')
  const byLine = o.confirmedBy ? t('dash.od.by.' + o.confirmedBy.by, { time: `${dateShort(o.confirmedBy.at, app.uiLocale)} ${timeShort(o.confirmedBy.at, app.uiLocale)}` }) : ''

  const buyerMsg = (): string => {
    const lines = o!.lines.map((l) => `${l.qty} × ${l.name}${l.variant ? ` (${l.variant})` : ''}`)
    const head = [tm('dash.msg.hello', { name: o!.buyer.name, n: o!.number }), ...lines, tm('dash.msg.total', { total: money(o!.total, app.country) })]
    if (o!.payment === 'qr' || o!.payment === 'va' || o!.payment === 'card') head.push(tm('dash.msg.qr', { qr: qrName, link }))
    else if (o!.payment === 'transfer') head.push(tm('dash.msg.transfer', { bank: pay.bank?.bank ?? '', account: pay.bank?.accountNumber ?? '', holder: pay.bank?.accountName ?? '' }))
    else if (o!.payment === 'cod') head.push(tm('dash.msg.cod', { total: money(o!.total, app.country) }))
    return head.join('\n')
  }
  const reconfirmMsg = () => [tm('dash.msg.hello', { name: o.buyer.name, n: o.number }), tm('dash.msg.total', { total: money(o.total, app.country) }), tm('dash.msg.reconfirm', { link })].join('\n')

  const methods: { key: 'qr' | 'transfer' | 'cod'; on: boolean; label: string; line: string }[] = [
    { key: 'qr', on: pay.qr, label: t('dash.od.m.qr', { qr: qrName }), line: t('dash.od.m.qrLine') },
    { key: 'transfer', on: pay.transfer && !!pay.bank, label: t('dash.pm.transfer'), line: t('dash.od.m.trLine') },
    { key: 'cod', on: pay.cod, label: t('dash.pm.cod'), line: t('dash.od.m.codLine') },
  ]

  const showMsg = (o.status === 'waiting_payment' && o.payment !== 'chat') || (o.status === 'confirmed' && o.payment === 'cod' && o.source === 'chat')
  const isCard = (cls = '') => `d-card pad d-stack ${cls}`

  return (
    <>
      <div>
        <button className="d-link row" onClick={() => navigate('/dashboard/orders')}><ArrowLeft size={16} />{t('dash.orders.title')}</button>
        <div className="row" style={{ marginTop: 8, flexWrap: 'wrap', gap: 12 }}>
          <h1 className="t-heading">{t('dash.od.title', { n: o.number })}</h1>
          <StatusBadge status={o.status} />
        </div>
        <p className="d-sub" style={{ margin: '4px 0 0' }}>{dateShort(o.createdAt, app.uiLocale)} {timeShort(o.createdAt, app.uiLocale)} · {t(sourceKey(o.source))}</p>
      </div>

      <div className="d-od">
        <div className="d-stack">
          <section className={isCard()} aria-labelledby="od-items">
            <h2 id="od-items" className="t-title">{t('dash.od.items')}</h2>
            <div>
              {o.lines.map((l, i) => {
                const prod = app.products.find((p) => p.id === l.productId)
                return (
                  <div className="d-line" key={i}>
                    <span className="d-thumb" style={{ width: 40, height: 40 }}>{prod && <Art k={prod.art} />}</span>
                    <span style={{ minWidth: 0 }}><span className="ellipsis" style={{ display: 'block' }}>{l.name}</span><span className="d-sub">{l.variant ? l.variant + ' · ' : ''}{l.qty} × {money(l.price, app.country)}</span></span>
                    <b>{money(l.qty * l.price, app.country)}</b>
                  </div>
                )
              })}
            </div>
            <hr className="d-divider" />
            <dl className="d-kv" style={{ gridTemplateColumns: '1fr auto' }}>
              <dt>{t('dash.od.delivery')}{o.deliveryZone ? ` · ${o.deliveryZone}` : ''}</dt><dd style={{ textAlign: 'right' }}>{o.deliveryFee ? money(o.deliveryFee, app.country) : t('dash.od.free')}</dd>
              {!!o.codFee && <><dt>{t('dash.od.codFee')}</dt><dd style={{ textAlign: 'right' }}>{money(o.codFee, app.country)}</dd></>}
              <dt style={{ color: 'var(--text)', fontWeight: 600 }}>{t('dash.orders.colTotal')}</dt><dd style={{ textAlign: 'right', fontWeight: 700 }}>{money(o.total, app.country)}</dd>
            </dl>
          </section>

          <section className={isCard()} aria-labelledby="od-buyer">
            <div className="d-between"><h2 id="od-buyer" className="t-title">{t('dash.od.buyer')}</h2>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/chat/' + o.id)}><MessageCircle size={14} />{(hasChat ? t('dash.od.chatOn', { app: chatApp }) : t('dash.od.chatOnNo'))}</button></div>
            <dl className="d-kv">
              <dt>{t('dash.od.name')}</dt><dd>{o.buyer.name}</dd>
              <dt>{t('dash.od.phone')}</dt><dd>{o.buyer.phone || <span className="d-muted">—</span>}</dd>
              <dt>{t('dash.od.address')}</dt><dd>{o.buyer.address || <span className="d-muted">{o.deliveryZone ? t('dash.od.pickup') : '—'}</span>}</dd>
              {o.buyer.note && <><dt>{t('dash.od.note')}</dt><dd>{o.buyer.note}</dd></>}
              <dt>{t('dash.od.payment')}</dt><dd>{t(payLabelKey(o.payment), { qr: qrName })}</dd>
              {meta?.tracking && <><dt>{t('dash.od.tracking')}</dt><dd>{meta.courier ? meta.courier + ' · ' : ''}{meta.tracking}</dd></>}
              {meta?.cancelReason && <><dt>{t('dash.od.reason')}</dt><dd>{t('dash.reason.' + meta.cancelReason)}</dd></>}
            </dl>
          </section>
        </div>

        <div className="d-stack">
          <section className={isCard()} aria-labelledby="od-next">
            <h2 id="od-next" className="t-title">{t('dash.od.next')}</h2>
            {byLine && <p className="d-note" style={{ margin: 0 }}><Check size={14} aria-hidden />{byLine}</p>}
            {o.autoConfirmed && <p className="d-sub" style={{ margin: 0 }}>{t('dash.od.autoNote')}</p>}
            {o.platformFee != null && o.platformFee > 0 && <p className="d-sub" style={{ margin: 0 }}>{t('dash.od.fee', { amount: money(o.platformFee, app.country) })}</p>}

            {o.status === 'waiting_shop' && (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{(hasChat ? t('dash.od.chatLead', { app: chatApp }) : t('dash.od.chatLeadNo'))}</p>
                <div className="d-stack" role="radiogroup" aria-label={t('dash.od.howPay')} style={{ gap: 8 }}>
                  {methods.map((m) => (
                    <button key={m.key} role="radio" aria-checked={method === m.key} aria-disabled={!m.on} className="d-radio" style={{ padding: 12 }} onClick={() => m.on && setMethod(m.key)}>
                      <span className="d-dot" />
                      <span><b style={{ fontWeight: 600 }}>{m.label}</b><span className="d-sub" style={{ display: 'block' }}>{m.on ? m.line : t('dash.od.notSetUp')}</span></span>
                    </button>
                  ))}
                </div>
                {methods.some((m) => !m.on) && <button className="d-link" onClick={() => navigate('/dashboard/settings/payments')}>{t('dash.od.setupPay')}</button>}
                <button className="btn btn-primary" disabled={!method} onClick={() => {
                  if (method === 'cod') apply('to_confirm', { payment: 'cod' })
                  else if (method) apply('waiting_payment', { payment: method as PaymentMethod })
                }}>{t('dash.od.confirm')}</button>
              </>
            )}

            {o.status === 'waiting_payment' && (!autoPay ? (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.waitTransfer', { amount: expect })}</p>
                <p className="t-helper" style={{ margin: 0 }}>{t('dash.od.expect.line', { amount: expect })}</p>
                <button className="btn btn-primary" onClick={() => setPaidAsk(true)}>{t('dash.od.markPaid')}</button>
              </>
            ) : (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.waitAuto', { qr: qrName })}</p>
                <div className="demo-box d-stack" style={{ gap: 8, padding: 12 }}>
                  <span className="t-helper">{t('dash.demo.only')}</span>
                  <button className="btn btn-secondary btn-sm" onClick={simPaid}>{t('dash.od.simPaid')}</button>
                </div>
              </>
            ))}

            {o.status === 'slip_received' && (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.slipLead')}</p>
                <div className="d-expect">
                  <button className="d-slipthumb" onClick={() => setSlip(true)} aria-label={t('dash.od.slipOpen')}>
                    {o.slip && o.slip.startsWith('data:') ? <img src={o.slip} alt="" /> : <ReceiptText size={28} aria-hidden />}
                    <span>{t('dash.od.slipOpen')}</span>
                  </button>
                  <div className="d-stack" style={{ gap: 4 }}>
                    <span className="d-sub">{t('dash.od.expect.h')}</span>
                    <span className="d-amount">{expect}</span>
                    <span className="d-sub">{t('dash.od.expect.meta', { n: o.number, name: o.buyer.name })}</span>
                    <b style={{ fontWeight: 600 }}>{t('dash.od.expect.line', { amount: expect })}</b>
                  </div>
                </div>
                {o.slipDuplicateOf != null && (
                  <div className="d-banner" role="alert" style={{ padding: '10px 12px' }}><AlertTriangle size={16} /><div className="body" style={{ fontSize: 13 }}><b>{t('dash.od.dup', { n: o.slipDuplicateOf })}</b></div></div>
                )}
                <button className="btn btn-primary" onClick={() => setPaidAsk(true)}>{t('dash.od.markPaid')}</button>
                <button className="btn btn-secondary" onClick={() => { app.setOrderStatus(id, 'waiting_payment'); app.toast(t('dash.od.notReceivedToast')) }}>{t('dash.od.notReceived')}</button>
              </>
            )}

            {o.status === 'to_confirm' && (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.codLead')}</p>
                <ol className="d-steps">{(hasChat ? [1, 2, 3] : [1, 2]).map((i) => <li key={i}>{hasChat ? t('dash.od.cod3.' + i, { app: chatApp }) : t('dash.od.cod3no.' + i)}</li>)}</ol>
                <p className="t-helper" style={{ margin: 0 }}>{t('dash.od.cod3.note')}</p>
                <div className="d-msg" aria-label={t('dash.od.msgTitle')}>{reconfirmMsg()}</div>
                <button className="btn btn-primary" onClick={() => navigate('/chat/' + o.id + '?as=owner')}><MessageCircle size={16} />{(hasChat ? t('dash.od.reconfirm', { app: chatApp }) : t('dash.od.reconfirmNo'))}</button>
                <button className="btn btn-secondary" onClick={() => apply('confirmed', undefined, 'buyer')}><Check size={16} />{t('dash.od.buyerConfirmed')}</button>
                <div className="row" style={{ flexWrap: 'wrap' }}>
                  <button className="btn btn-text btn-sm" onClick={() => { setMeta(id, { cancelReason: 'noreply' }); apply('cancelled') }}>{t('dash.od.noReply')}</button>
                  <button className="btn btn-text btn-sm" onClick={() => { setMeta(id, { cancelReason: 'fake' }); apply('cancelled') }}>{t('dash.od.fake')}</button>
                </div>
              </>
            )}

            {(o.status === 'paid' || o.status === 'confirmed') && !ship && (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{o.status === 'paid' ? t('dash.od.readyPaid') : t('dash.od.readyCod')}</p>
                <button className="btn btn-primary" onClick={() => setShip(true)}>{t('dash.od.markShipped')}</button>
              </>
            )}
            {(o.status === 'paid' || o.status === 'confirmed') && ship && (
              <>
                <Field label={t('dash.od.courier')} help={t('dash.prod.optional')}><input className="input" value={courier} onChange={(e) => setCourier(e.target.value)} placeholder={TH ? 'Flash, Kerry, J&T' : 'J&T, JNE, SiCepat'} /></Field>
                <Field label={t('dash.od.trackingNo')} help={t('dash.prod.optional')}><input className="input" value={tracking} onChange={(e) => setTracking(e.target.value)} /></Field>
                <button className="btn btn-primary" onClick={() => { setMeta(id, { tracking: tracking.trim() || undefined, courier: courier.trim() || undefined }); apply('shipped'); setShip(false) }}>{t('dash.od.markShipped')}</button>
                <button className="btn btn-text" onClick={() => setShip(false)}>{t('core.cancel')}</button>
              </>
            )}

            {o.status === 'shipped' && (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.shippedLead')}</p>
                <button className="btn btn-primary" onClick={() => apply('done')}>{t('dash.od.markDone')}</button>
                {o.payment === 'cod' && <button className="btn btn-secondary" onClick={() => apply('returned')}>{t('dash.od.returned')}</button>}
              </>
            )}

            {(o.status === 'done' || o.status === 'cancelled' || o.status === 'expired' || o.status === 'returned') && (
              <p className="t-warm" style={{ margin: 0 }}>{t('dash.od.final.' + o.status)}</p>
            )}

            {CANCELABLE.includes(o.status) && <button className="d-link" style={{ color: 'var(--danger)' }} onClick={() => setCancel(true)}>{t('dash.od.cancel')}</button>}
          </section>

          {showMsg && (
            <section className={isCard()} aria-labelledby="od-msg">
              <h2 id="od-msg" className="t-title">{t('dash.od.msgTitle')}</h2>
              <p className="d-sub" style={{ margin: 0 }}>{t('dash.od.msgLead')}</p>
              <div className="d-msg">{buyerMsg()}</div>
              <div className="row" style={{ flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/chat/' + o.id)}><MessageCircle size={14} />{(hasChat ? t('dash.od.sendOn', { app: chatApp }) : t('dash.od.sendOnNo'))}</button>
                <button className="btn btn-secondary btn-sm" onClick={() => { copyText(buyerMsg()); app.toast(t('dash.toast.copied')) }}><Copy size={14} />{t('dash.od.copyMsg')}</button>
              </div>
            </section>
          )}

          <section className={isCard()} style={{ gap: 6 }}>
            <h2 className="t-title">{t('dash.od.counter')}</h2>
            <p className="d-sub" style={{ margin: 0 }}>{t('dash.od.counterNote.' + (o.source === 'manual' ? 'manual' : o.counted ? 'yes' : 'no'))}</p>
          </section>
        </div>
      </div>

      {slip && (
        <Modal title={t('dash.od.slipTitle')} onClose={() => setSlip(false)} footer={<><button className="btn btn-secondary" onClick={() => setSlip(false)}>{t('core.close')}</button><button className="btn btn-primary" onClick={() => { setSlip(false); setPaidAsk(true) }}>{t('dash.od.markPaid')}</button></>}>
          <div className="d-stack" style={{ alignItems: 'center' }}>
            {o.slip && o.slip.startsWith('data:') ? <img src={o.slip} alt={t('dash.od.slipTitle')} style={{ maxWidth: '100%', maxHeight: 360, borderRadius: 8 }} /> : <div className="d-slip" aria-label={t('dash.od.slipSample')}>
              <div style={{ textAlign: 'center', color: 'var(--success)', fontWeight: 600, marginBottom: 8 }}>{t('dash.od.slipOk')}</div>
              <dl className="d-kv" style={{ gridTemplateColumns: '80px 1fr', fontSize: 13 }}>
                <dt>{t('dash.od.slipAmount')}</dt><dd><b>{money(o.total, app.country)}</b></dd>
                <dt>{t('dash.od.slipTo')}</dt><dd>{pay.bank?.accountName ?? app.draft.name}</dd>
                <dt>{t('dash.od.slipBank')}</dt><dd>{pay.bank?.bank ?? '—'}</dd>
                <dt>{t('dash.od.slipDate')}</dt><dd>{dateShort(o.createdAt, app.uiLocale)} {timeShort(o.createdAt, app.uiLocale)}</dd>
                <dt>{t('dash.od.slipRef')}</dt><dd>0{o.number}58213</dd>
              </dl>
            </div>}
            <p className="t-helper" style={{ margin: 0 }}>{t('dash.od.slipSample')} · {t('dash.od.slipCheck', { amount: money(o.total, app.country) })}</p>
          </div>
        </Modal>
      )}

      {paidAsk && (
        <Modal title={t('dash.od.paidAsk.title')} onClose={() => setPaidAsk(false)} footer={<><button className="btn btn-secondary" onClick={() => setPaidAsk(false)}>{t('dash.od.paidAsk.no')}</button><button className="btn btn-primary" onClick={() => { setPaidAsk(false); apply('paid', undefined, 'owner') }}>{t('dash.od.paidAsk.yes')}</button></>}>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{t('dash.od.paidAsk.q', { amount: expect })}</p>
        </Modal>
      )}

      {cancel && (
        <Modal title={t('dash.od.cancelTitle')} onClose={() => setCancel(false)} footer={<><button className="btn btn-secondary" onClick={() => setCancel(false)}>{t('dash.od.keep')}</button><button className="btn btn-danger" onClick={() => { setMeta(id, { cancelReason: reason }); setCancel(false); apply('cancelled') }}>{t('dash.od.cancel')}</button></>}>
          <div className="d-stack" style={{ gap: 8 }}>
            <p style={{ margin: 0 }} className="t-warm">{t('dash.od.cancelLine')}</p>
            {['buyer', 'stock', 'noreply', 'other'].map((r) => (
              <label key={r} className="row" style={{ gap: 10, padding: '6px 0' }}><input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} />{t('dash.reason.' + r)}</label>
            ))}
          </div>
        </Modal>
      )}
    </>
  )
}
