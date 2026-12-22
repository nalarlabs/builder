// Top bar, notices (plan usage, late bill, read-only), first-visit tips, save status.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, CircleHelp, Clock, Eye, History, Link2, Monitor, MoreHorizontal, Redo2, Settings, Smartphone, Undo2, X } from 'lucide-react'
import { useApp, useCheckoutsUsed } from '../state/store'
import { copyText, storeLink, useChangeCount, useDirty, useLiveStatus } from './lib'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { PLAN_LIMITS, PLAN_PRICES } from '../data/sample'
import { useUi } from './ui'

/** Plain save state next to Publish (EDT-03) and what the number means (tap or hover). Reads the same draft-vs-live state as preview and dashboard. */
export function SaveState({ compact }: { compact?: boolean }) {
  const t = useT()
  const draft = useApp((s) => s.draft)
  const status = useLiveStatus()
  const n = useChangeCount()
  const [saving, setSaving] = useState(false)
  const [open, setOpen] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setSaving(true)
    const id = setTimeout(() => setSaving(false), 700)
    return () => clearTimeout(id)
  }, [draft])
  const key = saving ? 'saving' : status === 'live' ? 'live' : 'draft'
  const explain = status === 'live'
    ? t('editor.count.none')
    : status === 'draft' && n === 1 && useApp.getState().changesSincePublish === 0
      ? t('editor.count.undone')
      : t('editor.count.many', { n: Math.max(n, 1) })
  return (
    <span className={'savewrap' + (compact ? ' savewrap-compact' : '')} data-tip="save">
      <button className={'save save-' + key} aria-expanded={open} title={explain} onClick={() => setOpen((o) => !o)}>
        <span className="dot" />
        <span>{t('editor.status.' + key)}</span>
        {n > 0 && !saving && <span className="save-n">{t(n === 1 ? 'editor.count.chip1' : 'editor.count.chip', { n })}</span>}
      </button>
      <span className={'save-pop' + (open ? ' show' : '')} role="status">{explain}</span>
    </span>
  )
}

/** The ⋯ menu: version history, copy store link, settings and language (PUB-01, PUB-07, EDT-04). */
export function MoreMenu({ phone }: { phone?: boolean }) {
  const t = useT()
  const s = useApp()
  const set = useUi((x) => x.set)
  const [open, setOpen] = useState(false)
  const link = storeLink(s.draft.name)
  const item = (I: any, label: string, run: () => void) => (
    <button role="menuitem" onClick={() => { setOpen(false); run() }}><I size={16} />{label}</button>
  )
  return (
    <span className="morewrap">
      <button className={'btn btn-text btn-icon' + (phone ? ' big' : '')} aria-label={t('editor.more')} title={t('editor.more')} aria-expanded={open} onClick={() => setOpen((o) => !o)}><MoreHorizontal size={18} /></button>
      {open && <div className="more-scrim" onMouseDown={() => setOpen(false)} />}
      {open && (
        <div className="more-menu" role="menu">
          {phone && s.future.length > 0 && item(Redo2, t('core.redo'), s.redo)}
          {item(History, t('editor.history'), () => set({ historyOpen: true }))}
          {s.versions.length >= 2 && item(Undo2, t('editor.back.last'), () => set({ restoreIdx: 1 }))}
          {item(Link2, t('editor.copyLink'), () => { copyText(link); s.toast(t('editor.toast.copied')) })}
          {item(Settings, t('editor.settings'), () => navigate('/dashboard/settings'))}
          {phone && item(Eye, t('core.preview'), () => navigate('/preview?device=phone'))}
        </div>
      )}
    </span>
  )
}

export function TopBar({ readOnly }: { readOnly: boolean }) {
  const t = useT()
  const s = useApp()
  const ui = useUi()
  const dirty = useDirty()
  const n = useChangeCount()
  const publishDisabled = readOnly || (!!s.live && !dirty)
  const tip = readOnly ? t('editor.ro.short') : publishDisabled ? t('editor.noChanges') : n > 0 ? t('editor.count.many', { n }) : undefined
  return (
    <header className="tb">
      <button className="btn btn-text" onClick={() => navigate('/dashboard')}><ArrowLeft size={16} /><span className="tb-hide-s">{t('editor.back')}</span></button>
      <span className="tb-name ellipsis" title={s.draft.name}>{s.draft.name}</span>
      <select className="select tb-page" aria-label={t('editor.page')} value={ui.page} onChange={(e) => { s.select({}); ui.set({ page: e.target.value as any, editing: undefined, hover: undefined, priceNote: undefined }) }}>
        <optgroup label={t('editor.pages.yours')}><option value="home">{t('editor.page.home')}</option></optgroup>
        <optgroup label={t('editor.pages.store')}>
          <option value="product">{t('editor.page.product')}</option><option value="cart">{t('editor.page.cart')}</option><option value="checkout">{t('editor.page.checkout')}</option>
        </optgroup>
      </select>
      <div className="seg" role="group" aria-label={t('editor.device')}>
        <button aria-pressed={s.device === 'desktop'} onClick={() => s.setDevice('desktop')}><Monitor size={14} /> {t('core.desktop')}</button>
        <button aria-pressed={s.device === 'phone'} onClick={() => s.setDevice('phone')}><Smartphone size={14} /> {t('core.phone')}</button>
      </div>
      <span className="spacer" />
      <button className="btn btn-text btn-icon" aria-label={t('core.undo')} title={t('core.undo')} disabled={!s.past.length || readOnly} onClick={s.undo}><Undo2 size={16} /></button>
      <button className="btn btn-text btn-icon" aria-label={t('core.redo')} title={t('core.redo')} disabled={!s.future.length || readOnly} onClick={s.redo}><Redo2 size={16} /></button>
      <SaveState />
      <button className="btn btn-text btn-icon" aria-label={t('editor.history')} title={t('editor.history')} onClick={() => ui.set({ historyOpen: true })}><History size={16} /></button>
      <button className="btn btn-text tb-settings" aria-label={t('editor.settings')} title={t('editor.settings')} onClick={() => navigate('/dashboard/settings')}><Settings size={16} /><span className="tb-hide-s">{t('editor.settings.short')}</span></button>
      <button className="btn btn-text btn-icon" aria-label={t('editor.tips.show')} title={t('editor.tips.show')} onClick={() => { localStorage.removeItem('proseller-tips'); ui.set({ tipsTick: ui.tipsTick + 1 }) }}><CircleHelp size={16} /></button>
      <MoreMenu />
      <button className="btn btn-secondary" onClick={() => navigate('/preview')}><Eye size={16} /><span className="tb-hide-s">{t('core.preview')}</span></button>
      <span title={tip} data-tip="publish">
        <button className="btn btn-primary" disabled={publishDisabled} onClick={() => ui.set({ publishOpen: true })}>
          {n > 0 ? t('editor.publishN', { n }) : t('core.publish')}
        </button>
      </span>
    </header>
  )
}

