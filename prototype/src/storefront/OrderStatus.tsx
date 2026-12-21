import { useEffect, useRef, useState } from 'react'
import { useApp } from '../state/store'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import { buyerStatus } from '../lib/orders'
import { navigate } from '../lib/router'
import type { Order } from '../types'
import { pageSettings } from '../lib/pages'
import { ShopPage, BackLink, shopGo, useShopDoc, useCopy } from './shopBase'
import { FakeQR } from './qr'
import { QRCodeSvg } from './PromptPayQR'
import { promptpayPayload } from '../lib/promptpay'
import { attachSlip, markPaidByItself, markPaidByShop, readFileAsDataUrl } from './orderActions'
import { Icon, useChat } from './sections/common'

const QR_SECONDS = 15 * 60
const BANKS = ['BCA', 'Mandiri', 'BNI', 'BRI']

function useQr(id: string) {
  const [gen, setGen] = useState(1)
  const [start, setStart] = useState(() => Date.now())
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i) }, [])
  const left = Math.max(0, QR_SECONDS - Math.floor((now - start) / 1000))
  return { gen, left, fresh: () => { setGen(gen + 1); setStart(Date.now()) }, expire: () => setStart(Date.now() - QR_SECONDS * 1000 - 1000), key: id }
}

export function OrderStatus({ id }: { id: string }) {
  const { doc } = useShopDoc()
  const t = useStoreT()
  const app = useApp()
  const chat = useChat()
  const order = app.orders.find((o) => o.id === id)
  if (!order) return <ShopPage doc={doc} narrow><p>{t('sf.notFound')}</p><BackLink to="/shop" label={t('sf.backToStore')} /></ShopPage>
  return <Inner order={order} />
}

