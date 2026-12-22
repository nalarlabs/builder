// The store as a buyer sees it: #/shop, product, cart, checkout, order status.
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { useStoreT } from '../i18n'
import { money } from '../lib/format'
import { StoreContext, useStore, type StoreCtx, type StoreLink } from './context'
import { StoreHome } from './StoreHome'
import { StoreRoot } from './StoreRoot'
import { useCart } from './cart'
import { PhoneFrame, ShopPage, BackLink, shopGo, shopPath, useShopDoc, isPreview } from './shopBase'
import { ProductCard } from './sections/card'
import { productLayout } from './layouts'
import { schemeVars, themeById } from '../themes'
import { BuyBox, ChatOnlyLine, Icon, Img, Price, ProductImg, useChat, useVisibleProducts } from './sections/common'
import { buildLines } from './orderLines'
import type { Product } from '../types'
import { chatAsksDetails, placeChatOrder, usePendingChat } from './chatOrder'
import { ChatWho } from './ChatWho'
import { variantPrice } from '../lib/payments'
import { usePayMethods } from './payMethods'
import { demoProducts } from '../data/demo'
import type { Category } from '../data/sample'
import { TrustBadges } from './PageBits'
import { pageSettings } from '../lib/pages'
import { Checkout } from './Checkout'
import { ReturnLine, BackToDashboard } from './shopInfo'
import { useShopDetails } from '../dashboard/shopDetails'
import { OrderStatus } from './OrderStatus'
import './sections'
import './shop.css'

export { buildLines }

