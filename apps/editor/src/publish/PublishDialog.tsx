'use client'
// Publish: save, show what changes and a few quick checks, then put it live.
import { useEffect, useRef, useState } from 'react'
import { Check, Copy, History as HistoryIcon, Link2, Undo2 } from 'lucide-react'
import { allSections, ownPages } from '@store/schema'
import { ApiError, call, errorKey } from '@/lib/api'
import { copyText } from '@/lib/format'
import { go } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useApp, type Live, type Selection } from '@/state/app'
import { useChanges } from '@/state/changes'
import { saveNow } from '@/state/save'
import { useStoreAddress } from '@/state/StoreApp'
import { Modal } from '@/ui/kit'
import { Frame, useNarrow } from '@/view/Frame'
import { StoreView } from '@/view/StoreView'
import { History, RestoreConfirm, useVersions } from './History'
import { lineWords, previousVersion, quickChecks } from './summary'
import './publish.css'

type Stage = 'saving' | 'review' | 'publishing' | 'done' | 'failed'

export function PublishDialog({ onClose, onEdit }: { onClose: () => void; /** Leads to a place in the design; with `pageId` to a whole page. */ onEdit: (at: Selection, pageId?: string) => void }) {
  const t = useT(), narrow = useNarrow()
  const { never, lines, now } = useChanges()
  const draft = useApp((s) => s.draft), products = useApp((s) => s.products), store = useApp((s) => s.store), toast = useApp((s) => s.toast)
  const address = useStoreAddress()
  const [stage, setStage] = useState<Stage>('saving')
  const [problem, setProblem] = useState({ key: '', saving: false })
  const [name, setName] = useState('')
  const [history, setHistory] = useState(false)
  const [back, setBack] = useState(false)
  const busy = useRef(false), box = useRef<HTMLDivElement>(null)
  const versions = useVersions()
  const previous = previousVersion(versions.list ?? [])
  const checks = quickChecks({ draft, products, chatHandle: store.chatHandle })

  // the button that had the keyboard may be gone: keep it inside the dialog, so Escape still works
  useEffect(() => { if (document.activeElement === document.body) box.current?.closest<HTMLElement>('.modal')?.focus() }, [stage])

  const fail = (key: string, saving = false) => { setProblem({ key, saving }); setStage('failed') }
  const notSaved = () => {
    const { save } = useApp.getState()
    if (save === 'conflict' || save === 'signedout') return onClose() // StoreApp asks its own question
    fail(save === 'error' ? 'err.invalid' : 'err.offline', true)
  }
  const prepare = async () => {
    setStage('saving')
    if (await saveNow()) setStage('review'); else notSaved()
  }
  useEffect(() => { void prepare() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const publish = async () => {
    if (busy.current) return
    busy.current = true
    setStage('publishing')
    try {
      if (!(await saveNow())) return notSaved()
      const { base } = useApp.getState()
      const { live } = await call<{ live: Live }>('POST', `/api/stores/${store.id}/publish`, { base, summary: lines.slice(0, 20) })
      useApp.setState((s) => ({ live, store: { ...s.store, publishedOnce: true } }))
      if (name.trim()) await versions.rename(live.number, name.trim()).catch(() => toast(t('pub.name.failed')))
      setStage('done')
      void versions.load()
    } catch (e) {
      if (e instanceof ApiError && e.code === 'newer_draft') { useApp.setState({ save: 'conflict' }); return onClose() }
      fail(errorKey(e))
    } finally { busy.current = false }
  }

  const copy = async () => toast(t((await copyText(address.url)) ? 'pub.copied' : 'pub.copyFail'))
  const addressBox = <div className="linkbox"><Link2 size={14} /><span>{address.host}</span></div>
  const backButton = narrow && previous && <button type="button" className="btn btn-text" onClick={() => setBack(true)}><Undo2 size={14} />{t('pub.back')}</button>
  const confirm = back && previous && <RestoreConfirm version={previous} onClose={() => setBack(false)} onDone={onClose} />

  if (history) return <History onClose={() => setHistory(false)} onRestored={onClose} />

  if (stage === 'done') {
    return (
      <>
        <Modal title={t('pub.done.title')} onClose={onClose}>
          <div ref={box} className="pub done">
            <div className="burst" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ rotate: `${i * 25.7}deg`, background: ['#ffb110', '#f64932', '#62aef0', '#1a7f4b'][i % 4], animationDelay: `${i * 12}ms` }} />)}</div>
            <div className="check"><Check size={32} strokeWidth={3} /></div>
            <h3 className="t-heading" role="status">{t('pub.done.h')}</h3>
            {addressBox}
            <a className="btn btn-primary btn-lg" href={address.url} target="_blank" rel="noopener">{t('pub.open')}</a>
            <button type="button" className="btn btn-secondary" onClick={copy}><Copy size={14} />{t('pub.copy')}</button>
            {backButton}
            <button type="button" className="btn btn-text" onClick={onClose}>{t('core.close')}</button>
          </div>
        </Modal>
        {confirm}
      </>
    )
  }

  const waiting = stage === 'saving' || stage === 'publishing'
  const nothing = !never && !lines.length
  const chat = store.country === 'TH' ? 'LINE' : 'WhatsApp'
  return (
    <>
      <Modal title={t('pub.title')} wide onClose={stage === 'publishing' ? undefined : onClose}
        footer={<>
          <button type="button" className="btn btn-secondary" disabled={stage === 'publishing'} onClick={onClose}>{t('core.cancel')}</button>
          {stage === 'failed'
            ? <button type="button" className="btn btn-primary" onClick={problem.saving ? prepare : publish}>{t('core.retry')}</button>
            : <button type="button" className="btn btn-primary" disabled={waiting || nothing} onClick={publish}>{t(stage === 'publishing' ? 'pub.publishing' : 'core.publish')}</button>}
        </>}>
        <div ref={box} className="pub">
          {stage === 'saving' ? <p className="t-warm" role="status">{t('pub.saving')}</p> : (
            <>
              <div className="pub-main">
                {stage === 'failed' && <div className="pub-failed" role="alert"><b>{t('pub.failed')}</b><p>{t(problem.key)}</p></div>}
                <h3 className="t-title">{t('pub.changed')}</h3>
                {nothing ? <p>{t('pub.nothing')}</p> : <ul className="pub-lines">{[...new Set(lines.map((l) => lineWords(l, t)))].map((x) => <li key={x}>{x}</li>)}</ul>}

                <h3 className="t-title">{t('pub.checks')}</h3>
                <ul className="checks">
                  {checks.empty.length > 0 && (
                    <li className="warn">
                      {t('pub.chk.empty', { n: checks.empty.length })}
                      <ul className="pub-empty">
                        {checks.empty.slice(0, 4).map((e) => {
                          const on = ownPages(draft).find((p) => p.sections.some((s) => s.id === e.sectionId)), type = t(`editor.sec.${allSections(draft).find((s) => s.id === e.sectionId)!.type}`), section = on ? `${on.title}: ${type}` : type
                          return (
                            <li key={e.sectionId}><span>{section}</span>
                              <button type="button" className="btn btn-text btn-sm" aria-label={`${t('pub.chk.write')}: ${section}`} onClick={() => { onClose(); onEdit({ sectionId: e.sectionId, itemId: e.itemId, field: e.field }) }}>{t('pub.chk.write')}</button>
                            </li>
                          )
                        })}
                        {checks.empty.length > 4 && <li>+{checks.empty.length - 4}</li>}
                      </ul>
                    </li>
                  )}
                  {checks.emptyPages.map((p) => (
                    <li key={p.id} className="warn">{t('pub.chk.page', { name: p.title })}<button type="button" className="btn btn-text btn-sm" onClick={() => { onClose(); onEdit({}, p.id) }}>{t('pub.chk.openPage')}</button></li>
                  ))}
                  {checks.bare && <li className="warn">{t('pub.chk.bare')}</li>}
                  {checks.unseen.map((s) => (
                    <li key={s.id} className="warn">{t('pub.chk.unseen', { name: t(`editor.sec.${s.type}`) })}<button type="button" className="btn btn-text btn-sm" onClick={() => { onClose(); onEdit({ sectionId: s.id, itemId: s.items?.[0]?.id, field: 'image' }) }}>{t('pub.chk.addPhoto')}</button></li>
                  ))}
                  {checks.noProducts && (
                    <li className="warn">{t('pub.chk.products')}<button type="button" className="btn btn-secondary btn-sm" onClick={() => { onClose(); go('products') }}>{t('pub.chk.addProducts')}</button></li>
                  )}
                  {checks.noChat && <AddChat app={chat} />}
                  {!checks.empty.length && !checks.emptyPages.length && !checks.bare && !checks.unseen.length && !checks.noProducts && !checks.noChat && <li className="ok">{t('pub.chk.ok')}</li>}
                </ul>

                <h3 className="t-title">{t('pub.address')}</h3>
                {addressBox}
                <label className="field">
                  <span className="t-label">{t('pub.name.optional')}</span>
                  <input className="input" value={name} maxLength={60} placeholder={t('pub.name.ph')} disabled={waiting} onChange={(e) => setName(e.target.value)} />
                </label>
                {!never && (
                  <div className="pub-links">
                    <button type="button" className="btn btn-text btn-sm" disabled={waiting} onClick={() => setHistory(true)}><HistoryIcon size={14} />{t('pub.history')}</button>
                    {backButton}
                  </div>
                )}
              </div>
              <div className="pub-side">
                <div className="t-helper">{t('pub.phone')}</div>
                <div className="pub-phone"><Frame device="phone"><StoreView store={now} /></Frame></div>
              </div>
            </>
          )}
        </div>
      </Modal>
      {confirm}
    </>
  )
}

function AddChat({ app }: { app: 'LINE' | 'WhatsApp' }) {
  const t = useT()
  const change = useApp((s) => s.changeStore)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true); setError('')
    try { await change({ chatHandle: value.trim() }) } catch (x) { setError(errorKey(x)); setBusy(false) }
  }
  const label = t(app === 'LINE' ? 'pub.chk.line' : 'pub.chk.wa')
  return (
    <li className="warn">
      {t('pub.chk.chat', { app })}
      <form className="row" onSubmit={save}>
        <input className="input" value={value} aria-label={label} placeholder={app === 'LINE' ? '@yourshop' : '0812 3456 7890'} onChange={(e) => setValue(e.target.value)} />
        <button type="submit" className="btn btn-secondary" disabled={busy || !value.trim()}>{t('core.save')}</button>
      </form>
      <span className="t-helper">{label}</span>
      {error && <p className="err" role="alert">{t(error)}</p>}
    </li>
  )
}
