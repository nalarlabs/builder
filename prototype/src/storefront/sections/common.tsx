import { useMemo, useState, type ReactNode } from 'react'
import { useApp } from '../../state/store'
import { useStoreT } from '../../i18n'
import { themeById } from '../../themes'
import { money } from '../../lib/format'
import type { Product, StoreDoc } from '../../types'
import { fromPrice, isVisibleProduct, variantPrice } from '../../lib/payments'
import { Art } from '../../data/art'
import { useStore } from '../context'
import { hasContent, isBlank } from '../placeholders'

export function useDoc(): StoreDoc {
  const ctx = useStore()
  const live = useApp((s) => s.live)
  const draft = useApp((s) => s.draft)
  return ctx.doc ?? (ctx.mode === 'live' && live ? live : draft)
}
export const useTheme = () => themeById(useDoc().themeId)

export function useChat() {
  const ctx = useStore()
  const country = useApp((s) => s.country)
  const handle = useApp((s) => s.chatHandle)
  const mode = useApp((s) => s.orderingMode)
  const t = useStoreT()
  const ok = !!handle.trim() && mode !== 'checkout'
  return { ok, show: ok || (ctx.mode === 'edit' && mode !== 'checkout'), handle, country, label: t(country === 'TH' ? 'sf.orderLine' : 'sf.orderWa'), app: country === 'TH' ? 'LINE' : 'WhatsApp' }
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
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 10a1 1 0 100-2 1 1 0 000 2z',
  instagram: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM17.2 6.8h.01',
  facebook: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  shop: 'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0',
  phone: 'M6 3h4l2 5-2.5 1.5a11 11 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 013-2z',
  video: 'M5 6h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2zM17 10l4-2v8l-4-2',
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[name] ?? P.check} />
    </svg>
  )
}

/** Address of a real photo: the owner's own (data URL) or one of our stand-in phone photos ("photo:food"). */
export const photoSrc = (k?: string) => (k?.startsWith('data:') ? k : k?.startsWith('own:') ? useApp.getState().photos[k.slice(4)] : k?.startsWith('photo:') ? `${import.meta.env.BASE_URL}demo-photos/${k.slice(6)}.jpg` : undefined)

/** Any picture key: a photo when there is one, else our drawn art. */
export const Pic = ({ k }: { k: string }) => (photoSrc(k) ? <img className="sf-photo" src={photoSrc(k)} alt="" /> : <Art k={k} />)

/** A picture key that only marks "nothing here yet". */
export const isPh = (k?: string) => !k || /^ph-|-ph$/.test(k)

export function Img({ k, ratio, className = '', rounded = true, name }: { k: string; ratio?: string; className?: string; rounded?: boolean; name?: string }) {
  const ctx = useStore()
  const t = useStoreT()
  if (isPh(k)) return <ProductPlaceholder ratio={ratio} className={className} rounded={rounded} name={name} note={ctx.mode === 'edit' ? t('sf.addPhoto') : undefined} />
  return (
    <div className={`sf-img ${rounded ? '' : 'sq'} ${className}`} style={ratio ? { aspectRatio: ratio.replace(':', '/') } : undefined}>
      <Pic k={k} />
    </div>
  )
}

/** Products a buyer may see: no hidden, no sold-out-and-hidden, never the demo samples. */
export function useVisibleProducts(): Product[] {
  const own = useApp((s) => s.products)
  const products = useStore().products ?? own
  return useMemo(() => products.filter(isVisibleProduct), [products])
}

/** Neutral picture for a product with no photo yet: never another product's art. */
/** First letter of a name for tiles without a photo. Thai words can start with a vowel sign; the consonant after it reads better. */
export const firstLetter = (s?: string) => [...(s ?? '').trim().replace(/^[เแโใไ]/, '')][0]?.toUpperCase() ?? ''

/** No photo yet: a plain tile in the shop's colour, with the first letter of the name when there is one. */
export function ProductPlaceholder({ ratio, className = '', rounded = true, name, note }: { ratio?: string; className?: string; rounded?: boolean; name?: string; note?: string }) {
  return (
    <div className={`sf-img sf-ph ${rounded ? '' : 'sq'} ${className}`} style={ratio ? { aspectRatio: ratio.replace(':', '/') } : undefined} aria-hidden="true">
      {firstLetter(name) ? <span className="sf-ph-l">{firstLetter(name)}</span> : <><Icon name="image" size={32} />{note && <span className="sf-ph-note">{note}</span>}</>}
    </div>
  )
}

