// Onboarding: sign in, then two big cards. "Describe your business" asks 6 short questions, saves every answer and ends on
// one recommended template with the rest below it, closest match first. "Pick a template myself" goes straight to the list.
// Everything is fake: any 6-digit code works. The page's own address (#/) always opens the sign-in screen; signing in clears
// what this browser had before, so each interview starts clean. Until then nothing is lost, and a link leads back to it.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Plus, X } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { currentPath, navigate } from '../lib/router'
import { UiLanguageSelect, Field, Segmented } from '../ui/kit'
import type { Category } from '../data/sample'
import type { Country, Locale } from '../types'
import { useD } from '../dashboard/dstore'
import { CITIES } from '../dashboard/SetDelivery'
import { normalizePhone } from '../dashboard/SetStore'
import { templatePicture } from '../gallery/Gallery'
import { THEMES } from '../themes'
import { fontStack, loadFonts } from '../themes/fonts'
import { FEELS, type Feel } from '../themes/match'
import { startInterview } from '../start/demoKit'
import { PLACES, useAnswers, type Path, type Step } from './answers'
import { buildStore, matchesFor } from './build'
import { Templates } from './Templates'
import './onboarding.css'

type Channel = 'whatsapp' | 'sms'
// One question per screen. The progress bar has exactly one segment per question (ONB-02, ONB-08).
const QUESTIONS: Step[] = ['about', 'cat', 'feel', 'where', 'buyers', 'products']
const CATS: Category[] = ['beauty', 'fashion', 'streetwear', 'home', 'food', 'modest', 'gadgets', 'homewear', 'other']
const MAX_CATS = 2
const FEEL_FONT: Record<Feel, string> = { calm: 'Cormorant Garamond', bold: 'Kanit', warm: 'Baloo 2' }

