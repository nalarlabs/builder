// The pages of a store. They draw from useStore() alone, so the editor, the preview and the live store share them.
import type { CSSProperties, ReactNode } from 'react'
import { layoutId, pageSections, productLayout, type OwnPage, type Product, type Section } from '@store/schema'
import { schemeVars, themeById } from '@store/templates'
import { useStore, useStoreT } from './context'
import { StoreRoot } from './StoreRoot'
import { SectionView } from './registry'
import { mainHero } from './sections/hero'
import { ProductCard } from './card'
import { BuyBox, ChatLink, EmptyProducts, Icon, Price, ProductImg, useChat } from './parts'

export const PRODUCTS_PER_PAGE = 24

/** The round chat button that stays in the corner of the home page and the seller's own pages. */
function FloatingChat({ page }: { page?: OwnPage }) {
  const { doc, mode } = useStore()
  const { chat, label } = useChat()
  const s = [...(page?.sections ?? []), ...doc.sections].find((x) => x.type === 'chat-order-banner' && !x.hidden && layoutId(x.type, x.variant) === 'floating-button')
  if (!s || !chat || mode === 'edit') return null
  const off = [s.hiddenOn?.phone && 'phone', s.hiddenOn?.desktop && 'desktop'].filter(Boolean).join(' ')
  const colours = schemeVars(doc, 'scheme-1')
  return (
    <div className="sf-fab-wrap" data-off={off || undefined} style={{ '--fab-bg': colours['--s-btn-border'], '--fab-ink': colours['--s-on-brand'] } as CSSProperties}>
      <ChatLink className="sf-fab" label={label} title={label}><Icon name="chat" size={26} /></ChatLink>
    </div>
  )
}

/** The name of a page, above its sections. A banner on top already says what the page is. */
function PageTitle({ page }: { page: OwnPage }) {
  const { doc, mode } = useStore()
  const banner = page.sections.find((s) => mode === 'edit' || !s.hidden)?.type === 'hero'
  if (banner) return <h1 className="sf-sr">{page.title}</h1>
  return <div className="sf-title" style={schemeVars(doc, 'scheme-1') as CSSProperties}><div className="sf-container"><h1 className="sf-h sf-h1">{page.title}</h1></div></div>
}

/** Home, or with `page` a page the seller added: the same top and bottom around other sections. */
export function HomePage({ page }: { page?: OwnPage }) {
  const ctx = useStore()
  const all = pageSections(ctx.doc, page)
  const chrome = (s: Section) => s.type === 'announcement-bar' || s.type === 'header'
  let a = 0, b = all.length
  while (a < b && chrome(all[a])) a++
  while (b > a && all[b - 1].type === 'footer') b--
  const draw = (list: Section[]) => list.map((s) => <SectionView key={s.id} section={s} />)
  return (
    <StoreRoot>
      {draw(all.slice(0, a))}
      <main className={page && 'sf-own'}>
        {page ? <PageTitle page={page} /> : !mainHero(ctx) && <h1 className="sf-sr">{ctx.doc.name}</h1>}
        {draw(all.slice(a, b))}
      </main>
      {draw(all.slice(b))}
      <FloatingChat page={page} />
    </StoreRoot>
  )
}

/** Every page that is not the home page: the store's own header and footer around the lightest colours. */
function Frame({ children, narrow }: { children: ReactNode; narrow?: boolean }) {
  const { doc } = useStore()
  const header = doc.sections.find((s) => s.type === 'header')
  const footer = doc.sections.find((s) => s.type === 'footer')
  return (
    <StoreRoot>
      <div className="sf-page" style={schemeVars(doc, 'scheme-1') as CSSProperties}>
        {header && <SectionView section={{ ...header, scheme: 'scheme-1' }} />}
        <main className={`sf-container sf-page-in ${narrow ? 'narrow' : ''}`}>{children}</main>
        {footer && <SectionView section={footer} />}
      </div>
    </StoreRoot>
  )
}

function BackLink({ href }: { href?: string }) {
  const ctx = useStore()
  const t = useStoreT()
  return <a className="sf-link sf-back" href={href ?? ctx.href({ to: 'home' })}><Icon name="left" size={16} />{t('sf_backToStore')}</a>
}

