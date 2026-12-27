// The end of onboarding, laid out like a theme store page.
//  - After "Describe your business": one recommended template, large and running live, then all the others, closest match first.
//  - After "Pick a template myself": every template, with a filter by what the shop sells.
// "View demo" opens the running template on its own: scroll it, on a laptop, on a phone or full screen.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize, Monitor, Smartphone, X } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { UiLanguageSelect } from '../ui/kit'
import { useWinWidth } from '../editor/lib'
import { goInstead, useBackCloses } from '../lib/router'
import { templatePicture } from '../gallery/Gallery'
import { demoAddress, TemplateFrame } from '../gallery/Frame'
import { SELLER_TYPES, THEMES, type SellerType, type Theme } from '../themes'
import { useAnswers } from './answers'
import { applyLook, buildStore, matchesFor } from './build'
import '../gallery/gallery.css'
import './templates.css'

type Device = 'desktop' | 'phone'

export function Templates({ onBack, onDescribe }: { onBack: () => void; onDescribe: () => void }) {
  const t = useT()
  const answers = useAnswers()
  const uiLocale = useApp((s) => s.uiLocale)
  const describe = answers.path === 'describe'
  const matches = useMemo(() => (describe ? matchesFor(answers) : []), [describe, answers])
  const [open, setOpen] = useState<string>()

  const use = (id: string) => {
    if (describe) applyLook(id)
    else buildStore(answers, id)
    done.current = true
    goInstead('/editor') // the browser's Back button must not return here: it would build a new store
  }
  // Once a template is used, the next visit to onboarding starts at the beginning.
  const done = useRef(false)
  useEffect(() => () => { if (done.current) useAnswers.getState().set({ step: 'welcome' }) }, [])

  return (
    <div className="tp ui" lang={uiLocale}>
      <header className="tp-top">
        <button className="btn tp-ghost" onClick={onBack}><ArrowLeft size={16} />{t(describe ? 'onb.tpl.answers' : 'core.back')}</button>
        <span className="tp-brand"><span className="onb-mark" aria-hidden>P</span><span className="nm">{t('core.brand')}</span></span>
        <UiLanguageSelect compact />
      </header>
      {describe ? (
        <Recommended matches={matches} shop={answers.name.trim()} onOpen={setOpen} onUse={use} />
      ) : (
        <All onOpen={setOpen} onDescribe={onDescribe} />
      )}
      {open && <DemoView id={open} fresh={!describe} onClose={() => setOpen(undefined)} onUse={() => use(open)} />}
    </div>
  )
}

function Recommended({ matches, shop, onOpen, onUse }: { matches: ReturnType<typeof matchesFor>; shop: string; onOpen: (id: string) => void; onUse: (id: string) => void }) {
  const t = useT()
  const answers = useAnswers()
  const small = useWinWidth() < 768
  const [device, setDevice] = useState<Device>('desktop')
  const [best, ...rest] = matches
  const { id } = best.theme
  const name = t('editor.theme.' + id)
  // Only what really matched, in the seller's own words where we have them.
  const why = [
    ...(best.type ? [t('gal.type.' + best.theme.type)] : []),
    ...(best.feel && answers.feel ? [t('gal.mood.' + answers.feel)] : []),
    ...(best.word ? [`“${best.word}”`] : []),
  ]
  return (
    <main>
      <section className="tp-hero" aria-label={t('gal.preview', { name })}>
        {!small && <DeviceSwitch device={device} onChange={setDevice} />}
        <div className={`tp-win ${small || device === 'phone' ? 'phone' : ''}`} onClick={() => onOpen(id)}>
          <Live src={demoAddress(id)} name={name} device={small ? 'phone' : device} still />
        </div>
        <div className="tp-pill">
          <b>{name}</b>
          <span className="sub">{t('onb.tpl.free')} · {t('editor.suits.' + id)}</span>
          <span className="spacer" />
          <button className="btn tp-line" onClick={() => onOpen(id)}>{t('onb.tpl.demo')}</button>
          <button className="btn tp-solid" onClick={() => onUse(id)}>{t('gal.use')}</button>
        </div>
      </section>
      <div className="tp-page">
        <section className="tp-title">
          <div>
            <p className="tp-for">{shop ? t('onb.tpl.for', { shop }) : t('onb.tpl.forYou')}</p>
            <h1>{name}</h1>
            <p className="tp-suits">{t('editor.suits.' + id)}</p>
          </div>
          <div className="tp-price"><b>{t('onb.tpl.free')}</b><span>{t('onb.tpl.by')}</span></div>
          {why.length > 0 && <p className="tp-why"><span>{t('onb.tpl.why')}</span>{why.map((w) => <i key={w}>{w}</i>)}</p>}
          <p className="t-helper tp-note">{t('onb.tpl.examples')} {t('onb.tpl.note')}</p>
        </section>
        <More themes={rest.map((m) => m.theme)} onOpen={onOpen} />
      </div>
    </main>
  )
}