export function Shop() {
  const { parts, query } = useRoute()
  const { doc, published, preview } = useShopDoc()
  const t = useStoreT()
  const chat = useChat()
  const app = useApp()
  const cart = useCart()

  // Inside the editor canvas (an iframe): follow the owner's edits, which arrive as storage events.
  useEffect(() => {
    if (window.self === window.top) return
    const on = (e: StorageEvent) => { if (e.key === 'proseller-prototype-v1.1') useApp.persist.rehydrate()
      if (e.key === 'proseller-shop-details-v1') useShopDetails.persist.rehydrate() }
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
        if (!buildLines(app.products, items).length) return navigate('/chat/general')
        if (chatAsksDetails()) { usePendingChat.getState().set(items, !to.productId); return shopGo('/shop/who') }
        const o = placeChatOrder(items, undefined, { test: isPreview(), defaultName: t('sf.chatBuyer'), pickupLabel: t('sf.pickup') })
        if (!o) return navigate('/chat/general')
        if (!to.productId) cart.clear()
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
  const fab = floating && chat.ok ? <button className="sf-fab-fixed" style={{ background: schemeVars(doc, 'scheme-1')['--s-btn-border'], color: schemeVars(doc, 'scheme-1')['--s-on-brand'] }} aria-label={chat.label} onClick={() => go({ to: 'chat' })}><Icon name="chat" size={26} /></button> : null

  let page
  switch (parts[1]) {
    case 'product': page = <ProductPage id={parts[2]} />; break
    case 'cart': page = <CartPage />; break
    case 'checkout': page = <Checkout />; break
    case 'order': page = <OrderStatus id={parts[2]} />; break
    case 'who': page = <ChatWho />; break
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
      <PhoneFrame fab={fab} routeKey={parts.join('/')}>{query.get('from') === 'dashboard' && <BackToDashboard />}{page}</PhoneFrame>
    </StoreContext.Provider>
  )
}

/** Photo gallery: owner photos (first = cover) or the placeholder art. Swipe or tap a thumbnail. */
function Gallery({ product, ratio }: { product: Product; ratio: string }) {
  const t = useStoreT()
  const [shot, setShot] = useState(0)
  const [x0, setX0] = useState<number | null>(null)
  const cat = (product.art || '').split('-')[0]
  const photos = product.photos ?? []
  const noArt = !product.art || !['beauty', 'fashion', 'home', 'food', 'modest'].includes(cat)
  const n = photos.length || (noArt ? 1 : 3)
  const art = [product.art, `story-${cat}`, `hero-${cat}`]
  const go = (d: number) => setShot((i) => Math.min(n - 1, Math.max(0, i + d)))
  const view = (i: number, r: string) => (photos.length || noArt ? <ProductImg product={product} photo={i} ratio={r} /> : <Img k={art[i]} ratio={r} />)
  return (
    <div className="sf-pp-gal">
      <div className="sf-pp-main" onTouchStart={(e) => setX0(e.touches[0].clientX)} onTouchEnd={(e) => { if (x0 != null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1) } setX0(null) }}>
        {view(shot, ratio)}
        {n > 1 && (
          <>
            <button className="sf-gal-nav prev" aria-label={t('sf.prev')} disabled={shot === 0} onClick={() => go(-1)}><Icon name="left" size={20} /></button>
            <button className="sf-gal-nav next" aria-label={t('sf.next')} disabled={shot === n - 1} onClick={() => go(1)}><Icon name="right" size={20} /></button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="sf-thumbs">
          {Array.from({ length: n }).map((_, i) => (
            <button key={i} className="sf-thumb" aria-label={`${i + 1} / ${n}`} aria-current={i === shot} onClick={() => setShot(i)}>{view(i, '1:1')}</button>
          ))}
        </div>
      )}
    </div>
  )
}

/** All photos at once: side by side on a laptop, a row you swipe on a phone. */
function PhotoWall({ product, ratio }: { product: Product; ratio: string }) {
  const n = Math.max(1, product.photos?.length ?? 0)
  return <div className="sf-pp-wall">{Array.from({ length: n }).map((_, i) => <ProductImg key={i} product={product} photo={i} ratio={ratio} />)}</div>
}

export const EXAMPLE = 'example'

export function ProductPage({ id }: { id: string }) {
  const { doc, published } = useShopDoc()
  const t = useStoreT()
  const own = useVisibleProducts()
  const mode = useApp((s) => s.orderingMode)
  const country = useApp((s) => s.country)
  const chat = useChat()
  const keys = usePayMethods()
  const delivery = useApp((s) => s.delivery)
  // the editor shows this page with example products while the seller has none
  const products = id === EXAMPLE && !published ? demoProducts((doc.category ?? 'other') as Category, doc.language, country, 5) : own
  const p = id === EXAMPLE && !published ? products[0] : products.find((x) => x.id === id)
  const cfg = pageSettings(doc).product
  const doShare = (app: string) => useApp.getState().toast(t('sf.shared', { app }))
  if (!p) return <ShopPage doc={doc}><h1 className="sf-h sf-h3">{t('sf.unavailable')}</h1><BackLink to="/shop" label={t('sf.backToStore')} /></ShopPage>
  const chatOnly = mode === 'chat'
  const theme = themeById(doc.themeId)
  const ratio = theme.images.ratios.product
  const v = productLayout(doc, theme)
  const hasDelivery = delivery.set || delivery.pickup
  const title = <h1 className={`sf-h ${p.name.length > 48 ? 'sf-h2' : 'sf-h1'}`}>{p.name}</h1>
  const desc = p.description ? <p className="sf-muted sf-pp-desc">{p.description}</p> : null
  return (
    <ShopPage doc={doc}>
      <BackLink to="/shop" label={t('sf.backToStore')} />
      <div className={`sf-pp p-${v}`}>
        {v === 'center' && <div className="sf-pp-head">{title}<Price product={p} />{desc}</div>}
        {v === 'wall' ? <PhotoWall product={p} ratio={ratio} /> : <Gallery product={p} ratio={ratio} />}
        <div className="sf-pp-info">
          {v !== 'center' && <>{title}{desc}</>}
          <BuyBox product={p} qtyPicker buyNow={cfg.buyNow && !chatOnly} showPrice={v !== 'center' || !!p.variantPrices} />
          <ReturnLine />
          {cfg.badges && <TrustBadges noShip={cfg.delivery} />}
          {cfg.delivery && (hasDelivery || keys.includes('cod') || keys.includes('qr')) && <ul className="sf-facts">
            {hasDelivery && <li><Icon name="truck" size={18} />{t('sf.fact.ship')}</li>}
            {keys.includes('cod') && <li><Icon name="cash" size={18} />{t('sf.fact.cod')}</li>}
            {keys.includes('qr') && <li><Icon name="qr" size={18} />{t(country === 'TH' ? 'sf.fact.qrTh' : 'sf.fact.qrId')}</li>}
          </ul>}
          <div className="sf-share">
            <span className="sf-label">{t('sf.share')}</span>
            {chat.ok && <button className="sf-btn2 sm" onClick={() => doShare(chat.app)}><Icon name="share" size={16} />{chat.app}</button>}
            <button className="sf-btn2 sm" onClick={() => doShare('')}><Icon name="copy" size={16} />{t('sf.copyLink')}</button>
          </div>
        </div>
      </div>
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
  const products = useVisibleProducts()
  const mode = useApp((s) => s.orderingMode)
  const country = useApp((s) => s.country)
  const chat = useChat()
  const ctx = useStore()
  const cfg = pageSettings(doc).cart
  const freeAbove = useApp((s) => s.delivery.freeAbove)
  const deliverySet = useApp((s) => s.delivery.set)
  const rows = cart.lines.map((l, i) => ({ l, i, p: products.find((x) => x.id === l.productId) })).filter((r) => r.p)
  const subtotal = rows.reduce((n, r) => n + variantPrice(r.p!, r.l.variant) * r.l.qty, 0)
  const canCheckout = usePayMethods().length > 0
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
                <div className="sf-line-img"><ProductImg product={p!} ratio="1:1" /></div>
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
                  <b>{money(variantPrice(p!, l.variant) * l.qty, country)}</b>
                  <button className="sf-link sf-sm sf-remove" onClick={() => cart.remove(i)}>{t('sf.remove')}</button>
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
          <p className="sf-muted sf-sm">{t(mode === 'chat' && !deliverySet ? 'sf.deliveryByShop' : 'sf.deliveryAtCheckout')}</p>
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
