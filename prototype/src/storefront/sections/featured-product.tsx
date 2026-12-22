import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { BuyBox, EmptyProducts, Price, ProductImg, useTheme, useVisibleProducts } from './common'
import type { Section } from '../../types'

/**
 * side-by-side: photo beside details · stacked: photo on top, all centred
 * band: photo stands half out of a colour band · poster: the product name as big as a poster, price as a sticker.
 */
function Featured({ section }: { section: Section }) {
  const products = useVisibleProducts()
  const ctx = useStore()
  const t = useStoreT()
  const theme = useTheme()
  const v = section.variant
  const p = products.find((x) => x.id === section.props.productId) ?? products[0]
  if (!p) return ctx.mode === 'edit' ? <SectionShell section={section} className="sf-feat"><div className="sf-container sf-pad"><div className="sf-grid" style={{ ['--cols' as any]: 3 }}><EmptyProducts /></div></div></SectionShell> : null
  const open = () => ctx.go({ to: 'product', productId: p.id })
  const pic = (
    <div className="sf-feat-img">
      <button onClick={open} aria-label={p.name}><ProductImg product={p} ratio={v === 'side-by-side' ? theme.images.ratios.product : v === 'band' ? '4:5' : '1:1'} /></button>
      {v === 'poster' && <span className="sf-sticker"><Price product={p} /></span>}
    </div>
  )
  const name = <h2 className={`sf-h ${v === 'poster' ? 'sf-poster-name' : 'sf-h2'} ${p.name.length > 36 ? 'long' : ''}`}>{p.name}</h2>
  const rest = (
    <>
      {p.description && <p className="sf-muted">{p.description}</p>}
      <BuyBox product={p} buyNow={v !== 'poster'} showPrice={v !== 'poster'} />
      <button className="sf-link" onClick={open}>{t('sf.viewDetails')}</button>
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
registerSection('featured-product', Featured)