/** Every other template, closest match first. */
function More({ themes, onOpen }: { themes: Theme[]; onOpen: (id: string) => void }) {
  const t = useT()
  return (
    <section className="tp-more" aria-labelledby="tp-more-h">
      <div className="tp-more-h"><h2 id="tp-more-h">{t('onb.tpl.more')}</h2><p>{t('onb.tpl.count', { n: themes.length })} · {t('onb.tpl.moreLine')}</p></div>
      <Pages themes={themes} onOpen={onOpen} />
    </section>
  )
}

function All({ onOpen, onDescribe }: { onOpen: (id: string) => void; onDescribe: () => void }) {
  const t = useT()
  const [type, setType] = useState<SellerType | 'all'>('all')
  const chip = (v: SellerType | 'all', label: string) => <button key={v} className="gal-chip" aria-pressed={v === type} onClick={() => setType(v)}>{label}</button>
  return (
    <main className="tp-page tp-allpage">
      <h1>{t('onb.tpl.pick')}</h1>
      <p className="tp-suits">{t('onb.tpl.pickLine')} <button className="d-link" onClick={onDescribe}>{t('onb.tpl.unsure')}</button></p>
      <div className="gal-chips" role="group" aria-label={t('gal.types')}>{chip('all', t('gal.all'))}{SELLER_TYPES.map((x) => chip(x, t('gal.type.' + x)))}</div>
      <Pages key={type} themes={THEMES.filter((th) => type === 'all' || th.type === type)} onOpen={onOpen} />
    </main>
  )
}

const PER_PAGE = 32

/** A grid of templates, 32 to a page. The page buttons only show when there is a second page. */
function Pages({ themes, onOpen }: { themes: Theme[]; onOpen: (id: string) => void }) {
  const t = useT()
  const [page, setPage] = useState(0)
  const grid = useRef<HTMLUListElement>(null)
  const pages = Math.ceil(themes.length / PER_PAGE)
  const go = (n: number) => { setPage(n); grid.current!.scrollIntoView({ block: 'start' }) }
  return (
    <>
      <ul ref={grid} className="tp-grid">{themes.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((th) => <Card key={th.id} th={th} onOpen={onOpen} />)}</ul>
      {pages > 1 && (
        <nav className="tp-pages" aria-label={t('onb.tpl.pages')}>
          <button className="btn" aria-label={t('onb.tpl.prevPage')} disabled={page === 0} onClick={() => go(page - 1)}><ChevronLeft size={18} /></button>
          {Array.from({ length: pages }, (_, n) => <button key={n} className="btn" aria-label={t('onb.tpl.page', { n: n + 1 })} aria-current={n === page ? 'page' : undefined} onClick={() => go(n)}>{n + 1}</button>)}
          <button className="btn" aria-label={t('onb.tpl.nextPage')} disabled={page === pages - 1} onClick={() => go(page + 1)}><ChevronRight size={18} /></button>
        </nav>
      )}
    </>
  )
}

