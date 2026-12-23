'use client'
// Version history: the last 10 publishes, each with a picture, and one-step "Restore and publish".
import { useCallback, useEffect, useRef, useState } from 'react'
import type { PublicStore } from '@store/schema'
import { ApiError, call, errorKey } from '@/lib/api'
import { dateShort, relativeTime, timeShort } from '@/lib/format'
import { useT, useUiLocale } from '@/lib/words'
import type { VersionInfo } from '@/server/stores'
import { useApp, type Live } from '@/state/app'
import { saveNow } from '@/state/save'
import { Modal } from '@/ui/kit'
import { Frame, useNarrow } from '@/view/Frame'
import { StoreView } from '@/view/StoreView'
import { summaryText } from './summary'
import './publish.css'

const SHOWN = 10
const api = (path = '') => `/api/stores/${useApp.getState().store.id}/versions${path}`

export function useVersions() {
  const [list, setList] = useState<VersionInfo[]>()
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setError('')
    try { setList((await call<{ versions: VersionInfo[] }>('GET', api())).versions) } catch (e) { setError(errorKey(e)) }
  }, [])
  useEffect(() => { void load() }, [load])
  const rename = async (number: number, name: string) => {
    await call('PATCH', api(`/${number}`), { name })
    setList((l) => l?.map((v) => (v.number === number ? { ...v, name: name || null } : v)))
  }
  return { list, error, load, rename }
}

// a published version never changes, so its picture is loaded once
const snapshots = new Map<string, Promise<PublicStore>>()
function useSnapshot(number: number, wanted: boolean) {
  const [store, setStore] = useState<PublicStore>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!wanted) return
    const key = api(`/${number}`)
    if (!snapshots.has(key)) snapshots.set(key, call<{ snapshot: PublicStore }>('GET', key).then((r) => r.snapshot))
    let on = true
    snapshots.get(key)!.then((s) => on && setStore(s), () => { snapshots.delete(key); if (on) setFailed(true) })
    return () => { on = false }
  }, [number, wanted])
  return { store, failed }
}

function useSeen() {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '200px' })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return { ref, seen }
}

/** A version drawn from what was published: laptop picture on a laptop, phone picture on a phone. */
function VersionPicture({ number, big }: { number: number; big?: boolean }) {
  const t = useT(), narrow = useNarrow()
  const { ref, seen } = useSeen()
  const { store, failed } = useSnapshot(number, seen)
  return (
    <div ref={ref} className={`vpic ${narrow ? 'phone' : 'desktop'}${big ? ' big' : ''}`}>
      {store ? <Frame device={narrow ? 'phone' : 'desktop'}><StoreView store={store} /></Frame> : failed && big && <p className="t-helper" role="alert">{t('pub.loadFail')}</p>}
    </div>
  )
}

/** Puts what the server answered on the screen. The design that was there goes into Undo. */
function take(live: Live, draft: { doc: ReturnType<typeof useApp.getState>['draft']; revision: number }) {
  useApp.setState((s) => ({ live, draft: draft.doc, saved: draft.doc, base: draft.revision, past: [...s.past, s.draft].slice(-100), future: [], selection: {}, words: draft.doc.language, save: 'saved', store: { ...s.store, publishedOnce: true } }))
}

const useWhen = () => {
  const l = useUiLocale()
  return (iso: string) => `${dateShort(iso, l)} · ${timeShort(iso, l)}`
}

