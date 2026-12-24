import { withLayout, type Locale } from '@store/schema'
import { useStore, useStoreT } from '../context'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Txt'
import type { SectionProps } from '../context'
import { ChatLink, Icon, Photo, useChat, useHasPic, useImgMark, useMenuLinks } from '../parts'

const LANGUAGE: Record<Locale, string> = { en: 'English', th: 'ไทย', id: 'Bahasa Indonesia' }

export function AnnouncementBar({ section }: SectionProps) {
  const ctx = useStore()
  const edit = ctx.mode === 'edit'
  const items = (section.items ?? []).filter((it) => edit || String(it.props.text ?? '').trim())
  if (!items.length && !edit) return null
  return (
    <SectionShell section={section} className="sf-ann">
      <div className="sf-container sf-ann-in" data-rotate={withLayout(section).variant === 'rotating' && !edit && items.length > 1 ? '' : undefined}>
        {items.map((it) => <Txt key={it.id} s={section} item={it} field="text" as="p" className="sf-ann-msg" />)}
      </div>
    </SectionShell>
  )
}

export function Header({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const has = useHasPic()
  const mark = useImgMark()
  const { chat, label } = useChat()
  const links = useMenuLinks()
  const others = (ctx.languages ?? []).filter((l) => l.locale !== ctx.locale)
  const nav = links.map((m) => <a key={m.index} className="sf-nav-link" href={m.href} data-menu-index={m.index}>{m.label}</a>)
  const langs = others.length > 0 && (
    <span className="sf-langs">{others.map((l) => <a key={l.locale} className="sf-lang" href={l.href} lang={l.locale} hrefLang={l.locale}>{LANGUAGE[l.locale]}</a>)}</span>
  )
  const logo = section.props.logo
  return (
    <SectionShell section={section} as="header" className={`sf-hdr ${ctx.mode === 'edit' ? '' : 'sticky'}`}>
      <div className="sf-container sf-hdr-in">
        {(links.length > 0 || langs) && (
          <details className="sf-burger" data-menu="">
            <summary className="sf-iconbtn" aria-label={t('sf_menu')}><Icon name="menu" size={22} /><Icon name="close" size={22} /></summary>
            <nav className="sf-drawer" aria-label={t('sf_menu')}>{nav}{langs}</nav>
          </details>
        )}
        <a className="sf-logo sf-h" href={ctx.href({ to: 'home' })}>
          {has(logo)
            ? <span className="sf-logo-img" data-store-name="" {...mark('logo')}><Photo k={logo} sizes="200px" alt={ctx.doc.name} eager className="" /></span>
            : <span data-store-name="" {...mark('logo')}>{ctx.doc.name}</span>}
        </a>
        <nav className="sf-nav" aria-label={t('sf_menu')}>{nav}{langs}</nav>
        <div className="sf-hdr-end">
          {langs}
          {chat && <ChatLink className="sf-iconbtn" label={label} title={label}><Icon name="chat" size={22} /></ChatLink>}
        </div>
      </div>
    </SectionShell>
  )
}
