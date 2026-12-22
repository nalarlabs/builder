// The product card. One card layout for the whole store (doc.card, else the template's), so every card matches.
// Rules: a long name stops after 2 lines; a card without a photo keeps the same shape; price is always real text.
import { useStoreT } from '../../i18n'
import { useApp } from '../../state/store'
import type { Product } from '../../types'
import { useStore } from '../context'
import { cardLayout, type CardLayout } from '../layouts'
import { BuyButtons, Icon, Price, ProductImg, useChat, useDoc, useTheme } from './common'

/** Small round button on the photo: adds to cart, opens the product when a choice is needed, or opens chat. */
function QuickButton({ product }: { product: Product }) {
  const mode = useApp((s) => s.orderingMode)
  const ctx = useStore()
  const chat = useChat()
  const t = useStoreT()
  if (product.stock === 0) return null
  const cart = mode !== 'chat'
  if (!cart && !chat.show) return null
  const pick = !!product.options?.length
  const label = cart ? t('sf.addToCart') : chat.label
  return (
    <button className="sf-quick" aria-label={`${label}: ${product.name}`} title={label}
      onClick={() => ctx.go(pick ? { to: 'product', productId: product.id } : cart ? { to: 'add-to-cart', productId: product.id, qty: 1 } : { to: 'chat-order', productId: product.id, qty: 1 })}>
      <Icon name={cart ? 'plus' : 'chat'} size={20} />
    </button>
  )
}

export function ProductCard({ product, layout, ratio }: { product: Product; layout?: CardLayout; ratio?: string }) {
  const theme = useTheme()
  const doc = useDoc()
  const ctx = useStore()
  const t = useStoreT()
  const v = layout ?? cardLayout(doc, theme)
  const open = () => ctx.go({ to: 'product', productId: product.id })
  const pct = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0
  const badge = product.stock === 0 ? <span className="sf-badge">{t('sf.soldOut')}</span> : pct > 0 ? <span className="sf-badge">-{pct}%</span> : null
  const name = <button className="sf-card-name" onClick={open}><span>{product.name}</span></button>
  return (
    <article className={`sf-card k-${v}`}>
      <div className="sf-card-pic">
        <button className="sf-card-media" onClick={open} aria-label={product.name} tabIndex={-1}><ProductImg product={product} ratio={ratio ?? theme.images.ratios.product} /></button>
        {badge}
        {v === 'tag' && <span className="sf-pricetag"><Price product={product} /></span>}
        {(v === 'tag' || v === 'strip') && <QuickButton product={product} />}
      </div>
      <div className="sf-card-body">
        {name}
        {v !== 'tag' && <Price product={product} />}
        {(v === 'boxed' || v === 'center') && <BuyButtons product={product} compact />}
      </div>
    </article>
  )
}

/** Menu row: small photo, name, price. For lists, pre-orders and products with weak or no photos. */
export function ProductRow({ product }: { product: Product }) {
  const ctx = useStore()
  const t = useStoreT()
  const open = () => ctx.go({ to: 'product', productId: product.id })
  return (
    <article className="sf-row">
      <button className="sf-row-pic" onClick={open} aria-label={product.name} tabIndex={-1}><ProductImg product={product} ratio="1:1" /></button>
      <div className="sf-row-text">
        <button className="sf-card-name" onClick={open}><span>{product.name}</span></button>
        {product.description && <p className="sf-row-desc">{product.description}</p>}
        <Price product={product} />
      </div>
      {product.stock === 0 ? <span className="sf-badge in">{t('sf.soldOut')}</span> : <QuickButton product={product} />}
    </article>
  )
}