function Card({ th, onOpen }: { th: Theme; onOpen: (id: string) => void }) {
  const t = useT()
  const country = useApp((s) => s.country)
  return (
    <li>
      <button className="tp-card" data-theme-id={th.id} onClick={() => onOpen(th.id)}>
        <img src={templatePicture(th.id, country, 't')} width={640} height={800} alt="" loading="lazy" decoding="async" />
        <b>{t('editor.theme.' + th.id)}</b>
        <span>{t('editor.suits.' + th.id)}</span>
      </button>
    </li>
  )
}

function DeviceSwitch({ device, onChange, onFull }: { device: Device; onChange: (d: Device) => void; onFull?: () => void }) {
  const t = useT()
  return (
    <div className="tp-dev" role="group" aria-label={t('gal.screen')}>
      <button aria-label={t('gal.laptop')} title={t('gal.laptop')} aria-pressed={device === 'desktop'} onClick={() => onChange('desktop')}><Monitor size={18} /></button>
      <button aria-label={t('gal.phone')} title={t('gal.phone')} aria-pressed={device === 'phone'} onClick={() => onChange('phone')}><Smartphone size={18} /></button>
      {onFull && <button aria-label={t('onb.tpl.full')} title={t('onb.tpl.full')} onClick={onFull}><Maximize size={18} /></button>}
    </div>
  )
}

/** The running template, as wide as the box it sits in. Laptop = a 1280 px page made smaller, phone = 390 px, screen = this screen as it is. */
function Live({ src, name, device, still, onEscape }: { src: string; name: string; device: Device | 'screen'; still?: boolean; onEscape?: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current!
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    return () => ro.disconnect()
  }, [])
  const w = device === 'phone' ? 390 : device === 'desktop' ? 1280 : size.w
  const scale = size.w / w
  // still: the picture on the page is only looked at. Clicks and the Tab key go past it; the demo is where you use it.
  return (
    <div className="tp-live gal-frame" ref={ref} {...(still ? { inert: '' } : {})}>
      {size.w > 0 && <TemplateFrame key={device} src={src} name={name} width={w} height={size.h / scale} scale={scale} onEscape={onEscape} />}
    </div>
  )
}

function DemoView({ id, fresh, onClose, onUse }: { id: string; fresh: boolean; onClose: () => void; onUse: () => void }) {
  const t = useT()
  const uiLocale = useApp((s) => s.uiLocale)
  const small = useWinWidth() < 768
  const [device, setDevice] = useState<Device>('desktop')
  const [full, setFull] = useState(false)
  const name = t('editor.theme.' + id)
  const back = () => (full ? setFull(false) : onClose())
  useBackCloses(() => { back(); return !full })

  const dialog = useRef<HTMLDialogElement>(null)
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
    return () => { if (opener?.isConnected) opener.focus({ preventScroll: true }) }
  }, [opener])

  const phone = !small && !full && device === 'phone'
  return (
    <dialog ref={dialog} className={`tp-demo ui ${full ? 'full' : ''}`} lang={uiLocale} aria-label={t('gal.preview', { name })} onCancel={(e) => { e.preventDefault(); back() }}>
      {!full && (
        <div className="tp-bar">
          <button className="btn tp-ghost tp-back" aria-label={t('gal.back')} onClick={onClose}><ChevronLeft size={20} /></button>
          <div className="tp-bar-name"><b>{name}</b><span>{t('onb.tpl.examples')}</span></div>
          {!small && <DeviceSwitch device={device} onChange={setDevice} onFull={() => setFull(true)} />}
          <button className="btn tp-try" onClick={onUse}>{t('gal.use')}</button>
        </div>
      )}
      <div className={`tp-win ${phone ? 'phone' : ''}`}>
        <Live src={demoAddress(id, { fresh })} name={name} device={small || full ? 'screen' : device} onEscape={back} />
      </div>
      {full && <button className="btn tp-solid tp-exit" autoFocus onClick={() => setFull(false)}><X size={16} />{t('onb.tpl.exitFull')}</button>}
    </dialog>
  )
}
