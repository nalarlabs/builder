import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { Img, isPh } from './common'
import { useStore } from '../context'
import type { Section } from '../../types'

function Gallery({ section }: { section: Section }) {
  const v = section.variant
  const edit = useStore().mode === 'edit'
  // buyers never see an empty frame
  const items = (section.items ?? []).filter((it) => edit || !isPh(it.props.image))
  if (!items.length && !edit) return null
  return (
    <SectionShell section={section} className="sf-gal">
      <div className="sf-container sf-pad">
        {section.props.heading && <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />}
        <div className={`sf-gallery ${v}`}>
          {items.map((it, i) => (
            <div key={it.id} className={`sf-gitem g${i}`} data-item-id={it.id}>
              <Img k={it.props.image} ratio={v === 'strip' ? '4:5' : v === 'mosaic' ? undefined : '1:1'} className={v === 'mosaic' ? 'fill' : ''} />
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
registerSection('gallery', Gallery)
