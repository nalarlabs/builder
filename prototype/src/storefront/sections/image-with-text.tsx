import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Img, isPh, useDoc } from './common'
import { hasContent } from '../placeholders'
import type { Section } from '../../types'

/**
 * image-left / image-right: photo beside text · overlay: text card on a wide photo · overlap: card hangs over the photo's edge
 * window: photo in an arch · letter: only words, like a note from the shop (photo is a small round one).
 * No photo yet: buyers see the words alone, never an empty box.
 */
function ImageWithText({ section }: { section: Section }) {
  const ctx = useStore()
  const doc = useDoc()
  const p = section.props
  const edit = ctx.mode === 'edit'
  if (!edit && !hasContent(section)) return null
  const has = !isPh(p.image)
  const show = has || edit
  const v = show ? section.variant : 'letter'
  const text = (
    <div className="sf-iwt-text">
      <Txt as="h2" className="sf-h sf-h2" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
      <Txt as="p" className="sf-iwt-p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
      {(p.buttonLabel || edit) && (
        <button className="sf-btn2" onClick={() => ctx.go({ to: 'anchor', id: 'faq' })}><Txt sectionId={section.id} field="buttonLabel" value={p.buttonLabel} /></button>
      )}
    </div>
  )
  return (
    <SectionShell section={{ ...section, variant: v }} className="sf-iwt">
      {v === 'overlay' ? (
        <div className="sf-iwt-over">
          <div className="sf-iwt-bg"><Img k={p.image} rounded={false} className="fill" /></div>
          <div className="sf-container sf-iwt-over-in"><div className="sf-iwt-card">{text}</div></div>
        </div>
      ) : v === 'overlap' ? (
        <div className="sf-container sf-pad sf-iwt-lap"><Img k={p.image} ratio="5:4" className="sf-iwt-img" /><div className="sf-iwt-card solid">{text}</div></div>
      ) : v === 'window' ? (
        <div className="sf-container sf-pad sf-iwt-win"><Img k={p.image} ratio="3:4" className="sf-iwt-arch" rounded={false} />{text}</div>
      ) : v === 'letter' ? (
        <div className="sf-container sf-pad sf-iwt-letter">{text}<div className="sf-iwt-sign">{show && <Img k={p.image} ratio="1:1" className="round" rounded={false} />}<span className="sf-h">{doc.name}</span></div></div>
      ) : (
        <div className={`sf-container sf-pad sf-iwt-in ${v === 'image-right' ? 'right' : ''}`}><Img k={p.image} ratio="6:5" className="sf-iwt-img" />{text}</div>
      )}
    </SectionShell>
  )
}
registerSection('image-with-text', ImageWithText)
