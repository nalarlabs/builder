import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import type { PaymentMethod } from '../types'
import { useCart } from './cart'
import { quote } from './delivery'
import { PROVINCE_LIST, lookupPostcode, quoteProvince } from './address'
import { addUnique, uniqueAmount } from '../lib/payments'
import { TrustBadges } from './PageBits'
import { pageSettings } from '../lib/pages'
import { ShopPage, BackLink, shopGo, useShopDoc, isPreview } from './shopBase'
import { Icon, ProductImg, useChat } from './sections/common'
import { useStore } from './context'
import { buildLines } from './orderLines'
import { ReturnLine } from './shopInfo'

export function Checkout() {
  const { doc, preview } = useShopDoc()
  const t = useStoreT()
  const app = useApp()
  const ctx = useStore()
  const chat = useChat()
  const cart = useCart()
  const country = app.country
  const TH = country === 'TH'
  const [f, setF] = useState({ name: '', phone: '', email: '', postcode: '', province: '', city: '', line1: '', landmark: '', note: '' })
  const [auto, setAuto] = useState(false) // province/district came from the postcode
  const [manual, setManual] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [ship, setShip] = useState<'ship' | 'pickup'>('ship')
  const [pm, setPm] = useState<PaymentMethod | ''>('')
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [tick, setTick] = useState(0)
  const [pick] = useState(Math.random)

  useEffect(() => {
    if (!tick) return
    const el = document.querySelector('[data-err="1"]') as HTMLElement | null
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    el?.focus?.({ preventScroll: true })
  }, [tick])

  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }))

  const lines = buildLines(app.products, cart.lines)
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0)
  const weight = cart.lines.reduce((n, l) => n + (app.products.find((p) => p.id === l.productId)?.weightG ?? 500) * l.qty, 0)
  const pay = app.payments
  const partner = pay.partner === 'active'
  // QR: paid by itself (partner or gateway) or direct to the seller (PromptPay number / QRIS image, shop confirms)
  const autoQr = partner || (pay.qr && !pay.direct)
  const directQr = !partner && !!pay.direct && !!(TH ? pay.promptpay : pay.qrisImage)
  const order: PaymentMethod[] = TH ? ['qr', 'card', 'transfer', 'cod'] : ['qr', 'va', 'card', 'transfer', 'cod']
  const methods = order.filter((m) => (m === 'qr' ? autoQr || directQr : (pay as any)[m]))
  const method = (pm || methods[0]) as PaymentMethod
  const q = ship === 'ship' ? quote(country, app.delivery, quoteProvince(country, f.province), f.city, weight, subtotal) : null
  const fee = ship === 'pickup' ? 0 : q?.fee ?? 0
  const codFee = method === 'cod' ? app.payments.codFee ?? 0 : 0
  // direct QR and bank transfer get a unique odd amount so the shop can match the payment (PAY-02/03)
  const needsUnique = (method === 'qr' && !autoQr) || method === 'transfer'
  const uAdd = useMemo(() => (needsUnique ? uniqueAmount(country, app.orders, () => pick) : 0), [needsUnique, country, app.orders, pick])
  const total = addUnique(subtotal + fee + codFee, uAdd)
    const undeliverable = ship === 'ship' && !!f.province && !q
  const showManual = manual || (f.postcode.length === 5 && !auto)

  // honest states (PRD: Chat only is a real mode, never a broken page)
  const goChat = (
    <div className="sf-stack">
      {chat.ok && <button className="sf-btn lg" onClick={() => ctx.go({ to: 'chat-order' })}><Icon name="chat" size={18} />{chat.label}</button>}
      <button className="sf-btn2 lg" onClick={() => shopGo('/shop')}>{t('sf.backToStore')}</button>
    </div>
  )
  const blockMsg = !lines.length ? 'sf.cartEmpty' : app.orderingMode === 'chat' || methods.length === 0 ? (chat.ok ? 'sf.co.noPay' : 'sf.noOrderYet') : !app.delivery.set && !app.delivery.pickup ? (chat.ok ? 'sf.co.noDelivery' : 'sf.noOrderYet') : ''
  if (blockMsg)
    return (
      <ShopPage doc={doc} narrow>
        <BackLink to="/shop/cart" label={t('sf.cart')} />
        <div className="sf-empty"><Icon name={blockMsg === 'sf.cartEmpty' ? 'cart' : 'chat'} size={36} /><p>{t(blockMsg)}</p>{goChat}</div>
      </ShopPage>
    )

  const onPostcode = (v: string) => {
    const code = v.replace(/\D/g, '').slice(0, 5)
    const hit = lookupPostcode(country, code)
    setF((x) => ({ ...x, postcode: code, ...(hit ? { province: hit.province, city: hit.city } : code.length < 5 ? {} : { province: '', city: '' }) }))
    setAuto(!!hit)
    if (hit) setManual(false)
  }

  const submit = () => {
    const e: Record<string, boolean> = {}
    if (!f.name.trim()) e.name = true
    if (f.phone.replace(/\D/g, '').length < 9) e.phone = true
    if (ship === 'ship') {
      if (f.postcode.length !== 5) e.postcode = true
      else if (!f.province) e.province = true
      else if (!auto && !f.city.trim()) e.city = true
      if (!f.line1.trim()) e.line1 = true
    }
    setErrors(e)
    if (Object.keys(e).length || undeliverable) { setTick((n) => n + 1); return }
    const auto2 = (method === 'qr' && autoQr) || method === 'va' || method === 'card'
    // the unique amount must still be free if another order was placed meanwhile
    const add = needsUnique ? (uAdd && !useApp.getState().orders.some((o) => o.uniqueAdd === uAdd && (o.status === 'waiting_payment' || o.status === 'slip_received')) ? uAdd : uniqueAmount(country, useApp.getState().orders)) : 0
    const o = app.placeOrder({
      source: 'checkout', lines, deliveryZone: ship === 'pickup' ? t('sf.pickup') : q?.zone.name, deliveryFee: fee, codFee: codFee || undefined, total: addUnique(subtotal + fee + codFee, add),
      uniqueAdd: add || undefined,
      payment: method, status: auto2 || method === 'transfer' || (method === 'qr' && !autoQr) ? 'waiting_payment' : 'to_confirm', test: isPreview() || preview,
      buyer: { name: f.name.trim(), phone: f.phone.trim(), address: ship === 'pickup' ? undefined : [f.line1.trim(), f.city, f.province, f.postcode].filter(Boolean).join(', '), note: f.note || undefined },
    })
    cart.clear()
    shopGo('/shop/order/' + o.id)
  }

  const pmInfo = (m: PaymentMethod) => ({
    label: m === 'qr' ? (TH ? 'PromptPay QR' : 'QRIS') : t('sf.pm.' + m),
    sub: m === 'qr' ? t(autoQr ? 'sf.pm.autoConfirm' : 'sf.pm.shopConfirms') : m === 'transfer' ? t('sf.pm.shopConfirms') : m === 'cod' ? t(!chat.ok ? 'sf.pm.codShop' : TH ? 'sf.pm.codLine' : 'sf.pm.codWa') : m === 'va' ? t('sf.pm.autoConfirm') : t('sf.pm.cardSub'),
    icon: m === 'qr' ? 'qr' : m === 'card' ? 'card' : m === 'cod' ? 'cash' : 'bank',
  })
  const needMore = app.delivery.freeAbove != null && ship === 'ship' && subtotal < app.delivery.freeAbove ? app.delivery.freeAbove - subtotal : 0
  const payLater = (method === 'qr' && autoQr) || method === 'va' || method === 'card'
  const payLabel = payLater ? t('sf.payAmount', { amount: money(total, country) }) : t('sf.placeOrder')
  const err = (k: string) => (errors[k] ? { 'data-err': 1, 'aria-invalid': true, 'aria-describedby': 'e-' + k } : {})
  const msg = (k: string, text: string) => (errors[k] ? <p className="sf-fielderr" id={'e-' + k}>{text}</p> : null)

  const placeLine = f.province ? [f.province, f.city].filter(Boolean).join(' · ') : ''
  return (
    <ShopPage doc={doc}>
      <BackLink to="/shop/cart" label={t('sf.cart')} />
      <h1 className="sf-h sf-h2 sf-pt">{t('sf.co.title')}</h1>
      {(preview || isPreview()) && <p className="sf-test-note">{t('sf.testOrder')}</p>}
      <div className="sf-co">
        <div className="sf-co-form">
          <fieldset className="sf-fs">
            <legend>1. {t('sf.co.contact')}</legend>
            <label className="sf-f"><span>{t('sf.co.name')}</span><input className="sf-in" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} {...err('name')} />{msg('name', t('sf.err.name'))}</label>
            <label className="sf-f"><span>{t(TH ? 'sf.co.phoneLine' : 'sf.co.phoneWa')}</span><input className="sf-in" type="tel" inputMode="tel" autoComplete="tel" placeholder={TH ? '08x xxx xxxx' : '08xx xxxx xxxx'} value={f.phone} onChange={(e) => set('phone', e.target.value)} {...err('phone')} />{msg('phone', t('sf.err.phone'))}</label>
          </fieldset>

          <fieldset className="sf-fs">
            <legend>2. {t('sf.co.delivery')}</legend>
            {app.delivery.pickup && (
              <div className="sf-seg" role="radiogroup">
                <button role="radio" aria-checked={ship === 'ship'} onClick={() => setShip('ship')}><Icon name="truck" size={18} />{t('sf.co.shipTo')}</button>
                <button role="radio" aria-checked={ship === 'pickup'} onClick={() => setShip('pickup')}><Icon name="pin" size={18} />{t('sf.pickup')}</button>
              </div>
            )}
            {ship === 'pickup' ? (
              <p className="sf-note"><Icon name="pin" size={18} />{t('sf.pickupNote', { city: app.delivery.originCity })}</p>
            ) : (
              <>
                <label className="sf-f"><span>{t('sf.co.postcode')}</span>
                  <input className="sf-in short" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.postcode} onChange={(e) => onPostcode(e.target.value)} {...err('postcode')} />
                  {msg('postcode', t('sf.err.postcode'))}
                </label>
                {auto && f.province && !manual && (
                  <div className="sf-where">
                    <span><Icon name="pin" size={16} /> {placeLine}</span>
                    <button className="sf-link" onClick={() => setManual(true)}>{t('sf.co.change')}</button>
                  </div>
                )}
                {showManual && (
                  <div className="sf-two">
                    <label className="sf-f"><span>{t('sf.co.province')}</span>
                      <select className="sf-in" autoComplete="address-level1" value={f.province} onChange={(e) => set('province', e.target.value)} {...err('province')}>
                        <option value="">{t('sf.co.choose')}</option>
                        {PROVINCE_LIST[country].map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                      </select>
                      {msg('province', t('sf.err.province'))}
                    </label>
                    <label className="sf-f"><span>{t(TH ? 'sf.co.cityTh' : 'sf.co.cityId')}</span><input className="sf-in" autoComplete="address-level2" value={f.city} onChange={(e) => set('city', e.target.value)} {...err('city')} />{msg('city', t('sf.err.city'))}</label>
                  </div>
                )}
                <label className="sf-f"><span>{t('sf.co.addressOne')}</span><textarea className="sf-in" rows={2} autoComplete="street-address" placeholder={t('sf.co.addressHint')} value={f.line1} onChange={(e) => set('line1', e.target.value)} {...err('line1')} />{msg('line1', t('sf.err.address'))}</label>
                {f.province && q && (
                  <div className="sf-opt-row" role="radio" aria-checked="true">
                    <Icon name="truck" size={20} />
                    <div><b>{q.zone.name}</b><p className="sf-muted sf-sm">{q.zone.eta}</p></div>
                    <b className="sf-end">{q.fee === 0 ? t('sf.free') : money(q.fee, country)}</b>
                  </div>
                )}
                {undeliverable && (
                  <div className="sf-warn" data-err="1" tabIndex={-1}>
                    <p><b>{t('sf.co.noDeliver')}</b></p>
                    {chat.ok && <button className="sf-btn2" onClick={() => ctx.go({ to: 'chat-order' })}><Icon name="chat" size={18} />{t('sf.co.chatShop')}</button>}
                  </div>
                )}
                {needMore > 0 && q && <p className="sf-muted sf-sm">{t('sf.co.freeMore', { amount: money(needMore, country) })}</p>}
                {!f.province && <p className="sf-muted sf-sm">{t('sf.co.pickProvince')}</p>}
              </>
            )}
            {noteOpen ? (
              <label className="sf-f"><span>{t('sf.co.note')} <em>{t('sf.optional')}</em></span><input className="sf-in" value={f.note} onChange={(e) => set('note', e.target.value)} /></label>
            ) : (
              <button className="sf-link sf-addnote" onClick={() => setNoteOpen(true)}>{t('sf.co.addNote')}</button>
            )}
          </fieldset>

          <fieldset className="sf-fs">
            <legend>3. {t('sf.co.payment')}</legend>
            <div role="radiogroup" className="sf-pm-list">
              {methods.map((m) => {
                const i = pmInfo(m)
                return (
                  <button key={m} role="radio" aria-checked={method === m} className="sf-pm" onClick={() => setPm(m)}>
                    <span className="sf-radio" />
                    <span className="sf-pm-ic"><Icon name={i.icon} size={22} /></span>
                    <span className="sf-pm-t"><b>{i.label}</b><small>{i.sub}</small></span>
                    {m === 'cod' && !!app.payments.codFee && <small className="sf-end">+{money(app.payments.codFee, country)}</small>}
                  </button>
                )
              })}
            </div>
          </fieldset>
        </div>

        <aside className="sf-co-sum">
          <h2 className="sf-h sf-h3">{t('sf.co.summary')}</h2>
          <ul className="sf-sumlines">
            {lines.map((l, i) => (
              <li key={i}>
                <div className="sf-sumimg"><ProductImg product={app.products.find((p) => p.id === l.productId)!} ratio="1:1" /><span className="sf-sumqty">{l.qty}</span></div>
                <span className="sf-sumname">{l.name}{l.variant && <small className="sf-muted"> · {l.variant}</small>}</span>
                <span>{money(l.price * l.qty, country)}</span>
              </li>
            ))}
          </ul>
          <div className="sf-sumrow"><span>{t('sf.subtotal')}</span><span>{money(subtotal, country)}</span></div>
          <div className="sf-sumrow"><span>{t('sf.co.deliveryFee')}</span><span>{ship === 'pickup' ? t('sf.free') : q ? (fee === 0 ? t('sf.free') : money(fee, country)) : '–'}</span></div>
          {codFee > 0 && <div className="sf-sumrow"><span>{t('sf.co.codFee')}</span><span>{money(codFee, country)}</span></div>}
          {uAdd > 0 && <div className="sf-sumrow"><span>{t('sf.co.uniqueAmt')}</span><span>+{money(uAdd, country)}</span></div>}
          <div className="sf-sumrow big"><span>{t('sf.total')}</span><b>{money(total, country)}</b></div>
          {uAdd > 0 && <p className="sf-uniq">{t('sf.co.uniqueWhy')}</p>}
          <button className="sf-btn lg block" disabled={undeliverable || !method} onClick={submit}>
            {payLater && <Icon name="lock" size={18} />}{payLabel}
          </button>
          <ReturnLine className="center" />
          <p className="sf-muted sf-sm center">{t('sf.co.secure')}</p>
          {pageSettings(doc).checkout.badges && <TrustBadges noShip />}
        </aside>
      </div>
    </ShopPage>
  )
}
