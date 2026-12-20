// Onboarding (PRD 6.1, 6.2; flows A): demo phone sign-in, at most 6 questions, optional first products,
// then the ready-made store and the editor. Everything is fake: any 6-digit code works.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, Plus, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { UiLanguageSelect, Field, Segmented } from '../ui/kit'
import { Art } from '../data/art'
import { CATEGORY_THEME, generateStore, type Category } from '../data/sample'
import { THEMES, themeById } from '../themes'
import { StoreHome } from '../storefront/StoreHome'
import '../storefront/sections'
import type { Country, Locale } from '../types'
import { useD } from '../dashboard/dstore'
import { normalizePhone } from '../dashboard/SetStore'
import { applyDemoKit } from '../start/demoKit'
import './onboarding.css'

type Step = 'welcome' | 'code' | 'email' | 'name' | 'cat' | 'where' | 'chat' | 'lang' | 'style' | 'products' | 'building'
const QUESTIONS: Step[] = ['name', 'cat', 'where', 'chat', 'lang', 'style']
const ALL_STEPS: Step[] = [...QUESTIONS, 'products']
const CATS: Category[] = ['beauty', 'fashion', 'home', 'food', 'modest']
const CAT_ART: Record<Category, string> = { beauty: 'beauty-1', fashion: 'fashion-3', home: 'home-1', food: 'food-1', modest: 'modest-1' }
const THEME_CAT: Record<string, Category> = Object.fromEntries(Object.entries(CATEGORY_THEME).map(([c, t]) => [t, c as Category]))

