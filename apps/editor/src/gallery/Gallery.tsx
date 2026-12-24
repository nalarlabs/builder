'use client'
// The template gallery: a theme store inside the editor and onboarding.
// A grid of all templates with two filters, and a demo view that runs one template.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import type { Country, Locale, Product, StoreDoc } from '@store/schema'
import { CATEGORY_TYPE, SELLER_TYPES, THEMES, templatePicture, themeById, type Category, type Mood, type SellerType, type Theme } from '@store/templates'
import { useT, useUiLocale } from '@/lib/words'
import { useApp } from '@/state/app'
import { Segmented, Toggle } from '@/ui/kit'
import { Frame, useNarrow } from '@/view/Frame'
import { StoreView, type StorePage } from '@/view/StoreView'
import { demoStore } from './demo'
import './gallery.css'

export interface GalleryProps {
  /** The seller's design. Onboarding has one before the store exists. */
  doc: StoreDoc
  /** The seller's products that buyers may see. May be empty. */
  products: Product[]
  country: Country
  /** The LINE ID or WhatsApp number, when there is no saved store to read it from. */
  chatHandle?: string
  /** The template the store uses now (marked, and listed first in its type). */
  current?: string
  /** Seller type to filter by when it opens. */
  type?: SellerType
  /** Where "Keep my colours" starts: on when the seller has just picked them. */
  keepFirst?: boolean
  onClose: () => void
  /** "Use this template". keepColours = the "Keep my colours" switch. The caller saves the draft. */
  onUse: (themeId: string, keepColours: boolean) => void
}

type MoodFilter = 'all' | 'calm' | 'bold' | 'warm'
const MOOD_FILTERS: MoodFilter[] = ['all', 'calm', 'bold', 'warm']
const inMood = (m: Mood, f: MoodFilter) => f === 'all' || m === f || (f === 'warm' && m === 'playful')
type Shown = 'own' | 'examples'

/** How deep in the gallery the browser's history is: 1 = the list, 2 = a demo. */
const depth = () => (window.history.state?.gallery as number | undefined) ?? 0
const enter = (n: number) => { if (depth() < n) window.history.pushState({ gallery: n }, '') }

export function Gallery({ doc, products, country, chatHandle, current, type, keepFirst = false, onClose, onUse }: GalleryProps) {
  const t = useT(), uiLocale = useUiLocale(), phone = useNarrow()
  const saved = useApp((s) => s.store?.chatHandle)
  const hasOwn = products.some((p) => p.photos.length)

  const [typeFilter, setType] = useState<SellerType | 'all'>(type ?? 'all')
  const [mood, setMood] = useState<MoodFilter>('all')
  const [openId, setOpenId] = useState<string>()
  // demo choices stay while the seller steps from template to template
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop')
  const [show, setShow] = useState<Shown>(hasOwn ? 'own' : 'examples')
  const [keep, setKeep] = useState(keepFirst)

  // the shop's own type comes first; inside it, the template in use
  const [shopType] = useState<SellerType | undefined>(() => type ?? CATEGORY_TYPE[doc.category as Category] ?? (current ? themeById(current).type : undefined))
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

  const lastOpen = useRef<string>(undefined)
  useEffect(() => {
    if (openId) lastOpen.current = openId
    else if (lastOpen.current) {
      dialog.current!.querySelector<HTMLElement>(`[data-theme-id="${lastOpen.current}"]`)?.focus()
      lastOpen.current = undefined
    }
  }, [openId])

  // Back in the browser goes from a demo to the list, from the list out of the gallery.
  // Every way out goes back through history first, so no extra entries are left behind.
  const after = useRef<() => void>(undefined)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    enter(1)
    const pop = () => { if (depth() < 2) setOpenId(undefined); if (depth() < 1) (after.current ?? close.current)() }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  const open = (id: string) => { enter(2); setOpenId(id) }
  const leave = (then: () => void) => { after.current = then; if (depth()) window.history.go(-depth()); else then() }
  const toList = () => { if (depth() === 2) window.history.back(); else setOpenId(undefined) }
  const back = () => (openId ? toList() : leave(onClose))

  const card = (th: Theme) => (
    <li key={th.id}>
      <button type="button" className="gal-card" data-theme-id={th.id} onClick={() => open(th.id)}>
        <span className="gal-pics">
          {phone ? (
            <img className="gal-pic-p" src={templatePicture(th.id, country, true)} width={340} height={1020} alt="" loading="lazy" decoding="async" />
          ) : (
            <>
              <img className="gal-pic-d" src={templatePicture(th.id, country, false)} width={720} height={630} alt="" loading="lazy" decoding="async" />
              <img className="gal-pic-over" src={templatePicture(th.id, country, true)} width={340} height={1020} alt="" loading="lazy" decoding="async" />
            </>
          )}
        </span>
        <span className="gal-name">{t('editor.theme.' + th.id)}</span>
        {th.id === current && <span className="badge badge-info">{t('gal.inUse')}</span>}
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
            <button type="button" className="btn btn-text btn-icon" aria-label={t('core.close')} onClick={() => leave(onClose)}><X size={20} /></button>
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
          doc={doc} products={products} country={country} chatHandle={chatHandle ?? saved}
          id={openId} list={shown.map((x) => x.id)} current={current} phone={phone}
          device={device} setDevice={setDevice} show={show} setShow={setShow} keep={keep} setKeep={setKeep}
          onBack={toList} onOpen={setOpenId} onUse={() => leave(() => onUse(openId, keep))}
        />
      )}
    </dialog>
  )
}

