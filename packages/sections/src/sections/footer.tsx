import { useStore, useStoreT, type SectionProps } from '../context'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Txt'
import { ChatLink, Icon, useChat, useMenuLinks } from '../parts'
import { withLayout } from '@store/schema'

export function Footer({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const { chat, app } = useChat()
  const menu = useMenuLinks()
  const v = withLayout(section).variant
  const name = (big?: boolean) => <p className={`sf-h ${big ? 'sf-h2' : 'sf-h3'} sf-fname`}>{ctx.doc.name}</p>
  const about = <Txt s={section} field="about" as="p" className="sf-about" />
  const links = menu.length > 0 && <nav className="sf-flinks" aria-label={t('sf_menu')}>{menu.map((m) => <a key={m.index} className="sf-nav-link" href={m.href}>{m.label}</a>)}</nav>
  const contact = chat && <div><ChatLink className="sf-link"><Icon name="chat" size={16} />{app} {chat.handle}</ChatLink></div>
  return (
    <SectionShell section={section} as="footer" className="sf-footer">
      <div className="sf-container sf-fpad">
        {v === 'columns' ? <div className="sf-fcols"><div>{name()}{about}</div><div>{links}</div><div>{contact}</div></div>
          : v === 'simple' ? <div className="sf-fsimple">{name()}{about}{links}{contact}</div>
          : <div className="sf-fcenter">{name(true)}{about}{links}{contact}</div>}
        <div className="sf-fbase">
          <span className="sf-muted">© {ctx.doc.name}</span>
          <span className="sf-made">{t('sf_madeWith')}</span>
        </div>
      </div>
    </SectionShell>
  )
}
