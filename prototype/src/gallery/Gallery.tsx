// The template gallery: a theme store inside the editor and onboarding.
// A grid of all templates with two filters, and a demo view that runs one template live in a frame.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { SELLER_TYPES, THEMES, themeById, type Mood, type SellerType, type Theme } from '../themes'
import { CATEGORY_TYPE, type Category } from '../data/sample'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Segmented, Toggle } from '../ui/kit'
import { useWinWidth } from '../editor/lib'
import { useBackCloses } from '../lib/router'
import { isVisibleProduct } from '../lib/payments'
import './gallery.css'

export interface GalleryProps {
  /** The template the store uses now (marked, and listed first in its type). */
  current?: string
  /** Seller type to filter by when it opens. */
  type?: SellerType
  onClose: () => void
  /** "Use this template". keepColours = the "Keep my colours" switch. The caller saves the draft. */
  onUse: (themeId: string, keepColours: boolean) => void
}

type MoodFilter = 'all' | 'calm' | 'bold' | 'warm'
const MOOD_FILTERS: MoodFilter[] = ['all', 'calm', 'bold', 'warm']
const inMood = (m: Mood, f: MoodFilter) => f === 'all' || m === f || (f === 'warm' && m === 'playful')

export function Gallery({ current, type, onClose, onUse }: GalleryProps) {
  const t = useT()
  const uiLocale = useApp((s) => s.uiLocale)
  const country = useApp((s) => s.country)
  const category = useApp((s) => s.draft.category) as Category | undefined
  const hasOwn = useApp((s) => s.products.some((p) => isVisibleProduct(p) && !!p.photos?.length))
  const phone = useWinWidth() < 768

  const [typeFilter, setType] = useState<SellerType | 'all'>(type ?? 'all')
  const [mood, setMood] = useState<MoodFilter>('all')
  const [openId, setOpenId] = useState<string>()
  // demo choices stay while the seller steps from template to template
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop')
  const [products, setProducts] = useState<'own' | 'examples'>(hasOwn ? 'own' : 'examples')
  const [keep, setKeep] = useState(false)

  // the shop's own type comes first; inside it, the template in use
  const [shopType] = useState<SellerType | undefined>(() => type ?? (category && CATEGORY_TYPE[category]) ?? (current ? themeById(current).type : undefined))
  const types = shopType ? [shopType, ...SELLER_TYPES.filter((x) => x !== shopType)] : SELLER_TYPES
  const shown = types
    .filter((x) => typeFilter === 'all' || x === typeFilter)
    .flatMap((x) => THEMES.filter((th) => th.type === x && inMood(th.mood, mood)).sort((a, b) => Number(b.id === current) - Number(a.id === current)))
  const grouped = typeFilter === 'all' && mood === 'all'

  const dialog = useRef<HTMLDialogElement>(null)
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
    return () => { if (opener?.isConnected) opener.focus() }
  }, [opener])

  const lastOpen = useRef<string>()
  useEffect(() => {
    if (openId) lastOpen.current = openId
    else if (lastOpen.current) {
      dialog.current!.querySelector<HTMLElement>(`[data-theme-id="${lastOpen.current}"]`)?.focus()
      lastOpen.current = undefined
    }
  }, [openId])

  const back = () => (openId ? setOpenId(undefined) : onClose())
  // Back in the browser: from a demo to the list, from the list out of the gallery
  useBackCloses(() => { back(); return !openId })

  const card = (th: Theme) => (
    <li key={th.id}>
      <button type="button" className="gal-card" data-theme-id={th.id} onClick={() => setOpenId(th.id)}>
        <span className="gal-pics">
          {phone ? (
            <img className="gal-pic-p" src={templatePicture(th.id, country, 'p')} width={340} height={1020} alt="" loading="lazy" decoding="async" />
          ) : (
            <>
              <img className="gal-pic-d" src={templatePicture(th.id, country, 'd')} width={720} height={630} alt="" loading="lazy" decoding="async" />
              <img className="gal-pic-over" src={templatePicture(th.id, country, 'p')} width={340} height={1020} alt="" loading="lazy" decoding="async" />
            </>
          )}
        </span>
        <span className="gal-name">{t('editor.theme.' + th.id)}</span>
        {th.id === current && <span className="badge badge-info gal-inuse">{t('gal.inUse')}</span>}
        <span className="gal-suits">{t('editor.suits.' + th.id)}</span>
      </button>
    </li>
  )

  const chip = <V extends string>(value: V, active: V, label: string, set: (v: V) => void) => (
    <button key={value} type="button" className="gal-chip" aria-pressed={value === active} onClick={() => set(value)}>{label}</button>
  )

  return (
    <dialog ref={dialog} className="gal ui" lang={uiLocale} aria-label={t('gal.title')}
      onCancel={(e) => { e.preventDefault(); back() }}
      // keys stay in the gallery: the editor behind has its own Escape and undo shortcuts
      onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); back() } }}>
      {/* the grid stays in place under the demo, so it keeps its scroll position */}
      <div className="gal-browse" style={openId ? { visibility: 'hidden' } : undefined}>
        <header className="gal-head">
          <div className="gal-title">
            <h2 className="t-heading">{t('gal.title')}</h2>
            <button type="button" className="btn btn-text btn-icon" aria-label={t('core.close')} onClick={onClose}><X size={20} /></button>
          </div>
          <div className="gal-chips" role="group" aria-label={t('gal.types')}>
            {chip<SellerType | 'all'>('all', typeFilter, t('gal.all'), setType)}
            {types.map((x) => chip<SellerType | 'all'>(x, typeFilter, t('gal.type.' + x), setType))}
          </div>
          <div className="gal-chips gal-moods" role="group" aria-label={t('gal.moods')}>
            {MOOD_FILTERS.map((m) => chip<MoodFilter>(m, mood, m === 'all' ? t('gal.anyMood') : t('gal.mood.' + m), setMood))}
          </div>
        </header>
        <div className="gal-scroll">
          {!shown.length && (
            <div className="gal-none" role="status">
              <p>{t('gal.none')}</p>
              <button type="button" className="btn btn-secondary" onClick={() => { setType('all'); setMood('all') }}>{t('gal.showAll')}</button>
            </div>
          )}
          {grouped
            ? types.map((x) => (
              <section key={x} className="gal-group" aria-label={t('gal.type.' + x)}>
                <h3>{t('gal.type.' + x)}</h3>
                <ul className="gal-grid">{shown.filter((th) => th.type === x).map(card)}</ul>
              </section>
            ))
            : <ul className="gal-grid">{shown.map(card)}</ul>}
        </div>
      </div>

      {openId && (
        <TemplateDemo
          id={openId} list={shown.map((x) => x.id)} current={current} phone={phone}
          device={device} setDevice={setDevice} products={products} setProducts={setProducts} keep={keep} setKeep={setKeep}
          onBack={() => setOpenId(undefined)} onEscape={back} onOpen={setOpenId} onUse={() => onUse(openId, keep)}
        />
      )}
    </dialog>
  )
}

