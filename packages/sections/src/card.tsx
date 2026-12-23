// The product card. One card layout for the whole store (doc.card, else the template's), so every card matches.
// A long name stops after 2 lines; a card without a photo keeps the same shape; the price is always real text.
import { cardLayout, type CardLayout, type Product } from '@store/schema'
import { themeById } from '@store/templates'
import { useStore, useStoreT } from './context'
import { ChatLink, Icon, Price, ProductImg, useChat, useProductMark, useProductMessage } from './parts'

const SIZES = '(max-width: 767px) 50vw, 300px'

/** Chat straight from the card; a product with options opens its page first, so the message can name the choice. */
function CardChat({ product, round }: { product: Product; round?: boolean }) {
  const ctx = useStore()
  const { chat, label } = useChat()
  const message = useProductMessage()
  if (product.soldOut || !chat) return null
  const className = round ? 'sf-quick' : 'sf-btn'
  const name = `${label}: ${product.name}`
  const body = <><Icon name="chat" size={round ? 20 : 18} />{!round && label}</>
  return product.options?.length
    ? <a className={className} href={ctx.href({ to: 'product', product })} aria-label={name} title={label}>{body}</a>
    : <ChatLink className={className} message={message(product)} label={name} title={label}>{body}</ChatLink>
}

export function ProductCard({ product, layout }: { product: Product; layout?: CardLayout }) {
  const ctx = useStore()
  const t = useStoreT(), mark = useProductMark()
  const theme = themeById(ctx.doc.themeId)
  const v = layout ?? cardLayout(ctx.doc, theme)
  const href = ctx.href({ to: 'product', product })
  const pct = product.compareAt && product.compareAt > product.price ? Math.round((1 - product.price / product.compareAt) * 100) : 0
  return (
    <article className={`sf-card k-${v}`} {...mark(product)}>
      <div className="sf-card-pic">
        <a className="sf-card-media" href={href} tabIndex={-1} aria-hidden="true"><ProductImg product={product} ratio={theme.images.ratios.product} sizes={SIZES} /></a>
        {product.soldOut ? <span className="sf-badge">{t('sf_soldOut')}</span> : pct > 0 ? <span className="sf-badge">-{pct}%</span> : null}
        {v === 'tag' && <span className="sf-pricetag"><Price product={product} /></span>}
        {(v === 'tag' || v === 'strip') && <CardChat product={product} round />}
      </div>
      <div className="sf-card-body">
        <h3 className="sf-card-name"><a href={href}><span>{product.name}</span></a></h3>
        {v !== 'tag' && <Price product={product} />}
        {(v === 'boxed' || v === 'center') && !product.soldOut && ctx.chat && <div className="sf-buy compact"><CardChat product={product} /></div>}
      </div>
    </article>
  )
}

/** Menu row: small photo, name, price. */
export function ProductRow({ product }: { product: Product }) {
  const ctx = useStore()
  const t = useStoreT(), mark = useProductMark()
  const href = ctx.href({ to: 'product', product })
  return (
    <article className="sf-row" {...mark(product)}>
      <a className="sf-row-pic" href={href} tabIndex={-1} aria-hidden="true"><ProductImg product={product} ratio="1:1" sizes="96px" /></a>
      <div className="sf-row-text">
        <h3 className="sf-card-name"><a href={href}><span>{product.name}</span></a></h3>
        {product.description && <p className="sf-row-desc">{product.description}</p>}
        <Price product={product} />
      </div>
      {product.soldOut ? <span className="sf-badge in">{t('sf_soldOut')}</span> : <div className="sf-row-end"><CardChat product={product} round /></div>}
    </article>
  )
}
