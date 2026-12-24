'use client'
// The frame of the seller's screens: menu on the left on a laptop, at the bottom on a phone.
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ExternalLink, Home, Package, Pencil, Settings } from 'lucide-react'
import { pathTo } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { useStoreAddress } from '@/state/StoreApp'
import './dash.css'

const NAV = [
  { key: 'home', to: '', icon: Home, label: 'core.home' },
  { key: 'products', to: 'products', icon: Package, label: 'dash.nav.products' },
  { key: 'settings', to: 'settings', icon: Settings, label: 'dash.nav.settings' },
] as const
export type Screen = (typeof NAV)[number]['key']

export function LiveBadge() {
  const t = useT(), live = useApp((s) => !!s.live)
  return <span className={`badge ${live ? 'badge-success' : 'badge-neutral'}`}><span className="dot" />{t(live ? 'dash.badge.live' : 'dash.badge.draft')}</span>
}

export function Shell({ at, children }: { at: Screen; children: ReactNode }) {
  const t = useT(), name = useApp((s) => s.draft.name), live = useApp((s) => !!s.live), { url } = useStoreAddress()
  const links = (size: number) => NAV.map((n) => (
    <Link key={n.key} href={pathTo(n.to)} aria-current={at === n.key ? 'page' : undefined}><n.icon size={size} aria-hidden /><span>{t(n.label)}</span></Link>
  ))
  return (
    <div className="dash ui">
      <aside className="d-side">
        <div className="d-brand"><span className="d-mark" aria-hidden>P</span>{t('core.brand')}</div>
        <nav className="d-nav" aria-label={t('dash.nav.label')}>{links(18)}</nav>
      </aside>
      <div className="d-main">
        <header className="d-top">
          <div className="d-id"><span className="name">{name}</span><LiveBadge /></div>
          {live && <a className="btn btn-text btn-sm" href={url} target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden />{t('dash.viewStore')}</a>}
          <Link className="btn btn-ghost btn-sm" href={pathTo('editor')}><Pencil size={14} aria-hidden />{t('core.editor')}</Link>
        </header>
        <main className="d-content">{children}</main>
      </div>
      <nav className="d-bottom" aria-label={t('dash.nav.label')}>{links(20)}</nav>
    </div>
  )
}

export function PageHead({ title, lead, actions }: { title: string; lead?: string; actions?: ReactNode }) {
  return (
    <div className="d-pagehead">
      <div className="d-min"><h1 className="t-heading">{title}</h1>{lead && <p className="t-warm d-lead">{lead}</p>}</div>
      {actions}
    </div>
  )
}