/** A big look at one version and, unless it is the live one, the question before putting it back. */
export function RestoreConfirm({ version: v, onClose, onDone }: { version: VersionInfo; onClose: () => void; onDone: () => void }) {
  const t = useT(), when = useWhen(), toast = useApp((s) => s.toast)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const restore = async () => {
    setBusy(true); setError('')
    try {
      if (!(await saveNow())) {
        const { save } = useApp.getState()
        if (save === 'conflict' || save === 'signedout') return onDone() // StoreApp asks its own question
        throw new ApiError(0, 'offline')
      }
      const r = await call<{ live: Live; draft: Parameters<typeof take>[1] }>('POST', api(`/${v.number}/restore`), { base: useApp.getState().base })
      take(r.live, r.draft)
      toast(t('pub.restore.done'))
      onDone()
    } catch (e) {
      if (e instanceof ApiError && e.code === 'newer_draft') { useApp.setState({ save: 'conflict' }); return onDone() }
      setError(errorKey(e)); setBusy(false)
    }
  }
  return (
    <Modal title={t(v.live ? 'pub.restore.liveTitle' : 'pub.restore.title')} onClose={busy ? undefined : onClose}
      footer={<>
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={onClose}>{t(v.live ? 'core.close' : 'core.cancel')}</button>
        {!v.live && <button type="button" className="btn btn-primary" disabled={busy} onClick={restore}>{t(busy ? 'pub.restore.busy' : 'pub.restore.go')}</button>}
      </>}>
      <div className="restore">
        <VersionPicture number={v.number} big />
        <p className="t-helper">{when(v.publishedAt)}</p>
        {v.name && <b className="t-title">{v.name}</b>}
        {v.live ? <p>{t('pub.restore.isLive')}</p> : <ul><li>{t('pub.restore.buyers')}</li><li>{t('pub.restore.products')}</li><li>{t('pub.restore.keep')}</li></ul>}
        {error && <p className="err" role="alert">{t(error)}</p>}
      </div>
    </Modal>
  )
}

function VersionCard({ v, onChoose, onRename }: { v: VersionInfo; onChoose: () => void; onRename: (name: string) => Promise<void> }) {
  const t = useT(), locale = useUiLocale(), when = useWhen(), toast = useApp((s) => s.toast)
  const save = async (input: HTMLInputElement) => {
    const name = input.value.trim()
    if (name === (v.name ?? '')) return
    try { await onRename(name); toast(t('pub.name.saved')) } catch (e) { toast(t(errorKey(e))) }
  }
  return (
    <li className={v.live ? 'vcard live' : 'vcard'}>
      <div className="vopen">
        <VersionPicture number={v.number} />
        <button type="button" aria-label={`${t('pub.view')} ${when(v.publishedAt)}`} onClick={onChoose} />
      </div>
      <div className="vbody">
        <div className="row">
          <b className="t-title">{t(v.number === 1 ? 'pub.history.first' : 'pub.history.pub')}</b>
          {v.live && <span className="badge badge-info">{t('pub.history.live')}</span>}
        </div>
        <div className="t-helper">{relativeTime(v.publishedAt, locale, t('pub.justNow'))} · {when(v.publishedAt)}</div>
        <div className="vsum">{summaryText(v.summary, t)}</div>
        <input className="input" key={v.name} defaultValue={v.name ?? ''} maxLength={60} placeholder={t('pub.name.ph')} aria-label={t('pub.name.label')}
          onBlur={(e) => save(e.currentTarget)} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
        <button type="button" className="btn btn-secondary btn-sm" onClick={onChoose}>{t(v.live ? 'pub.view' : 'pub.restore.go')}</button>
      </div>
    </li>
  )
}

/** A drawer on a laptop, the whole screen on a phone. */
export function History({ onClose, onRestored = onClose }: { onClose: () => void; onRestored?: () => void }) {
  const t = useT()
  const { list, error, load, rename } = useVersions()
  const [chosen, setChosen] = useState<VersionInfo>()
  return (
    <>
      <Modal title={t('pub.history')} onClose={onClose}>
        <div className="hist">
          <p className="t-helper">{t('pub.history.help')}</p>
          {error ? (
            <div role="alert"><p>{t(error)}</p><button type="button" className="btn btn-secondary" onClick={load}>{t('core.retry')}</button></div>
          ) : !list ? <p className="t-warm" role="status">{t('pub.loading')}</p> : !list.length ? <p className="t-warm">{t('pub.history.empty')}</p> : (
            <ul>{list.slice(0, SHOWN).map((v) => <VersionCard key={v.number} v={v} onChoose={() => setChosen(v)} onRename={(name) => rename(v.number, name)} />)}</ul>
          )}
        </div>
      </Modal>
      {chosen && <RestoreConfirm version={chosen} onClose={() => setChosen(undefined)} onDone={onRestored} />}
    </>
  )
}
