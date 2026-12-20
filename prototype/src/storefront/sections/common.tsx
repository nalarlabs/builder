import { useState, type ReactNode } from 'react'
import { useApp } from '../../state/store'
import { useStoreT } from '../../i18n'
import { themeById } from '../../themes'
import { money } from '../../lib/format'
import type { Product, StoreDoc } from '../../types'
import { Art } from '../../data/art'
import { useStore } from '../context'

export function useDoc(): StoreDoc {
  const ctx = useStore()
  const live = useApp((s) => s.live)
  const draft = useApp((s) => s.draft)
  return ctx.mode === 'live' && live ? live : draft
}
export const useTheme = () => themeById(useDoc().themeId)

export function useChat() {
  const ctx = useStore()
  const country = useApp((s) => s.country)
  const handle = useApp((s) => s.chatHandle)
  const t = useStoreT()
  const ok = !!handle.trim()
  return { ok, show: ok || ctx.mode === 'edit', handle, country, label: t(country === 'TH' ? 'sf.orderLine' : 'sf.orderWa'), app: country === 'TH' ? 'LINE' : 'WhatsApp' }
}

const P: Record<string, string> = {
  cart: 'M3 4h2l2.4 11h10.4l2-8H6.2M9 20a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM19 14v2M14 19h2M18 18h2v2',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm10 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  chat: 'M4 5h16v11H9l-4 4v-4H4z',
  cash: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z',
  check: 'M5 12.5l4.5 4.5L19 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  share: 'M12 15V4M8 8l4-4 4 4M5 13v7h14v-7',
  leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l8-8',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',
  card: 'M3 6h18v12H3zM3 10h18M6 15h4',
  bank: 'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  upload: 'M12 16V4M8 8l4-4 4 4M5 14v6h14v-6',
  download: 'M12 4v12M8 12l4 4 4-4M5 20h14',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  gift: 'M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z',
  pin: 'M12 21s6-5.5 6-10a6 6 0 00-12 0c0 4.5 6 10 6 10zM12 13a2 2 0 100-4 2 2 0 000 4z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-4 4-6 8-6s8 2 8 6',
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[name] ?? P.check} />
    </svg>
  )
}

export function Img({ k, ratio, className = '', rounded = true }: { k: string; ratio?: string; className?: string; rounded?: boolean }) {
  return (
    <div className={`sf-img ${rounded ? '' : 'sq'} ${className}`} style={ratio ? { aspectRatio: ratio.replace(':', '/') } : undefined}>
      <Art k={k} />
    </div>
  )
}

export function Price({ product, big }: { product: Product; big?: boolean }) {
  const country = useApp((s) => s.country)
  return (
    <span className={`sf-price ${big ? 'big' : ''}`}>
      <b className={product.compareAt ? 'sale' : ''}>{money(product.price, country)}</b>
      {product.compareAt ? <s>{money(product.compareAt, country)}</s> : null}
    </span>
  )
}

export function ChatHint() {
  const t = useStoreT()
  const ctx = useStore()
  const chat = useChat()
  if (ctx.mode !== 'edit' || chat.ok) return null
  return <p className="sf-hint">{t(chat.country === 'TH' ? 'sf.hint.line' : 'sf.hint.wa')}</p>
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="sf-stars" role="img" aria-label={`${n}/5`}>
      {Array.from({ length: n }).map((_, i) => <Icon key={i} name="star" size={16} />)}
    </span>
  )
}

/** Buy buttons that follow the ordering mode (editor-spec 17.1). */
export function BuyButtons({ product, variant, qty = 1, compact, buyNow }: { product: Product; variant?: string; qty?: number; compact?: boolean; buyNow?: boolean }) {
  const mode = useApp((s) => s.orderingMode)
  const ctx = useStore()
  const chat = useChat()
  const t = useStoreT()
  const checkout = mode !== 'chat'
  const chatOn = mode !== 'checkout' && chat.show
  const out = product.stock === 0
  const chatGo = () => ctx.go({ to: 'chat-order', productId: product.id, variant, qty })
  if (out) return <button className="sf-btn2" disabled>{t('sf.soldOut')}</button>
  if (!checkout && !chatOn) return compact ? null : <p className="sf-hint">{t('sf.noOrderYet')}</p>
  return (
    <div className={`sf-buy ${compact ? 'compact' : ''}`}>
      {checkout && (
        <button className="sf-btn" onClick={() => ctx.go({ to: 'add-to-cart', productId: product.id, variant, qty })}>
          <Icon name="cart" size={18} />{t('sf.addToCart')}
        </button>
      )}
      {checkout && buyNow && (
        <button className="sf-btn2" onClick={() => ctx.go({ to: 'add-to-cart', productId: product.id, variant, qty, buyNow: true })}>{t('sf.buyNow')}</button>
      )}
      {chatOn && (
        compact && checkout ? (
          <button className="sf-btn2 icon" aria-label={chat.label} title={chat.label} onClick={chatGo}><Icon name="chat" size={20} /></button>
        ) : (
          <button className={checkout ? 'sf-btn2' : 'sf-btn'} onClick={chatGo}><Icon name="chat" size={18} />{chat.label}</button>
        )
      )}
    </div>
  )
}

/** Options + quantity + buttons, used by featured-product and the product page. */
export function BuyBox({ product, qtyPicker, buyNow }: { product: Product; qtyPicker?: boolean; buyNow?: boolean }) {
  const t = useStoreT()
  const [sel, setSel] = useState<Record<string, string>>({})
  const [qty, setQty] = useState(1)
  const variant = product.options?.length ? product.options.map((o) => sel[o.name] ?? o.values[0]).join(' / ') : undefined
  return (
    <div className="sf-buybox">
      {product.options?.map((o) => (
        <div key={o.name} className="sf-opt">
          <span className="sf-label">{o.name}</span>
          <div className="sf-pills" role="radiogroup" aria-label={o.name}>
            {o.values.map((v) => (
              <button key={v} role="radio" aria-checked={(sel[o.name] ?? o.values[0]) === v} className="sf-pill" onClick={() => setSel({ ...sel, [o.name]: v })}>{v}</button>
            ))}
          </div>
        </div>
      ))}
      {qtyPicker && (
        <div className="sf-opt">
          <span className="sf-label">{t('sf.qty')}</span>
          <div className="sf-qty">
            <button aria-label="-" onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={16} /></button>
            <span aria-live="polite">{qty}</span>
            <button aria-label="+" onClick={() => setQty(qty + 1)}><Icon name="plus" size={16} /></button>
          </div>
        </div>
      )}
      <BuyButtons product={product} variant={variant} qty={qty} buyNow={buyNow} />
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const theme = useTheme()
  const ctx = useStore()
  const t = useStoreT()
  const c = theme.cards
  const pct = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0
  return (
    <article className={`sf-card ${c.border ? 'bordered' : ''} ta-${c.textAlign}`}>
      <button className="sf-card-media" onClick={() => ctx.go({ to: 'product', productId: product.id })} aria-label={product.name}>
        <Img k={product.art} ratio={c.imageRatio} />
        {pct > 0 && <span className={`sf-badge ${c.badgePosition}`}>-{pct}%</span>}
        {product.stock === 0 && <span className="sf-badge top-left">{t('sf.soldOut')}</span>}
      </button>
      <div className="sf-card-body">
        <button className="sf-card-name" onClick={() => ctx.go({ to: 'product', productId: product.id })}>{product.name}</button>
        <Price product={product} />
        <BuyButtons product={product} compact />
      </div>
    </article>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="sf-eyebrow">{children}</p>
}
