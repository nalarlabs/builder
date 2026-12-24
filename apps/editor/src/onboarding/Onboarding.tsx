'use client'
// Seven short questions, three looks, and the store is made. Answers stay in this tab until it exists,
// so a reload or a lost connection never asks them again.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, ImagePlus, Plus, Wand2, X } from 'lucide-react'
import { COUNTRY, currencyOf, parsePrice, type Country, type Locale } from '@store/schema'
import { CATEGORY_TYPE, assetPath, templatePicture, themeById, type Category } from '@store/templates'
import { Gallery } from '@/gallery/Gallery'
import { ApiError, call, errorKey } from '@/lib/api'
import { uploadPhoto } from '@/lib/photo'
import { useReady } from '@/lib/ready'
import { useT } from '@/lib/words'
import { Field, Segmented } from '@/ui/kit'
import { Frame } from '@/view/Frame'
import { LocalPictures, StoreView } from '@/view/StoreView'
import { Card, Shell } from './Shell'
import { forgetPhotos, useNewPhotos, type Pictures } from './photos'
import { EMPTY, FIRST_PALETTES, MAX_FIRST, chatHandle, chatOk, firstDoc, firstProducts, guessCountry, lookChoices, lookOf, mainLanguage, productsOk, rowOk, typedProducts, type Answers } from './plan'

const STEPS = ['name', 'cat', 'where', 'chat', 'lang', 'products', 'colours'] as const
type Step = (typeof STEPS)[number] | 'look' | 'building'
const CATS: Category[] = ['beauty', 'fashion', 'streetwear', 'home', 'food', 'modest', 'gadgets', 'homewear', 'other']
/** One of our own product photos per kind of shop. Every kind has one: a card without a picture looks broken. */
const CAT_PHOTO: Record<Category, string> = { beauty: 'soft-glow-beauty-3', fashion: 'clean-minimal-fashion', streetwear: 'loud-tee-3', home: 'calm-home-living-1', food: 'bake-list-3', modest: 'modest-elegant-1', gadgets: 'phone-charm-4', homewear: 'sunday-market-2', other: 'big-deal-3' }
const KEEP = 'onboarding'
/** The question this place in the browser's history belongs to, and how many came before it. */
const here = () => window.history.state?.onb as Step | undefined
const deep = () => (window.history.state?.n as number | undefined) ?? 0

