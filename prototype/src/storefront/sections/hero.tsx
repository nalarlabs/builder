import { useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Img, ProductImg, ProductPlaceholder, photoSrc, useChat, useTheme, Price, ChatHint, Icon, useVisibleProducts } from './common'
import type { Section } from '../../types'

/** Longer words get a smaller step, so a heading always fits its box (Thai included). */
export const wordsSize = (s: string) => {
  const longest = Math.max(0, ...s.split(/\s+/).map((w) => w.length))
  const n = Math.max(s.length, longest * 1.6)
  return n <= 12 ? 'xl' : n <= 24 ? 'l' : n <= 44 ? 'm' : 's'
}

function Hero({ section }: { section: Section }) {
  const ctx = useStore()
  const chat = useChat()
  const theme = useTheme()
  const products = useVisibleProducts()
  const [tall, setTall] = useState(false)
  const p = section.props
  const v = section.variant
  const edit = ctx.mode === 'edit'
  const prod = products.find((x) => x.id === p.productId) ?? products[0]
  const hr = theme.images.ratios.hero
  const hasPhoto = !!p.image && p.image !== 'hero-ph'
  const showPhoto = hasPhoto || edit // a buyer never sees an empty photo box
  const photo = (cls: string, ratio?: string) => <Img k={p.image || 'hero-ph'} ratio={ratio} className={cls} rounded={cls.includes('rnd')} />

  const heading = <Txt as="h1" className="sf-h sf-display" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
  const para = <Txt as="p" className="sf-hero-p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
  const actions = (
    <>
      <div className="sf-actions">
        {(p.buttonLabel || edit) && (
          <button className="sf-btn" onClick={() => ctx.go(v === 'product-spotlight' && prod ? { to: 'product', productId: prod.id } : { to: 'anchor', id: 'product-grid' })}>
            <Txt sectionId={section.id} field="buttonLabel" value={p.buttonLabel} />
          </button>
        )}
        {chat.show && (p.button2Label || edit) && (
          <button className="sf-btn2" onClick={() => ctx.go({ to: 'chat' })}><Icon name="chat" size={18} /><Txt sectionId={section.id} field="button2Label" value={p.button2Label} /></button>
        )}
      </div>
      <ChatHint />
    </>
  )
  const text = (
    <div className="sf-hero-text">
      {heading}
      {para}
      {v === 'product-spotlight' && prod && <p className="sf-spot-price"><Price product={prod} big /></p>}
      {actions}
    </div>
  )

  // Big photo. A tall phone photo is shown whole on a laptop, over a soft blurred copy of itself.
  if (v === 'cover') {
    const src = photoSrc(p.image)
    return (
      <SectionShell section={section} className="sf-hero">
        <div className={`hv-cover ${showPhoto ? '' : 'bare'} ${tall ? 'tall' : ''}`}>
          {showPhoto && src && <img className="hv-cover-blur" src={src} alt="" aria-hidden="true" />}
          {showPhoto && (src
            ? <img className="hv-cover-photo" src={src} alt="" onLoad={(e) => setTall(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)} />
            : <div className="hv-cover-photo">{photo('fill')}</div>)}
          <div className="hv-cover-in sf-container">{text}</div>
        </div>
      </SectionShell>
    )
  }
  if (v === 'half') {
    return (
      <SectionShell section={section} className="sf-hero">
        <div className={`hv-half ${showPhoto ? '' : 'bare'}`}>
          {showPhoto && <div className="hv-half-photo">{photo('fill')}</div>}
          <div className="hv-half-text">{text}</div>
        </div>
      </SectionShell>
    )
  }
  if (v === 'frame') {
    return (
      <SectionShell section={section} className="sf-hero">
        <div className={`hv-frame sf-container ${showPhoto ? '' : 'bare'}`}>
          {text}
          {showPhoto && <div className="hv-frame-mat">{photo('', '4:5')}</div>}
        </div>
      </SectionShell>
    )
  }
  if (v === 'shelf') {
    const shown = products.slice(0, 4)
    return (
      <SectionShell section={section} className="sf-hero">
        <div className={`hv-shelf ${shown.length === 1 ? 'one' : ''}`}>
          <div className="sf-container hv-shelf-top">{text}</div>
          {(shown.length > 0 || edit) && (
            <div className={`hv-shelf-row n${shown.length || 3}`}>
              {shown.map((x) => (
                <button key={x.id} className="hv-shelf-item" onClick={() => ctx.go({ to: 'product', productId: x.id })}>
                  <ProductImg product={x} ratio="4:5" rounded={false} />
                  <span className="hv-shelf-name">{x.name}</span>
                  <Price product={x} />
                </button>
              ))}
              {!shown.length && [0, 1, 2].map((i) => <div key={i} className="hv-shelf-item"><ProductPlaceholder ratio="4:5" rounded={false} /></div>)}
            </div>
          )}
        </div>
      </SectionShell>
    )
  }
  if (v === 'words') {
    return (
      <SectionShell section={section} className="sf-hero">
        <div className={`hv-words s-${wordsSize(p.heading ?? '')}`}>
          <div className="sf-container">
            {heading}
            <div className={`hv-words-body ${showPhoto ? '' : 'bare'}`}>
              <div className="hv-words-foot">{para}<div>{actions}</div></div>
              {showPhoto && <div className="hv-words-strip">{photo('fill')}</div>}
            </div>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell section={section} className="sf-hero">
      {v === 'full-image' ? (
        <div className="sf-hero-full" style={{ ['--hr-d' as any]: hr.desktop.replace(':', '/'), ['--hr-m' as any]: hr.mobile.replace(':', '/') }}>
          <div className="sf-hero-bg"><Img k={p.image} rounded={false} className="fill" /></div>
          <div className="sf-container sf-hero-over"><div className="sf-hero-panel">{text}</div></div>
        </div>
      ) : v === 'centered-text' ? (
        <div className="sf-container sf-pad sf-hero-center">
          {text}
          <Img k={p.image} ratio={hr.desktop} className="sf-hero-wide" />
        </div>
      ) : v === 'product-spotlight' ? (
        <div className="sf-container sf-pad sf-hero-split">
          {text}
          <div className="sf-spot">
            <div className="sf-spot-disc">{prod ? <ProductImg product={prod} ratio="1:1" className="round" rounded={false} /> : <Img k={p.image} ratio="1:1" className="round" rounded={false} />}</div>
            {prod && <span className="sf-spot-tag">{prod.name}</span>}
          </div>
        </div>
      ) : (
        <div className="sf-container sf-pad sf-hero-split">
          {text}
          <Img k={p.image} ratio="4:5" className="sf-hero-img" />
        </div>
      )}
    </SectionShell>
  )
}

registerSection('hero', Hero)
