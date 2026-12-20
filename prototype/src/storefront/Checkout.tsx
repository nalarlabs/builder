import { useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import type { PaymentMethod } from '../types'
import { useCart } from './cart'
import { quote, PROVINCES, lookupPostcode } from './delivery'
import { TrustBadges } from './PageBits'
import { pageSettings } from '../lib/pages'
import { ShopPage, BackLink, shopGo, useShopDoc, isPreview } from './shopBase'
import { Icon, Img, useChat } from './sections/common'
import { useStore } from './context'
import { buildLines } from './Shop'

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
  const [auto, setAuto] = useState(false)
  const [ship, setShip] = useState<'ship' | 'pickup'>('ship')
  const [pm, setPm] = useState<PaymentMethod | ''>('')
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }))

  const lines = buildLines(app.products, cart.lines)
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0)
  const weight = cart.lines.reduce((n, l) => n + (app.products.find((p) => p.id === l.productId)?.weightG ?? 500) * l.qty, 0)
  const order: PaymentMethod[] = TH ? ['qr', 'card', 'transfer', 'cod'] : ['qr', 'va', 'card', 'transfer', 'cod']
  const methods = order.filter((m) => (app.payments as any)[m])
  const method = (pm || methods[0]) as PaymentMethod
  const q = ship === 'ship' ? quote(country, app.delivery, f.province, f.city, weight, subtotal) : null
  const fee = ship === 'pickup' ? 0 : q?.fee ?? 0
  const codFee = method === 'cod' ? app.payments.codFee ?? 0 : 0
  const total = subtotal + fee + codFee
  const addressReady = ship === 'pickup' || (f.postcode.length === 5 && f.province && f.city.trim() && f.line1.trim())
  const undeliverable = ship === 'ship' && !!f.province && !q

  // honest states (PRD: Chat only is a real mode, never a broken page)
  const goChat = (
    <div className="sf-stack">
      {chat.ok && <button className="sf-btn lg" onClick={() => ctx.go({ to: 'chat-order' })}><Icon name="chat" size={18} />{chat.label}</button>}
      <button className="sf-btn2 lg" onClick={() => shopGo('/shop')}>{t('sf.backToStore')}</button>
    </div>
  )
  const blockMsg = !lines.length ? 'sf.cartEmpty' : app.orderingMode === 'chat' || methods.length === 0 ? 'sf.co.noPay' : !app.delivery.set && !app.delivery.pickup ? 'sf.co.noDelivery' : ''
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
    setF((x) => ({ ...x, postcode: code, ...(hit ? { province: hit.province, city: hit.city } : {}) }))
    setAuto(!!hit)
  }

  const submit = () => {
    const e: Record<string, boolean> = {}
    if (!f.name.trim()) e.name = true
    if (f.phone.replace(/\D/g, '').length < 9) e.phone = true
    if (ship === 'ship') {
      if (f.postcode.length !== 5) e.postcode = true
      if (!f.province) e.province = true
      if (!f.city.trim()) e.city = true
      if (!f.line1.trim()) e.line1 = true
    }
    setErrors(e)
    if (Object.keys(e).length || undeliverable) {
      setTimeout(() => document.querySelector('[data-err="1"]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 30)
      return
    }
    const auto = method === 'qr' || method === 'va' || method === 'card'
    const o = app.placeOrder({
      source: 'checkout', lines, deliveryZone: ship === 'pickup' ? t('sf.pickup') : q?.zone.name, deliveryFee: fee, codFee: codFee || undefined, total,
      payment: method, status: auto || method === 'transfer' ? 'waiting_payment' : 'to_confirm', test: isPreview() || preview,
      buyer: { name: f.name, phone: f.phone, address: ship === 'pickup' ? undefined : [f.line1, f.city, f.province, f.postcode].filter(Boolean).join(', '), note: f.note || undefined },
    })
    cart.clear()
    shopGo('/shop/order/' + o.id)
  }

  const pmInfo = (m: PaymentMethod) => ({
    label: m === 'qr' ? (TH ? 'PromptPay QR' : 'QRIS') : t('sf.pm.' + m),
    sub: m === 'qr' ? t('sf.pm.autoConfirm') : m === 'transfer' ? t('sf.pm.shopConfirms') : m === 'cod' ? t(TH ? 'sf.pm.codLine' : 'sf.pm.codWa') : m === 'va' ? t('sf.pm.autoConfirm') : t('sf.pm.cardSub'),
    icon: m === 'qr' ? 'qr' : m === 'card' ? 'card' : m === 'cod' ? 'cash' : 'bank',
  })
  const needMore = app.delivery.freeAbove != null && ship === 'ship' && subtotal < app.delivery.freeAbove ? app.delivery.freeAbove - subtotal : 0
  const payLabel = method === 'qr' || method === 'va' || method === 'card' ? t('sf.payAmount', { amount: money(total, country) }) : t('sf.placeOrder')
  const err = (k: string) => (errors[k] ? { 'data-err': 1, 'aria-invalid': true } : {})

  return (
    <ShopPage doc={doc}>
      <BackLink to="/shop/cart" label={t('sf.cart')} />
      <h1 className="sf-h sf-h2 sf-pt">{t('sf.co.title')}</h1>
      {(preview || isPreview()) && <p className="sf-test-note">{t('sf.testOrder')}</p>}
      <div className="sf-co">
        <div className="sf-co-form">
          <fieldset className="sf-fs">
            <legend>1. {t('sf.co.contact')}</legend>
            <label className="sf-f"><span>{t('sf.co.name')}</span><input className="sf-in" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} {...err('name')} /></label>
            <label className="sf-f"><span>{t('sf.co.phone')}</span><input className="sf-in" type="tel" inputMode="tel" autoComplete="tel" placeholder={TH ? '08x xxx xxxx' : '08xx xxxx xxxx'} value={f.phone} onChange={(e) => set('phone', e.target.value)} {...err('phone')} /></label>
            <label className="sf-f"><span>{t('sf.co.email')} <em>{t('sf.optional')}</em></span><input className="sf-in" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} /></label>
            {errors.name || errors.phone ? <p className="sf-error">{t('sf.co.required')}</p> : null}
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
                  {auto && <small className="sf-ok"><Icon name="check" size={14} />{t('sf.co.autofilled')}</small>}
                </label>
                <div className="sf-two">
                  <label className="sf-f"><span>{t('sf.co.province')}</span>
                    <select className="sf-in" autoComplete="address-level1" value={f.province} onChange={(e) => set('province', e.target.value)} {...err('province')}>
                      <option value="">{t('sf.co.choose')}</option>
                      {PROVINCES[country].map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                    </select>
                  </label>
                  <label className="sf-f"><span>{t(TH ? 'sf.co.cityTh' : 'sf.co.cityId')}</span><input className="sf-in" autoComplete="address-level2" value={f.city} onChange={(e) => set('city', e.target.value)} {...err('city')} /></label>
                </div>
                <label className="sf-f"><span>{t(TH ? 'sf.co.line1Th' : 'sf.co.line1Id')}</span><textarea className="sf-in" rows={2} autoComplete="street-address" value={f.line1} onChange={(e) => set('line1', e.target.value)} {...err('line1')} /></label>
                <label className="sf-f"><span>{t(TH ? 'sf.co.landmarkTh' : 'sf.co.landmarkId')} <em>{t('sf.optional')}</em></span><input className="sf-in" value={f.landmark} onChange={(e) => set('landmark', e.target.value)} /></label>
                {(errors.postcode || errors.province || errors.city || errors.line1) && <p className="sf-error">{t('sf.co.required')}</p>}
                {f.province && q && (
                  <div className="sf-opt-row" role="radio" aria-checked="true">
                    <Icon name="truck" size={20} />
                    <div><b>{q.zone.name}</b><p className="sf-muted sf-sm">{q.zone.eta}</p></div>
                    <b className="sf-end">{q.fee === 0 ? t('sf.free') : money(q.fee, country)}</b>
                  </div>
                )}
                {undeliverable && (
                  <div className="sf-warn" data-err="1">
                    <p><b>{t('sf.co.noDeliver')}</b></p>
                    {chat.ok && <button className="sf-btn2" onClick={() => ctx.go({ to: 'chat-order' })}><Icon name="chat" size={18} />{t('sf.co.chatShop')}</button>}
                  </div>
                )}
                {needMore > 0 && q && <p className="sf-muted sf-sm">{t('sf.co.freeMore', { amount: money(needMore, country) })}</p>}
                {!f.province && <p className="sf-muted sf-sm">{t('sf.co.pickProvince')}</p>}
              </>
            )}
            <label className="sf-f"><span>{t('sf.co.note')} <em>{t('sf.optional')}</em></span><input className="sf-in" value={f.note} onChange={(e) => set('note', e.target.value)} /></label>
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
                <div className="sf-sumimg"><Img k={app.products.find((p) => p.id === l.productId)!.art} ratio="1:1" /><span className="sf-sumqty">{l.qty}</span></div>
                <span className="sf-sumname">{l.name}{l.variant && <small className="sf-muted"> · {l.variant}</small>}</span>
                <span>{money(l.price * l.qty, country)}</span>
              </li>
            ))}
          </ul>
          <div className="sf-sumrow"><span>{t('sf.subtotal')}</span><span>{money(subtotal, country)}</span></div>
          <div className="sf-sumrow"><span>{t('sf.co.deliveryFee')}</span><span>{ship === 'pickup' ? t('sf.free') : q ? (fee === 0 ? t('sf.free') : money(fee, country)) : '–'}</span></div>
          {codFee > 0 && <div className="sf-sumrow"><span>{t('sf.co.codFee')}</span><span>{money(codFee, country)}</span></div>}
          <div className="sf-sumrow big"><span>{t('sf.total')}</span><b>{money(total, country)}</b></div>
          <button className="sf-btn lg block" disabled={undeliverable || !method} onClick={submit}>
            {(method === 'qr' || method === 'va' || method === 'card') && <Icon name="lock" size={18} />}{payLabel}
          </button>
          <p className="sf-muted sf-sm center">{t('sf.co.secure')}</p>
          {pageSettings(doc).checkout.badges && <TrustBadges />}
          {!addressReady && ship === 'ship' && null}
        </aside>
      </div>
    </ShopPage>
  )
}