export function Onboarding() {
  const t = useT()
  const app = useApp()
  const country = app.country
  const TH = country === 'TH'
  const chatApp = TH ? 'LINE' : 'WhatsApp'
  const setD = useD((d) => d.set)
  const [step, setStep] = useState<Step>('welcome')
  const [phone, setPhone] = useState('')
  const [phoneErr, setPhoneErr] = useState('')
  const [email, setEmail] = useState('')
  const [channel, setChannel] = useState<'whatsapp' | 'sms'>('whatsapp')
  const [name, setName] = useState('')
  const [nameErr, setNameErr] = useState(false)
  const [cat, setCat] = useState<Category | ''>('')
  const [where, setWhere] = useState<string[]>([])
  const [handle, setHandle] = useState('')
  const [lang, setLang] = useState<Locale>(TH ? 'th' : 'id')
  const [alsoEn, setAlsoEn] = useState(false)
  const [theme, setTheme] = useState('')
  const [prods, setProds] = useState<{ name: string; price: string }[]>([{ name: '', price: '' }])

  useEffect(() => { setD({ onboardingStartedAt: new Date().toISOString() }) }, [])
  useEffect(() => { setLang((l) => (l === 'en' ? l : TH ? 'th' : 'id')) }, [country])
  useEffect(() => { window.scrollTo(0, 0) }, [step])

  const category: Category = cat || (TH ? 'beauty' : 'modest')
  const themeId = theme || CATEGORY_THEME[category]
  const qIndex = QUESTIONS.indexOf(step)
  const pIndex = ALL_STEPS.indexOf(step)

  function chooseCountry(c: Country) {
    if (c === country) return
    app.setCountry(c)
    app.setUiLocale(c === 'TH' ? 'th' : 'id')
    setPhone(''); setPhoneErr('')
  }

  function sendCode() {
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 9 || digits.length > 13) return setPhoneErr(t('onb.phoneErr'))
    // The country follows the phone's country code (AC-ACC-6).
    const n = normalizePhone(country, phone)
    if (n.startsWith('+66') && country !== 'TH') chooseCountry('TH')
    if (n.startsWith('+62') && country !== 'ID') chooseCountry('ID')
    setD({ phone: n })
    setPhoneErr('')
    setChannel('whatsapp')
    setStep('code')
  }

  const next = () => setStep(ALL_STEPS[Math.min(ALL_STEPS.length - 1, pIndex + 1)])
  const back = () => {
    if (step === 'code' || step === 'email') return setStep('welcome')
    if (step === 'name') return setStep('welcome')
    setStep(ALL_STEPS[pIndex - 1])
  }

  function finish() {
    setStep('building')
    const list = prods.filter((p) => p.name.trim() && Number(p.price) > 0).slice(0, 3).map((p) => ({ name: p.name.trim(), price: Number(p.price) }))
    const h = handle.trim() ? (TH ? (handle.trim().startsWith('@') ? handle.trim() : '@' + handle.trim()) : normalizePhone('ID', handle)) : ''
    setTimeout(() => {
      const keepStart = useD.getState().onboardingStartedAt
      useD.getState().resetDash()
      app.startStore({ storeName: name.trim() || (TH ? 'ร้านของฉัน' : 'Toko Saya'), category, country, language: lang, chatHandle: h, themeId, products: list })
      if (useD.getState().demoKit) applyDemoKit()
      if (alsoEn && lang !== 'en') useApp.getState().updateDraft((d) => { d.extraLanguage = 'en' }, { undoable: false })
      setD({ onboardingStartedAt: keepStart, signedIn: true })
      navigate('/editor')
    }, 2000)
  }

  const skipBtn = (onSkip?: () => void) => <button className="btn btn-text" onClick={onSkip ?? next}>{t('core.skip')}</button>
  const progress = qIndex >= 0 || step === 'products' ? (
    <div className="onb-prog">
      <button className="btn btn-text btn-icon" onClick={back} aria-label={t('core.back')}><ArrowLeft size={18} /></button>
      <div className="onb-segs" role="progressbar" aria-valuemin={1} aria-valuemax={ALL_STEPS.length} aria-valuenow={pIndex + 1} aria-label={t('onb.progress')}>
        {ALL_STEPS.map((s, i) => <i key={s} className={i <= pIndex ? 'on' : ''} />)}
      </div>
      <span className="d-sub" style={{ whiteSpace: 'nowrap' }}>{step === 'products' ? t('onb.optional') : t('onb.qOf', { n: qIndex + 1, total: QUESTIONS.length })}</span>
    </div>
  ) : null

  let body
  switch (step) {
    case 'welcome':
      body = (
        <>
          <div className="onb-hero">
            <span className="onb-demo">{t('onb.demoBadge')}</span>
            <h1 style={{ marginTop: 12 }}>{t('onb.welcome.h')}</h1>
            <p className="onb-lead">{t('onb.welcome.lead')}</p>
          </div>
          <div className="field">
            <span className="t-label">{t('onb.country')}</span>
            <Segmented<Country> label={t('onb.country')} value={country} onChange={chooseCountry} options={[{ value: 'TH', label: t('onb.thailand') }, { value: 'ID', label: t('onb.indonesia') }]} />
          </div>
          <Field label={t('onb.phone')} error={phoneErr} help={t('onb.phoneHelp', { ex: TH ? '081 234 5678 / +66 81 234 5678' : '0812 3456 7890 / +62 812 3456 7890' })}>
            <input className={`input ${phoneErr ? 'error' : ''}`} style={{ minHeight: 44, fontSize: 16 }} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setPhoneErr('') }} onKeyDown={(e) => e.key === 'Enter' && sendCode()} placeholder={TH ? '081 234 5678' : '0812 3456 7890'} />
          </Field>
          <button className="btn btn-primary btn-lg" onClick={sendCode}>{t('onb.sendCode')}</button>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="d-link" onClick={() => setStep('email')}>{t('onb.useEmail')}</button>
          </div>
          <p className="t-helper" style={{ margin: 0, textAlign: 'center' }}>{t('onb.demoNote')}</p>
        </>
      )
      break
    case 'code':
      body = <CodeStep phone={normalizePhone(country, phone)} channel={channel} onSms={() => { setChannel('sms'); app.toast(t('onb.smsSent')) }} onEmail={() => setStep('email')} onBack={() => setStep('welcome')} onDone={() => setStep('name')} />
      break
    case 'email':
      body = (
        <>
          <div><h1 className="onb-h">{t('onb.email.h')}</h1><p className="onb-lead">{t('onb.email.lead')}</p></div>
          <Field label={t('onb.email')}><input className="input" style={{ minHeight: 44, fontSize: 16 }} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></Field>
          <div className="onb-foot">
            <button className="btn btn-text" onClick={() => setStep('welcome')}>{t('core.back')}</button>
            <span className="spacer" />
            <button className="btn btn-primary" disabled={!/.+@.+\..+/.test(email)} onClick={() => { app.toast(t('onb.linkSent')); setStep('name') }}>{t('onb.email.send')}</button>
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.email.demo')}</p>
        </>
      )
      break
    case 'name':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.name.h')}</h1><p className="onb-lead">{t('onb.name.lead')}</p></div>
          <Field label={t('onb.name.label')} error={nameErr ? t('onb.name.err') : undefined}>
            <input className={`input ${nameErr ? 'error' : ''}`} style={{ minHeight: 48, fontSize: 17 }} autoFocus value={name} onChange={(e) => { setName(e.target.value); setNameErr(false) }} onKeyDown={(e) => e.key === 'Enter' && (name.trim() ? next() : setNameErr(true))} placeholder={t('onb.name.ph')} maxLength={40} />
          </Field>
          <div className="onb-foot sticky"><span className="spacer" /><button className="btn btn-primary btn-lg" onClick={() => (name.trim() ? next() : setNameErr(true))}>{t('core.next')}</button></div>
        </>
      )
      break
    case 'cat':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.cat.h')}</h1><p className="onb-lead">{t('onb.cat.lead')}</p></div>
          <div className="onb-cats" role="radiogroup" aria-label={t('onb.cat.h')}>
            {CATS.map((c) => (
              <button key={c} role="radio" aria-checked={cat === c} className="onb-cat" onClick={() => { setCat(c); setTheme('') }}>
                <span className="pic"><Art k={CAT_ART[c]} /></span>
                <span className="lbl"><b>{t('onb.cat.' + c)}</b><span className="d-sub">{t('onb.cat.' + c + '.eg')}</span></span>
                <span className="ck"><Check size={13} strokeWidth={3} /></span>
              </button>
            ))}
          </div>
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" disabled={!cat} onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    case 'where': {
      const opts = ['shopee', 'lazada', 'tiktok', ...(TH ? [] : ['tokopedia']), 'chat', 'social']
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.where.h')}</h1><p className="onb-lead">{t('onb.where.lead')}</p></div>
          <div className="onb-chips">
            {opts.map((o) => (
              <button key={o} className="onb-chip" aria-pressed={where.includes(o)} onClick={() => setWhere((w) => (w.includes(o) ? w.filter((x) => x !== o) : [...w, o]))}>
                <span className="box">{where.includes(o) && <Check size={12} strokeWidth={3} />}</span>{t('onb.where.' + o, { app: chatApp })}
              </button>
            ))}
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.where.note')}</p>
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'chat':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{TH ? t('onb.chat.hTH') : t('onb.chat.hID')}</h1><p className="onb-lead">{t('onb.chat.lead', { app: chatApp })}</p></div>
          <Field label={TH ? t('onb.chat.lineLabel') : t('onb.chat.waLabel')} help={TH ? t('onb.chat.lineHelp') : t('onb.chat.waHelp')}>
            <input className="input" style={{ minHeight: 48, fontSize: 17 }} value={handle} onChange={(e) => setHandle(e.target.value)} placeholder={TH ? '@yourshop' : '0812 3456 7890'} inputMode={TH ? 'text' : 'tel'} autoFocus />
          </Field>
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    case 'lang': {
      const native: Locale = TH ? 'th' : 'id'
      const labels: Record<Locale, string> = { th: 'ไทย (Thai)', id: 'Bahasa Indonesia', en: 'English' }
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.lang.h')}</h1><p className="onb-lead">{t('onb.lang.lead')}</p></div>
          <div className="d-stack" style={{ gap: 8 }} role="radiogroup" aria-label={t('onb.lang.h')}>
            {[native, 'en' as Locale].map((l) => (
              <button key={l} role="radio" aria-checked={lang === l} className="onb-radio" onClick={() => setLang(l)}>
                <span className="d-dot" /><span><b style={{ fontWeight: 600 }}>{labels[l]}</b>{l === native && <span className="d-sub" style={{ display: 'block' }}>{t('onb.lang.recommended')}</span>}</span>
              </button>
            ))}
          </div>
          {lang !== 'en' && (
            <button className="onb-chip" style={{ alignSelf: 'flex-start' }} aria-pressed={alsoEn} onClick={() => setAlsoEn((v) => !v)}>
              <span className="box">{alsoEn && <Check size={12} strokeWidth={3} />}</span>{t('onb.lang.alsoEn')}
            </button>
          )}
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.lang.note')}</p>
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'style':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.style.h')}</h1><p className="onb-lead">{t('onb.style.lead')}</p></div>
          <StylePicker category={category} country={country} lang={lang} storeName={name || (TH ? 'ร้านของฉัน' : 'Toko Saya')} value={themeId} onChange={setTheme} recommended={CATEGORY_THEME[category]} />
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    case 'products':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.prod.h')}</h1><p className="onb-lead">{t('onb.prod.lead')}</p></div>
          <div className="d-stack" style={{ gap: 8 }}>
            {prods.map((p, i) => (
              <div className="onb-prod" key={i}>
                <input className="input" style={{ minHeight: 44 }} aria-label={t('onb.prod.name')} placeholder={t('onb.prod.name')} value={p.name} onChange={(e) => setProds((x) => x.map((y, j) => (j === i ? { ...y, name: e.target.value } : y)))} />
                <input className="input" style={{ minHeight: 44 }} inputMode="numeric" aria-label={t('onb.prod.price')} placeholder={t('onb.prod.price')} value={p.price} onChange={(e) => setProds((x) => x.map((y, j) => (j === i ? { ...y, price: e.target.value.replace(/\D/g, '') } : y)))} />
                {prods.length > 1 ? <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => setProds((x) => x.filter((_, j) => j !== i))}><X size={16} /></button> : <span />}
              </div>
            ))}
            {prods.length < 3 && <button className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setProds((x) => [...x, { name: '', price: '' }])}><Plus size={14} />{t('onb.prod.add')}</button>}
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.prod.note')}</p>
          <div className="onb-foot sticky"><button className="btn btn-text" onClick={finish}>{t('onb.prod.skip')}</button><span className="spacer" /><button className="btn btn-primary btn-lg" onClick={finish}>{t('onb.prod.build')}</button></div>
        </>
      )
      break
    case 'building':
      body = <Building />
      break
  }

  return (
    <div className="onb ui">
      <header className="onb-top">
        <span className="onb-brand"><span className="onb-mark" aria-hidden>P</span>{t('core.brand')}</span>
        <span className="spacer" />
        <UiLanguageSelect compact />
      </header>
      <main className="onb-main">
        <div className={`onb-card ${step === 'style' ? 'wide' : ''} ${step === 'building' ? 'onb-build' : ''}`} key={step}>{body}</div>
      </main>
    </div>
  )
}

