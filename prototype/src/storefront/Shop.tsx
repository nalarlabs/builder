// The store as a buyer sees it: #/shop, product, cart, checkout, order status.
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import type { OrderLine, Product } from '../types'
import { StoreContext, useStore, type StoreCtx, type StoreLink } from './context'
import { StoreHome } from './StoreHome'
import { StoreRoot } from './StoreRoot'
import { useCart } from './cart'
import { schemeVars } from '../themes'
import { PhoneFrame, ShopPage, BackLink, shopGo, shopPath, useShopDoc, isPreview } from './shopBase'
import { BuyBox, Icon, Img, Price, ProductCard, useChat } from './sections/common'
import { Reviews, TrustBadges } from './PageBits'
import { pageSettings } from '../lib/pages'
import { Checkout } from './Checkout'
import { OrderStatus } from './OrderStatus'
import './sections'
import './shop.css'

export function buildLines(products: Product[], items: { productId: string; variant?: string; qty: number }[]): OrderLine[] {
  return items.flatMap((it) => {
    const p = products.find((x) => x.id === it.productId)
    return p ? [{ productId: p.id, name: p.name, variant: it.variant, qty: it.qty, price: p.price }] : []
  })
}

export function Shop() {
  const { parts } = useRoute()
  const { doc, published, preview } = useShopDoc()
  const t = useStoreT()
  const chat = useChat()
  const app = useApp()
  const cart = useCart()

  // Inside the editor canvas (an iframe): follow the owner's edits, which arrive as storage events.
  useEffect(() => {
    if (window.self === window.top) return
    const on = (e: StorageEvent) => { if (e.key === 'proseller-prototype-v1.1') useApp.persist.rehydrate() }
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])

  const go = (to: StoreLink) => {
    switch (to.to) {
      case 'home': return shopGo('/shop')
      case 'product': return shopGo('/shop/product/' + to.productId)
      case 'cart': return shopGo('/shop/cart')
      case 'anchor': {
        if (parts[1]) { shopGo('/shop'); setTimeout(() => document.querySelector(`[data-section-type="${to.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80) }
        else document.querySelector(`[data-section-type="${to.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      case 'add-to-cart': {
        cart.add({ productId: to.productId, variant: to.variant, qty: to.qty ?? 1 })
        if (to.buyNow) return shopGo('/shop/checkout')
        const p = app.products.find((x) => x.id === to.productId)
        app.toast(t('sf.added', { name: p?.name ?? '' }), { label: t('sf.viewCart'), run: () => shopGo('/shop/cart') })
        return
      }
      case 'chat-order': {
        const items = to.productId ? [{ productId: to.productId, variant: to.variant, qty: to.qty ?? 1 }] : cart.lines
        const lines = buildLines(app.products, items)
        if (!lines.length) return navigate('/chat/general')
        const total = lines.reduce((n, l) => n + l.price * l.qty, 0)
        const o = app.placeOrder({ source: 'chat', lines, deliveryFee: 0, total, payment: 'chat', status: 'waiting_shop', test: isPreview(), buyer: { name: t('sf.chatBuyer'), phone: '' } })
        return navigate('/chat/' + o.id)
      }
      case 'chat': {
        if (cart.lines.length) return go({ to: 'chat-order' })
        return navigate('/chat/general')
      }
    }
  }
  const ctx: StoreCtx = { mode: published ? 'live' : 'preview', device: 'phone', go }

  // floating chat button (food theme): drawn fixed by the shop, not by the section
  const floating = doc.sections.some((s) => s.type === 'chat-order-banner' && s.variant === 'floating-button' && !s.hidden)
  const fab = floating && chat.ok ? <button className="sf-fab-fixed" style={{ background: schemeVars(doc, 'scheme-1')['--s-btn-border'], color: '#fff' }} aria-label={chat.label} onClick={() => go({ to: 'chat' })}><Icon name="chat" size={26} /></button> : null

  let page
  switch (parts[1]) {
    case 'product': page = <ProductPage id={parts[2]} />; break
    case 'cart': page = <CartPage />; break
    case 'checkout': page = <Checkout />; break
    case 'order': page = <OrderStatus id={parts[2]} />; break
    default:
      page = (
        <>
          {!published && <div className="shop-bar" role="status">{t(preview ? 'sf.previewOnly' : 'sf.notPublished')}</div>}
          <StoreHome doc={doc} ctx={ctx} />
        </>
      )
  }
  return (
    <StoreContext.Provider value={ctx}>
      <PhoneFrame fab={fab} routeKey={parts.join('/')}>{page}</PhoneFrame>
    </StoreContext.Provider>
  )
}

function ProductPage({ id }: { id: string }) {
  const { doc } = useShopDoc()
  const t = useStoreT()
  const products = useApp((s) => s.products)
  const pay = useApp((s) => s.payments)
  const country = useApp((s) => s.country)
  const p = products.find((x) => x.id === id)
  const cfg = pageSettings(doc).product
  const [shot, setShot] = useState(0)
  const cat = p?.art.split('-')[0] ?? 'beauty'
  const shots = useMemo(() => (p ? [p.art, `story-${cat}`, `hero-${cat}`] : []), [p, cat])
  const doShare = (app: string) => useApp.getState().toast(t('sf.shared', { app }))
  if (!p) return <ShopPage doc={doc}><p className="sf-muted">{t('sf.notFound')}</p><BackLink to="/shop" label={t('sf.backToStore')} /></ShopPage>
  const ratio = doc.themeId === 'modest-elegant' ? '3:4' : doc.themeId === 'clean-minimal-fashion' || doc.themeId === 'calm-home-living' ? '4:5' : '1:1'
  return (
    <ShopPage doc={doc}>
      <BackLink to="/shop" label={t('sf.backToStore')} />
      <div className="sf-pp">
        <div className="sf-pp-gal">
          <Img k={shots[shot]} ratio={ratio} />
          <div className="sf-thumbs">
            {shots.map((s, i) => (
              <button key={s} className="sf-thumb" aria-label={`${i + 1}`} aria-current={i === shot} onClick={() => setShot(i)}><Img k={s} ratio="1:1" /></button>
            ))}
          </div>
        </div>
        <div className="sf-pp-info">
          <h1 className="sf-h sf-h1">{p.name}</h1>
          <Price product={p} big />
          <p className="sf-muted sf-pp-desc">{p.description || t('sf.noDesc')}</p>
          <BuyBox product={p} qtyPicker buyNow={cfg.buyNow} />
          {cfg.badges && <TrustBadges />}
          {cfg.delivery && <ul className="sf-facts">
            <li><Icon name="truck" size={18} />{t('sf.fact.ship')}</li>
            {pay.cod && <li><Icon name="cash" size={18} />{t('sf.fact.cod')}</li>}
            {(pay.qr || pay.transfer) && <li><Icon name="qr" size={18} />{t(country === 'TH' ? 'sf.fact.qrTh' : 'sf.fact.qrId')}</li>}
          </ul>}
          <div className="sf-share">
            <span className="sf-label">{t('sf.share')}</span>
            <button className="sf-btn2 sm" onClick={() => doShare(country === 'TH' ? 'LINE' : 'WhatsApp')}><Icon name="share" size={16} />{country === 'TH' ? 'LINE' : 'WhatsApp'}</button>
            <button className="sf-btn2 sm" onClick={() => doShare('')}><Icon name="copy" size={16} />{t('sf.copyLink')}</button>
          </div>
        </div>
      </div>
      {cfg.reviews && <Reviews />}
      {cfg.related && products.filter((x) => x.id !== p.id).length > 0 && (
        <section className="sf-related" aria-label={t('sf.related')}>
          <h2 className="sf-h sf-h3">{t('sf.related')}</h2>
          <div className="sf-grid">{products.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} product={x} />)}</div>
        </section>
      )}
    </ShopPage>
  )
}

function CartPage() {
  const { doc } = useShopDoc()
  const t = useStoreT()
  const cart = useCart()
  const products = useApp((s) => s.products)
  const mode = useApp((s) => s.orderingMode)
  const pay = useApp((s) => s.payments)
  const country = useApp((s) => s.country)
  const chat = useChat()
  const ctx = useStore()
  const cfg = pageSettings(doc).cart
  const freeAbove = useApp((s) => s.delivery.freeAbove)
  const rows = cart.lines.map((l, i) => ({ l, i, p: products.find((x) => x.id === l.productId) })).filter((r) => r.p)
  const subtotal = rows.reduce((n, r) => n + r.p!.price * r.l.qty, 0)
  const canCheckout = mode !== 'chat' && (pay.qr || pay.card || pay.va || pay.transfer || pay.cod)
  const chatOn = mode !== 'checkout' && chat.ok
  return (
    <ShopPage doc={doc} narrow>
      <BackLink to="/shop" label={t('sf.continue')} />
      <h1 className="sf-h sf-h2 sf-pt">{t('sf.cart')}</h1>
      {cfg.note.trim() && <p className="sf-cart-note"><Icon name="gift" size={18} /><span>{cfg.note}</span></p>}
      {rows.length === 0 ? (
        <div className="sf-empty"><Icon name="cart" size={36} /><p>{t('sf.cartEmpty')}</p><button className="sf-btn" onClick={() => shopGo('/shop')}>{t('sf.continue')}</button></div>
      ) : (
        <>
          <ul className="sf-lines">
            {rows.map(({ l, i, p }) => (
              <li key={i} className="sf-line">
                <div className="sf-line-img"><Img k={p!.art} ratio="1:1" /></div>
                <div className="sf-line-main">
                  <p className="sf-line-name">{p!.name}</p>
                  {l.variant && <p className="sf-muted sf-sm">{l.variant}</p>}
                  <div className="sf-qty sm">
                    <button aria-label="-" onClick={() => (l.qty > 1 ? cart.setQty(i, l.qty - 1) : cart.remove(i))}><Icon name="minus" size={14} /></button>
                    <span>{l.qty}</span>
                    <button aria-label="+" onClick={() => cart.setQty(i, l.qty + 1)}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
                <div className="sf-line-end">
                  <b>{money(p!.price * l.qty, country)}</b>
                  <button className="sf-link sf-sm" onClick={() => cart.remove(i)}>{t('sf.remove')}</button>
                </div>
              </li>
            ))}
          </ul>
          {cfg.freeBar && freeAbove != null && (
            <div className="sf-freebar" role="status">
              <span>{subtotal >= freeAbove ? t('sf.cart.freeDone') : t('sf.cart.freeLeft', { amount: money(freeAbove - subtotal, country) })}</span>
              <i><b style={{ width: Math.min(100, Math.round((subtotal / freeAbove) * 100)) + '%' }} /></i>
            </div>
          )}
          <div className="sf-sumrow big"><span>{t('sf.subtotal')}</span><b>{money(subtotal, country)}</b></div>
          <p className="sf-muted sf-sm">{t('sf.deliveryAtCheckout')}</p>
          <div className="sf-stack">
            {canCheckout && <button className="sf-btn lg" onClick={() => shopGo('/shop/checkout')}>{t('sf.checkout')}</button>}
            {chatOn && <button className={canCheckout ? 'sf-btn2 lg' : 'sf-btn lg'} onClick={() => ctx.go({ to: 'chat-order' })}><Icon name="chat" size={18} />{chat.label}</button>}
            {!canCheckout && !chatOn && <p className="sf-hint">{t('sf.noOrderYet')}</p>}
          </div>
        </>
      )}
    </ShopPage>
  )

}
