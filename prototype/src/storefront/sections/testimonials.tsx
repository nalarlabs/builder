import { useRef, useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { Icon, Stars } from './common'
import type { Section } from '../../types'

function Testimonials({ section }: { section: Section }) {
  const ctx = useStore()
  const t = useStoreT()
  const items = section.items ?? []
  const [i, setI] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const v = section.variant
  const card = (it: any, big = false) => (
    <figure key={it.id} className={`sf-quote ${big ? 'big' : ''}`} data-item-id={it.id}>
      <Stars n={it.props.rating ?? 5} />
      <Txt as="blockquote" sectionId={section.id} itemId={it.id} field="quote" value={it.props.quote} />
      <figcaption><Txt sectionId={section.id} itemId={it.id} field="name" value={it.props.name} /></figcaption>
    </figure>
  )
  if (ctx.mode !== 'edit' && !items.length) return null
  const scroll = (d: number) => track.current?.scrollBy({ left: d * (track.current.clientWidth * 0.8), behavior: 'smooth' })
  return (
    <SectionShell section={section} className="sf-test">
      <div className="sf-container sf-pad">
        <Txt as="h2" className="sf-h sf-h2 sf-sec-title" sectionId={section.id} field="heading" value={section.props.heading} />
        {v === 'quote-single' ? (
          <div className="sf-single">
            {ctx.mode === 'edit' ? items.map((it) => card(it, true)) : items[i] && card(items[i], true)}
            {items.length > 1 && ctx.mode !== 'edit' && (
              <div className="sf-dots">
                {items.map((it, n) => <button key={it.id} className="sf-dot" aria-label={`${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />)}
              </div>
            )}
          </div>
        ) : v === 'carousel' ? (
          <div className="sf-carousel">
            <div className="sf-car-track" ref={track}>{items.map((it) => card(it))}</div>
            <div className="sf-car-nav">
              <button className="sf-iconbtn" aria-label={t('sf.prev')} onClick={() => scroll(-1)}><Icon name="left" /></button>
              <button className="sf-iconbtn" aria-label={t('sf.next')} onClick={() => scroll(1)}><Icon name="right" /></button>
            </div>
          </div>
        ) : (
          <div className="sf-quotes">{items.map((it) => card(it))}</div>
        )}
      </div>
    </SectionShell>
  )
}
registerSection('testimonials', Testimonials)