export function Onboarding() {
  const t = useT(), ready = useReady(), root = useRef<HTMLDivElement>(null), nameBox = useRef<HTMLInputElement>(null)
  const [step, setStep] = useState<Step>('name'), [a, setA] = useState<Answers>(EMPTY), [tried, setTried] = useState(false), [fail, setFail] = useState('')
  const photos = useNewPhotos(), [busy, setBusy] = useState(false), [photoNote, setPhotoNote] = useState(''), [sent, setSent] = useState<{ n: number; total: number }>()
  const set = (x: Partial<Answers>) => { setA((o) => ({ ...o, ...x })); setTried(false) }

  useEffect(() => {
    const typed = nameBox.current?.value, early = typed ? { name: typed } : {} // typed before the page was ready
    try {
      const kept = JSON.parse(sessionStorage.getItem(KEEP) ?? 'null') as { a: Answers; step: Step } | null
      if (kept?.a) { const at = kept.step === 'building' ? 'look' : kept.step
        setA({ ...EMPTY, ...kept.a, ...early }); setStep(at); if (here() !== at) window.history.replaceState({ onb: at, n: 0 }, '')
        // photos live next to the answers; one that is gone is taken off its row
        const keys = (kept.a.prods ?? []).flatMap((p) => p.photo ?? [])
        if (keys.length) void photos.restore(keys).then((found) => setA((o) => ({ ...o, prods: o.prods.map((p) => (p.photo && !found.includes(p.photo) ? { ...p, photo: undefined } : p)) })))
        return
      }
    } catch { /* start fresh */ }
    void forgetPhotos()
    setA((o) => ({ ...o, ...early, country: guessCountry(Intl.DateTimeFormat().resolvedOptions().timeZone) }))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (a !== EMPTY) try { sessionStorage.setItem(KEEP, JSON.stringify({ a, step })) } catch { /* private window */ } }, [a, step])
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  // Back in the browser goes to the question before, not out of the app
  useEffect(() => {
    const pop = () => { setTried(false); setStep((s) => (s === 'building' ? s : here() ?? 'name')) }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  useKeepInView(root, step)

  const at = STEPS.indexOf(step as never)
  const next = () => { const to = at === STEPS.length - 1 ? 'look' : STEPS[at + 1]; setTried(false); window.history.pushState({ onb: to, n: deep() + 1 }, ''); setStep(to) }
  const back = () => {
    if (deep()) return window.history.back()
    const to = step === 'look' ? STEPS[STEPS.length - 1] : STEPS[at - 1]
    setTried(false); window.history.replaceState({ onb: to, n: 0 }, ''); setStep(to)
  }
  const country = a.country ?? 'TH', TH = country === 'TH', app = COUNTRY[country].chatApp

  const build = async (themeId: string, keepColours = !!a.palette) => {
    setStep('building'); setFail(''); setSent(undefined)
    try {
      const { store } = await call<{ store: { id: string } }>('POST', '/api/stores', { country, chatHandle: chatHandle(a), doc: firstDoc(a, themeId, keepColours) })
      const list = typedProducts(a), keys = new Map<string, string>(), files = list.flatMap((p) => { const f = p.photo && photos.fileOf(p.photo); return f ? [[p.photo!, f] as const] : [] })
      let missed = 0, noPhoto = 0, n = 0
      if (files.length) setSent({ n: 0, total: files.length })
      // three at a time: quicker than one by one, and still kind to a phone on 4G
      await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < files.length; i += 3) { await uploadPhoto(store.id, files[i][1]).then((key) => keys.set(files[i][0], key), () => { noPhoto++ }); setSent({ n: ++n, total: files.length }) } }))
      // last first: a new product goes on top of the list
      for (const p of [...list].reverse()) { const key = p.photo && keys.get(p.photo); await call('POST', `/api/stores/${store.id}/products`, { name: p.name, price: p.price, ...(key ? { photos: [key] } : {}) }).catch(() => { missed++ }) }
      sessionStorage.removeItem(KEEP); await forgetPhotos()
      location.replace(`/stores/${store.id}/editor?new=1${missed ? `&missed=${missed}` : ''}${noPhoto ? `&nophoto=${noPhoto}` : ''}`)
    } catch (e) {
      // made already: a lost answer, or another tab was faster
      if (e instanceof ApiError && e.code === 'has_store') { sessionStorage.removeItem(KEEP); location.replace(`/stores/${e.data.storeId}/editor`); return }
      if (e instanceof ApiError && e.code === 'signed_out') { location.href = '/signin'; return }
      setFail(t(errorKey(e)))
    }
  }

  const foot = (ok: boolean, skip = true) => (
    <div className="onb-foot sticky">
      {skip && <button type="button" className="btn btn-text" onClick={() => { if (step === 'chat') set({ handle: '' }); if (step === 'products') set({ prods: EMPTY.prods }); if (step === 'cat') set({ cats: [] }); next() }}>{t('core.skip')}</button>}
      <span className="spacer" />
      <button type="submit" className="btn btn-primary btn-lg" disabled={!ready} onClick={(e) => { e.preventDefault(); if (ok) next(); else setTried(true) }}>{t('core.next')}</button>
    </div>
  )
  const head = (h: string, lead: string) => <div><h1 className="onb-h">{h}</h1><p className="onb-lead">{lead}</p></div>
  const tick = (on: boolean, label: string, flip: () => void) => (
    <button key={label} type="button" className="onb-chip" style={{ alignSelf: 'flex-start' }} aria-pressed={on} onClick={flip}><span className="box">{on && <Check size={12} strokeWidth={3} />}</span>{label}</button>
  )

  let body
  if (step === 'name') body = <>
    {head(t('onb.name.h'), t('onb.name.lead'))}
    <Field label={t('onb.name.label')} error={tried && !a.name.trim() ? t('onb.name.err') : undefined}>
      <input ref={nameBox} className="input" name="store-name" autoFocus autoComplete="organization" value={a.name} onChange={(e) => set({ name: e.target.value })} placeholder={t('onb.name.ph')} maxLength={60} />
    </Field>
    <div className="field">
      <span className="t-label">{t('onb.country.h')}</span>
      <Segmented<Country | ''> label={t('onb.country.h')} value={a.country ?? ''} onChange={(c) => c && set({ country: c, handle: '', lang: null, prods: EMPTY.prods })} options={[{ value: 'TH', label: t('onb.thailand') }, { value: 'ID', label: t('onb.indonesia') }]} />
      <span className={tried && !a.country ? 'err' : 't-helper'} role={tried && !a.country ? 'alert' : undefined}>{t(tried && !a.country ? 'onb.country.err' : 'onb.country.help')}</span>
    </div>
    {foot(!!a.name.trim() && !!a.country, false)}
  </>
  if (step === 'cat') {
    // a third choice replaces the first one
    const flip = (c: Category) => set({ cats: a.cats.includes(c) ? a.cats.filter((x) => x !== c) : [...a.cats.slice(-1), c] })
    body = <>
      {head(t('onb.cat.h'), t('onb.cat.lead'))}
      <div className="onb-cats" role="group" aria-label={t('onb.cat.h')}>
        {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={a.cats.includes(c)} className="onb-cat" onClick={() => flip(c)}>
              <span className="pic"><img src={assetPath('photo:' + CAT_PHOTO[c])} alt="" width={720} height={960} /></span>
              <span className="lbl"><b>{t('onb.cat.' + c)}</b><span className="d-sub">{t(`onb.cat.${c}.eg`)}</span></span>
              <span className="ck"><Check size={13} strokeWidth={3} /></span>
            </button>
        ))}
      </div>
      <p className="t-helper onb-note">{t('onb.cat.max')}</p>
      {foot(true)}
    </>
  }
  if (step === 'where') body = <>
    {head(t('onb.where.h'), t('onb.where.lead'))}
    <div className="onb-chips">
      {['shopee', 'lazada', 'tiktok', ...(TH ? [] : ['tokopedia']), 'chat', 'social'].map((o) => tick(a.where.includes(o), t('onb.where.' + o, { app }), () => set({ where: a.where.includes(o) ? a.where.filter((x) => x !== o) : [...a.where, o] })))}
    </div>
    <p className="t-helper onb-note">{t('onb.where.note')}</p>
    <p className="onb-reassure">{t('onb.where.next')}</p>
    {foot(true)}
  </>
  if (step === 'chat') body = <>
    {head(t(TH ? 'onb.chat.hTH' : 'onb.chat.hID'), t('onb.chat.lead', { app }))}
    <Field label={t(TH ? 'onb.chat.lineLabel' : 'onb.chat.waLabel')} help={t(TH ? 'onb.chat.lineHelp' : 'onb.chat.waHelp')} error={tried && !chatOk(a) ? t('onb.chat.bad.' + country) : undefined}>
      <input className="input" name="chat" value={a.handle} disabled={a.noChat} onChange={(e) => set({ handle: e.target.value })} placeholder={TH ? '@yourshop' : '0812 3456 7890'} inputMode={TH ? 'text' : 'tel'} autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={40} autoFocus />
    </Field>
    {tick(a.noChat, t('onb.chat.none'), () => set({ noChat: !a.noChat, handle: '' }))}
    <p className="t-helper onb-note">{t('onb.chat.skipNote')}</p>
    {foot(chatOk(a))}
  </>
  if (step === 'lang') {
    const own = COUNTRY[country].language, main = mainLanguage(a), names: Record<Locale, string> = { th: 'ไทย (Thai)', id: 'Bahasa Indonesia', en: 'English' }
    body = <>
      {head(t('onb.lang.h'), t('onb.lang.lead'))}
      <div className="onb-stack" role="radiogroup" aria-label={t('onb.lang.h')}>
        {[own, 'en' as Locale].map((l) => (
          <button key={l} type="button" role="radio" aria-checked={main === l} className="onb-radio" onClick={() => set({ lang: l })}>
            <span className="d-dot" /><span><b style={{ fontWeight: 600 }}>{names[l]}</b>{l === own && <span className="d-sub" style={{ display: 'block' }}>{t('onb.lang.recommended')}</span>}</span>
          </button>
        ))}
      </div>
      {main !== 'en' && tick(a.alsoEn, t('onb.lang.alsoEn'), () => set({ alsoEn: !a.alsoEn }))}
      <p className="t-helper onb-note">{t('onb.lang.note')}</p>
      {foot(true)}
    </>
  }
  if (step === 'products') {
    const row = (i: number, x: Partial<Answers['prods'][number]>) => set({ prods: a.prods.map((p, j) => (j === i ? { ...p, ...x } : p)) })
    const empty = (p: Answers['prods'][number]) => !p.name.trim() && !p.price.trim() && !p.photo, room = MAX_FIRST - a.prods.filter((p) => !empty(p)).length
    /** One photo is one product. `at` = put it on this row instead. */
    const addPhotos = async (list: FileList | null, at?: number) => {
      const files = [...(list ?? [])], take = files.slice(0, at === undefined ? room : 1)
      if (!take.length) return
      setBusy(true); setPhotoNote(''); setTried(false)
      let bad = 0
      for (const f of take) await photos.add(f).then((photo) => setA((o) => ({ ...o, prods: at === undefined ? [...o.prods.filter((p) => !empty(p)), { name: '', price: '', photo }] : o.prods.map((p, j) => (j === at ? { ...p, photo } : p)) })), () => { bad++ })
      setPhotoNote([bad && t('onb.prod.badPhoto', { n: bad }), at === undefined && files.length > take.length && t('onb.prod.tooMany', { n: MAX_FIRST })].filter(Boolean).join(' '))
      setBusy(false)
    }
    body = <>
      {head(t('onb.prod.h'), t('onb.prod.lead'))}
      <label className="onb-photos" aria-disabled={busy || room <= 0}>
        <ImagePlus size={24} /><b>{t(busy ? 'onb.prod.busy' : 'onb.prod.photos')}</b><span className="d-sub">{t('onb.prod.photosHelp', { n: MAX_FIRST })}</span>
        <input type="file" name="photos" accept="image/*" multiple className="sr-only" disabled={busy || room <= 0} onChange={(e) => { void addPhotos(e.target.files).finally(() => { e.target.value = '' }) }} />
      </label>
      {photoNote && <span className="err" role="alert">{photoNote}</span>}
      <div className="onb-stack">
        {a.prods.map((p, i) => (
          <div className="onb-prod" key={p.photo ?? i}>
            <label className="onb-thumb" title={t('onb.prod.photo')}>
              {p.photo && photos.pictures[p.photo] ? <img src={photos.pictures[p.photo]} alt="" /> : <ImagePlus size={18} />}
              <input type="file" accept="image/*" className="sr-only" aria-label={`${t('onb.prod.photo')} ${i + 1}`} disabled={busy} onChange={(e) => { void addPhotos(e.target.files, i).finally(() => { e.target.value = '' }) }} />
            </label>
            <input className={`input ${tried && !rowOk(a, i) && !p.name.trim() ? 'error' : ''}`} aria-label={t('onb.prod.name')} placeholder={t('onb.prod.name')} value={p.name} maxLength={120} onChange={(e) => row(i, { name: e.target.value })} />
            <input className={`input ${tried && !rowOk(a, i) && !parsePrice(p.price, currencyOf(country)) ? 'error' : ''}`} inputMode="text" aria-label={t('onb.prod.price')} placeholder={TH ? '฿' : 'Rp'} value={p.price} maxLength={16} onChange={(e) => row(i, { price: e.target.value })} />
            {a.prods.length > 1 || p.photo ? <button type="button" className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => set({ prods: a.prods.length > 1 ? a.prods.filter((_, j) => j !== i) : EMPTY.prods })}><X size={16} /></button> : <span />}
          </div>
        ))}
        {a.prods.length < MAX_FIRST && <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => set({ prods: [...a.prods, { name: '', price: '' }] })}><Plus size={14} />{t('onb.prod.add')}</button>}
        {tried && !productsOk(a) && <span className="err" role="alert">{t('onb.prod.bad')}</span>}
      </div>
      <p className="t-helper onb-note">{t('onb.prod.note')}</p>
      {foot(productsOk(a))}
    </>
  }
  if (step === 'colours') body = <>
    {head(t('onb.col.h'), t('onb.col.lead'))}
    <div className="onb-colours">
      <div className="onb-pals" role="group" aria-label={t('onb.col.h')}>
        <button type="button" className="onb-pal" aria-pressed={!a.palette} onClick={() => set({ palette: null })}><Wand2 size={20} /><span>{t('onb.col.auto')}</span></button>
        {FIRST_PALETTES.map((id) => { const p = themeById(id).palette; return (
          <button key={id} type="button" className="onb-pal" data-palette={id} aria-pressed={a.palette === id} onClick={() => set({ palette: id })}>
            <span className="onb-dots" aria-hidden>{[p.background, p.primary, p.accent, p.text].map((c, i) => <i key={i} style={{ background: c }} />)}</span><span>{t('onb.col.' + id)}</span>
          </button>
        ) })}
      </div>
      <Sample a={a} pictures={photos.pictures} />
    </div>
    <p className="t-helper onb-note">{t('onb.col.note')}{!firstProducts(a).length && ` ${t('onb.look.examples')}`}</p>
    {foot(true, false)}
  </>
  if (step === 'look') return <Shell signedIn ref={root}><Look a={a} pictures={photos.pictures} country={country} onBack={back} onUse={build} /></Shell>
  if (step === 'building') return <Shell signedIn><Building fail={fail} sent={sent} onRetry={() => setStep('look')} /></Shell>
  return (
    <Shell signedIn ref={root}>
      <form key={step} className={'onb-card' + (step === 'colours' ? ' onb-wide' : '')} noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="onb-prog">
          {at > 0 ? <button type="button" className="btn btn-text btn-icon" onClick={back} aria-label={t('core.back')}><ArrowLeft size={18} /></button> : <span />}
          <div className="onb-segs" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={at + 1} aria-label={t('onb.progress')}>{STEPS.map((s, i) => <i key={s} className={i <= at ? 'on' : ''} />)}</div>
          <span className="d-sub" style={{ whiteSpace: 'nowrap' }}>{t('onb.qOf', { n: at + 1, total: STEPS.length })}</span>
        </div>
        {body}
      </form>
    </Shell>
  )
}

