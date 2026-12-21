// #/editor — laptop shell (top bar, left panel, canvas, inspector) and the phone editor.
import { useEffect, useState } from 'react'
import { ChevronDown, FileText, Eye, Layers, Palette, Undo2, Redo2, ArrowLeft, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { useT } from '../i18n'
import { Canvas, PriceNote, TryBanner } from './Canvas'
import { Inspector, PhotoPicker } from './Inspector'
import { LeftPanel, OutlineTab, PagesTab, StyleTab } from './LeftPanel'
import { AddSectionMenu } from './AddSection'
import { HistoryDrawer, PublishDialog, RestoreDialog } from './Publish'
import { MoreMenu, Notices, SaveState, Tips, TopBar } from './Chrome'
import { THEMES } from '../themes'
import { useUi } from './ui'
import { useChangeCount, useDirty, useWinWidth } from './lib'
import { commitEdit, moveSection, useTemplate } from './actions'
import './editor.css'

export function Editor() {
  const w = useWinWidth()
  const phone = w < 768
  const t = useT()
  const route = useRoute()
  const s = useApp()
  const ui = useUi()
  const readOnly = s.billingDaysLate >= 15 && s.billingDaysLate <= 30

  // PHN-05: the editor always opens on the canvas, no sheet open, scrolled to the top.
  useEffect(() => {
    useUi.getState().set({ sheet: 'closed', sheetPanel: undefined, page: 'home', editing: undefined, hover: undefined, priceNote: undefined, tryThemeId: undefined, restoreIdx: undefined, historyOpen: false })
    // desktop width: open on the desktop device and the default tab (phone state must not carry over)
    if (window.innerWidth >= 768) {
      if (useApp.getState().device !== 'desktop') useApp.getState().setDevice('desktop')
      useUi.getState().set({ leftTab: 'sections' })
    }
    useApp.getState().select({})
    window.scrollTo(0, 0)
  }, [])
  // Toasts sit at the top while a sheet or dialog is open, so they never cover it
  const overlayOpen = ui.publishOpen || ui.restoreIdx !== undefined || ui.historyOpen || ui.addAt !== null || ui.sheet !== 'closed' || !!ui.sheetPanel
  useEffect(() => {
    document.body.toggleAttribute('data-ed-overlay', overlayOpen)
    return () => document.body.removeAttribute('data-ed-overlay')
  }, [overlayOpen])
  // URL switches: ?tab=style, ?publish=1
  useEffect(() => {
    if (route.query.get('tab') === 'style') ui.set({ leftTab: 'style' })
    if (route.query.get('publish') === '1') ui.set({ publishOpen: true })
  }, [route.path, route.query.toString()]) // eslint-disable-line
  useEffect(() => { if (phone) s.setDevice('phone') }, [phone]) // eslint-disable-line
  useEffect(() => () => { useUi.getState().set({ hover: undefined, editing: undefined, tryThemeId: undefined, publishOpen: false }); commitEdit() }, [])

  // keyboard: undo/redo, escape, alt+arrows
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      const typing = el.matches?.('input, textarea, select, [contenteditable="true"]')
      const mod = e.metaKey || e.ctrlKey
      if (mod && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); if (readOnly) return; e.shiftKey ? useApp.getState().redo() : useApp.getState().undo() }
      else if (mod && e.key.toLowerCase() === 'y' && !typing) { e.preventDefault(); useApp.getState().redo() }
      else if (e.key === 'Escape' && !typing) {
        const a = useApp.getState()
        if (a.selection.itemId || a.selection.field) a.select({ sectionId: a.selection.sectionId })
        else a.select({})
      } else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && !typing && !readOnly) {
        const id = useApp.getState().selection.sectionId
        if (id) { e.preventDefault(); moveSection(id, e.key === 'ArrowUp' ? -1 : 1) }
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [readOnly])

  const overlays = <><AddSectionMenu /><PublishDialog /><HistoryDrawer /><RestoreDialog /><PhotoPicker /></>

  if (phone) return <PhoneEditor readOnly={readOnly} overlays={overlays} />

  return (
    <div className="ed ui" lang={s.uiLocale}>
      <TopBar readOnly={readOnly} />
      <Notices />
      <div className="ed-main">
        <fieldset disabled={readOnly} className="ed-left"><LeftPanel /></fieldset>
        <Canvas readOnly={readOnly} />
        <fieldset disabled={readOnly} className="ed-right" aria-label={t('editor.inspector')}><Inspector /></fieldset>
      </div>
      <Tips />
      {overlays}
    </div>
  )
}

// ---------------- phone ----------------
const SHEET_H = { peek: 0.26, half: 0.5, full: 0.88 } as const // share of the viewport; peek stays under 30%

