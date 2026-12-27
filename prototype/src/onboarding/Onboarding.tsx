// Onboarding: sign in, then two big cards. "Describe your business" asks 6 short questions, saves every answer and ends on
// one recommended template with the rest below it, closest match first. "Pick a template myself" goes straight to the list.
// Everything is fake: any 6-digit code works.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Plus, X, Smartphone, Shirt, Sparkles, Watch } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { UiLanguageSelect, Field, Segmented } from '../ui/kit'
import { Art } from '../data/art'
import { CATEGORY_TYPE, type Category } from '../data/sample'
import type { Country, Locale } from '../types'
import { useD } from '../dashboard/dstore'
import { CITIES } from '../dashboard/SetDelivery'
import { normalizePhone } from '../dashboard/SetStore'
import { templatePicture } from '../gallery/Gallery'
import { THEMES } from '../themes'
import { FEELS, hasFeel } from '../themes/match'
import { PLACES, useAnswers, type Path, type Step } from './answers'
import { buildStore, matchesFor } from './build'
import { Templates } from './Templates'
import './onboarding.css'

type Channel = 'whatsapp' | 'sms'
// One question per screen. The progress bar has exactly one segment per question (ONB-02, ONB-08).
const QUESTIONS: Step[] = ['about', 'cat', 'feel', 'where', 'buyers', 'products']
const CATS: Category[] = ['beauty', 'fashion', 'streetwear', 'home', 'food', 'modest', 'gadgets', 'homewear', 'other']
const MAX_CATS = 2
// Only categories with drawn sample art show a picture; the rest show an icon (never another product's photo).
const CAT_ART: Partial<Record<Category, string>> = { beauty: 'beauty-1', fashion: 'fashion-3', home: 'home-1', food: 'food-1', modest: 'modest-1' }
const CAT_ICON: Partial<Record<Category, typeof Shirt>> = { streetwear: Watch, gadgets: Smartphone, homewear: Shirt, other: Sparkles }

export function Onboarding() {
  const t = useT()
  const app = useApp()
  const country = app.country
  const TH = country === 'TH'
  const chatApp = TH ? 'LINE' : 'WhatsApp'
  const setD = useD((d) => d.set)
  // Every answer lives in a saved store, so a closed tab loses nothing.
  const a = useAnswers()
  const { step, name, about, city, cats, otherText, feel, where, links, handle, noChat, alsoEn, prods } = a
  const native: Locale = TH ? 'th' : 'id'
  const lang = a.lang ?? native
  const setStep = (s: Step) => a.set({ step: s })
  const [phone, setPhone] = useState('')
  const [phoneErr, setPhoneErr] = useState('')
  const [email, setEmail] = useState('')
  const [channel, setChannel] = useState<Channel>(TH ? 'sms' : 'whatsapp')
  const [nameErr, setNameErr] = useState(false)

  useEffect(() => {
    if (!useD.getState().onboardingStartedAt || step === 'welcome') setD({ onboardingStartedAt: new Date().toISOString() })
    // Opened again after a refresh: the code screen has no phone number any more, and the building screen has no timer.
    if (step === 'code') setStep('welcome')
    if (step === 'building') setStep('products')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [step])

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
    if (c === country) return
    app.setCountry(c)
    app.matchUiLocale(c)
    a.set({ lang: null, handle: '', city: '', where: [], links: {} }) // these answers belong to the other country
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
    setChannel(n.startsWith('+62') ? 'whatsapp' : n.startsWith('+66') ? 'sms' : TH ? 'sms' : 'whatsapp')
    setStep('code')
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
      body = <CodeStep phone={normalizePhone(country, phone)} channel={channel} onChannel={(c) => { setChannel(c); app.toast(t(c === 'sms' ? 'onb.smsSent' : 'onb.waSent')) }} onEmail={() => setStep('email')} onBack={() => setStep('welcome')} onDone={() => setStep('choose')} />
      break
    case 'email':
      body = (
        <>
          <div><h1 className="onb-h">{t('onb.email.h')}</h1><p className="onb-lead">{t('onb.email.lead')}</p></div>
          <Field label={t('onb.email')}><input className="input" style={{ minHeight: 44, fontSize: 16 }} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></Field>
          <div className="onb-foot">
            <button className="btn btn-text" onClick={() => setStep('welcome')}>{t('core.back')}</button>
            <span className="spacer" />
            <button className="btn btn-primary" disabled={!/.+@.+\..+/.test(email)} onClick={() => { app.toast(t('onb.linkSent')); setStep('choose') }}>{t('onb.email.send')}</button>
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
            {CATS.map((c) => {
              const Icon = CAT_ICON[c]
              return (
                <button key={c} aria-pressed={cats.includes(c)} className="onb-cat" onClick={() => toggle(c)}>
                  <span className="pic">{CAT_ART[c] ? <Art k={CAT_ART[c]!} /> : <span className="ico">{Icon && <Icon size={28} strokeWidth={1.5} />}</span>}</span>
                  <span className="lbl"><b>{t('onb.cat.' + c)}</b><span className="d-sub">{t('onb.cat.' + c + '.eg')}</span></span>
                  <span className="ck"><Check size={13} strokeWidth={3} /></span>
                </button>
              )
            })}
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
      // the colours come from the real templates for what they sell
      const type = CATEGORY_TYPE[cats[0] ?? 'other']
      body = (
        <>
          {progress}
          <div><h1 className="onb-h">{t('onb.feel.h')}</h1><p className="onb-lead">{t('onb.feel.lead')}</p></div>
          <div className="onb-feels" role="group" aria-label={t('onb.feel.h')}>
            {FEELS.map((f) => {
              const th = THEMES.find((x) => x.type === type && hasFeel(x.mood, f))!
              return (
                <button key={f} className="onb-cat onb-feel" aria-pressed={feel === f} onClick={() => a.set({ feel: feel === f ? null : f })}>
                  <span className="sw" aria-hidden style={{ background: th.palette.background, color: th.palette.text, fontFamily: th.typography.heading.stack, fontWeight: th.style.heading.weight }}>Aa<i style={{ background: th.palette.primary }} /><i style={{ background: th.palette.accent }} /></span>
                  <span className="lbl"><b>{t('gal.mood.' + f)}</b><span className="d-sub">{t('onb.feel.' + f)}</span></span>
                  <span className="ck"><Check size={13} strokeWidth={3} /></span>
                </button>
              )
            })}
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
        <UiLanguageSelect compact />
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
