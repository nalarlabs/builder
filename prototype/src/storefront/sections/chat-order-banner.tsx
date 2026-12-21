import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Editable'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { ChatHint, Icon, useChat } from './common'
import type { Section } from '../../types'

function ChatBanner({ section }: { section: Section }) {
  const ctx = useStore()
  const chat = useChat()
  const t = useStoreT()
  const p = section.props
  const v = section.variant
  if (!chat.show) return null
  if (v === 'floating-button') {
    if (ctx.mode === 'live') return null // the shop draws it fixed at the bottom of the screen
    return (
      <SectionShell section={section} className="sf-chatbanner float">
        <div className="sf-container sf-float-prev">
          <span className="sf-muted">{t('sf.floatNote')}</span>
          <button className="sf-fab" aria-label={chat.label} onClick={() => ctx.go({ to: 'chat' })}><Icon name="chat" size={24} /></button>
        </div>
        <ChatHint />
      </SectionShell>
    )
  }
  const btn = (
    <button className="sf-btn" onClick={() => ctx.go({ to: 'chat' })}>
      <Icon name="chat" size={18} />
      <Txt sectionId={section.id} field="buttonLabel" value={p.buttonLabel} />
    </button>
  )
  return (
    <SectionShell section={section} className="sf-chatbanner">
      <div className={`sf-container ${v === 'bar' ? 'sf-cb-bar' : 'sf-pad'}`}>
        {v === 'bar' ? (
          <>
            <div className="sf-cb-t">
              <Txt as="h2" className="sf-h sf-h3" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
              <Txt as="p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
            </div>
            {btn}
          </>
        ) : (
          <div className="sf-cb-card">
            <span className="sf-cb-ic"><Icon name="chat" size={26} /></span>
            <Txt as="h2" className="sf-h sf-h2" sectionId={section.id} field="heading" value={p.heading} hint={p.headingHint} />
            <Txt as="p" sectionId={section.id} field="text" value={p.text} hint={p.textHint} />
            {btn}
          </div>
        )}
        <ChatHint />
      </div>
    </SectionShell>
  )
}
registerSection('chat-order-banner', ChatBanner)