interface DemoProps {
  id: string; list: string[]; current?: string; phone: boolean
  device: 'desktop' | 'phone'; setDevice: (v: 'desktop' | 'phone') => void
  products: 'own' | 'examples'; setProducts: (v: 'own' | 'examples') => void
  keep: boolean; setKeep: (v: boolean) => void
  onBack: () => void; onEscape: () => void; onOpen: (id: string) => void; onUse: () => void
}

function TemplateDemo(p: DemoProps) {
  const t = useT()
  const [options, setOptions] = useState(false)
  const backRef = useRef<HTMLButtonElement>(null)
  useEffect(() => { backRef.current?.focus() }, [])

  const at = p.list.indexOf(p.id)
  const step = (d: number) => p.onOpen(p.list[(at + d + p.list.length) % p.list.length])
  const name = t('editor.theme.' + p.id)
  const inUse = p.id === p.current

  const arrow = (d: -1 | 1) => (
    <button type="button" className="btn btn-text btn-icon" aria-label={t(d < 0 ? 'gal.prev' : 'gal.next')} disabled={p.list.length < 2} onClick={() => step(d)}>
      {d < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
    </button>
  )
  const productSwitch = (
    <Segmented label={t('gal.products')} value={p.products} onChange={p.setProducts}
      options={[{ value: 'own', label: t('gal.own') }, { value: 'examples', label: t('gal.examples') }]} />
  )
  const keepSwitch = (
    <label className="gal-keep"><span>{t('gal.keep')}</span><Toggle label={t('gal.keep')} checked={p.keep} onChange={p.setKeep} /></label>
  )
  const examplesNote = p.products === 'examples' && <p className="gal-note" role="status">{t('gal.examplesNote')}</p>
  const useButton = <button type="button" className="btn btn-primary btn-lg gal-use" onClick={p.onUse}>{t('gal.use')}</button>
  const stage = <Stage id={p.id} keep={p.keep} products={p.products} device={p.phone ? 'screen' : p.device} name={name} onEscape={p.onEscape} />

  if (p.phone) {
    return (
      <div className="gal-demo gal-demo-phone">
        <div className="gal-bar">
          <button ref={backRef} type="button" className="btn btn-text btn-icon" aria-label={t('gal.back')} onClick={p.onBack}><ArrowLeft size={20} /></button>
          <span className="spacer" />
          {arrow(-1)}
          <h2 className="gal-bar-name" aria-live="polite">{name}{inUse && <small>{t('gal.inUse')}</small>}</h2>
          {arrow(1)}
          <span className="spacer" />
          <span className="gal-bar-end" />
        </div>
        {examplesNote}
        {stage}
        <div className="gal-foot">
          {options && <div className="gal-options" id="gal-options">{productSwitch}{keepSwitch}</div>}
          <p className="gal-draft">{t('gal.draft')}</p>
          <div className="gal-foot-row">
            <button type="button" className="btn btn-secondary btn-lg" aria-expanded={options} aria-controls="gal-options" onClick={() => setOptions(!options)}>
              <SlidersHorizontal size={16} />{t('gal.options')}
            </button>
            {useButton}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="gal-demo gal-demo-wide">
      {stage}
      <div className="gal-side">
        <button ref={backRef} type="button" className="btn btn-text gal-back" onClick={p.onBack}><ArrowLeft size={16} />{t('gal.back')}</button>
        <div className="gal-stepper">{arrow(-1)}<span className="t-helper">{at + 1} / {p.list.length}</span>{arrow(1)}</div>
        <div aria-live="polite">
          <h2 className="t-heading">{name}</h2>
          <p className="gal-side-suits">{t('editor.suits.' + p.id)}</p>
          {inUse && <span className="badge badge-info">{t('gal.inUse')}</span>}
        </div>
        <div className="gal-ctl">
          <span className="t-label">{t('gal.screen')}</span>
          <Segmented label={t('gal.screen')} value={p.device} onChange={p.setDevice}
            options={[{ value: 'desktop', label: t('gal.laptop') }, { value: 'phone', label: t('gal.phone') }]} />
        </div>
        <div className="gal-ctl">
          <span className="t-label">{t('gal.products')}</span>
          {productSwitch}
          {examplesNote}
        </div>
        {keepSwitch}
        <span className="spacer" />
        <p className="gal-draft">{t('gal.draft')}</p>
        {useButton}
      </div>
    </div>
  )
}

/** The running template. Laptop = a 1280 px page scaled to fit; phone = 390 px; screen = this real phone. */
function Stage({ id, keep, products, device, name, onEscape }: { id: string; keep: boolean; products: 'own' | 'examples'; device: 'desktop' | 'phone' | 'screen'; name: string; onEscape: () => void }) {
  const t = useT()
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

  const src = `${location.pathname}#/demo?theme=${id}&keep=${keep ? 1 : 0}&with=${products}`
  const [ready, setReady] = useState('')
  const timer = useRef<number>()
  useEffect(() => () => clearTimeout(timer.current), [])
  const escape = useRef(onEscape)
  escape.current = onEscape
  // "load" fires before the demo page has drawn the store: wait for the first section
  const onLoad = (frame: HTMLIFrameElement) => {
    clearTimeout(timer.current)
    frame.contentWindow?.addEventListener('keydown', (e) => { if (e.key === 'Escape') escape.current() })
    let tries = 0
    const check = () => {
      if (frame.contentDocument?.querySelector('[data-section-id]') || ++tries > 60) setReady(src)
      else timer.current = window.setTimeout(check, 50)
    }
    check()
  }

  const pad = device === 'screen' ? 0 : 20
  const availW = Math.max(0, size.w - pad * 2), availH = Math.max(0, size.h - pad * 2)
  const w = device === 'desktop' ? 1280 : device === 'phone' ? 390 : size.w
  const scale = device === 'desktop' ? Math.min(1, availW / 1280) : device === 'phone' ? Math.min(1, availH / 700) : 1
  const h = device === 'screen' ? size.h : Math.min(availH / (scale || 1), device === 'phone' ? 844 : Infinity)

  return (
    <div className={'gal-stage gal-stage-' + device} ref={ref}>
      {size.w > 0 && (
        <div className="gal-frame" style={{ width: w * scale, height: h * scale }}>
          {/* a new frame per choice: changing only the address would add browser history */}
          <iframe key={src} src={src} title={t('gal.preview', { name })} onLoad={(e) => onLoad(e.currentTarget)}
            style={{ width: w, height: h, transform: scale === 1 ? undefined : `scale(${scale})` }} />
          {ready !== src && <div className="gal-loading" role="status">{t('gal.loading')}</div>}
        </div>
      )}
    </div>
  )
}

/** Pre-made picture of a template. d = laptop, p = phone. */
export function templatePicture(id: string, country: string, kind: 'd' | 'p') {
  return `${import.meta.env.BASE_URL}templates/${id}-${country === 'ID' ? 'id' : 'th'}-${kind}.webp`
}
