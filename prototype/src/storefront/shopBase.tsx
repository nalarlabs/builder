// Shared pieces of the buyer app: preview flag, routing helpers, phone frame, page wrapper.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useApp } from '../state/store'
import { navigate, currentPath } from '../lib/router'
import { useStoreT } from '../i18n'
import { useStore } from './context'
import { StoreRoot } from './StoreRoot'
import { SectionView } from './registry'
import { schemeVars } from '../themes'
import type { StoreDoc } from '../types'
import { Icon } from './sections/common'

export const isPreview = () => /[?&]mode=preview/.test(currentPath())
export const shopPath = (p: string) => (isPreview() ? p + (p.includes('?') ? '&' : '?') + 'mode=preview' : p)
export const shopGo = (p: string) => navigate(shopPath(p))

/** The doc a buyer sees: the live copy when published, the draft otherwise (or in ?mode=preview). */
export function useShopDoc(): { doc: StoreDoc; published: boolean; preview: boolean } {
  const given = useStore().doc // a template demo brings its own document
  const draft = useApp((s) => s.draft)
  const live = useApp((s) => s.live)
  const preview = isPreview()
  const published = !!live && !preview
  if (given) return { doc: given, published: false, preview: true }
  return { doc: published ? live! : draft, published, preview }
}

function useWide() {
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const f = () => setW(window.innerWidth)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return w >= 768
}

export function PhoneFrame({ children, fab, routeKey }: { children: ReactNode; fab?: ReactNode; routeKey: string }) {
  const wide = useWide()
  const t = useStoreT()
  const [mode, setMode] = useState<'phone' | 'full'>(() => (localStorage.getItem('proseller-shop-frame') as any) || 'phone')
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => { scroller.current?.scrollTo(0, 0) }, [routeKey])
  const set = (m: 'phone' | 'full') => { setMode(m); localStorage.setItem('proseller-shop-frame', m) }
  if (!wide || window.self !== window.top) return <div className="shop-full">{children}{fab && <div className="shop-fab fixed">{fab}</div>}</div>
  return (
    <div className={`shop-stage ${mode}`}>
      <div className="shop-toggle" role="group" aria-label={t('sf.frame')}>
        <button aria-pressed={mode === 'phone'} onClick={() => set('phone')}>{t('sf.framePhone')}</button>
        <button aria-pressed={mode === 'full'} onClick={() => set('full')}>{t('sf.frameFull')}</button>
        <a href="#/dashboard">{t('sf.backDash')}</a>
      </div>
      {mode === 'phone' ? (
        <div className="shop-phone">
          <div className="shop-scroll" ref={scroller}>{children}</div>
          {fab && <div className="shop-fab">{fab}</div>}
        </div>
      ) : (
        <div className="shop-full">{children}{fab && <div className="shop-fab fixed">{fab}</div>}</div>
      )}
    </div>
  )
}

/** Wraps a system page (cart, checkout, status): theme variables, lightest scheme, the store's own header. */
export function ShopPage({ doc, children, narrow }: { doc: StoreDoc; children: ReactNode; narrow?: boolean }) {
  const header = doc.sections.find((s) => s.type === 'header')
  const scheme = schemeVars(doc, 'scheme-1')
  return (
    <StoreRoot doc={doc}>
      <div className="sf-page" style={scheme as any}>
        {header && <SectionView section={{ ...header, scheme: 'scheme-1' }} />}
        <main className={`sf-container sf-page-in ${narrow ? 'narrow' : ''}`}>{children}</main>
      </div>
    </StoreRoot>
  )
}

export function BackLink({ to, label }: { to: string; label: string }) {
  const ctx = useStore()
  return (
    <button className="sf-link sf-back" onClick={() => (ctx.doc ? ctx.go({ to: 'home' }) : shopGo(to))}><Icon name="left" size={16} />{label}</button>
  )
}

export function useCopy() {
  const [done, setDone] = useState<string | null>(null)
  return {
    done,
    copy: (key: string, text: string) => {
      try { navigator.clipboard?.writeText(text) } catch { /* demo */ }
      setDone(key)
      setTimeout(() => setDone(null), 1500)
    },
  }
}
