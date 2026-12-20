// #/editor — laptop shell (top bar, left panel, canvas, inspector) and the phone editor.
import { useEffect } from 'react'
import { ChevronDown, FileText, Eye, Layers, Palette, Undo2, Redo2, ArrowLeft } from 'lucide-react'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { useT } from '../i18n'
import { Canvas } from './Canvas'
import { Inspector, PhotoPicker } from './Inspector'
import { LeftPanel, OutlineTab, PagesTab, StyleTab } from './LeftPanel'
import { AddSectionMenu } from './AddSection'
import { HistoryDrawer, PublishDialog } from './Publish'
import { Notices, Tips, TopBar } from './Chrome'
import { useUi } from './ui'
import { useWinWidth } from './lib'
import { commitEdit, moveSection } from './actions'
import './editor.css'

export function Editor() {
  const w = useWinWidth()
  const phone = w < 768
  const t = useT()
  const route = useRoute()
  const s = useApp()
  const ui = useUi()
  const readOnly = s.billingDaysLate >= 15 && s.billingDaysLate <= 30

  // URL switches: ?tab=style, ?publish=1
  useEffect(() => {
    if (route.query.get('tab') === 'style') ui.set({ leftTab: 'style' })
    if (route.query.get('publish') === '1') ui.set({ publishOpen: true })
  }, [route.path, route.query.toString()]) // eslint-disable-line
  useEffect(() => { s.setDevice(phone ? 'phone' : s.device) }, [phone]) // eslint-disable-line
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

  const overlays = <><AddSectionMenu /><PublishDialog /><HistoryDrawer /><PhotoPicker /></>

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
function PhoneEditor({ readOnly, overlays }: { readOnly: boolean; overlays: JSX.Element }) {
  const t = useT()
  const s = useApp()
  const ui = useUi()
  const sel = s.selection
  const onStorePage = ui.page !== 'home'
  const hasSel = !!sel.sectionId || onStorePage
  const sheetMode = ui.editing ? 'closed' : ui.sheetPanel ? 'full' : hasSel ? (ui.sheet === 'closed' ? 'half' : ui.sheet) : 'closed'
  const snap = (m: 'peek' | 'half' | 'full') => ui.set({ sheet: m })
  const publishDisabled = readOnly || (!!s.live && s.changesSincePublish === 0)
  const heights = { peek: '26vh', half: '50vh', full: '88vh', closed: '0' } as const
  const pad = sheetMode === 'closed' ? 64 : sheetMode === 'peek' ? 26 : 50

  const closeSheet = () => {
    if (!ui.sheetPanel && onStorePage) return ui.set({ page: 'home', sheet: 'closed' })
    ui.set({ sheet: 'closed', sheetPanel: undefined }); if (!ui.sheetPanel) s.select({})
  }
  return (
    <div className="ed ed-phone ui" lang={s.uiLocale}>
      <header className="tb tb-phone">
        <button className="btn btn-text btn-icon big" aria-label={t('core.back')} onClick={() => navigate('/dashboard')}><ArrowLeft size={20} /></button>
        <button className="tb-name ellipsis btn btn-text" aria-label={t('editor.page')} onClick={() => ui.set({ sheetPanel: 'pages', sheet: 'full' })}>{t('editor.page.' + ui.page)} <ChevronDown size={14} /></button>
        <span className="spacer" />
        <button className="btn btn-text btn-icon big" aria-label={t('core.undo')} disabled={!s.past.length || readOnly} onClick={s.undo}><Undo2 size={18} /></button>
        <button className="btn btn-text btn-icon big" aria-label={t('core.redo')} disabled={!s.future.length || readOnly} onClick={s.redo}><Redo2 size={18} /></button>
        <button className="btn btn-primary big" disabled={publishDisabled} onClick={() => ui.set({ publishOpen: true })}>{s.changesSincePublish > 0 ? t('editor.publishN', { n: s.changesSincePublish }) : t('core.publish')}</button>
      </header>
      <Notices phone />
      <Canvas phone readOnly={readOnly} bottomPad={Math.round((window.innerHeight * pad) / 100) + 64} />
      {sheetMode !== 'closed' && (
        <div className="sheet" style={{ height: heights[sheetMode] }} role="dialog" aria-label={t('editor.inspector')}>
          <div className="sheet-grip">
            <button className="grab" aria-label={t('editor.sheet.resize')} onClick={() => snap(sheetMode === 'peek' ? 'half' : sheetMode === 'half' ? 'full' : 'peek')} />
            <button className="btn btn-text btn-icon big" aria-label={t('core.close')} onClick={closeSheet}>✕</button>
          </div>
          <fieldset disabled={readOnly} className="sheet-body">
            {ui.sheetPanel === 'pages' && <PagesTab phone />}
            {ui.sheetPanel === 'sections' && <OutlineTab phone />}
            {ui.sheetPanel === 'style' && <StyleTab />}
            {!ui.sheetPanel && <Inspector phone />}
          </fieldset>
        </div>
      )}
      <nav className="btoolbar" aria-label={t('editor.toolbar')}>
        {([['pages', FileText], ['sections', Layers], ['style', Palette]] as const).map(([k, I]) => (
          <button key={k} aria-pressed={ui.sheetPanel === k} onClick={() => ui.set({ sheetPanel: ui.sheetPanel === k ? undefined : k, sheet: 'full' })}><I size={20} /><span>{t('editor.tab.' + k)}</span></button>
        ))}
        <button onClick={() => navigate('/preview?device=phone')}><Eye size={20} /><span>{t('core.preview')}</span></button>
      </nav>
      {overlays}
    </div>
  )
}
