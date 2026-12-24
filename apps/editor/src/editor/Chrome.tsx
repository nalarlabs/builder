'use client'
// Top bar, save state, the ⋯ menu and first-visit tips.
import { useEffect, useState } from 'react'
import { ArrowLeft, CircleHelp, ExternalLink, Eye, History, Link2, Monitor, MoreHorizontal, Redo2, Settings, Smartphone, Undo2, X, type LucideIcon } from 'lucide-react'
import { ownPages } from '@store/schema'
import { copyText } from '@/lib/format'
import { go } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { useChanges } from '@/state/changes'
import { useStoreAddress } from '@/state/StoreApp'
import { LANGUAGE } from './Inspector'
import { redo, undo } from './actions'
import { goPage, useUi } from './ui'

/** How many things would change for buyers. 0 when nothing would, or when the store was never published. */
export function useWaiting() { const { never, lines } = useChanges(); return { never, n: never ? 0 : lines.length } }

/** Says two things: is my work saved, and do buyers see it already? */
export function SaveState() {
  const t = useT(), save = useApp((s) => s.save), { never, n } = useWaiting(), [open, setOpen] = useState(false)
  const key = save === 'saved' ? 'saved' : save === 'saving' ? 'saving' : save === 'offline' ? 'offline' : 'error'
  const more = key === 'offline' || key === 'error' ? t('editor.save.why.' + key) : t(never ? 'editor.count.never' : n ? 'editor.count.many' : 'editor.count.none', { n })
  return (
    <span className="savewrap" data-tip="save">
      <button className={'save save-' + key} data-save={save} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dot" aria-hidden /><span role="status">{t('editor.save.' + key)}</span>
        {n > 0 && <span className="save-n">{t(n === 1 ? 'editor.count.chip1' : 'editor.count.chip', { n })}</span>}
      </button>
      <span className={'save-pop' + (open ? ' show' : '')}>{more}</span>
    </span>
  )
}

/** With a second store language: which words am I writing now? */
export function WordsSwitch() {
  const t = useT(), { draft, words, setWords } = useApp(), set = useUi((s) => s.set)
  if (!draft.extraLanguage) return null
  return (
    <select className="select words-switch" aria-label={t('editor.words')} value={words} onChange={(e) => { set({ editing: undefined }); setWords(e.target.value as typeof words) }}>
      {[draft.language, draft.extraLanguage].map((l) => <option key={l} value={l}>{t('editor.words.in', { language: LANGUAGE[l] })}</option>)}
    </select>
  )
}

export function MoreMenu({ phone }: { phone?: boolean }) {
  const t = useT(), { future, live, toast } = useApp(), { url } = useStoreAddress(), set = useUi((x) => x.set), [open, setOpen] = useState(false)
  const item = (I: LucideIcon, label: string, run: () => void) => <button role="menuitem" onClick={() => { setOpen(false); run() }}><I size={16} />{label}</button>
  return (
    <span className="morewrap" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}>
      <button className={'btn btn-text btn-icon' + (phone ? ' big' : '')} aria-label={t('editor.more')} title={t('editor.more')} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}><MoreHorizontal size={18} /></button>
      {open && <div className="more-scrim" onMouseDown={() => setOpen(false)} />}
      {open && (
        <div className="more-menu" role="menu">
          {phone && future.length > 0 && item(Redo2, t('core.redo'), redo)}
          {item(History, t('editor.history'), () => set({ history: true }))}
          {live && item(ExternalLink, t('dash.viewStore'), () => window.open(url, '_blank', 'noopener'))}
          {live && item(Link2, t('editor.copyLink'), () => void copyText(url).then((ok) => { if (ok !== false) toast(t('editor.toast.copied')) }))}
          {item(Settings, t('editor.settings'), () => go('settings'))}
          {!phone && item(CircleHelp, t('editor.tips.show'), () => { localStorage.removeItem('editor-tips'); window.dispatchEvent(new Event('editor-tips')) })}
        </div>
      )}
    </span>
  )
}

