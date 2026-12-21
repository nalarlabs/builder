// Publish dialog (editor-spec 10.7) and the version history drawer (10.4).
import { useEffect, useMemo, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Copy, History as HistoryIcon, Link2, MessageCircle, QrCode, Undo2, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { dateShort, timeShort } from '../lib/format'
import { Modal } from '../ui/kit'
import { StoreHome } from '../storefront/StoreHome'
import type { StoreDoc } from '../types'
import { useUi } from './ui'
import { copyText, FakeQr, findEmptyFields, relativeTime, sameDoc, slugify, storeLink, useDirty } from './lib'
import { commitEdit, sectionName } from './actions'

type T = ReturnType<typeof useT>

export function diffDocs(live: StoreDoc | null, draft: StoreDoc, t: T): { page: string[]; style: string[] } {
  if (!live) return { page: [t('editor.diff.first')], style: [] }
  const page: string[] = [], style: string[] = []
  const lm = new Map(live.sections.map((s) => [s.id, s]))
  const dm = new Map(draft.sections.map((s) => [s.id, s]))
  for (const s of draft.sections) {
    const o = lm.get(s.id)
    const name = sectionName(s.type)
    if (!o) { page.push(t('editor.diff.added', { name })); continue }
    const bits: string[] = []
    if (JSON.stringify(o.props) !== JSON.stringify(s.props) || JSON.stringify(o.items?.map((i) => i.props)) !== JSON.stringify(s.items?.map((i) => i.props))) {
      if (o.props.image !== s.props.image) bits.push(t('editor.diff.photo'))
      if ((o.items?.length ?? 0) !== (s.items?.length ?? 0)) bits.push(t('editor.diff.itemsCount', { n: s.items?.length ?? 0 }))
      else bits.push(t('editor.diff.text'))
    }
    if (o.variant !== s.variant) bits.push(t('editor.diff.layout'))
    if (o.scheme !== s.scheme) bits.push(t('editor.diff.colours'))
    if (!!o.hidden !== !!s.hidden) bits.push(s.hidden ? t('editor.diff.hid') : s.optional ? t('editor.diff.switchedOn') : t('editor.diff.showed'))
    if (JSON.stringify(o.hiddenOn ?? {}) !== JSON.stringify(s.hiddenOn ?? {})) bits.push(t('editor.diff.devices'))
    if (bits.length) page.push(`${name}: ${bits.join(', ')}`)
  }
  for (const s of live.sections) if (!dm.has(s.id)) page.push(t('editor.diff.removed', { name: sectionName(s.type) }))
  const a = live.sections.filter((s) => dm.has(s.id)).map((s) => s.id).join()
  const b = draft.sections.filter((s) => lm.has(s.id)).map((s) => s.id).join()
  if (a !== b) page.push(t('editor.diff.moved'))
  if (live.themeId !== draft.themeId) style.push(t('editor.diff.template', { name: t('editor.theme.' + draft.themeId) }))
  if (live.corners !== draft.corners) style.push(t('editor.diff.corners'))
  if (live.spacing !== draft.spacing) style.push(t('editor.diff.spacing'))
  if (live.buttons !== draft.buttons) style.push(t('editor.diff.buttons'))
  if (live.name !== draft.name) style.push(t('editor.diff.name'))
  return { page, style }
}

/** A one-line "what changed" for the version list, built from the same diff the dialog shows (PUB-04). */
export function changeSummary(live: StoreDoc | null, draft: StoreDoc, t: T): string {
  if (!live) return t('editor.diff.first')
  const d = diffDocs(live, draft, t)
  const all = [...d.page, ...d.style]
  return all.slice(0, 3).join(', ') + (all.length > 3 ? ` +${all.length - 3}` : '')
}

export interface Placeholder { sectionId: string; itemId?: string; label: string }
/** Empty text fields on visible sections (PUB-06). A warning, never a block: they simply are not shown to buyers. */
export function findPlaceholders(doc: StoreDoc): Placeholder[] {
  const seen = new Set<string>()
  const out: Placeholder[] = []
  for (const e of findEmptyFields(doc)) {
    const key = e.sectionId + '|' + (e.itemId ?? '')
    if (seen.has(key)) continue
    seen.add(key)
    const sec = doc.sections.find((x) => x.id === e.sectionId)!
    out.push({ sectionId: e.sectionId, itemId: e.itemId, label: sectionName(sec.type) })
  }
  return out
}

export function PhoneThumb({ doc, w = 390, zoom = 0.58, h = 420 }: { doc: StoreDoc; w?: number; zoom?: number; h?: number }) {
  return (
    <div className="pv" style={{ width: w * zoom + 16, height: h }}>
      <div style={{ width: w, zoom, pointerEvents: 'none' }} {...({ inert: '' } as any)}>
        <StoreHome doc={doc} width={w} ctx={{ mode: 'preview', device: 'phone', go: () => {}, doc } as any} />
      </div>
    </div>
  )
}

/** Small live-rendered picture of a version, phone-size and scaled down (PUB-04). */
export function VersionThumb({ doc }: { doc: StoreDoc }) {
  return (
    <div className="vthumb" aria-hidden>
      <div style={{ width: 390, zoom: 0.2, pointerEvents: 'none' }} {...({ inert: '' } as any)}>
        <StoreHome doc={doc} width={390} ctx={{ mode: 'preview', device: 'phone', go: () => {}, doc } as any} />
      </div>
    </div>
  )
}

export function PublishDialog() {
  const t = useT()
  const open = useUi((s) => s.publishOpen)
  const set = useUi((s) => s.set)
  const s = useApp()
  const dirty = useDirty()
  const [done, setDone] = useState(false)
  const [nameOpen, setNameOpen] = useState(false)
  const [vname, setVname] = useState('')
  const shareOpen = useUi((x) => x.shareOpen)
  const [handle, setHandle] = useState('')
  const slug = slugify(s.draft.name)
  const first = !s.live
  const diff = useMemo(() => diffDocs(s.live, s.draft, t), [s.live, s.draft, t])
  const ph = useMemo(() => findPlaceholders(s.draft).filter((p, i, all) => all.findIndex((q) => q.sectionId === p.sectionId) === i), [s.draft]) // one line per section
  // a bottom sheet never stays open behind the publish dialog
  useEffect(() => { if (open) useUi.getState().set({ sheet: 'closed', sheetPanel: undefined, priceNote: undefined }) }, [open])
  if (!open) return null
  const close = () => { setDone(false); setNameOpen(false); setVname(''); set({ publishOpen: false, shareOpen: false }) }
  const samples = s.products.filter((p) => p.sample)
  const hasChat = s.draft.sections.some((x) => x.type === 'chat-order-banner' && !x.hidden)
  const needChat = hasChat && !s.chatHandle
  const empty = s.draft.sections.filter((x) => !x.hidden && SECTION_EMPTY(x)).length
  const chatName = s.country === 'TH' ? 'LINE' : 'WhatsApp'
  const link = storeLink(s.draft.name)
  const review = (p: Placeholder) => {
    close()
    s.select({ sectionId: p.sectionId, itemId: p.itemId })
    set({ page: 'home', sheet: 'peek', sheetPanel: undefined })
    useUi.getState().requestScroll(p.sectionId)
  }

  if (done) {
    return (
      <Modal title={t('editor.pub.doneTitle')} onClose={close}>
        <div className="celebrate">
          <div className="burst" aria-hidden>{Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ ['--a' as any]: `${i * 25.7}deg`, ['--c' as any]: ['#ffb110', '#f64932', '#62aef0', '#1a7f4b'][i % 4], animationDelay: `${i * 12}ms` }} />)}</div>
          <div className="check"><Check size={32} strokeWidth={3} /></div>
          <h3 className="t-heading" style={{ fontSize: 20 }}>{t('editor.pub.live')}</h3>
          <div className="linkbox"><Link2 size={14} /><span>{link}</span></div>
          <div className="share">
            <button className="btn btn-secondary" onClick={() => { copyText(link); s.toast(t('editor.toast.copied')) }}><Copy size={14} />{t('editor.share.copy')}</button>
            <button className="btn btn-secondary" onClick={() => s.toast(t('editor.share.sent', { app: chatName }))}><MessageCircle size={14} />{chatName}</button>
            <button className="btn btn-secondary" onClick={() => useUi.getState().set({ shareOpen: true })}><QrCode size={14} />QR</button>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => { close(); navigate('/shop') }}>{t('editor.pub.open')}</button>
          {s.versions.length >= 2 && <button className="btn btn-text" onClick={() => { close(); set({ restoreIdx: 1 }) }}><Undo2 size={14} />{t('editor.back.last')}</button>}
          <button className="btn btn-text" onClick={close}>{t('core.close')}</button>
        </div>
        {shareOpen && <div className="qr-pop"><FakeQr seed={slug} /><span className="t-helper">{t('editor.qr.note')}</span><button className="btn btn-text btn-sm" onClick={() => useUi.getState().set({ shareOpen: false })}>{t('core.close')}</button></div>}
      </Modal>
    )
  }

  const nothing = !!s.live && !dirty
  return (
    <Modal title={t('editor.pub.title')} wide onClose={close}
      footer={<><button className="btn btn-secondary" onClick={close}>{t('core.cancel')}</button><button className="btn btn-primary" disabled={nothing} onClick={() => { commitEdit(); s.publish({ summary: changeSummary(s.live, s.draft, t), name: vname.trim() || undefined }); setDone(true) }}>{t('core.publish')}</button></>}>
      <div className="pub">
        <div className="pub-main">
          {s.live && dirty && s.changesSincePublish === 0 && <p className="t-helper" style={{ margin: '0 0 8px' }}>{t('editor.count.undone')}</p>}
          <h3 className="t-title">{t('editor.pub.changed')}</h3>
          <div className="t-label" style={{ marginTop: 8, color: 'var(--color-text-warm)' }}>{t('editor.page.home')}</div>
          <ul className="plain">{diff.page.length ? diff.page.map((x, i) => <li key={i}>{x}</li>) : <li>{t('editor.diff.none')}</li>}</ul>
          {diff.style.length > 0 && <><div className="t-label" style={{ color: 'var(--color-text-warm)' }}>{t('editor.tab.style')}</div><ul className="plain">{diff.style.map((x, i) => <li key={i}>{x}</li>)}</ul></>}

          <h3 className="t-title" style={{ marginTop: 16 }}>{t('editor.pub.checks')}</h3>
          <ul className="checks">
            {samples.length > 0 && (
              <li className="warn block">
                <div>{t('editor.chk.samples', { n: samples.length })} {samples.slice(0, 3).map((p) => p.name).join(', ')}</div>
                <button className="btn btn-secondary btn-sm" style={{ marginTop: 6 }} onClick={() => { close(); navigate('/dashboard/products') }}>{t('editor.chk.reviewSamples')}</button>
              </li>
            )}
            {ph.length > 0 && (
              <li className="warn block">
                <div>{t('editor.chk.placeholders', { n: ph.length })}</div>
                <ul className="ph-list">{ph.slice(0, 4).map((p, i) => <li key={i} className="row between" style={{ gap: 8 }}><span>{p.label}</span><button className="btn btn-text btn-sm" onClick={() => review(p)}>{t('editor.chk.review')}</button></li>)}{ph.length > 4 && <li>+{ph.length - 4}</li>}</ul>
              </li>
            )}
            {empty > 0 && <li className="warn">{t('editor.chk.empty', { n: empty })}</li>}
            {needChat && (
              <li className="warn block">
                <div>{t('editor.chk.chat', { app: chatName })}</div>
                <div className="row" style={{ marginTop: 6 }}>
                  <input className="input" value={handle} placeholder={s.country === 'TH' ? '@yourshop' : '+62 812 …'} onChange={(e) => setHandle(e.target.value)} aria-label={t(s.country === 'TH' ? 'editor.chk.addLine' : 'editor.chk.addWa')} />
                  <button className="btn btn-secondary" disabled={!handle.trim()} onClick={() => { s.setChatHandle(handle.trim()) }}>{t('core.save')}</button>
                </div>
                <span className="t-helper">{t(s.country === 'TH' ? 'editor.chk.addLine' : 'editor.chk.addWa')}</span>
              </li>
            )}
            {!samples.length && !ph.length && !empty && !needChat && <li className="ok">{t('editor.chk.ok')}</li>}
          </ul>

          <div className="pub-name">
            <button className="more-btn" aria-expanded={nameOpen} onClick={() => setNameOpen((o) => !o)}>{nameOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}{t('editor.ver.nameIt')}</button>
            {nameOpen && <input className="input" value={vname} maxLength={40} placeholder={t('editor.ver.namePh')} aria-label={t('editor.ver.nameIt')} onChange={(e) => setVname(e.target.value)} />}
          </div>

          <div className="pub-links">
            <button className="btn btn-text btn-sm" onClick={() => { close(); set({ historyOpen: true }) }}><HistoryIcon size={14} />{t('editor.history')}</button>
            {s.versions.length >= 2 && <button className="btn btn-text btn-sm" onClick={() => { close(); set({ restoreIdx: 1 }) }}><Undo2 size={14} />{t('editor.back.last')}</button>}
          </div>

          {first && (
            <div className="firstpub">
              <h3 className="t-title">{t('editor.pub.address')}</h3>
              <div className="linkbox"><Link2 size={14} /><span>{slug}.proseller.shop</span></div>
              <button className="btn btn-text btn-sm" style={{ paddingLeft: 0 }} onClick={() => s.toast(t('editor.pub.domainNote'))}>{t('editor.pub.domain')} <span className="badge badge-neutral">Starter</span></button>
            </div>
          )}
        </div>
        <div className="pub-side">
          <div className="t-helper" style={{ marginBottom: 6 }}>{t('editor.pub.phone')}</div>
          <PhoneThumb doc={s.draft} />
        </div>
      </div>
    </Modal>
  )
}