/** A small phone with the seller's own store in it. */
function Sample({ a, pictures, themeId }: { a: Answers; pictures: Pictures; themeId?: string }) {
  const store = useMemo(() => lookOf(a, themeId), [a, themeId])
  return <div className="onb-sample"><LocalPictures.Provider value={pictures}><Frame device="phone"><StoreView store={store} /></Frame></LocalPictures.Provider></div>
}

function Look({ a, pictures, country, onBack, onUse }: { a: Answers; pictures: Pictures; country: Country; onBack: () => void; onUse: (themeId: string, keepColours?: boolean) => void }) {
  const t = useT(), category = a.cats[0] ?? 'other', looks = lookChoices(category, a.cats[1])
  const [pick, setPick] = useState(looks[0].id), [all, setAll] = useState(false), own = useMemo(() => firstProducts(a), [a])
  // with their own colours or products a ready-made picture would not be true, so the store itself is drawn
  const real = !!a.palette || own.length > 0
  return (
    <Card className="onb-wide">
      <div>
        <button className="btn btn-text btn-icon" onClick={onBack} aria-label={t('core.back')}><ArrowLeft size={18} /></button>
        <h1 className="onb-h">{t('onb.look.h')}</h1><p className="onb-lead">{t('onb.look.lead')}</p>
      </div>
      <div className="onb-looks" role="group" aria-label={t('onb.look.h')}>
        {looks.map((x, i) => (
          <div key={x.id} className="onb-look" data-theme-id={x.id} data-on={pick === x.id || undefined}>
            <span className="pic">{real ? <Sample a={a} pictures={pictures} themeId={x.id} /> : <img src={templatePicture(x.id, country, true)} alt="" width={340} height={1020} />}</span>
            <span className="lbl" id={'look-' + x.id}>{i === 0 && <span className="onb-look-tag">{t('onb.look.suggested')}</span>}<b>{t('editor.theme.' + x.id)}</b><span className="d-sub">{t('editor.suits.' + x.id)}</span></span>
            <span className="ck"><Check size={13} strokeWidth={3} /></span>
            <button className="onb-look-hit" aria-labelledby={'look-' + x.id} aria-pressed={pick === x.id} onClick={(e) => { setPick(x.id); e.currentTarget.parentElement!.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }} />
          </div>
        ))}
      </div>
      <p className="t-helper onb-note">{t('onb.look.note')}{!own.length && ` ${t('onb.look.examples')}`}</p>
      <div className="onb-foot sticky onb-look-foot">
        <span className="spacer" />
        <button className="btn btn-secondary" onClick={() => setAll(true)}>{t('onb.look.all')}</button>
        <button className="btn btn-primary btn-lg" onClick={() => onUse(pick)}>{t('onb.look.use')}</button>
      </div>
      {all && <LocalPictures.Provider value={pictures}><Gallery doc={firstDoc(a)} products={own} keepFirst={!!a.palette} country={country} chatHandle={chatHandle(a) ?? undefined} current={looks[0].id} type={CATEGORY_TYPE[category]} onClose={() => setAll(false)} onUse={onUse} /></LocalPictures.Provider>}
    </Card>
  )
}