interface DemoProps {
  doc: StoreDoc; products: Product[]; country: Country; chatHandle?: string
  id: string; list: string[]; current?: string; phone: boolean
  device: 'desktop' | 'phone'; setDevice: (v: 'desktop' | 'phone') => void
  show: Shown; setShow: (v: Shown) => void
  keep: boolean; setKeep: (v: boolean) => void
  onBack: () => void; onOpen: (id: string) => void; onUse: () => void
}

function TemplateDemo(p: DemoProps) {
  const t = useT()
  const [options, setOptions] = useState(false)
  const [page, setPage] = useState<StorePage>({ at: 'home' })
  const [locale, setLocale] = useState<Locale>()
  const [chatNote, setChatNote] = useState(false)
  const backRef = useRef<HTMLButtonElement>(null)
  useEffect(() => { backRef.current?.focus() }, [])
  useEffect(() => {
    if (!chatNote) return
    const timer = setTimeout(() => setChatNote(false), 5000)
    return () => clearTimeout(timer)
  }, [chatNote])

  const wide = !p.phone && p.device === 'desktop'
  const store = useMemo(
    () => demoStore({ wide, doc: p.doc, products: p.products, country: p.country, chatHandle: p.chatHandle, themeId: p.id, keepColours: p.keep, examples: p.show === 'examples' }),
    [p.doc, p.products, p.country, p.chatHandle, p.id, p.keep, p.show, wide],
  )
  const at = p.list.indexOf(p.id)
  const step = (d: number) => { setPage({ at: 'home' }); p.onOpen(p.list[(at + d + p.list.length) % p.list.length]) }
  const name = t('editor.theme.' + p.id)
  const inUse = p.id === p.current

  const arrow = (d: -1 | 1) => (
    <button type="button" className="btn btn-text btn-icon" aria-label={t(d < 0 ? 'gal.prev' : 'gal.next')} disabled={p.list.length < 2} onClick={() => step(d)}>
      {d < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
    </button>
  )
  const productSwitch = (
    <Segmented label={t('gal.products')} value={p.show} onChange={(v) => { setPage({ at: 'home' }); p.setShow(v) }}
      options={[{ value: 'own', label: t('gal.own') }, { value: 'examples', label: t('gal.examples') }]} />
  )
  const keepSwitch = (
    <label className="gal-keep"><span>{t('gal.keep')}</span><Toggle label={t('gal.keep')} checked={p.keep} onChange={p.setKeep} /></label>
  )
  const examplesNote = p.show === 'examples' && <p className="gal-note" role="status">{t('gal.examplesNote')}</p>
  const useButton = <button type="button" className="btn btn-primary btn-lg gal-use" onClick={p.onUse}>{t('gal.use')}</button>
  const stage = (
    <div className="gal-stage" role="region" aria-label={t('gal.preview', { name })}>
      <Frame device={p.phone ? 'screen' : p.device} scrollKey={p.id + JSON.stringify(page)}>
        <StoreView store={store} locale={locale === store.extraLanguage ? locale : store.language} page={page} onGo={setPage} onLocale={setLocale} onOutside={() => setChatNote(true)} />
      </Frame>
      {/* the app's toasts sit behind a modal dialog, so the gallery says it itself */}
      <p className="gal-toast" role="status">{chatNote && <span>{t('pub.prev.chat')}</span>}</p>
    </div>
  )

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
    <div className="gal-demo">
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
