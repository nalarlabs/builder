// "Who is this for?": the short step before a chat order opens (name, phone, one address box or pick-up).
import { useEffect, useState } from 'react'
import { useApp } from '../state/store'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import { navigate } from '../lib/router'
import { ShopPage, BackLink, shopGo, useShopDoc, isPreview } from './shopBase'
import { Icon, ProductImg, useChat } from './sections/common'
import { useCart } from './cart'
import { buildLines } from './orderLines'
import { chatDelivery, placeChatOrder, usePendingChat } from './chatOrder'

export function ChatWho() {
  const { doc, preview } = useShopDoc()
  const t = useStoreT()
  const app = useApp()
  const chat = useChat()
  const cart = useCart()
  const items = usePendingChat((s) => s.items)
  const TH = app.country === 'TH'
  const [f, setF] = useState({ name: '', phone: '', address: '', note: '' })
  const [pickup, setPickup] = useState(false)
  const [note, setNote] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }))
  useEffect(() => {
    const first = document.querySelector('[data-err="1"]') as HTMLElement | null
    first?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    first?.focus?.({ preventScroll: true })
  }, [errors])

  const lines = items ? buildLines(app.products, items) : []
  if (!items || !lines.length)
    return (
      <ShopPage doc={doc} narrow>
        <BackLink to="/shop" label={t('sf.backToStore')} />
        <div className="sf-empty"><Icon name="cart" size={36} /><p>{t('sf.cartEmpty')}</p><button className="sf-btn" onClick={() => shopGo('/shop')}>{t('sf.continue')}</button></div>
      </ShopPage>
    )
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0)
  const del = chatDelivery(app.country, app.delivery, app.products, items, subtotal, { address: f.address, pickup })
  const fee = del === 'pickup' ? 0 : del.fee
  const err = (k: string) => (errors[k] ? { 'data-err': 1, 'aria-invalid': true, 'aria-describedby': 'e-' + k } : {})
  const msg = (k: string, text: string) => (errors[k] ? <p className="sf-fielderr" id={'e-' + k}>{text}</p> : null)

  const submit = () => {
    const e: Record<string, boolean> = {}
    if (!f.name.trim()) e.name = true
    if (f.phone.replace(/\D/g, '').length < 8) e.phone = true
    if (!pickup && !f.address.trim()) e.address = true
    setErrors(e)
    if (Object.keys(e).length) return
    const o = placeChatOrder(items, { name: f.name, phone: f.phone, address: f.address, pickup, note: f.note }, { test: isPreview() || preview, defaultName: t('sf.chatBuyer'), pickupLabel: t('sf.pickup') })
    if (!o) return
    if (usePendingChat.getState().fromCart) cart.clear()
    usePendingChat.getState().clear()
    navigate('/chat/' + o.id)
  }

  return (
    <ShopPage doc={doc} narrow>
      <BackLink to="/shop/cart" label={t('sf.cart')} />
      <h1 className="sf-h sf-h2 sf-pt">{t('sf.who.title')}</h1>
      <p className="sf-muted">{t('sf.who.sub', { app: chat.app })}</p>
      <div className="sf-co-form">
        <fieldset className="sf-fs">
          <label className="sf-f"><span>{t('sf.co.name')}</span><input className="sf-in" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} {...err('name')} />{msg('name', t('sf.err.name'))}</label>
          <label className="sf-f"><span>{t(TH ? 'sf.co.phoneLine' : 'sf.co.phoneWa')}</span><input className="sf-in" type="tel" inputMode="tel" autoComplete="tel" placeholder={TH ? '08x xxx xxxx' : '08xx xxxx xxxx'} value={f.phone} onChange={(e) => set('phone', e.target.value)} {...err('phone')} />{msg('phone', t('sf.err.phone'))}</label>
          {app.delivery.pickup && (
            <div className="sf-seg" role="radiogroup">
              <button role="radio" aria-checked={!pickup} onClick={() => setPickup(false)}><Icon name="truck" size={18} />{t('sf.co.shipTo')}</button>
              <button role="radio" aria-checked={pickup} onClick={() => setPickup(true)}><Icon name="pin" size={18} />{t('sf.pickup')}</button>
            </div>
          )}
          {!pickup && <label className="sf-f"><span>{t('sf.co.addressOne')}</span><textarea className="sf-in" rows={3} autoComplete="street-address" placeholder={t('sf.co.addressHint')} value={f.address} onChange={(e) => set('address', e.target.value)} {...err('address')} />{msg('address', t('sf.err.address'))}</label>}
          {note ? (
            <label className="sf-f"><span>{t('sf.co.note')} <em>{t('sf.optional')}</em></span><input className="sf-in" value={f.note} onChange={(e) => set('note', e.target.value)} /></label>
          ) : (
            <button className="sf-link sf-addnote" onClick={() => setNote(true)}>{t('sf.co.addNote')}</button>
          )}
        </fieldset>

        <section className="sf-card-box">
          <h2 className="sf-h sf-h3">{t('sf.co.summary')}</h2>
          <ul className="sf-sumlines">
            {lines.map((l, i) => (
              <li key={i}>
                <div className="sf-sumimg"><ProductImg product={app.products.find((p) => p.id === l.productId)!} ratio="1:1" /><span className="sf-sumqty">{l.qty}</span></div>
                <span className="sf-sumname">{l.name}{l.variant && <small className="sf-muted"> · {l.variant}</small>}</span>
                <span>{money(l.price * l.qty, app.country)}</span>
              </li>
            ))}
          </ul>
          <div className="sf-sumrow"><span>{t('sf.subtotal')}</span><span>{money(subtotal, app.country)}</span></div>
          <div className="sf-sumrow"><span>{t('sf.co.deliveryFee')}</span><span>{del === 'pickup' ? t('sf.free') : fee == null ? t('sf.deliveryTbc') : fee === 0 ? t('sf.free') : money(fee, app.country)}</span></div>
          <div className="sf-sumrow big"><span>{t('sf.total')}</span><b>{money(subtotal + (fee ?? 0), app.country)}</b></div>
          {fee == null && del !== 'pickup' && <p className="sf-muted sf-sm">{t('sf.who.tbc')}</p>}
        </section>
        {chat.ok && <button className="sf-btn lg block" onClick={submit}><Icon name="chat" size={18} />{chat.label}</button>}
      </div>
    </ShopPage>
  )
}
