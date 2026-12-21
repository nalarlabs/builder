import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { BuyBox, EmptyProducts, ProductImg, useTheme, useVisibleProducts } from './common'
import type { Section } from '../../types'

function Featured({ section }: { section: Section }) {
  const products = useVisibleProducts()
  const ctx = useStore()
  const t = useStoreT()
  const theme = useTheme()
  const p = products.find((x) => x.id === section.props.productId) ?? products[0]
  if (!p) return <SectionShell section={section} className="sf-feat"><div className="sf-container sf-pad"><div className="sf-grid" style={{ ['--cols' as any]: 3 }}><EmptyProducts /></div></div></SectionShell>
  return (
    <SectionShell section={section} className="sf-feat">
      <div className="sf-container sf-pad sf-feat-in">
        <button className="sf-feat-img" onClick={() => ctx.go({ to: 'product', productId: p.id })} aria-label={p.name}>
          <ProductImg product={p} ratio={section.variant === 'stacked' ? '16:10' : theme.images.ratios.product} />
        </button>
        <div className="sf-feat-text">
          <h2 className="sf-h sf-h2">{p.name}</h2>
          <p className="sf-muted">{p.description}</p>
          <BuyBox product={p} buyNow showPrice />
          <button className="sf-link" onClick={() => ctx.go({ to: 'product', productId: p.id })}>{t('sf.viewDetails')}</button>
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('featured-product', Featured)
