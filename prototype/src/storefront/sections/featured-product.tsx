import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { useApp } from '../../state/store'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { BuyBox, Img, Price, useTheme } from './common'
import type { Section } from '../../types'

function Featured({ section }: { section: Section }) {
  const products = useApp((s) => s.products)
  const ctx = useStore()
  const t = useStoreT()
  const theme = useTheme()
  const p = products.find((x) => x.id === section.props.productId) ?? products[0]
  if (!p) return <SectionShell section={section}><div className="sf-pad" /></SectionShell>
  return (
    <SectionShell section={section} className="sf-feat">
      <div className="sf-container sf-pad sf-feat-in">
        <button className="sf-feat-img" onClick={() => ctx.go({ to: 'product', productId: p.id })} aria-label={p.name}>
          <Img k={p.art} ratio={section.variant === 'stacked' ? '16:10' : theme.images.ratios.product} />
        </button>
        <div className="sf-feat-text">
          <h2 className="sf-h sf-h2">{p.name}</h2>
          <Price product={p} big />
          <p className="sf-muted">{p.description}</p>
          <BuyBox product={p} buyNow />
          <button className="sf-link" onClick={() => ctx.go({ to: 'product', productId: p.id })}>{t('sf.viewDetails')}</button>
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('featured-product', Featured)
