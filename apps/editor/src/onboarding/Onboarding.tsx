'use client'
// Six short questions, three looks, and the store is made. Answers stay in this tab until it exists,
// so a reload or a lost connection never asks them again.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, Plus, Shirt, Smartphone, Sparkles, Watch, X } from 'lucide-react'
import { COUNTRY, currencyOf, parsePrice, type Country, type Locale } from '@store/schema'
import { CATEGORY_TYPE, assetPath, templatePicture, type Category } from '@store/templates'
import { Gallery } from '@/gallery/Gallery'
import { ApiError, call, errorKey } from '@/lib/api'
import { useReady } from '@/lib/ready'
import { useT } from '@/lib/words'
import { Field, Segmented } from '@/ui/kit'
import { Card, Shell } from './Shell'
import { EMPTY, chatHandle, chatOk, firstDoc, guessCountry, lookChoices, mainLanguage, productsOk, rowOk, typedProducts, type Answers } from './plan'

const STEPS = ['name', 'cat', 'where', 'chat', 'lang', 'products'] as const
type Step = (typeof STEPS)[number] | 'look' | 'building'
const CATS: Category[] = ['beauty', 'fashion', 'streetwear', 'home', 'food', 'modest', 'gadgets', 'homewear', 'other']
const CAT_ART: Partial<Record<Category, string>> = { beauty: 'beauty-1', fashion: 'fashion-3', home: 'home-1', food: 'food-1', modest: 'modest-1' }
const CAT_ICON: Partial<Record<Category, typeof Shirt>> = { streetwear: Watch, gadgets: Smartphone, homewear: Shirt, other: Sparkles }
const KEEP = 'onboarding'
/** The question this place in the browser's history belongs to, and how many came before it. */
const here = () => window.history.state?.onb as Step | undefined
const deep = () => (window.history.state?.n as number | undefined) ?? 0

