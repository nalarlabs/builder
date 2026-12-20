import { Art } from '../../data/art'
import { useState } from 'react'
import { registerSection } from '../registry'
import { SectionShell } from '../SectionShell'
import { useStore } from '../context'
import { useStoreT } from '../../i18n'
import { useCartCount } from '../cart'
import { Icon, useDoc } from './common'
import type { Section } from '../../types'

const ANCHORS = ['product-grid', 'image-with-text', 'faq']

function Header({ section }: { section: Section }) {
  const ctx = useStore()
  const t = useStoreT()
  const doc = useDoc()
  const count = useCartCount()
  const [open, setOpen] = useState(false)
  const menu: string[] = section.props.menu ?? []
  const nav = menu.map((m, i) => (
    <button key={i} className="sf-nav-link" onClick={() => { setOpen(false); ctx.go({ to: 'anchor', id: ANCHORS[i] ?? 'product-grid' }) }}>{m}</button>
  ))
  return (
    <SectionShell section={section} as="header" className={`sf-hdr ${ctx.mode === 'live' ? 'sticky' : ''}`}>
      <div className="sf-container sf-hdr-in">
        <button className="sf-iconbtn sf-burger" aria-label={t('sf.menu')} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={22} /></button>
        <button className="sf-logo sf-h" onClick={() => ctx.go({ to: 'home' })}>{section.props.logo && <span className="sf-logo-mark"><Art k={section.props.logo} /></span>}{doc.name}</button>
        <nav className="sf-nav" aria-label={t('sf.menu')}>{nav}</nav>
        <button className="sf-iconbtn sf-cartbtn" aria-label={t('sf.cart')} onClick={() => ctx.go({ to: 'cart' })}>
          <Icon name="cart" size={22} />
          {count > 0 && <span className="sf-count">{count}</span>}
        </button>
      </div>
      {open && <nav className="sf-drawer" aria-label={t('sf.menu')}>{nav}</nav>}
    </SectionShell>
  )
}
registerSection('header', Header)
