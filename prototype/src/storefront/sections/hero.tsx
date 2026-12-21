import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { Img, ProductImg, useChat, useTheme, Price, ChatHint, Icon, useVisibleProducts } from './common'
import type { Section } from '../../types'

function Hero({ section }: { section: Section }) {
  const ctx = useStore()
  const chat = useChat()
  const theme = useTheme()
  const products = useVisibleProducts()
  const p = section.props
  const v = section.variant
  const prod = products.find((x) => x.id === p.productId) ?? products[0]
  const hr = theme.images.ratios.hero
  const text = (
    <div className="sf-hero-text">
      <Txt as="h1" className="sf-h sf-display" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
      <Txt as="p" className="sf-hero-p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
      {v === 'product-spotlight' && prod && <p className="sf-spot-price"><Price product={prod} big /></p>}
      <div className="sf-actions">
        {(p.buttonLabel || ctx.mode === 'edit') && (
          <button className="sf-btn" onClick={() => ctx.go(v === 'product-spotlight' && prod ? { to: 'product', productId: prod.id } : { to: 'anchor', id: 'product-grid' })}>
            <Txt sectionId={section.id} field="buttonLabel" value={p.buttonLabel} />
          </button>
        )}
        {chat.show && (p.button2Label || ctx.mode === 'edit') && (
          <button className="sf-btn2" onClick={() => ctx.go({ to: 'chat' })}><Icon name="chat" size={18} /><Txt sectionId={section.id} field="button2Label" value={p.button2Label} /></button>
        )}
      </div>
      <ChatHint />
    </div>
  )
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
            <span className="sf-spot-tag">{prod?.name}</span>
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