export function Onboarding({ first }: { first?: boolean }) {
  const t = useT()
  const app = useApp()
  const country = app.country
  const TH = country === 'TH'
  const chatApp = TH ? 'LINE' : 'WhatsApp'
  const setD = useD((d) => d.set)
  // Every answer lives in a saved store, so a closed tab loses nothing.
  const a = useAnswers()
  const { step: savedStep, name, about, city, cats, otherText, feel, where, links, handle, noChat, alsoEn, prods } = a
  const signIn = first || savedStep === 'welcome'
  const [byEmail, setByEmail] = useState(false)
  const step: Step = signIn ? (byEmail ? 'email' : 'welcome') : savedStep
  const native: Locale = TH ? 'th' : 'id'
  const lang = a.lang ?? native
  const setStep = (s: Step) => a.set({ step: s })
  // The country on the sign-in screen. It only reaches the store when they sign in: changing it earlier would clear a store that is still there.
  const [pick, setPick] = useState<Country>(country)
  const pickTH = pick === 'TH'
  const [phone, setPhone] = useState('')
  const [phoneErr, setPhoneErr] = useState('')
  const [email, setEmail] = useState('')
  const [channel, setChannel] = useState<Channel>(pickTH ? 'sms' : 'whatsapp')
  const [nameErr, setNameErr] = useState(false)

  useEffect(() => {
    // Opened again after a refresh: the code screen has no phone number any more, and the building screen has no timer.
    if (savedStep === 'code' || savedStep === 'email') setStep('welcome')
    if (savedStep === 'building') setStep('products')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  useEffect(() => { if (step === 'cat' || step === 'feel') loadFonts(Object.values(FEEL_FONT)) }, [step]) // one question early, so the words do not jump
  useEffect(() => {
    if (!signIn) return setByEmail(false)
    // A country tapped here but not signed in with leaves the store as it was, so the screen language goes back with it.
    const asSaved = () => { const s = useApp.getState(); s.matchUiLocale(s.country); setPick(s.country) }
    asSaved()
    return asSaved
  }, [signIn])

  // Something to go back to: a store that was worked on (also one opened by its address, without these questions), or questions half answered.
  const answering = savedStep !== 'welcome' && savedStep !== 'code' && savedStep !== 'email'
  const worked = !!app.live || app.changesSincePublish > 0 || (!app.onboarded && app.products.length > 0)
  const resume = answering && !worked ? '/onboarding' : app.onboarded || worked ? '/dashboard' : undefined
  const qIndex = QUESTIONS.indexOf(step)
  const rootRef = useRef<HTMLDivElement>(null)

  // ONB-08: keep the focused input above the sticky Next bar and the keyboard.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const bar = () => root.querySelector<HTMLElement>('.onb-foot.sticky')
    const setBarVar = () => root.style.setProperty('--onb-bar-h', `${bar()?.offsetHeight ?? 0}px`)
    const reveal = () => {
      const el = document.activeElement as HTMLElement | null
      if (el && root.contains(el) && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
    setBarVar()
    const ro = new ResizeObserver(setBarVar)
    const b = bar(); if (b) ro.observe(b)
    const onFocus = () => { setBarVar(); setTimeout(reveal, 50); setTimeout(reveal, 350) }
    root.addEventListener('focusin', onFocus)
    window.visualViewport?.addEventListener('resize', reveal)
    return () => { ro.disconnect(); root.removeEventListener('focusin', onFocus); window.visualViewport?.removeEventListener('resize', reveal) }
  }, [step])

  function chooseCountry(c: Country) {
    if (c === pick) return
    setPick(c)
    app.matchUiLocale(c)
    setPhone(''); setPhoneErr('')
  }

  /** Signing in is the start of a new store: everything this browser had before goes. */
  function begin(c: Country, step: Step, phone = '', message?: string) {
    startInterview(c)
    setD({ phone, onboardingStartedAt: new Date().toISOString() })
    setPick(c)
    setStep(step)
    // a message belongs to the page it is first shown on, so it waits for the new page
    const say = () => { if (message) app.toast(message) }
    if (currentPath() === '/onboarding') return say()
    window.addEventListener('hashchange', () => setTimeout(say), { once: true })
    navigate('/onboarding')
  }

  function sendCode() {
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 9 || digits.length > 13) return setPhoneErr(t('onb.phoneErr'))
    // The country follows the phone's country code (AC-ACC-6).
    const n = normalizePhone(pick, phone)
    const c: Country = n.startsWith('+66') ? 'TH' : n.startsWith('+62') ? 'ID' : pick
    setPhoneErr('')
    setChannel(c === 'TH' ? 'sms' : 'whatsapp')
    begin(c, 'code', n)
  }

  const next = () => (step === 'products' ? finish() : setStep(QUESTIONS[qIndex + 1]))
  const back = () => setStep(qIndex > 0 ? QUESTIONS[qIndex - 1] : 'choose')
  const start = (path: Path) => a.set({ path, step: path === 'describe' ? 'about' : 'templates' })

  function finish() {
    setStep('building')
    setTimeout(() => {
      const now = useAnswers.getState()
      if (now.step !== 'building') return // left the page in the meantime
      buildStore(now, matchesFor(now)[0].theme.id)
      now.set({ step: 'templates' })
    }, 2000)
  }

  const skipBtn = (onSkip = next, label = t('core.skip')) => <button className="btn btn-text" onClick={() => onSkip()}>{label}</button>
  const progress = qIndex >= 0 ? (
    <div className="onb-prog">
      <button className="btn btn-text btn-icon" onClick={back} aria-label={t('core.back')}><ArrowLeft size={18} /></button>
      <div className="onb-segs" role="progressbar" aria-valuemin={1} aria-valuemax={QUESTIONS.length} aria-valuenow={qIndex + 1} aria-label={t('onb.progress')}>
        {QUESTIONS.map((s, i) => <i key={s} className={i <= qIndex ? 'on' : ''} />)}
      </div>
      <span className="d-sub" style={{ whiteSpace: 'nowrap' }}>{t('onb.qOf', { n: qIndex + 1, total: QUESTIONS.length })}{step === 'products' ? ` · ${t('onb.optional')}` : ''}</span>
    </div>
  ) : null
  const saved = <p className="onb-saved"><Check size={14} strokeWidth={2.5} />{t('onb.saved')}</p>

  if (step === 'templates') return <Templates onBack={() => setStep(a.path === 'describe' ? 'products' : 'choose')} onDescribe={() => start('describe')} />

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
            <Segmented<Country> label={t('onb.country')} value={pick} onChange={chooseCountry} options={[{ value: 'TH', label: t('onb.thailand') }, { value: 'ID', label: t('onb.indonesia') }]} />
          </div>
          <Field label={t('onb.phone')} error={phoneErr} help={t('onb.phoneHelp', { ex: pickTH ? '081 234 5678 / +66 81 234 5678' : '0812 3456 7890 / +62 812 3456 7890' })}>
            <input className={`input ${phoneErr ? 'error' : ''}`} style={{ minHeight: 44, fontSize: 16 }} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setPhoneErr('') }} onKeyDown={(e) => e.key === 'Enter' && sendCode()} placeholder={pickTH ? '081 234 5678' : '0812 3456 7890'} />
          </Field>
          <button className="btn btn-primary btn-lg" onClick={sendCode}>{t('onb.sendCode')}</button>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="d-link" onClick={() => setByEmail(true)}>{t('onb.useEmail')}</button>
          </div>
          <p className="t-helper" style={{ margin: 0, textAlign: 'center' }}>{t('onb.demoNote')}</p>
          {resume && (
            <div className="onb-resume">
              <button className="btn btn-secondary" onClick={() => navigate(resume)}>{t('onb.resume')}</button>
              <p className="t-helper">{t('onb.resumeNote')}</p>
            </div>
          )}
        </>
      )
      break
    case 'code':
      body = <CodeStep phone={normalizePhone(country, phone)} channel={channel} onChannel={(c) => { setChannel(c); app.toast(t(c === 'sms' ? 'onb.smsSent' : 'onb.waSent')) }} onEmail={() => { setStep('welcome'); setByEmail(true) }} onBack={() => setStep('welcome')} onDone={() => setStep('choose')} />
      break
    case 'email':
      body = (
        <>
          <div><h1 className="onb-h">{t('onb.email.h')}</h1><p className="onb-lead">{t('onb.email.lead')}</p></div>
          <Field label={t('onb.email')}><input className="input" style={{ minHeight: 44, fontSize: 16 }} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></Field>
          <div className="onb-foot">
            <button className="btn btn-text" onClick={() => setByEmail(false)}>{t('core.back')}</button>
            <span className="spacer" />
            <button className="btn btn-primary" disabled={!/.+@.+\..+/.test(email)} onClick={() => begin(pick, 'choose', '', t('onb.linkSent'))}>{t('onb.email.send')}</button>
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.email.demo')}</p>
        </>
      )
      break
    case 'choose':
      body = (
        <>
          <div className="onb-choose-h"><h1>{t('onb.choose.h')}</h1><p className="onb-lead">{t('onb.choose.lead')}</p></div>
          <div className="onb-choose">
            <button className="onb-path" onClick={() => start('describe')}>
              <span className="pic onb-pic-ask" aria-hidden>
                <span className="q">{t('onb.cat.h')}</span>
                <span className="as">{(['food', 'home', 'beauty'] as Category[]).map((c, i) => <i key={c} className={i === 0 ? 'on' : ''}>{t('onb.cat.' + c)}</i>)}</span>
                <span className="q two">{t('onb.feel.h')}</span>
                <span className="as">{FEELS.map((f, i) => <i key={f} className={i === 2 ? 'on' : ''}>{t('gal.mood.' + f)}</i>)}</span>
              </span>
              <span className="txt"><b>{t('onb.choose.describe')}</b><span>{t('onb.choose.describeLine')}</span></span>
              <span className="go">{t('onb.choose.describeGo')}<ArrowRight size={16} /></span>
            </button>
            <button className="onb-path" onClick={() => start('manual')}>
              <span className="pic onb-pic-fan" aria-hidden>
                {['calm-home-living', 'chilli-jar', 'jelly'].map((id) => <img key={id} src={templatePicture(id, country, 't')} width={640} height={800} alt="" />)}
              </span>
              <span className="txt"><b>{t('onb.choose.pick')}</b><span>{t('onb.choose.pickLine', { n: THEMES.length })}</span></span>
              <span className="go">{t('onb.choose.pickGo')}<ArrowRight size={16} /></span>
            </button>
          </div>
        </>
      )
      break
    case 'about': {
      const go = () => (name.trim() ? next() : setNameErr(true))
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.about.h')}</h1><p className="onb-lead">{t('onb.about.lead')}</p></div>
          <Field label={t('onb.name.label')} error={nameErr ? t('onb.name.err') : undefined}>
            <input className={`input onb-in ${nameErr ? 'error' : ''}`} autoFocus value={name} onChange={(e) => { a.set({ name: e.target.value }); setNameErr(false) }} onKeyDown={(e) => e.key === 'Enter' && go()} placeholder={t('onb.name.ph')} maxLength={40} />
          </Field>
          <Field label={t('onb.about.label')} help={t('onb.about.help')}>
            <textarea className="textarea onb-in" rows={3} value={about} onChange={(e) => a.set({ about: e.target.value })} placeholder={t('onb.about.ph')} maxLength={240} />
          </Field>
          <Field label={t('onb.about.city')} help={t('onb.about.cityHelp')}>
            <input className="input onb-in" list="onb-cities" value={city} onChange={(e) => a.set({ city: e.target.value })} placeholder={t('dash.del.cityPh')} maxLength={40} />
          </Field>
          <datalist id="onb-cities">{CITIES[country].map((x) => <option key={x} value={x} />)}</datalist>
          {saved}
          <div className="onb-foot sticky"><span className="spacer" /><button className="btn btn-primary btn-lg" onClick={go}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'cat': {
      const toggle = (c: Category) => a.set({ cats: cats.includes(c) ? cats.filter((x) => x !== c) : [...cats.slice(cats.length >= MAX_CATS ? 1 : 0), c] })
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.cat.h')}</h1><p className="onb-lead">{t('onb.cat.lead')}</p></div>
          <div className="onb-cats" role="group" aria-label={t('onb.cat.h')}>
            {CATS.map((c) => (
              <button key={c} aria-pressed={cats.includes(c)} className="onb-cat" onClick={() => toggle(c)}>
                {/* photo credits: PHOTOS.md */}
                <img className="pic" src={`${import.meta.env.BASE_URL}onboarding/${c}.webp`} width={480} height={360} alt="" decoding="async" />
                <span className="lbl"><b>{t('onb.cat.' + c)}</b><span className="d-sub">{t('onb.cat.' + c + '.eg')}</span></span>
                <span className="ck"><Check size={13} strokeWidth={3} /></span>
              </button>
            ))}
          </div>
          {cats.includes('other') && (
            <Field label={t('onb.cat.otherLabel')}><input className="input" style={{ minHeight: 44, fontSize: 16 }} value={otherText} onChange={(e) => a.set({ otherText: e.target.value })} maxLength={40} placeholder={t('onb.cat.otherPh')} /></Field>
          )}
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.cat.max')}</p>
          {saved}
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" disabled={!cats.length} onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'feel': {
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.feel.h')}</h1><p className="onb-lead">{t('onb.feel.lead')}</p></div>
          <div className="onb-feels" role="group" aria-label={t('onb.feel.h')}>
            {FEELS.map((f) => (
              <button key={f} className="onb-cat onb-feel" aria-pressed={feel === f} onClick={() => a.set({ feel: feel === f ? null : f })}>
                {/* a tiny shop in that style, with a photo of what they sell: only the feel differs */}
                <span className={`onb-mini ${f}`} aria-hidden>
                  <b style={{ fontFamily: fontStack(FEEL_FONT[f]) }}>{t('onb.feel.word')}</b>
                  <img src={`${import.meta.env.BASE_URL}onboarding/${cats[0] ?? 'home'}.webp`} width={480} height={360} alt="" decoding="async" />
                </span>
                <span className="lbl"><b>{t('gal.mood.' + f)}</b><span className="d-sub">{t('onb.feel.' + f)}</span></span>
                <span className="ck"><Check size={13} strokeWidth={3} /></span>
              </button>
            ))}
          </div>
          {saved}
          <div className="onb-foot sticky">{skipBtn(() => a.set({ feel: null, step: 'where' }), t('onb.feel.skip'))}<span className="spacer" /><button className="btn btn-primary btn-lg" disabled={!feel} onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'where':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.where.h')}</h1><p className="onb-lead">{t('onb.where.lead')}</p></div>
          <div className="onb-chips">
            {PLACES[country].map((o) => (
              <button key={o} className="onb-chip" aria-pressed={where.includes(o)} onClick={() => a.set({ where: where.includes(o) ? where.filter((x) => x !== o) : [...where, o] })}>
                <span className="box">{where.includes(o) && <Check size={12} strokeWidth={3} />}</span>{t('dash.shop.link.' + o)}
              </button>
            ))}
          </div>
          {PLACES[country].filter((o) => where.includes(o)).map((o) => (
            <Field key={o} label={t('onb.where.link', { place: t('dash.shop.link.' + o) })}>
              <input className="input onb-in" inputMode="url" value={links[o] ?? ''} onChange={(e) => a.set({ links: { ...links, [o]: e.target.value } })} placeholder={t('dash.shop.linkPh')} />
            </Field>
          ))}
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.where.note')}</p>
          <p className="onb-reassure">{t('onb.where.next')}</p>
          {saved}
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    case 'buyers': {
      const labels: Record<Locale, string> = { th: 'ไทย (Thai)', id: 'Bahasa Indonesia', en: 'English' }
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.buyers.h')}</h1><p className="onb-lead">{t('onb.chat.lead', { app: chatApp })}</p></div>
          <Field label={TH ? t('onb.chat.lineLabel') : t('onb.chat.waLabel')} help={TH ? t('onb.chat.lineHelp') : t('onb.chat.waHelp')}>
            <input className="input onb-in" value={handle} disabled={noChat} onChange={(e) => a.set({ handle: e.target.value })} placeholder={TH ? '@yourshop' : '0812 3456 7890'} inputMode={TH ? 'text' : 'tel'} autoFocus />
          </Field>
          <button className="onb-chip" style={{ alignSelf: 'flex-start' }} aria-pressed={noChat} onClick={() => a.set({ noChat: !noChat, handle: '' })}>
            <span className="box">{noChat && <Check size={12} strokeWidth={3} />}</span>{t('onb.chat.none')}
          </button>
          <div className="field">
            <span className="t-label">{t('onb.lang.h')}</span>
            <div className="onb-langs" role="radiogroup" aria-label={t('onb.lang.h')}>
              {[native, 'en' as Locale].map((l) => (
                <button key={l} role="radio" aria-checked={lang === l} className="onb-radio" onClick={() => a.set({ lang: l })}><span className="d-dot" /><b style={{ fontWeight: 600 }}>{labels[l]}</b></button>
              ))}
            </div>
          </div>
          {lang !== 'en' && (
            <button className="onb-chip" style={{ alignSelf: 'flex-start' }} aria-pressed={alsoEn} onClick={() => a.set({ alsoEn: !alsoEn })}>
              <span className="box">{alsoEn && <Check size={12} strokeWidth={3} />}</span>{t('onb.lang.alsoEn')}
            </button>
          )}
          {saved}
          <div className="onb-foot sticky">{skipBtn()}<span className="spacer" /><button className="btn btn-primary btn-lg" onClick={next}>{t('core.next')}</button></div>
        </>
      )
      break
    }
    case 'products':
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.prod.h')}</h1><p className="onb-lead">{t('onb.prod.lead')}</p></div>
          <div className="d-stack" style={{ gap: 8 }}>
            {prods.map((p, i) => (
              <div className="onb-prod" key={i}>
                <input className="input" style={{ minHeight: 44 }} aria-label={t('onb.prod.name')} placeholder={t('onb.prod.name')} value={p.name} onChange={(e) => a.set({ prods: prods.map((y, j) => (j === i ? { ...y, name: e.target.value } : y)) })} />
                <input className="input" style={{ minHeight: 44 }} inputMode="numeric" aria-label={t('onb.prod.price')} placeholder={t('onb.prod.price')} value={p.price} onChange={(e) => a.set({ prods: prods.map((y, j) => (j === i ? { ...y, price: e.target.value.replace(/\D/g, '') } : y)) })} />
                {prods.length > 1 ? <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => a.set({ prods: prods.filter((_, j) => j !== i) })}><X size={16} /></button> : <span />}
              </div>
            ))}
            {prods.length < 3 && <button className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => a.set({ prods: [...prods, { name: '', price: '' }] })}><Plus size={14} />{t('onb.prod.add')}</button>}
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('onb.prod.note')}</p>
          {saved}
          <div className="onb-foot sticky"><button className="btn btn-text" onClick={finish}>{t('onb.prod.skip')}</button><span className="spacer" /><button className="btn btn-primary btn-lg" onClick={finish}>{t('onb.prod.build')}</button></div>
        </>
      )
      break
    case 'building':
      body = <Building />
      break
  }

  return (
    <div className="onb ui" ref={rootRef}>
      <header className="onb-top">
        <span className="onb-brand"><span className="onb-mark" aria-hidden>P</span>{t('core.brand')}</span>
        <span className="spacer" />
        <UiLanguageSelect compact country={signIn ? pick : undefined} />
      </header>
      <main className="onb-main">
        <div className={`onb-card ${step === 'building' ? 'onb-build' : ''} ${step === 'choose' ? 'onb-bare' : ''}`} key={step}>{body}</div>
      </main>
    </div>
  )
}

function CodeStep({ phone, channel, onChannel, onEmail, onBack, onDone }: { phone: string; channel: Channel; onChannel: (c: Channel) => void; onEmail: () => void; onBack: () => void; onDone: () => void }) {
  const t = useT()
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [busy, setBusy] = useState(false)
  const [more, setMore] = useState(false)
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
  // Thailand: SMS first (many Thai sellers do not use WhatsApp). Indonesia: WhatsApp first. The screen names the channel used.
  const app = channel === 'whatsapp' ? 'WhatsApp' : 'SMS'
  const other: Channel = channel === 'whatsapp' ? 'sms' : 'whatsapp'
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
        {!more && <button className="btn btn-secondary btn-sm" aria-expanded={more} onClick={() => setMore(true)}>{t('onb.code.other')}</button>}
        {more && <button className="btn btn-secondary btn-sm" onClick={() => { onChannel(other); setMore(false) }}>{t(other === 'sms' ? 'onb.code.viaSms' : 'onb.code.viaWa')}</button>}
        {more && <button className="btn btn-secondary btn-sm" onClick={onEmail}>{t('onb.code.email')}</button>}
        <button className="btn btn-text btn-sm" onClick={onBack}>{t('onb.code.change')}</button>
      </div>
    </>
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