function Inner({ order }: { order: Order }) {
  const { doc } = useShopDoc()
  const t = useStoreT()
  const app = useApp()
  const chat = useChat()
  const country = app.country
  const TH = country === 'TH'
  const qr = useQr(order.id)
  const { done, copy } = useCopy()
  const [bank, setBank] = useState(BANKS[0])
  const [paying, setPaying] = useState(false)
  const [otherApp, setOtherApp] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const st = buyerStatus(order.status)
  const amount = money(order.total, country)
  const setStatus = (s: Order['status']) => app.setOrderStatus(order.id, s)
  const bankInfo = { bank: app.payments.bank?.bank?.trim() ?? '', accountName: (app.payments.bank?.accountName || app.payments.accountName || '').trim(), accountNumber: app.payments.bank?.accountNumber?.trim() ?? '' } // only what the seller entered
  const mm = String(Math.floor(qr.left / 60)).padStart(2, '0') + ':' + String(qr.left % 60).padStart(2, '0')
  const vaNo = '8077 ' + String(1000 + order.number) + ' ' + String(order.number * 37 % 10000).padStart(4, '0')
  const waiting = order.status === 'waiting_payment'
  const tone = st === 'paid' || st === 'confirmed' || st === 'shipped' ? 'ok' : st === 'cancelled' ? 'bad' : 'wait'

  const pay = () => { setPaying(true); setTimeout(() => { setPaying(false); markPaidByItself(order.id) }, 1400) }
  const onSlip = async (f?: File) => { attachSlip(order.id, f ? await readFileAsDataUrl(f) : 'demo') }
  const slip = order.slip
  const payments = app.payments
  const directQr = order.payment === 'qr' && order.uniqueAdd != null // seller's own PromptPay / QRIS, the shop confirms
  const autoQr = order.payment === 'qr' && !directQr
  const toShop = directQr || order.payment === 'transfer'
  const accountName = payments.accountName?.trim() || payments.bank?.accountName
  const payTo = accountName && accountName !== doc.name.trim() ? t('sf.payTo', { shop: doc.name, name: accountName }) : t('sf.payToShop', { shop: doc.name })
  const exact = (
    <>
      <p className="sf-exact">{amount}</p>
      {order.uniqueAdd != null && <p className="sf-muted sf-sm">{t(TH ? 'sf.dq.exactTh' : 'sf.dq.exactId', { amount })}</p>}
    </>
  )
  const copyAmt = <button className="sf-copy" onClick={() => copy('amt', String(order.total))}><Icon name={done === 'amt' ? 'check' : 'copy'} size={16} />{done === 'amt' ? t('sf.copied') : t('sf.copyAmount')}</button>
  const slipNeeded = toShop && (waiting || order.status === 'slip_received')
  const placed = !['waiting_payment', 'slip_received', 'cancelled', 'expired'].includes(order.status) // one thank-you, only when the order is in
  let ppPayload = ''
  if (directQr && TH && payments.promptpay) { try { ppPayload = promptpayPayload(payments.promptpay, order.total) } catch { ppPayload = '' } }

  return (
    <ShopPage doc={doc} narrow>
      <BackLink to="/shop" label={t('sf.backToStore')} />
      <div className={`sf-status ${tone}`} role="status" aria-live="polite">
        <span className="sf-status-ic"><Icon name={tone === 'ok' ? 'check' : tone === 'bad' ? 'close' : 'clock'} size={26} /></span>
        <div>
          <p className="sf-sm sf-muted">{t('sf.os.order', { n: order.number })}</p>
          <h1 className="sf-h sf-h3">{t('sf.status.' + st)}</h1>
        </div>
      </div>
      {order.test && <p className="sf-test-note">{t('sf.testOrder')}</p>}
      {placed && <section className="sf-card-box"><p>{pageSettings(doc).checkout.thanks.trim() || t(st === 'paid' || st === 'confirmed' || st === 'shipped' ? 'sf.paid.thanks' : 'sf.thanks.default')}</p></section>}
      {order.confirmedBy?.by === 'owner' && <p className="sf-sm"><span className="sf-badge-shop"><Icon name="check" size={14} />{t('sf.confirmedByShop')}</span></p>}

      {waiting && autoQr && (
        <section className="sf-card-box center">
          <p className="sf-sm">{t(TH ? 'sf.qr.scanTh' : 'sf.qr.scanId')}</p>
          {qr.left > 0 ? (
            <>
              <div className="sf-qrframe"><FakeQR seed={order.number * 10 + qr.gen} label={t('sf.qr.alt')} /></div>
              <p className="sf-qr-amt">{amount}</p>
              <p className="sf-sm sf-muted"><Icon name="clock" size={14} /> {t('sf.qr.expires', { time: mm })}</p>
              <div className="sf-stack">
                <button className="sf-btn2" onClick={() => app.toast(t('sf.qr.saved'))}><Icon name="download" size={18} />{t('sf.qr.save')}</button>
                <button className="sf-btn2" aria-expanded={otherApp} onClick={() => setOtherApp(!otherApp)}>{t('sf.qr.other')}</button>
              </div>
              {otherApp && (
                <div className="sf-apps">
                  <p className="sf-sm sf-muted">{t('sf.qr.otherNote')}</p>
                  {(TH ? ['Bank app 1', 'Bank app 2', 'Bank app 3'] : ['E-wallet 1', 'E-wallet 2', 'Mobile banking']).map((a) => <button key={a} className="sf-btn2" onClick={() => app.toast(t('sf.qr.openDemo'))}>{a}</button>)}
                </div>
              )}
              <p className="sf-muted sf-sm">{t('sf.qr.auto')}</p>
            </>
          ) : (
            <div className="sf-expired"><Icon name="clock" size={32} /><p><b>{t('sf.qr.expired')}</b></p><button className="sf-btn" onClick={qr.fresh}>{t('sf.qr.new')}</button></div>
          )}
        </section>
      )}

      {waiting && order.payment === 'card' && (
        <section className="sf-card-box">
          <p className="sf-gw"><Icon name="lock" size={16} />{t('sf.card.hosted')}</p>
          <label className="sf-f"><span>{t('sf.card.number')}</span><input className="sf-in" value="4242 4242 4242 4242" readOnly /></label>
          <div className="sf-two">
            <label className="sf-f"><span>{t('sf.card.exp')}</span><input className="sf-in" value="12 / 29" readOnly /></label>
            <label className="sf-f"><span>CVC</span><input className="sf-in" value="•••" readOnly /></label>
          </div>
          <button className="sf-btn lg block" disabled={paying} onClick={pay}>{paying ? t('sf.card.processing') : t('sf.payAmount', { amount })}</button>
        </section>
      )}

      {waiting && order.payment === 'va' && (
        <section className="sf-card-box">
          <p className="sf-label">{t('sf.va.choose')}</p>
          <div className="sf-pills">{BANKS.map((b) => <button key={b} role="radio" aria-checked={bank === b} className="sf-pill" onClick={() => setBank(b)}>{b}</button>)}</div>
          <dl className="sf-dl">
            <dt>{t('sf.va.number', { bank })}</dt>
            <dd><b className="mono">{vaNo}</b><button className="sf-copy" onClick={() => copy('va', vaNo)}><Icon name={done === 'va' ? 'check' : 'copy'} size={16} />{done === 'va' ? t('sf.copied') : t('sf.copy')}</button></dd>
            <dt>{t('sf.amount')}</dt>
            <dd><b>{amount}</b><button className="sf-copy" onClick={() => copy('amt', String(order.total))}><Icon name={done === 'amt' ? 'check' : 'copy'} size={16} />{done === 'amt' ? t('sf.copied') : t('sf.copy')}</button></dd>
          </dl>
          <p className="sf-muted sf-sm">{t('sf.va.note')}</p>
        </section>
      )}

      {directQr && (waiting || order.status === 'slip_received') && (
        <section className="sf-card-box center">
          <p className="sf-payto">{payTo}</p>
          <span className="sf-badge-shop"><Icon name="shield" size={14} />{t('sf.confirmedByShop')}</span>
          {TH && ppPayload ? (
            <>
              <p className="sf-sm">{t('sf.qr.scanTh')}</p>
              <div className="sf-qrframe"><QRCodeSvg text={ppPayload} label={t('sf.dq.qrAlt')} /></div>
              {exact}
            </>
          ) : !TH && payments.qrisImage ? (
            <>
              <p className="sf-sm">{t('sf.qr.scanId')}</p>
              <div className="sf-qrframe"><img className="sf-qris-img" src={payments.qrisImage} alt={t('sf.dq.qrisAlt')} /></div>
              <p className="sf-exact">{t('sf.dq.transferExactly', { amount })}</p>
              {copyAmt}
            </>
          ) : <p className="sf-muted">{t('sf.dq.noQr')}</p>}
          {TH && ppPayload && copyAmt}
        </section>
      )}

      {order.payment === 'transfer' && (waiting || order.status === 'slip_received') && (
        <section className="sf-card-box">
          <p className="sf-payto">{payTo}</p>
          <p className="sf-sm sf-muted">{t('sf.tr.shopConfirms')}</p>
          <dl className="sf-dl">
            {bankInfo.bank && <><dt>{t('sf.tr.bank')}</dt><dd><b>{bankInfo.bank}</b></dd></>}
            {bankInfo.accountName && <><dt>{t('sf.tr.name')}</dt><dd><b>{bankInfo.accountName}</b></dd></>}
            {bankInfo.accountNumber && <><dt>{t('sf.tr.number')}</dt><dd><b className="mono">{bankInfo.accountNumber}</b><button className="sf-copy" onClick={() => copy('acc', bankInfo.accountNumber)}><Icon name={done === 'acc' ? 'check' : 'copy'} size={16} />{done === 'acc' ? t('sf.copied') : t('sf.copy')}</button></dd></>}
            <dt>{t('sf.amount')}</dt><dd><b>{amount}</b>{copyAmt}</dd>
          </dl>
          {order.uniqueAdd != null && <p className="sf-muted sf-sm">{t(TH ? 'sf.dq.exactTh' : 'sf.dq.exactId', { amount })}</p>}
        </section>
      )}

      {slipNeeded && (
        <section className="sf-card-box">
          {order.status === 'slip_received' ? (
            <div className="sf-slip">
              <div className="sf-slip-img">{slip && slip !== 'demo' ? <img src={slip} alt={t('sf.tr.slip')} /> : <SlipMock />}</div>
              {order.slipDuplicateOf != null && <p className="sf-dupe">{t('sf.tr.dupe', { n: order.slipDuplicateOf })}</p>}
            </div>
          ) : (
            <div className="sf-stack">
              <p className="sf-sm">{t('sf.dq.sendSlip')}</p>
              <input ref={file} type="file" accept="image/*" hidden onChange={(e) => onSlip(e.target.files?.[0])} />
              <button className="sf-btn lg" onClick={() => file.current?.click()}><Icon name="upload" size={18} />{t('sf.tr.upload')}</button>
              <button className="sf-btn2" onClick={() => onSlip()}>{t('sf.tr.sample')}</button>
            </div>
          )}
        </section>
      )}

      {order.payment === 'cod' && order.status === 'to_confirm' && (
        <section className="sf-card-box"><p>{t(chat.ok ? (TH ? 'sf.cod.line' : 'sf.cod.wa') : 'sf.cod.shop')}</p><p className="sf-muted sf-sm">{t('sf.cod.pay', { amount })}</p></section>
      )}
      {order.status === 'confirmed' && order.payment === 'cod' && (
        <section className="sf-card-box"><p>{t('sf.cod.confirmed')}</p><p className="sf-muted sf-sm">{t('sf.cod.pay', { amount })}</p></section>
      )}
      {order.payment === 'chat' && order.status === 'waiting_shop' && (
        <section className="sf-card-box"><p>{t('sf.chatOrder.wait', { app: TH ? 'LINE' : 'WhatsApp' })}</p></section>
      )}

      <section className="sf-card-box">
        <h2 className="sf-h sf-h3">{t('sf.co.summary')}</h2>
        <ul className="sf-sumlines">
          {order.lines.map((l, i) => <li key={i}><span className="sf-sumname">{l.qty} × {l.name}{l.variant && <small className="sf-muted"> · {l.variant}</small>}</span><span>{money(l.price * l.qty, country)}</span></li>)}
        </ul>
        {order.source !== 'chat' && <div className="sf-sumrow"><span>{t('sf.co.deliveryFee')}</span><span>{order.deliveryFee ? money(order.deliveryFee, country) : t('sf.free')}</span></div>}
        {!!order.codFee && <div className="sf-sumrow"><span>{t('sf.co.codFee')}</span><span>{money(order.codFee, country)}</span></div>}
        {order.uniqueAdd != null && <div className="sf-sumrow"><span>{t('sf.co.uniqueAmt')}</span><span>+{money(order.uniqueAdd, country)}</span></div>}
        <div className="sf-sumrow big"><span>{t('sf.total')}</span><b>{amount}</b></div>
        {order.buyer.address && <p className="sf-muted sf-sm"><Icon name="pin" size={14} /> {order.buyer.name}, {order.buyer.address}</p>}
      </section>

      {chat.ok && <button className="sf-btn2 lg block" onClick={() => navigate('/chat/' + order.id)}><Icon name="chat" size={18} />{t('sf.os.chat', { app: chat.app })}</button>}

      <section className="sf-demo" aria-label={t('sf.demo.title')}>
        <p className="sf-demo-t">{t('sf.demo.title')}</p>
        <div className="sf-demo-b">
          {(waiting || order.status === 'slip_received') && (toShop ? <button onClick={() => markPaidByShop(order.id)}>{t('sf.demo.shopPaid')}</button> : <button onClick={() => markPaidByItself(order.id)}>{t('sf.demo.paid')}</button>)}
          {waiting && autoQr && qr.left > 0 && <button onClick={qr.expire}>{t('sf.demo.expire')}</button>}
          {(order.status === 'to_confirm' || order.status === 'waiting_shop') && <button onClick={() => setStatus('confirmed')}>{t('sf.demo.confirm')}</button>}
          {(order.status === 'paid' || order.status === 'confirmed') && <button onClick={() => setStatus('shipped')}>{t('sf.demo.ship')}</button>}
        </div>
      </section>
    </ShopPage>
  )
}

function SlipMock() {
  return (
    <svg viewBox="0 0 200 260" className="sf-slipmock" aria-hidden="true">
      <rect width="200" height="260" fill="#fff" />
      <rect width="200" height="44" fill="#1a7f4b" />
      <circle cx="100" cy="22" r="9" fill="#fff" opacity=".9" />
      {[70, 92, 114, 136, 158].map((y, i) => <rect key={y} x="24" y={y} width={i % 2 ? 110 : 150} height="7" rx="3" fill="#ccc" />)}
      <rect x="24" y="190" width="70" height="12" rx="3" fill="#333" />
      <rect x="150" y="214" width="26" height="26" fill="#000" opacity=".8" />
    </svg>
  )
}