function PhoneEditor({ readOnly, overlays }: { readOnly: boolean; overlays: JSX.Element }) {
  const t = useT()
  const s = useApp()
  const ui = useUi()
  const dirty = useDirty()
  const n = useChangeCount()
  const sel = s.selection
  const trying = !!ui.tryThemeId
  const onStorePage = ui.page !== 'home'
  const hasSel = !!sel.sectionId || onStorePage || !!ui.priceNote
  // A sheet never opens bigger than peek by itself; the owner drags it up or taps the grip.
  const sheetMode: 'peek' | 'half' | 'full' | 'closed' = trying || ui.editing ? 'closed' : ui.sheetPanel ? 'full' : hasSel && ui.sheet !== 'closed' ? ui.sheet : 'closed'
  const snap = (m: 'peek' | 'half' | 'full') => ui.set({ sheet: m })
  const publishDisabled = readOnly || (!!s.live && !dirty)
  const sheetPx = sheetMode === 'closed' ? 0 : Math.round(window.innerHeight * SHEET_H[sheetMode])
  const cover = (trying ? 64 : 56) + sheetPx + (ui.editing ? 56 : 0)
  const [tip, setTip] = useState(() => !localStorage.getItem('proseller-phone-tip'))
  const nextTheme = () => {
    const ids = THEMES.map((x) => x.id).filter((id) => id !== s.draft.themeId)
    const i = ids.indexOf(ui.tryThemeId!)
    ui.set({ tryThemeId: ids[(i + 1) % ids.length] })
  }

  const closeSheet = () => {
    if (ui.sheetPanel) return ui.set({ sheetPanel: undefined, sheet: 'closed' })
    ui.set({ sheet: 'closed', priceNote: undefined })
  }
  if (trying) {
    return (
      <div className="ed ed-phone ed-trying ui" lang={s.uiLocale}>
        <TryBanner phone />
        <Canvas phone readOnly={readOnly} bottomPad={0} />
        <nav className="trybar" aria-label={t('editor.try.bar')}>
          <button className="btn btn-secondary" onClick={() => ui.set({ tryThemeId: undefined })}>{t('editor.try.stop')}</button>
          <button className="btn btn-secondary" onClick={nextTheme}>{t('editor.try.next')}</button>
          <button className="btn btn-primary" onClick={() => useTemplate(ui.tryThemeId!, ui.tryKeep)}>{t('editor.tpl.use')}</button>
        </nav>
      </div>
    )
  }
  return (
    <div className="ed ed-phone ui" lang={s.uiLocale}>
      <header className="tb tb-phone">
        <button className="btn btn-text btn-icon big" aria-label={t('core.back')} onClick={() => navigate('/dashboard')}><ArrowLeft size={20} /></button>
        <button className="tb-name ellipsis btn btn-text" aria-label={t('editor.page')} onClick={() => ui.set({ sheetPanel: 'pages', sheet: 'full' })}><span>{t('editor.page.' + ui.page)}</span><ChevronDown size={14} /></button>
        <span className="spacer" />
        <button className="btn btn-text btn-icon big" aria-label={t('core.undo')} disabled={!s.past.length || readOnly} onClick={s.undo}><Undo2 size={18} /></button>
        <button className="btn btn-text btn-icon big" aria-label={t('core.redo')} disabled={!s.future.length || readOnly} onClick={s.redo}><Redo2 size={18} /></button>
        <MoreMenu phone />
        <button className="btn btn-primary big" disabled={publishDisabled} onClick={() => ui.set({ publishOpen: true })}>{n > 0 ? t('editor.publishN', { n }) : t('core.publish')}</button>
      </header>
      <div className="savebar"><SaveState compact /></div>
      <Notices phone />
      {tip && (
        <div className="notice phone-tip" role="status">
          <span>{t('editor.phone.tip')}</span>
          <button className="x" aria-label={t('core.close')} onClick={() => { localStorage.setItem('proseller-phone-tip', '1'); setTip(false) }}><X size={14} /></button>
        </div>
      )}
      <Canvas phone readOnly={readOnly} bottomPad={cover} />
      {sheetMode !== 'closed' && (
        <div className={'sheet sheet-' + sheetMode} style={{ height: Math.round(SHEET_H[sheetMode] * 100) + 'vh' }} role="dialog" aria-label={t('editor.inspector')}>
          <div className="sheet-grip">
            <button className="grab" aria-label={t('editor.sheet.resize')} onClick={() => snap(sheetMode === 'peek' ? 'half' : sheetMode === 'half' ? 'full' : 'peek')} />
            <button className="btn btn-text btn-icon big" aria-label={t('core.close')} onClick={closeSheet}><X size={18} /></button>
          </div>
          <fieldset disabled={readOnly} className="sheet-body">
            {ui.sheetPanel === 'pages' && <PagesTab phone />}
            {ui.sheetPanel === 'sections' && <OutlineTab phone />}
            {ui.sheetPanel === 'style' && <StyleTab phone />}
            {!ui.sheetPanel && (ui.priceNote ? <PriceNote /> : <Inspector phone peek={sheetMode === 'peek'} />)}
          </fieldset>
        </div>
      )}
      <nav className="btoolbar" aria-label={t('editor.toolbar')}>
        {([['pages', FileText], ['sections', Layers], ['style', Palette]] as const).map(([k, I]) => (
          <button key={k} aria-pressed={ui.sheetPanel === k} onClick={() => ui.set({ sheetPanel: ui.sheetPanel === k ? undefined : k, sheet: ui.sheetPanel === k ? 'closed' : 'full', priceNote: undefined })}><I size={20} /><span>{t('editor.tab.' + k)}</span></button>
        ))}
        <button onClick={() => navigate('/preview?device=phone')}><Eye size={20} /><span>{t('core.preview')}</span></button>
      </nav>
      {overlays}
    </div>
  )
}
