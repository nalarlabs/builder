import type { CSSProperties } from 'react'
import { withLayout } from '@store/schema'
import { themeById } from '@store/templates'
import { useStore, useStoreT, type SectionProps } from '../context'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Txt'
import { ProductCard, ProductRow } from '../card'
import { BuyBox, EmptyProducts, Price, ProductImg } from '../parts'

const cols = (n: number) => ({ '--cols': n }) as CSSProperties

/**
 * grid: even rows · grid-large: big photos, one per row on a phone · carousel: one row you swipe
 * lead: the first product is big, the rest small · list: menu rows
 * campaign: a block in the shop's colour carries the heading, its products swipe beside it.
 * With 1 or 2 products every layout centres them at a sensible size instead of leaving holes.
 */
export function ProductGrid({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const products = ctx.products
  const shown = products.slice(0, Math.max(1, Number(section.props.count) || 8))
  const n = shown.length
  const variant = withLayout(section).variant
  const v = n > 0 && n < 3 && variant !== 'list' && variant !== 'campaign' ? 'few' : variant
  const set = Number(section.props.columns)
  const columns = v === 'grid-large' ? Math.min(3, set || 3) : set || 4
  // one big + five small fills three columns exactly; four columns would leave one card alone
  const wide = v === 'lead' && n === 6 ? 3 : columns
  const heading = <Txt s={section} field="heading" as="h2" className="sf-h sf-h2 sf-sec-title" />
  const all = products.length > n && <p className="sf-all"><a className="sf-btn2" href={ctx.href({ to: 'products' })}>{t('sf_seeAll')}</a></p>
  if (v === 'campaign' && n)
    return (
      <SectionShell section={section} className="sf-pg">
        <div className="sf-container sf-pad">
          <div className={`sf-camp ${n < 3 ? 'few' : ''}`}>
            {heading}
            <div className="sf-camp-row">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
          {all}
        </div>
      </SectionShell>
    )
  return (
    <SectionShell section={section} className="sf-pg">
      <div className="sf-container sf-pad">
        {heading}
        {!n ? <div className="sf-grid" style={cols(3)}><EmptyProducts /></div>
          : v === 'list' ? <div className="sf-rows">{shown.map((p) => <ProductRow key={p.id} product={p} />)}</div>
          : <div className={`sf-grid g-${v} n${n}`} style={cols(Math.min(wide, Math.max(n, v === 'few' ? 1 : 3)))}>{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
        {all}
      </div>
    </SectionShell>
  )
}

/**
 * side-by-side: photo beside details · stacked: photo on top, all centred
 * band: photo stands half out of a colour band · poster: the product name as big as a poster, price as a sticker.
 */
export function FeaturedProduct({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const v = withLayout(section).variant
  const p = ctx.products.find((x) => x.id === section.props.productId) ?? ctx.products[0]
  if (!p) return ctx.mode === 'edit' ? <SectionShell section={section} className="sf-feat"><div className="sf-container sf-pad"><div className="sf-grid" style={cols(3)}><EmptyProducts /></div></div></SectionShell> : null
  const href = ctx.href({ to: 'product', product: p })
  const ratio = v === 'side-by-side' ? themeById(ctx.doc.themeId).images.ratios.product : v === 'band' ? '4:5' : '1:1'
  const pic = (
    <div className="sf-feat-img">
      <a href={href} aria-label={p.name}><ProductImg product={p} ratio={ratio} /></a>
      {v === 'poster' && <span className="sf-sticker"><Price product={p} /></span>}
    </div>
  )
  const name = <h2 className={`sf-h ${v === 'poster' ? 'sf-poster-name' : 'sf-h2'} ${p.name.length > 36 ? 'long' : ''}`}>{p.name}</h2>
  const rest = (
    <>
      {p.description && <p className="sf-muted sf-feat-desc">{p.description}</p>}
      <BuyBox product={p} id={section.id} showPrice={v !== 'poster'} />
      <a className="sf-link" href={href}>{t('sf_viewDetails')}</a>
    </>
  )
  return (
    <SectionShell section={section} className="sf-feat">
      <div className="sf-container sf-pad">
        {v === 'poster'
          ? <div className="sf-poster">{name}{pic}<div className="sf-feat-text">{rest}</div></div>
          : <div className="sf-feat-in">{pic}<div className="sf-feat-text">{name}{rest}</div></div>}
      </div>
    </SectionShell>
  )
}