function SECTION_EMPTY(x: StoreDoc['sections'][number]) {
  return ['faq', 'testimonials', 'gallery', 'collection-list', 'trust-strip'].includes(x.type) && !(x.items?.length)
}

/** Version history (PUB-01..04): laptop drawer, full-screen sheet on a phone. */
export function HistoryDrawer() {
  const t = useT()
  const open = useUi((s) => s.historyOpen)
  const set = useUi((s) => s.set)
  const versions = useApp((s) => s.versions)
  const locale = useApp((s) => s.uiLocale)
  const live = useApp((s) => s.live)
  if (!open) return null
  const liveIdx = versions.findIndex((v) => sameDoc(v.doc, live))
  const close = () => set({ historyOpen: false })
  return (
    <div className="scrim drawer-scrim" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <aside className="drawer" role="dialog" aria-label={t('editor.history')}>
        <KeyClose onClose={close} />
        <div className="row between" style={{ padding: '16px 20px' }}>
          <h2 className="t-heading" style={{ fontSize: 18 }}>{t('editor.history')}</h2>
          <button className="btn btn-text btn-icon big" aria-label={t('core.close')} onClick={close}><X size={18} /></button>
        </div>
        <p className="t-helper" style={{ padding: '0 20px 12px', margin: 0 }}>{t('editor.history.help')}</p>
        <div className="vlist">
          {versions.length === 0 && <div className="empty-v">{t('editor.history.empty')}</div>}
          {versions.map((v, i) => {
            const isLive = i === liveIdx
            const summary = v.summary === 'restore' ? t('editor.ver.restored') : v.summary || (i === versions.length - 1 ? t('editor.diff.first') : '')
            return (
              <div key={v.at} className={'vcard' + (isLive ? ' live' : '')}>
                {i < 10 ? <VersionThumb doc={v.doc} /> : <div className="vthumb none" aria-hidden />}
                <div className="vbody">
                  <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                    <b className="t-title">{v.name || (i === versions.length - 1 ? t('editor.history.first') : t('editor.history.pub'))}</b>
                    {isLive && <span className="badge badge-info">{t('editor.history.live')}</span>}
                  </div>
                  <div className="t-helper">{t('editor.ver.published', { when: relativeTime(v.at, locale, t('editor.ver.justNow')) })}</div>
                  <div className="t-helper">{dateShort(v.at, locale)} · {timeShort(v.at, locale)} · {t('editor.ver.by')} {v.by === 'owner' ? t('editor.ver.you') : v.by}</div>
                  {summary && <div className="vsum">{summary}</div>}
                  <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }} onClick={() => set({ restoreIdx: i })}>{t('editor.history.restore')}</button>
                </div>
              </div>
            )
          })}
        </div>
      </aside>
    </div>
  )
}