function Building({ fail, sent, onRetry }: { fail: string; sent?: { n: number; total: number }; onRetry: () => void }) {
  const t = useT()
  if (fail) return <Card><div role="alert"><h1 className="onb-h">{t('onb.fail.h')}</h1><p className="onb-lead">{fail} {t('onb.fail.lead')}</p></div><button className="btn btn-primary btn-lg" onClick={onRetry}>{t('core.retry')}</button></Card>
  return <Card className="onb-build"><div className="onb-orbit" aria-hidden><i /><i /></div><h1 className="onb-h" role="status">{t('onb.build.h')}</h1>{sent && <p className="onb-lead">{t('onb.build.photos', sent)}</p>}</Card>
}

/** Phones: the field being typed in stays above the keyboard and the fixed Next bar. */
function useKeepInView(ref: React.RefObject<HTMLDivElement | null>, step: Step) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const bar = root.querySelector<HTMLElement>('.onb-foot.sticky'), size = () => root.style.setProperty('--onb-bar-h', `${bar?.offsetHeight ?? 0}px`)
    const reveal = () => { const el = document.activeElement as HTMLElement | null; if (el && root.contains(el) && el.tagName === 'INPUT') el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }
    size()
    const ro = new ResizeObserver(size), focus = () => { setTimeout(reveal, 50); setTimeout(reveal, 350) }
    if (bar) ro.observe(bar)
    root.addEventListener('focusin', focus); window.visualViewport?.addEventListener('resize', reveal)
    return () => { ro.disconnect(); root.removeEventListener('focusin', focus); window.visualViewport?.removeEventListener('resize', reveal) }
  }, [ref, step])
}
