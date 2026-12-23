'use client'
// Store name, chat contact, address, languages, search text, and the seller's own account.
import { useEffect, useState, type FormEvent } from 'react'
import { cleanText, isSlug, normalizeHandle, type Locale } from '@store/schema'
import { call, errorKey } from '@/lib/api'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { saveNow } from '@/state/save'
import { useStoreAddress } from '@/state/StoreApp'
import { Field, UiLanguageSelect } from '@/ui/kit'
import { useLeaveGuard } from './leave'
import { setLanguages, storeLanguages } from './logic'
import { PageHead, Shell } from './Shell'

export function SettingsScreen() {
  const t = useT()
  return (
    <Shell at="settings">
      <PageHead title={t('dash.nav.settings')} />
      <div className="d-settings">
        <StoreName />
        <Chat />
        <Address />
        <Languages />
        <Search />
        <Account />
      </div>
    </Shell>
  )
}

/** Name, languages and search text are part of the design: they save by themselves, like in the editor. */
function AutoSaved() {
  const t = useT(), save = useApp((s) => s.save), live = useApp((s) => !!s.live)
  const key = save === 'saved' ? (live ? 'dash.auto.savedLive' : 'dash.auto.saved') : save === 'saving' ? 'dash.saving' : save === 'offline' ? 'dash.auto.offline' : 'err.server'
  return <p className="t-helper d-p" role="status">{t(key)}</p>
}
const keep = { undoable: false }

function StoreName() {
  const t = useT(), name = useApp((s) => s.draft.name), update = useApp((s) => s.updateDraft)
  const [typed, setTyped] = useState(name)
  useEffect(() => { setTyped((x) => (x.trim() ? name : x)) }, [name])
  const empty = !typed.trim()
  return (
    <section className="d-card pad d-stack">
      <Field label={t('dash.store.name')} error={empty ? t('dash.store.errName') : undefined}>
        <input className={`input ${empty ? 'error' : ''}`} value={typed} maxLength={60} aria-invalid={empty || undefined}
          onChange={(e) => { const v = cleanText(e.target.value); setTyped(v); if (v.trim()) update((d) => { d.name = v }, keep) }} />
      </Field>
      <AutoSaved />
    </section>
  )
}

function Chat() {
  const t = useT()
  const { country, store, live, changeStore, toast } = useApp()
  const th = country === 'TH'
  const [typed, setTyped] = useState(store.chatHandle)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState('')
  const value = typed.trim(), clean = value ? normalizeHandle(country, value) : ''
  const dirty = clean !== store.chatHandle
  const { question } = useLeaveGuard(dirty)
  useEffect(() => { setTyped(store.chatHandle) }, [store.chatHandle])
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (clean === null) return setFailed(th ? 'dash.store.badLine' : 'dash.store.badWa')
    setBusy(true); setFailed('')
    try { await changeStore({ chatHandle: clean }); setTyped(clean); toast(t(live ? 'dash.savedLive' : 'dash.saved')) } catch (x) { setFailed(errorKey(x)) } finally { setBusy(false) }
  }
  return (
    <>
      <form className="d-card pad d-stack" onSubmit={submit}>
        <Field label={t(th ? 'dash.store.line' : 'dash.store.wa')} help={t(th ? 'dash.store.lineHelp' : 'dash.store.waHelp')} error={failed ? t(failed) : undefined}>
          <input className={`input ${failed ? 'error' : ''}`} value={typed} maxLength={60} inputMode={th ? 'text' : 'tel'} autoCapitalize="none" autoCorrect="off" spellCheck={false}
            placeholder={th ? '@yourshop' : '0812 3456 7890'} onChange={(e) => { setTyped(e.target.value); setFailed('') }} />
        </Field>
        {!th && dirty && clean && <p className="d-sub d-p">{t('dash.store.savedAs', { v: clean })}</p>}
        <div><button className="btn btn-primary" disabled={!dirty || busy}>{t(busy ? 'dash.saving' : 'core.save')}</button></div>
      </form>
      {question}
    </>
  )
}