function KeyClose({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return null
}

/** PUB-02 / PUB-03: preview of a version and one confirm. "Restore and publish" is one step. */
export function RestoreDialog() {
  const t = useT()
  const idx = useUi((s) => s.restoreIdx)
  const set = useUi((s) => s.set)
  const s = useApp()
  const locale = useApp((x) => x.uiLocale)
  useEffect(() => { if (idx !== undefined) useUi.getState().set({ sheet: 'closed', sheetPanel: undefined, priceNote: undefined }) }, [idx])
  if (idx === undefined) return null
  const v = s.versions[idx]
  if (!v) return null
  const isLive = sameDoc(v.doc, s.live)
  const summary = v.summary === 'restore' ? t('editor.ver.restored') : v.summary || (idx === s.versions.length - 1 ? t('editor.diff.first') : '')
  const close = () => set({ restoreIdx: undefined })
  const go = () => {
    if (idx === 1) s.backToLastVersion(); else s.restoreAndPublish(idx)
    set({ restoreIdx: undefined, historyOpen: false, publishOpen: false })
    s.toast(t('editor.toast.restoredLive'))
  }
  return (
    <Modal title={isLive ? t('editor.restore.title') : t('editor.restore.confirmTitle')} onClose={close}
      footer={<><button className="btn btn-secondary" onClick={close}>{t(isLive ? 'core.close' : 'core.cancel')}</button>{!isLive && <button className="btn btn-primary" onClick={go}>{t('editor.restore.go')}</button>}</>}>
      <div className="restore">
        <div className="col" style={{ gap: 4, alignItems: 'center' }}>
          <PhoneThumb doc={v.doc} zoom={0.5} h={340} />
          <div className="t-helper" style={{ textAlign: 'center' }}>{dateShort(v.at, locale)} · {timeShort(v.at, locale)}</div>
          {summary && <div className="vsum" style={{ textAlign: 'center', fontSize: 13 }}>{summary}</div>}
        </div>
        <div className="col" style={{ gap: 8 }}>
          {v.name && <b className="t-title">{v.name}</b>}
          <p style={{ margin: 0 }}>{isLive ? t('editor.restore.isLive') : t('editor.restore.body')}</p>
          {!isLive && <p className="t-helper" style={{ margin: 0 }}>{t('editor.restore.keep')}</p>}
        </div>
      </div>
    </Modal>
  )
}
