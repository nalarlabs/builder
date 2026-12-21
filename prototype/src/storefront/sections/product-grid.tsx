import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { EmptyProducts, ProductCard, useVisibleProducts } from './common'
import type { Section } from '../../types'

function ProductGrid({ section }: { section: Section }) {
  const products = useVisibleProducts()
  const n = Math.max(1, section.props.count ?? 4)
  const cols = section.variant === 'grid-large' ? Math.min(3, section.props.columns ?? 3) : section.props.columns ?? 4
  return (
    <SectionShell section={section} className="sf-pg">
      <div className="sf-container sf-pad">
        <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />
        <div className={`sf-grid ${section.variant === 'carousel' ? 'carousel' : ''} ${section.variant === 'grid-large' ? 'large' : ''}`} style={{ ['--cols' as any]: cols }}>
          {products.length ? products.slice(0, n).map((p) => <ProductCard key={p.id} product={p} />) : <EmptyProducts count={Math.min(3, n)} />}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('product-grid', ProductGrid)
