// Publish dialog (editor-spec 10.7) and the version history drawer (10.4).
import { useMemo, useState } from 'react'
import { Check, Copy, Link2, MessageCircle, QrCode, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { dateShort, timeShort } from '../lib/format'
import { Modal } from '../ui/kit'
import { StoreHome } from '../storefront/StoreHome'
import type { StoreDoc } from '../types'
import { useUi } from './ui'
import { copyText, FakeQr, slugify } from './lib'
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
    if (!!o.hidden !== !!s.hidden) bits.push(s.hidden ? t('editor.diff.hid') : t('editor.diff.showed'))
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

export function PhoneThumb({ doc, w = 390, zoom = 0.58, h = 420 }: { doc: StoreDoc; w?: number; zoom?: number; h?: number }) {
  return (
    <div className="pv" style={{ width: w * zoom + 16, height: h }}>
      <div style={{ width: w, zoom, pointerEvents: 'none' }} {...({ inert: '' } as any)}>
        <StoreHome doc={doc} width={w} ctx={{ mode: 'preview', device: 'phone', go: () => {} }} />
      </div>
    </div>
  )
}

export function PublishDialog() {
  const t = useT()
  const open = useUi((s) => s.publishOpen)
  const set = useUi((s) => s.set)
  const s = useApp()
  const [done, setDone] = useState(false)
  const shareOpen = useUi((x) => x.shareOpen)
  const [handle, setHandle] = useState('')
  const slug = slugify(s.draft.name)
  const first = !s.live
  const diff = useMemo(() => diffDocs(s.live, s.draft, t), [s.live, s.draft, t])
  if (!open) return null
  const close = () => { set({ publishOpen: false }); setTimeout(() => setDone(false), 200) }
  const samples = s.products.filter((p) => p.sample).length
  const hasChat = s.draft.sections.some((x) => x.type === 'chat-order-banner' && !x.hidden)
  const needChat = hasChat && !s.chatHandle
  const empty = s.draft.sections.filter((x) => SECTION_EMPTY(x)).length
  const chatName = s.country === 'TH' ? 'LINE' : 'WhatsApp'
  const link = `https://${slug}.proseller.shop`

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
        </div>
        {shareOpen && <div className="qr-pop"><FakeQr seed={slug} /><span className="t-helper">{t('editor.qr.note')}</span><button className="btn btn-text btn-sm" onClick={() => useUi.getState().set({ shareOpen: false })}>{t('core.close')}</button></div>}
      </Modal>
    )
  }

  return (
    <Modal title={t('editor.pub.title')} wide onClose={close}
      footer={<><button className="btn btn-secondary" onClick={close}>{t('core.cancel')}</button><button className="btn btn-primary" onClick={() => { commitEdit(); s.publish(); setDone(true) }}>{t('core.publish')}</button></>}>
      <div className="pub">
        <div className="pub-main">
          <h3 className="t-title">{t('editor.pub.changed')}</h3>
          <div className="t-label" style={{ marginTop: 8, color: 'var(--color-text-warm)' }}>{t('editor.page.home')}</div>
          <ul className="plain">{diff.page.length ? diff.page.map((x, i) => <li key={i}>{x}</li>) : <li>{t('editor.diff.none')}</li>}</ul>
          {diff.style.length > 0 && <><div className="t-label" style={{ color: 'var(--color-text-warm)' }}>{t('editor.tab.style')}</div><ul className="plain">{diff.style.map((x, i) => <li key={i}>{x}</li>)}</ul></>}

          <h3 className="t-title" style={{ marginTop: 16 }}>{t('editor.pub.checks')}</h3>
          <ul className="checks">
            {samples > 0 && <li className="warn">{t('editor.chk.samples', { n: samples })}</li>}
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
            {!samples && !empty && !needChat && <li className="ok">{t('editor.chk.ok')}</li>}
          </ul>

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

export function HistoryDrawer() {
  const t = useT()
  const open = useUi((s) => s.historyOpen)
  const set = useUi((s) => s.set)
  const versions = useApp((s) => s.versions)
  const ui = useApp((s) => s.uiLocale)
  const restore = useApp((s) => s.restoreVersion)
  const toast = useApp((s) => s.toast)
  const live = useApp((s) => s.live)
  if (!open) return null
  return (
    <div className="scrim drawer-scrim" onMouseDown={(e) => e.target === e.currentTarget && set({ historyOpen: false })}>
      <aside className="drawer" role="dialog" aria-label={t('editor.history')}>
        <div className="row between" style={{ padding: '16px 20px' }}>
          <h2 className="t-heading" style={{ fontSize: 18 }}>{t('editor.history')}</h2>
          <button className="btn btn-text btn-icon" aria-label={t('core.close')} onClick={() => set({ historyOpen: false })}><X size={18} /></button>
        </div>
        <p className="t-helper" style={{ padding: '0 20px 12px', margin: 0 }}>{t('editor.history.help')}</p>
        <div className="vlist">
          {versions.length === 0 && <div className="empty-v">{t('editor.history.empty')}</div>}
          {versions.map((v, i) => (
            <div key={v.at} className="vrow">
              <div>
                <b className="t-title">{dateShort(v.at, ui)} · {timeShort(v.at, ui)}</b>
                <div className="t-helper">{i === versions.length - 1 ? t('editor.history.first') : t('editor.history.pub')}{live === v.doc ? ` · ${t('editor.history.live')}` : ''}</div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => { restore(i); set({ historyOpen: false }); toast(t('editor.toast.restored')) }}>{t('editor.history.restore')}</button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
