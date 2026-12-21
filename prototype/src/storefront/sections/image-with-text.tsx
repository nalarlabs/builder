import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Img } from './common'
import { hasContent } from '../placeholders'
import type { Section } from '../../types'

function ImageWithText({ section }: { section: Section }) {
  const ctx = useStore()
  const p = section.props
  if (ctx.mode !== 'edit' && !hasContent(section)) return null
  const text = (
    <div className="sf-iwt-text">
      <Txt as="h2" className="sf-h sf-h2" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
      <Txt as="p" className="sf-iwt-p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
      {(p.buttonLabel || ctx.mode === 'edit') && (
        <button className="sf-btn2" onClick={() => ctx.go({ to: 'anchor', id: 'faq' })}><Txt sectionId={section.id} field="buttonLabel" value={p.buttonLabel} /></button>
      )}
    </div>
  )
  return (
    <SectionShell section={section} className="sf-iwt">
      {section.variant === 'overlay' ? (
        <div className="sf-iwt-over">
          <div className="sf-iwt-bg"><Img k={p.image} rounded={false} className="fill" /></div>
          <div className="sf-container sf-iwt-over-in"><div className="sf-iwt-card">{text}</div></div>
        </div>
      ) : (
        <div className={`sf-container sf-pad sf-iwt-in ${section.variant === 'image-right' ? 'right' : ''}`}>
          <Img k={p.image} ratio="6:5" className="sf-iwt-img" />
          {text}
        </div>
      )}
    </SectionShell>
  )
}
registerSection('image-with-text', ImageWithText)