/** Owner photo (first = cover) when there is one, else the placeholder art. */
export function ProductImg({ product, ratio, className = '', rounded = true, photo = 0 }: { product: Product; ratio?: string; className?: string; rounded?: boolean; photo?: number }) {
  const src = product.photos?.[photo] ?? product.photos?.[0]
  if (!src && (!product.art || isPh(product.art))) return <ProductPlaceholder name={product.name} ratio={ratio} className={className} rounded={rounded} />
  if (!src) return <Img k={product.art} ratio={ratio} className={className} rounded={rounded} />
  return (
    <div className={`sf-img ${rounded ? '' : 'sq'} ${className}`} style={ratio ? { aspectRatio: ratio.replace(':', '/') } : undefined}>
      <img className="sf-photo" src={photoSrc(src) ?? src} alt={product.name} loading="lazy" />
    </div>
  )
}

/** Price. Shows "From ฿120" when variant prices differ, unless a variant is given (then that variant's price). */
export function Price({ product, big, variant }: { product: Product; big?: boolean; variant?: string }) {
  const country = useApp((s) => s.country)
  const t = useStoreT()
  const from = variant === undefined ? fromPrice(product) : null
  const price = variant === undefined ? product.price : variantPrice(product, variant)
  const differs = !!product.variantPrices && fromPrice(product) !== null
  const sale = product.compareAt && !differs && product.compareAt > price
  return (
    <span className={`sf-price ${big ? 'big' : ''}`}>
      <b className={sale ? 'sale' : ''}>{from !== null ? t('sf.from', { price: money(from, country) }) : money(price, country)}</b>
      {sale ? <s>{money(product.compareAt!, country)}</s> : null}
    </span>
  )
}

/** The one honest line for Chat only mode (replaces every pay promise). */
export function ChatOnlyLine() {
  const t = useStoreT()
  const chat = useChat()
  if (!chat.ok) return null
  return <p className="sf-chatonly"><Icon name="chat" size={18} />{t('sf.chatOnly', { app: chat.app })}</p>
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
  const pick = !!compact && !!product.options?.length // card: choose the option on the product page first
  const chatGo = () => ctx.go(pick ? { to: 'product', productId: product.id } : { to: 'chat-order', productId: product.id, variant, qty })
  if (out) return <button className="sf-btn2" disabled>{t('sf.soldOut')}</button>
  if (!checkout && !chatOn) return compact ? null : <p className="sf-hint">{t('sf.noOrderYet')}</p>
  return (
    <div className={`sf-buy ${compact ? 'compact' : ''}`}>
      {checkout && (
        <button className="sf-btn" onClick={() => ctx.go(pick ? { to: 'product', productId: product.id } : { to: 'add-to-cart', productId: product.id, variant, qty })}>
          <Icon name="cart" size={18} />{t(compact ? 'sf.addShort' : 'sf.addToCart')}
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

/** Options + quantity + buttons, used by featured-product and the product page. Shows the chosen variant's price. */
export function BuyBox({ product, qtyPicker, buyNow, showPrice }: { product: Product; qtyPicker?: boolean; buyNow?: boolean; showPrice?: boolean }) {
  const t = useStoreT()
  const mode = useApp((s) => s.orderingMode)
  const [sel, setSel] = useState<Record<string, string>>({})
  const [qty, setQty] = useState(1)
  const variant = product.options?.length ? product.options.map((o) => sel[o.name] ?? o.values[0]).join(' / ') : undefined
  return (
    <div className="sf-buybox">
      {showPrice && <Price product={product} big variant={variant ?? ''} />}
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
      {mode === 'chat' && <ChatOnlyLine />}
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="sf-eyebrow">{children}</p>
}

/**
 * What shows when the store has no visible product. Editor canvas: three "Add your product" hints.
 * Live store or preview: one calm "New products coming soon". Never fake products (ONB-03).
 */
export function EmptyProducts({ count = 3 }: { count?: number }) {
  const ctx = useStore()
  const t = useStoreT()
  if (ctx.mode !== 'edit')
    return <div className="sf-soon" role="status"><b>{t('sf.soon.title')}</b><p>{t('sf.soon.text')}</p></div>
  return (
    <>
      {Array.from({ length: Math.min(3, Math.max(1, count)) }).map((_, i) => (
        <div key={i} className="sf-empty-card" aria-label={t('sf.addYourProduct')}>
          <div className="sf-empty-media"><Icon name="plus" size={28} /></div>
          <p>{t('sf.addYourProduct')}</p>
        </div>
      ))}
    </>
  )
}

const MENU_ANCHORS = ['product-grid', 'image-with-text', 'faq']
/** Menu entries whose target section exists and is visible (no "Questions" link when there is no FAQ). */
export function useMenuLinks(menu: string[]): { label: string; anchor: string }[] {
  const doc = useDoc()
  const ctx = useStore()
  return menu
    .map((label, i) => ({ label, anchor: MENU_ANCHORS[i] ?? 'product-grid' }))
    .filter((m) => !isBlank(m.label))
    .filter((m) => doc.sections.some((s) => s.type === m.anchor && !s.hidden && (ctx.mode === 'edit' || hasContent(s))))
}
