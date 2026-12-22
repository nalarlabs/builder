import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { ProductCard, ProductRow } from './card'
import { EmptyProducts, useVisibleProducts } from './common'
import type { Section } from '../../types'

/**
 * grid: even rows · grid-large: big photos, one per row on a phone · carousel: one row you swipe
 * lead: the first product is big, the rest small · list: menu rows
 * campaign: a block in the shop's colour carries the heading, its products swipe beside it.
 * With 1 or 2 products every layout centres them at a sensible size instead of leaving holes.
 */
function ProductGrid({ section }: { section: Section }) {
  const products = useVisibleProducts()
  const max = Math.max(1, section.props.count ?? 8)
  const shown = products.slice(0, max)
  const n = shown.length
  const v = n > 0 && n < 3 && section.variant !== 'list' && section.variant !== 'campaign' ? 'few' : section.variant
  const cols = v === 'grid-large' ? Math.min(3, section.props.columns ?? 3) : section.props.columns ?? 4
  // one big + five small fills three columns exactly; four columns would leave one card alone
  const wide = v === 'lead' && n === 6 ? 3 : cols
  const heading = <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />
  if (v === 'campaign' && n)
    return (
      <SectionShell section={section} className="sf-pg">
        <div className="sf-container sf-pad">
          <div className={'sf-camp' + (n < 3 ? ' few' : '')}>
            {heading}
            <div className="sf-camp-row">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        </div>
      </SectionShell>
    )
  return (
    <SectionShell section={section} className="sf-pg">
      <div className="sf-container sf-pad">
        {heading}
        {!n ? <div className="sf-grid" style={{ ['--cols' as any]: 3 }}><EmptyProducts count={3} /></div>
          : v === 'list' ? <div className="sf-rows">{shown.map((p) => <ProductRow key={p.id} product={p} />)}</div>
          : <div className={`sf-grid g-${v} n${n}`} style={{ ['--cols' as any]: Math.min(wide, Math.max(n, v === 'few' ? 1 : 3)) }}>{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
      </div>
    </SectionShell>
  )
}
registerSection('product-grid', ProductGrid)
