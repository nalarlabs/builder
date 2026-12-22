import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Img, useTheme } from './common'
import type { Section } from '../../types'

/** tiles: photo with the name below · panels: big blocks, name on a solid label · circles: small round photos. */
function Collections({ section }: { section: Section }) {
  const ctx = useStore()
  const theme = useTheme()
  const v = section.variant
  const go = () => ctx.go({ to: 'anchor', id: 'product-grid' })
  return (
    <SectionShell section={section} className="sf-col">
      <div className="sf-container sf-pad">
        <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />
        <div className={`sf-cols c-${v} n${(section.items ?? []).length}`}>
          {(section.items ?? []).map((it) => (
            <div key={it.id} className="sf-coltile" data-item-id={it.id}>
              <button className="sf-coltile-btn" onClick={go} aria-label={it.props.name}>
                <Img name={it.props.name} k={it.props.image} ratio={v === 'circles' ? '1:1' : v === 'panels' ? undefined : theme.images.ratios.collection} className={v === 'circles' ? 'round' : v === 'panels' ? 'fill' : ''} rounded={v !== 'circles'} />
              </button>
              <Txt as="p" className={`sf-coltile-name ${v === 'panels' ? 'sf-h' : ''}`} sectionId={section.id} itemId={it.id} field="name" value={it.props.name} />
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('collection-list', Collections)
