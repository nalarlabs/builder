import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Icon, Img, useTheme } from './common'
import type { Section } from '../../types'

function Collections({ section }: { section: Section }) {
  const ctx = useStore()
  const theme = useTheme()
  const v = section.variant
  return (
    <SectionShell section={section} className="sf-col">
      <div className="sf-container sf-pad">
        <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />
        <div className={`sf-cols ${v}`}>
          {(section.items ?? []).map((it) => (
            <div key={it.id} className="sf-coltile" data-item-id={it.id}>
              <button className="sf-coltile-btn" onClick={() => ctx.go({ to: 'anchor', id: 'product-grid' })} aria-label={it.props.name}>
                <Img k={it.props.image} ratio={v === 'circles' ? '1:1' : v === 'list' ? '1:1' : theme.images.ratios.collection} className={v === 'circles' ? 'round' : ''} rounded={v !== 'circles'} />
              </button>
              <Txt as="p" className="sf-coltile-name" sectionId={section.id} itemId={it.id} field="name" value={it.props.name} />
              {v === 'list' && <Icon name="right" size={20} />}
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('collection-list', Collections)
