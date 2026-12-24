'use client'
// The editor: top bar, left panel, canvas and settings on a laptop; canvas, sheet and bottom bar on a phone.
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ChevronDown, Eye, FileText, Layers, Palette, Undo2, X } from 'lucide-react'
import { publicProducts } from '@store/schema'
import { useBackCloses } from '@/lib/back'
import { Gallery } from '@/gallery/Gallery'
import { go } from '@/lib/nav'
import { useT, useUiLocale } from '@/lib/words'
import { History } from '@/publish/History'
import { PublishDialog } from '@/publish/PublishDialog'
import { useApp } from '@/state/app'
import { useNarrow } from '@/view/Frame'
import { AddPage } from './AddPage'
import { AddSection } from './AddSection'
import { Canvas, ProductNote } from './Canvas'
import { MoreMenu, PublishButton, SaveState, Tips, TopBar, WordsSwitch } from './Chrome'
import { Inspector, PhotoPicker } from './Inspector'
import { LeftPanel, PanelTab } from './LeftPanel'
import { applyTemplate, commitEdit, moveSection, redo, scrollAndEdit, undo } from './actions'
import { cleanUi, goPage, usePage, useUi } from './ui'
import './editor.css'

export interface Open { tab?: string; publish?: string; gallery?: string; new?: string; missed?: string; nophoto?: string }