function CodeStep({ phone, channel, onSms, onEmail, onBack, onDone }: { phone: string; channel: 'whatsapp' | 'sms'; onSms: () => void; onEmail: () => void; onBack: () => void; onDone: () => void }) {
  const t = useT()
  const country = useApp((s) => s.country)
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [busy, setBusy] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => { refs.current[0]?.focus() }, [])
  const put = (i: number, v: string) => {
    const clean = v.replace(/\D/g, '')
    if (!clean) { setDigits((d) => d.map((x, j) => (j === i ? '' : x))); return }
    const nd = [...digits]
    clean.split('').slice(0, 6 - i).forEach((c, k) => { nd[i + k] = c })
    setDigits(nd)
    const target = Math.min(5, i + clean.length)
    refs.current[target]?.focus()
    if (nd.every(Boolean)) { setBusy(true); setTimeout(onDone, 700) }
  }
  const app = channel === 'whatsapp' ? (country === 'TH' ? 'WhatsApp' : 'WhatsApp') : 'SMS'
  return (
    <>
      <div>
        <h1 className="onb-h">{t('onb.code.h')}</h1>
        <p className="onb-lead">{t('onb.code.lead', { app, phone })}</p>
      </div>
      <div className="onb-code" role="group" aria-label={t('onb.code.h')}>
        {digits.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el }} value={d} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={6} aria-label={`${i + 1}/6`}
            onChange={(e) => put(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus() }} />
        ))}
      </div>
      {busy && <div className="row" role="status"><span className="d-spin" />{t('onb.code.checking')}</div>}
      <span className="onb-demo">{t('onb.code.demo')}</span>
      <div className="row" style={{ flexWrap: 'wrap', gap: 4 }}>
        {channel === 'whatsapp' && <button className="btn btn-secondary btn-sm" onClick={onSms}>{t('onb.code.sms')}</button>}
        <button className="btn btn-secondary btn-sm" onClick={onEmail}>{t('onb.code.email')}</button>
        <button className="btn btn-text btn-sm" onClick={onBack}>{t('onb.code.change')}</button>
      </div>
    </>
  )
}

function useBoxWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    setW(ref.current.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

function StylePreview({ themeId, category, country, lang, storeName }: { themeId: string; category: Category; country: Country; lang: Locale; storeName: string }) {
  const [ref, w] = useBoxWidth<HTMLDivElement>()
  const doc = useMemo(() => generateStore({ storeName, category, country, language: lang, themeId }).doc, [themeId, category, country, lang, storeName])
  const W = 1100
  const scale = w ? w / W : 0.2
  return (
    <div className="shot" ref={ref} aria-hidden>
      <div style={{ width: W, transform: `scale(${scale})` }}>
        <StoreHome doc={doc} width={W} ctx={{ mode: 'preview', device: 'desktop', go: () => {} }} />
      </div>
    </div>
  )
}

function StylePicker({ category, country, lang, storeName, value, onChange, recommended }: { category: Category; country: Country; lang: Locale; storeName: string; value: string; onChange: (id: string) => void; recommended: string }) {
  const t = useT()
  const list = [...THEMES].sort((a, b) => (a.id === recommended ? -1 : b.id === recommended ? 1 : 0))
  return (
    <div className="onb-styles" role="radiogroup" aria-label={t('onb.style.h')}>
      {list.map((th) => (
        <div key={th.id} role="radio" tabIndex={0} aria-checked={value === th.id} className="onb-style" onClick={() => onChange(th.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(th.id) } }}>
          <StylePreview themeId={th.id} category={category} country={country} lang={lang} storeName={storeName} />
          <span className="cap">
            <b style={{ fontWeight: 600 }}>{themeById(th.id).name}</b>
            <span className="d-sub">{t('onb.style.' + THEME_CAT[th.id])}</span>
            {th.id === recommended && <span className="badge badge-info" style={{ alignSelf: 'flex-start', marginTop: 2 }}>{t('onb.style.rec')}</span>}
          </span>
        </div>
      ))}
    </div>
  )
}

function Building() {
  const t = useT()
  const [n, setN] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setN(1), 500)
    const b = setTimeout(() => setN(2), 1100)
    const c = setTimeout(() => setN(3), 1700)
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c) }
  }, [])
  const items = [t('onb.build.1'), t('onb.build.2'), t('onb.build.3')]
  return (
    <>
      <div className="onb-orbit" aria-hidden><i /><i /></div>
      <h1 className="onb-h">{t('onb.build.h')}</h1>
      <ul aria-live="polite">{items.map((x, i) => <li key={i} className={n > i ? 'on' : ''}><span className="tk">{n > i && <Check size={12} strokeWidth={3} />}</span>{x}</li>)}</ul>
      <div className="onb-bar" aria-hidden><i /></div>
    </>
  )
}