export function Onboarding() {
  const t = useT(), ready = useReady(), root = useRef<HTMLDivElement>(null), nameBox = useRef<HTMLInputElement>(null)
  const [step, setStep] = useState<Step>('name'), [a, setA] = useState<Answers>(EMPTY), [tried, setTried] = useState(false), [fail, setFail] = useState('')
  const set = (x: Partial<Answers>) => { setA((o) => ({ ...o, ...x })); setTried(false) }

  useEffect(() => {
    const typed = nameBox.current?.value, early = typed ? { name: typed } : {} // typed before the page was ready
    try {
      const kept = JSON.parse(sessionStorage.getItem(KEEP) ?? 'null') as { a: Answers; step: Step } | null
      if (kept?.a) { const at = kept.step === 'building' ? 'look' : kept.step
        setA({ ...EMPTY, ...kept.a, ...early }); setStep(at); if (here() !== at) window.history.replaceState({ onb: at, n: 0 }, ''); return
      }
    } catch { /* start fresh */ }
    setA((o) => ({ ...o, ...early, country: guessCountry(Intl.DateTimeFormat().resolvedOptions().timeZone) }))
  }, [])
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
    const to = step === 'look' ? 'products' : STEPS[at - 1]
    setTried(false); window.history.replaceState({ onb: to, n: 0 }, ''); setStep(to)
  }
  const country = a.country ?? 'TH', TH = country === 'TH', app = COUNTRY[country].chatApp

  const build = async (themeId: string, keepColours = false) => {
    setStep('building'); setFail('')
    try {
      const { store } = await call<{ store: { id: string } }>('POST', '/api/stores', { country, chatHandle: chatHandle(a), doc: firstDoc(a, themeId, keepColours) })
      let missed = 0
      // last first: a new product goes on top of the list
      for (const p of typedProducts(a).reverse()) await call('POST', `/api/stores/${store.id}/products`, { name: p.name, price: p.price }).catch(() => { missed++ })
      sessionStorage.removeItem(KEEP)
      location.replace(`/stores/${store.id}/editor?new=1${missed ? `&missed=${missed}` : ''}`)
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
        {CATS.map((c) => {
          const Icon = CAT_ICON[c]
          return (
            <button key={c} type="button" aria-pressed={a.cats.includes(c)} className="onb-cat" onClick={() => flip(c)}>
              <span className="pic">{CAT_ART[c] ? <img src={assetPath(CAT_ART[c])} alt="" /> : <span className="ico">{Icon && <Icon size={28} strokeWidth={1.5} />}</span>}</span>
              <span className="lbl"><b>{t('onb.cat.' + c)}</b><span className="d-sub">{t(`onb.cat.${c}.eg`)}</span></span>
              <span className="ck"><Check size={13} strokeWidth={3} /></span>
            </button>
          )
        })}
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
    body = <>
      {head(t('onb.prod.h'), t('onb.prod.lead'))}
      <div className="onb-stack">
        {a.prods.map((p, i) => (
          <div className="onb-prod" key={i}>
            <input className={`input ${tried && !rowOk(a, i) && !p.name.trim() ? 'error' : ''}`} aria-label={t('onb.prod.name')} placeholder={t('onb.prod.name')} value={p.name} maxLength={120} onChange={(e) => row(i, { name: e.target.value })} />
            <input className={`input ${tried && !rowOk(a, i) && !parsePrice(p.price, currencyOf(country)) ? 'error' : ''}`} inputMode="text" aria-label={t('onb.prod.price')} placeholder={TH ? '฿' : 'Rp'} value={p.price} maxLength={16} onChange={(e) => row(i, { price: e.target.value })} />
            {a.prods.length > 1 ? <button type="button" className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => set({ prods: a.prods.filter((_, j) => j !== i) })}><X size={16} /></button> : <span />}
          </div>
        ))}
        {a.prods.length < 3 && <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => set({ prods: [...a.prods, { name: '', price: '' }] })}><Plus size={14} />{t('onb.prod.add')}</button>}
        {tried && !productsOk(a) && <span className="err" role="alert">{t('onb.prod.bad')}</span>}
      </div>
      <p className="t-helper onb-note">{t('onb.prod.note')}</p>
      {foot(productsOk(a))}
    </>
  }
  if (step === 'look') return <Shell signedIn ref={root}><Look a={a} country={country} onBack={back} onUse={build} /></Shell>
  if (step === 'building') return <Shell signedIn><Building fail={fail} onRetry={() => setStep('look')} /></Shell>
  return (
    <Shell signedIn ref={root}>
      <form key={step} className="onb-card" noValidate onSubmit={(e) => e.preventDefault()}>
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

function Look({ a, country, onBack, onUse }: { a: Answers; country: Country; onBack: () => void; onUse: (themeId: string, keepColours?: boolean) => void }) {
  const t = useT(), category = a.cats[0] ?? 'other', looks = lookChoices(category, a.cats[1])
  const [pick, setPick] = useState(looks[0].id), [all, setAll] = useState(false)
  return (
    <Card className="onb-wide">
      <div>
        <button className="btn btn-text btn-icon" onClick={onBack} aria-label={t('core.back')}><ArrowLeft size={18} /></button>
        <h1 className="onb-h">{t('onb.look.h')}</h1><p className="onb-lead">{t('onb.look.lead')}</p>
      </div>
      <div className="onb-looks" role="group" aria-label={t('onb.look.h')}>
        {looks.map((x, i) => (
          <button key={x.id} className="onb-look" data-theme-id={x.id} aria-pressed={pick === x.id} onClick={(e) => { setPick(x.id); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }}>
            <span className="pic"><img src={templatePicture(x.id, country, true)} alt="" width={340} height={1020} /></span>
            <span className="lbl">{i === 0 && <span className="onb-look-tag">{t('onb.look.suggested')}</span>}<b>{t('editor.theme.' + x.id)}</b><span className="d-sub">{t('editor.suits.' + x.id)}</span></span>
            <span className="ck"><Check size={13} strokeWidth={3} /></span>
          </button>
        ))}
      </div>
      <p className="t-helper onb-note">{t('onb.look.note')} {t('onb.look.examples')}</p>
      <div className="onb-foot sticky onb-look-foot">
        <span className="spacer" />
        <button className="btn btn-secondary" onClick={() => setAll(true)}>{t('onb.look.all')}</button>
        <button className="btn btn-primary btn-lg" onClick={() => onUse(pick)}>{t('onb.look.use')}</button>
      </div>
      {all && <Gallery doc={firstDoc(a)} products={[]} country={country} chatHandle={chatHandle(a) ?? undefined} current={looks[0].id} type={CATEGORY_TYPE[category]} onClose={() => setAll(false)} onUse={onUse} />}
    </Card>
  )
}

function Building({ fail, onRetry }: { fail: string; onRetry: () => void }) {
  const t = useT()
  if (fail) return <Card><div role="alert"><h1 className="onb-h">{t('onb.fail.h')}</h1><p className="onb-lead">{fail} {t('onb.fail.lead')}</p></div><button className="btn btn-primary btn-lg" onClick={onRetry}>{t('core.retry')}</button></Card>
  return <Card className="onb-build"><div className="onb-orbit" aria-hidden><i /><i /></div><h1 className="onb-h" role="status">{t('onb.build.h')}</h1></Card>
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