export function ProductsPage({ page = 1 }: { page?: number }) {
  const ctx = useStore()
  const t = useStoreT()
  const pages = Math.max(1, Math.ceil(ctx.products.length / PRODUCTS_PER_PAGE))
  const at = Math.min(pages, Math.max(1, Math.floor(page) || 1))
  const shown = ctx.products.slice((at - 1) * PRODUCTS_PER_PAGE, at * PRODUCTS_PER_PAGE)
  const go = (n: number) => ctx.href({ to: 'products', page: n })
  return (
    <Frame>
      <BackLink />
      <h1 className="sf-h sf-h1 sf-pt">{t('sf_allProducts')}</h1>
      <div className={`sf-grid ${shown.length === 1 || shown.length === 2 ? `g-few` : 'g-grid'}`} style={{ '--cols': shown.length === 1 || shown.length === 2 ? shown.length : 4 } as CSSProperties}>
        {shown.length ? shown.map((p) => <ProductCard key={p.id} product={p} />) : <EmptyProducts />}
      </div>
      {pages > 1 && (
        <nav className="sf-pager" aria-label={t('sf_allProducts')}>
          {at > 1 && <a className="sf-btn2" rel="prev" href={go(at - 1)}><Icon name="left" size={16} />{t('sf_prev')}</a>}
          <span className="sf-muted">{at} / {pages}</span>
          {at < pages && <a className="sf-btn2" rel="next" href={go(at + 1)}>{t('sf_next')}<Icon name="right" size={16} /></a>}
        </nav>
      )}
    </Frame>
  )
}

/** One photo at a time: swipe, or tap a thumbnail. Works as plain links; enhance() adds the arrows. */
function PhotoRow({ product, ratio }: { product: Product; ratio: string }) {
  const t = useStoreT()
  const n = Math.max(1, product.photos.length)
  return (
    <div className="sf-pp-gal" data-gallery="">
      <div className="sf-pp-main">
        <div className="sf-pp-track" tabIndex={n > 1 ? 0 : undefined}>
          {Array.from({ length: n }, (_, i) => <div key={i} id={`photo-${i + 1}`} className="sf-pp-slide"><ProductImg product={product} photo={i} ratio={ratio} eager={i === 0} /></div>)}
        </div>
        {n > 1 && (
          <>
            <button type="button" className="sf-gal-nav prev" data-gal="-1" aria-label={t('sf_prev')} hidden><Icon name="left" /></button>
            <button type="button" className="sf-gal-nav next" data-gal="1" aria-label={t('sf_next')} hidden><Icon name="right" /></button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="sf-thumbs">
          {Array.from({ length: n }, (_, i) => <a key={i} className="sf-thumb" href={`#photo-${i + 1}`} aria-label={`${i + 1} / ${n}`} aria-current={i === 0 ? 'true' : undefined}><ProductImg product={product} photo={i} ratio="1:1" sizes="72px" /></a>)}
        </div>
      )}
    </div>
  )
}

/** All photos at once: side by side on a laptop, a row you swipe on a phone. */
function PhotoWall({ product, ratio }: { product: Product; ratio: string }) {
  return <div className="sf-pp-wall">{Array.from({ length: Math.max(1, product.photos.length) }, (_, i) => <ProductImg key={i} product={product} photo={i} ratio={ratio} eager={i === 0} sizes="(max-width: 767px) 84vw, 400px" />)}</div>
}

export function ProductPage({ product: p }: { product: Product }) {
  const ctx = useStore()
  const t = useStoreT()
  const theme = themeById(ctx.doc.themeId)
  const ratio = theme.images.ratios.product
  const v = productLayout(ctx.doc, theme)
  const title = <h1 className={`sf-h ${p.name.length > 48 ? 'sf-h2' : 'sf-h1'}`}>{p.name}</h1>
  const desc = p.description ? <p className="sf-muted sf-pp-desc">{p.description}</p> : null
  const others = ctx.products.filter((x) => x.id !== p.id).slice(0, 4)
  // prices that differ by option are shown next to the choice
  const differs = !!p.variantPrices && !!p.options?.length
  return (
    <Frame>
      <BackLink />
      <div className={`sf-pp p-${v}`}>
        {v === 'center' && <div className="sf-pp-head">{title}<Price product={p} />{desc}</div>}
        {v === 'wall' ? <PhotoWall product={p} ratio={ratio} /> : <PhotoRow product={p} ratio={ratio} />}
        <div className="sf-pp-info">
          {v !== 'center' && title}
          <BuyBox product={p} id="pp" showPrice={v !== 'center' || differs} />
          {v !== 'center' && desc}
        </div>
      </div>
      {ctx.doc.pages?.product?.related !== false && others.length > 0 && (
        <section className="sf-related">
          <h2 className="sf-h sf-h3">{t('sf_related')}</h2>
          <div className="sf-grid g-grid">{others.map((x) => <ProductCard key={x.id} product={x} />)}</div>
        </section>
      )}
    </Frame>
  )
}

/** "Not found", "not available" and the like. `home` adds a way back: true = the home page, or give the address. */
export function MessagePage({ title, text, home }: { title: string; text?: string; home?: boolean | string }) {
  return (
    <Frame narrow>
      <div className="sf-message">
        <h1 className="sf-h sf-h2">{title}</h1>
        {text && <p className="sf-muted">{text}</p>}
        {home && <BackLink href={typeof home === 'string' ? home : undefined} />}
      </div>
    </Frame>
  )
}