type Check = 'checking' | 'ok' | 'bad' | 'taken' | 'unknown'
function Address() {
  const t = useT()
  const { store, site, changeStore, toast } = useApp()
  const { url } = useStoreAddress()
  const [typed, setTyped] = useState(store.slug)
  const [check, setCheck] = useState<Check>('ok')
  const [busy, setBusy] = useState(false)
  const slug = typed.trim().toLowerCase(), dirty = !store.publishedOnce && slug !== store.slug
  const { question } = useLeaveGuard(dirty)
  useEffect(() => { setTyped(store.slug) }, [store.slug])
  useEffect(() => {
    if (!dirty) return
    if (!isSlug(slug)) return setCheck('bad')
    setCheck('checking')
    let old = false
    const timer = setTimeout(() => {
      call<{ state: Check }>('GET', `/api/stores/${store.id}/slug?value=${encodeURIComponent(slug)}`).then((r) => { if (!old) setCheck(r.state) }).catch(() => { if (!old) setCheck('unknown') })
    }, 400)
    return () => { old = true; clearTimeout(timer) }
  }, [slug, dirty, store.id])

  if (store.publishedOnce) {
    return (
      <section className="d-card pad d-stack">
        <h2 className="t-title">{t('dash.address.title')}</h2>
        <div className="d-code">{url}</div>
        <p className="d-sub d-p">{t('dash.address.locked')}</p>
      </section>
    )
  }
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!dirty || (check !== 'ok' && check !== 'unknown')) return
    setBusy(true)
    try { await changeStore({ slug }); toast(t('dash.saved')) } catch (x) { toast(t(errorKey(x))) } finally { setBusy(false) }
  }
  const wrong = dirty && (check === 'bad' || check === 'taken')
  return (
    <>
      <form className="d-card pad d-stack" onSubmit={submit}>
        <Field label={t('dash.address.title')} help={t('dash.address.help')}>
          <input className={`input ${wrong ? 'error' : ''}`} value={typed} maxLength={40} autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-invalid={wrong || undefined} onChange={(e) => setTyped(e.target.value.replace(/\s/g, '-'))} />
        </Field>
        <div className="d-code">{site.storeHost.replace('{slug}', slug || '…')}</div>
        {dirty && <p className={wrong ? 'err d-p' : 'd-sub d-p'} role="status">{t(check === 'bad' ? 'err.slug_bad' : check === 'taken' ? 'err.slug_taken' : `dash.address.${check}`)}</p>}
        <div><button className="btn btn-primary" disabled={!dirty || busy || check === 'checking' || wrong}>{t(busy ? 'dash.saving' : 'core.save')}</button></div>
      </form>
      {question}
    </>
  )
}

function Languages() {
  const t = useT()
  const { country, draft, words, updateDraft, setWords } = useApp()
  const all = storeLanguages(country)
  const change = (main: Locale, extra?: Locale) => {
    updateDraft((d) => setLanguages(d, main, extra))
    const d = useApp.getState().draft
    if (words !== d.language && words !== d.extraLanguage) setWords(d.language)
  }
  return (
    <section className="d-card pad d-stack">
      <Field label={t('dash.lang.main')} help={t('dash.lang.mainHelp')}>
        <select className="select" value={draft.language} onChange={(e) => change(e.target.value as Locale, draft.extraLanguage)}>
          {all.map((l) => <option key={l} value={l}>{t(`dash.lang.${l}`)}</option>)}
        </select>
      </Field>
      <Field label={t('dash.lang.extra')} help={t('dash.lang.extraHelp')}>
        <select className="select" value={draft.extraLanguage ?? ''} onChange={(e) => change(draft.language, (e.target.value || undefined) as Locale | undefined)}>
          <option value="">{t('dash.lang.none')}</option>
          {all.filter((l) => l !== draft.language).map((l) => <option key={l} value={l}>{t(`dash.lang.${l}`)}</option>)}
        </select>
      </Field>
      <AutoSaved />
    </section>
  )
}

function Search() {
  const t = useT(), seo = useApp((s) => s.draft.seo), update = useApp((s) => s.updateDraft)
  const set = (key: 'title' | 'description', v: string) => update((d) => {
    const next = { ...d.seo, [key]: v.replace(/[\u0000-\u001f\u007f]/g, ' ') }
    if (next.title || next.description) d.seo = next
    else delete d.seo
  }, keep)
  return (
    <section className="d-card pad d-stack" aria-labelledby="seo-h">
      <div><h2 id="seo-h" className="t-title">{t('dash.seo.title')}</h2><p className="d-sub d-p">{t('dash.seo.lead')}</p></div>
      <Field label={t('dash.seo.pageTitle')}><input className="input" value={seo?.title ?? ''} maxLength={70} onChange={(e) => set('title', e.target.value)} /></Field>
      <Field label={t('dash.seo.pageDesc')}><textarea className="textarea" value={seo?.description ?? ''} maxLength={200} onChange={(e) => set('description', e.target.value)} /></Field>
      <AutoSaved />
    </section>
  )
}

function Account() {
  const t = useT(), email = useApp((s) => s.sellerEmail), toast = useApp((s) => s.toast)
  const [busy, setBusy] = useState(false)
  async function signOut() {
    setBusy(true)
    try {
      // the last changes must reach the server first
      if (!(await saveNow())) { toast(t('dash.account.unsaved')); return setBusy(false) }
      await call('POST', '/api/auth/sign-out', {})
      location.href = '/signin'
    } catch (e) { toast(t(errorKey(e))); setBusy(false) }
  }
  return (
    <section className="d-card pad d-stack">
      <Field label={t('dash.account.screen')} help={t('dash.account.screenHelp')}><UiLanguageSelect signedIn /></Field>
      <div>
        <span className="t-label">{t('dash.account.email')}</span>
        <p className="d-p d-wordbreak">{email}</p>
      </div>
      <div><button type="button" className="btn btn-secondary" onClick={signOut} disabled={busy}>{t('dash.account.signOut')}</button></div>
    </section>
  )
}