export function Editor({ open }: { open: Open }) {
  const t = useT(), phone = useNarrow(), ui = useUi(), locale = useUiLocale(), page = usePage()

  useEffect(() => {
    // always starts on the page itself, with nothing open but what the link asked for
    cleanUi()
    const s = useApp.getState()
    s.select({})
    if (window.innerWidth >= 768) s.setDevice('desktop')
    useUi.setState({ leftTab: open.tab === 'style' ? 'style' : 'sections', publish: open.publish === '1', gallery: open.gallery === '1' })
    const missed = Number(open.missed) || 0
    if (missed) s.toast(t('editor.missed', { n: missed }), { label: t('editor.pg.addProduct'), run: () => go('products/new') })
    const noPhoto = Number(open.nophoto) || 0
    if (noPhoto) s.toast(t('editor.noPhoto', { n: noPhoto }), { label: t('editor.noPhoto.open'), run: () => go('products') })
    // so that a reload does not open it again
    if (Object.values(open).some(Boolean)) history.replaceState(history.state, '', location.pathname)
    return () => { commitEdit(); cleanUi() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // undo can take away the page that is open
  const lost = !page && ui.page !== 'home' && ui.page !== 'product'
  useEffect(() => { if (lost) goPage('home') }, [lost])

  // toasts sit at the top while something is open below
  const over = ui.publish || ui.history || ui.addAt !== null || ui.addPage || !!ui.picker || ui.sheet !== 'closed' || !!ui.sheetPanel
  useEffect(() => { document.body.toggleAttribute('data-ed-overlay', over); return () => document.body.removeAttribute('data-ed-overlay') }, [over])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"], dialog')) return
      const mod = e.metaKey || e.ctrlKey, key = e.key.toLowerCase(), { selection: s, select } = useApp.getState()
      if (mod && key === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo() } else if (mod && key === 'y') { e.preventDefault(); redo() } else if (e.key === 'Escape') { useUi.setState({ product: undefined }); select(s.itemId || s.field ? { sectionId: s.sectionId } : {}) } else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && s.sectionId) { e.preventDefault(); moveSection(s.sectionId, e.key === 'ArrowUp' ? -1 : 1) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const overlays = <>
    <AddSection /><AddPage /><PhotoPicker />
    {ui.publish && <PublishDialog onClose={() => ui.set({ publish: false })} onEdit={(at, pageId) => { if (pageId) goPage(pageId); else if (at.sectionId) scrollAndEdit({ ...at, sectionId: at.sectionId }, phone) }} />}
    {ui.history && <History onClose={() => ui.set({ history: false })} />}
    {ui.gallery && <Themes />}
  </>
  if (phone) return <PhoneEditor overlays={overlays} />
  return (
    <div className="ed ui" lang={locale}>
      <TopBar />
      <div className="ed-main">
        <div className="ed-left"><LeftPanel /></div>
        <Canvas />
        <aside className="ed-right" aria-label={t('editor.inspector')}><Inspector /></aside>
      </div>
      <Tips />
      {overlays}
    </div>
  )
}

function Themes() {
  const { draft, products, country, store } = useApp(), set = useUi((s) => s.set), shown = useMemo(() => publicProducts(products), [products])
  return <Gallery doc={draft} products={shown} country={country} chatHandle={store.chatHandle} current={draft.themeId} onClose={() => set({ gallery: false })} onUse={applyTemplate} />
}

// ---------- phone ----------
const SHARE = { peek: 0.26, half: 0.5, full: 0.88 } as const // of the screen height

function PhoneEditor({ overlays }: { overlays: ReactNode }) {
  const t = useT(), locale = useUiLocale(), { selection: sel, past } = useApp(), ui = useUi(), page = usePage()
  const [tip, setTip] = useState(() => !localStorage.getItem('editor-phone-tip'))
  const mode = ui.editing ? 'closed' : ui.sheetPanel ? 'full' : sel.sectionId || ui.page !== 'home' || ui.product !== undefined ? ui.sheet : 'closed'
  const closeSheet = () => ui.set({ sheetPanel: undefined, sheet: 'closed', product: undefined })
  useBackCloses(mode !== 'closed' && !ui.gallery, closeSheet)
  const cover = 56 + (mode === 'closed' ? 0 : Math.round(window.innerHeight * SHARE[mode])) + (ui.editing ? 56 : 0)
  return (
    <div className="ed ed-phone ui" lang={locale}>
      <header className="tb tb-phone">
        <button className="btn btn-text btn-icon big" aria-label={t('core.back')} onClick={() => go()}><ArrowLeft size={20} /></button>
        <button className="tb-name btn btn-text" onClick={() => ui.set({ sheetPanel: 'pages', editing: undefined })}><span className="ellipsis">{page?.title ?? t(ui.page === 'product' ? 'editor.page.product' : 'editor.page.home')}</span><ChevronDown size={14} /></button>
        <button className="btn btn-text btn-icon big" aria-label={t('core.undo')} disabled={!past.length} onClick={undo}><Undo2 size={18} /></button>
        <MoreMenu phone />
        <PublishButton phone />
      </header>
      <div className="savebar"><SaveState /><WordsSwitch /></div>
      {tip && <div className="notice phone-tip" role="status"><span>{t('editor.phone.tip')}</span><button className="x" aria-label={t('core.close')} onClick={() => { try { localStorage.setItem('editor-phone-tip', '1') } catch { /* private window */ } setTip(false) }}><X size={14} /></button></div>}
      <Canvas phone bottomPad={cover} />
      {mode !== 'closed' && (
        <div className={'sheet sheet-' + mode} style={{ height: SHARE[mode] * 100 + 'dvh' }} role="region" aria-label={t('editor.inspector')}>
          <div className="sheet-grip">
            {!ui.sheetPanel && <button className="grab" aria-label={t('editor.sheet.resize')} onClick={() => ui.set({ sheet: mode === 'peek' ? 'half' : mode === 'half' ? 'full' : 'peek' })} />}
            <button className="btn btn-text btn-icon big" aria-label={t('core.close')} onClick={closeSheet}><X size={18} /></button>
          </div>
          <div className="sheet-body">{ui.sheetPanel ? <PanelTab tab={ui.sheetPanel} phone /> : ui.product !== undefined ? <ProductNote /> : <Inspector phone peek={mode === 'peek' && ui.page !== 'product'} />}</div>
        </div>
      )}
      <nav className="btoolbar" aria-label={t('editor.toolbar')}>
        {([['pages', FileText], ['sections', Layers], ['style', Palette]] as const).map(([k, I]) => <button key={k} aria-pressed={ui.sheetPanel === k} onClick={() => ui.set({ sheetPanel: ui.sheetPanel === k ? undefined : k, sheet: 'closed', product: undefined, editing: undefined })}><I size={20} /><span>{t('editor.tab.' + k)}</span></button>)}
        <button onClick={() => go('preview?device=phone')}><Eye size={20} /><span>{t('core.preview')}</span></button>
      </nav>
      {overlays}
    </div>
  )
}