export function Notices({ phone }: { phone?: boolean }) {
  const t = useT()
  const s = useApp()
  const used = useCheckoutsUsed()
  const dismissed = useUi((x) => x.dismissed)
  const set = useUi((x) => x.set)
  const limit = PLAN_LIMITS[s.plan]
  const next = ({ free: 'starter', starter: 'pro', pro: 'growth', growth: null } as const)[s.plan]
  const P = PLAN_PRICES[s.country]
  const cap = next ? money(P[next], s.country) : ''
  const late = s.billingDaysLate
  const out: JSX.Element[] = []
  if (late >= 15 && late <= 30)
    out.push(<div key="ro" className="notice notice-warn" role="status"><Clock size={16} /><span>{t('editor.ro.banner')}</span><button className="btn btn-secondary btn-sm" onClick={() => navigate('/dashboard')}>{t(s.country === 'TH' ? 'editor.ro.payTh' : 'editor.ro.payId')}</button></div>)
  else if (late >= 1 && late <= 14 && !dismissed.late)
    out.push(<div key="due" className="notice notice-warn" role="status"><Clock size={16} /><span>{t('editor.due.banner')}</span><button className="btn btn-secondary btn-sm" onClick={() => navigate('/dashboard')}>{t(s.country === 'TH' ? 'editor.ro.payTh' : 'editor.ro.payId')}</button><button className="x" aria-label={t('core.close')} onClick={() => set({ dismissed: { ...dismissed, late: true } })}><X size={14} /></button></div>)
  const lvl = used >= limit ? '100' : used >= limit * 0.8 ? '80' : ''
  if (lvl && !dismissed['use' + lvl + s.plan])
    out.push(<div key="use" className="notice" role="status"><span>{t('editor.use.' + (next ? 'next' : 'top'), { used, limit, fee: money(P.overage, s.country), cap })}</span><button className="btn btn-text btn-sm" onClick={() => navigate('/dashboard')}>{t('editor.use.see')}</button><button className="x" aria-label={t('core.close')} onClick={() => set({ dismissed: { ...dismissed, ['use' + lvl + s.plan]: true } })}><X size={14} /></button></div>)
  void phone
  return <>{out}</>
}

// ---- first-visit tips, anchored on the canvas and the bar (editor-spec 11) ----
const TIPS = [
  { id: 'click', anchor: 'canvas', place: 'canvas' },
  { id: 'save', anchor: 'save', place: 'below' },
  { id: 'publish', anchor: 'publish', place: 'below' },
] as const

export function Tips() {
  const t = useT()
  const tick = useUi((s) => s.tipsTick)
  const blocked = useUi((s) => s.publishOpen || s.historyOpen || !!s.picker || s.page !== 'home')
  const [, force] = useState(0)
  const [pos, setPos] = useState<Record<string, { x: number; y: number }>>({})
  const seen: Record<string, boolean> = JSON.parse(localStorage.getItem('proseller-tips') ?? '{}')
  useEffect(() => {
    const calc = () => {
      const p: Record<string, { x: number; y: number }> = {}
      for (const tp of TIPS) {
        const el = document.querySelector(`[data-tip="${tp.anchor}"]`) as HTMLElement | null
        if (!el) continue
        const r = el.getBoundingClientRect()
        p[tp.id] = tp.place === 'canvas' ? { x: r.left + Math.min(r.width / 2, 300), y: Math.min(r.bottom, window.innerHeight) - 72 } : { x: tp.id === 'publish' ? r.right : r.left + r.width / 2, y: r.bottom + 10 }
      }
      setPos(p)
    }
    calc()
    window.addEventListener('resize', calc)
    const id = setInterval(calc, 1000)
    return () => { window.removeEventListener('resize', calc); clearInterval(id) }
  }, [tick])
  return (
    <>
      {/* One tip at a time, in order, and never on top of a dialog. */}
      {!blocked && TIPS.filter((tp) => !seen[tp.id] && pos[tp.id]).slice(0, 1).map((tp) => (
        <button key={tp.id} className={'tip tip-' + tp.id} style={{ left: tp.id === 'publish' ? pos[tp.id].x : Math.min(pos[tp.id].x, window.innerWidth - 150), top: pos[tp.id].y }} onClick={() => {
          localStorage.setItem('proseller-tips', JSON.stringify({ ...seen, [tp.id]: true })); force((x) => x + 1)
        }}>
          <span>{t('editor.tip.' + tp.id)}</span><X size={12} />
        </button>
      ))}
    </>
  )
}