export function PublishButton({ phone }: { phone?: boolean }) {
  const t = useT(), { never, n } = useWaiting(), set = useUi((s) => s.set), off = !never && !n
  return <span title={off ? t('editor.count.none') : undefined} data-tip="publish"><button className={'btn btn-primary' + (phone ? ' big' : '')} data-publish="" disabled={off} onClick={() => set({ publish: true })}>{n > 0 ? t('editor.publishN', { n }) : t('core.publish')}</button></span>
}

export function TopBar() {
  const t = useT(), { draft, device, setDevice, past, future } = useApp(), page = useUi((s) => s.page)
  return (
    <header className="tb">
      <button className="btn btn-text" aria-label={t('editor.back')} onClick={() => go()}><ArrowLeft size={16} /><span className="tb-hide-s">{t('editor.back')}</span></button>
      <span className="tb-name ellipsis" title={draft.name}>{draft.name}</span>
      <select className="select tb-page" aria-label={t('editor.page')} value={page} onChange={(e) => goPage(e.target.value)}>
        <option value="home">{t('editor.page.home')}</option>{ownPages(draft).map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}<option value="product">{t('editor.page.product')}</option>
      </select>
      <div className="seg" role="group" aria-label={t('editor.device')}>
        <button aria-pressed={device === 'desktop'} aria-label={t('core.desktop')} onClick={() => setDevice('desktop')}><Monitor size={14} /> <span className="tb-hide-s">{t('core.desktop')}</span></button>
        <button aria-pressed={device === 'phone'} aria-label={t('core.phone')} onClick={() => setDevice('phone')}><Smartphone size={14} /> <span className="tb-hide-s">{t('core.phone')}</span></button>
      </div>
      <WordsSwitch />
      <span className="spacer" />
      <button className="btn btn-text btn-icon" aria-label={t('core.undo')} title={t('core.undo')} disabled={!past.length} onClick={undo}><Undo2 size={16} /></button>
      <button className="btn btn-text btn-icon" aria-label={t('core.redo')} title={t('core.redo')} disabled={!future.length} onClick={redo}><Redo2 size={16} /></button>
      <SaveState />
      <MoreMenu />
      <button className="btn btn-secondary" aria-label={t('core.preview')} onClick={() => go('preview')}><Eye size={16} /><span className="tb-hide-s">{t('core.preview')}</span></button>
      <PublishButton />
    </header>
  )
}

// ---------- first-visit tips: one at a time, never on top of a dialog ----------
const TIPS = ['canvas', 'save', 'publish'] as const
const readSeen = (): string[] => { try { return JSON.parse(localStorage.getItem('editor-tips') ?? '[]') } catch { return [] } }
export function Tips() {
  const t = useT(), blocked = useUi((s) => s.publish || s.history || s.gallery || !!s.picker || s.addAt !== null || s.addPage || s.page !== 'home' || !!s.editing), [seen, setSeen] = useState(readSeen), [at, setAt] = useState<{ x: number; y: number }>()
  const tip = TIPS.find((x) => !seen.includes(x))
  useEffect(() => { const again = () => setSeen([]); window.addEventListener('editor-tips', again); return () => window.removeEventListener('editor-tips', again) }, [])
  useEffect(() => {
    if (!tip || blocked) return
    const place = () => {
      const r = document.querySelector(`[data-tip="${tip}"]`)?.getBoundingClientRect()
      if (r) setAt(tip === 'canvas' ? { x: r.left + Math.min(r.width / 2, 300), y: Math.min(r.bottom, innerHeight) - 72 } : { x: tip === 'publish' ? r.right : r.left + r.width / 2, y: r.bottom + 10 })
    }
    place()
    const id = setTimeout(place, 600)
    window.addEventListener('resize', place)
    return () => { clearTimeout(id); window.removeEventListener('resize', place) }
  }, [tip, blocked])
  if (!tip || blocked || !at) return null
  return <button className={'tip tip-' + (tip === 'canvas' ? 'click' : tip)} style={{ left: tip === 'publish' ? at.x : Math.min(at.x, innerWidth - 150), top: at.y }} onClick={() => { const next = [...seen, tip]; try { localStorage.setItem('editor-tips', JSON.stringify(next)) } catch { /* private window */ } setSeen(next) }}><span>{t('editor.tip.' + tip)}</span><X size={12} /></button>
}
