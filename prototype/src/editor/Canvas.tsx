// The canvas: the real store, drawn at true width and scaled to fit, with the editor's overlay on top.
// The overlay is a separate layer: the store's own HTML is exactly what shoppers get.
import { storeSlug as slugify } from '../storefront/storeSlug'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Bold, Check, Copy, Eye, EyeOff, Link2, Plus, Trash2, Pencil, Image as ImageIcon, MoreHorizontal } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { Toggle } from '../ui/kit'
import { StoreHome } from '../storefront/StoreHome'
import { themeById } from '../themes'
import type { Device, Section } from '../types'
import { useUi } from './ui'
import { SECTION_DEFS, isShared } from './catalog'
import { namesList, planTemplate, canMove, deleteItem, deleteSection, duplicateItem, duplicateSection, insertBounds, moveSection, setCanvasText, toggleHidden, useTemplate } from './actions'

interface Box { x: number; y: number; w: number; h: number }
interface Target { sectionId: string; itemId?: string; field?: string }

const DESKTOP_W = 1280
const PHONE_W = 390

function resolve(el: Element | null): Target | null {
  const sec = el?.closest('[data-section-id]') as HTMLElement | null
  if (!sec) return null
  const sectionId = sec.dataset.sectionId!
  const fieldEl = el!.closest('[data-field]') as HTMLElement | null
  const itemEl = el!.closest('[data-item-id]') as HTMLElement | null
  const t: Target = { sectionId }
  if (itemEl && sec.contains(itemEl)) t.itemId = itemEl.dataset.itemId
  if (fieldEl && sec.contains(fieldEl)) { t.field = fieldEl.dataset.field; if (fieldEl.dataset.itemId) t.itemId = fieldEl.dataset.itemId }
  return t
}

function findEl(root: HTMLElement | null, t: Target | undefined, level: 'section' | 'item' | 'field'): HTMLElement | null {
  if (!root || !t) return null
  const sec = root.querySelector(`[data-section-id="${t.sectionId}"]`) as HTMLElement | null
  if (!sec || level === 'section') return sec
  if (level === 'field' && t.field) {
    const sel = t.itemId ? `[data-item-id="${t.itemId}"][data-field="${t.field}"]` : `[data-field="${t.field}"]:not([data-item-id])`
    return (sec.querySelector(sel) as HTMLElement) ?? null
  }
  if (t.itemId) return (sec.querySelector(`[data-item-id="${t.itemId}"]`) as HTMLElement) ?? null
  return null
}

export function Canvas({ phone, readOnly, bottomPad = 0 }: { phone?: boolean; readOnly?: boolean; bottomPad?: number }) {
  // bottomPad = pixels at the bottom covered by the phone toolbar and sheet
  const t = useT()
  const draft = useApp((s) => s.draft)
  const storeDevice = useApp((s) => s.device)
  const selection = useApp((s) => s.selection)
  const select = useApp((s) => s.select)
  const ui = useUi()
  const device: Device = phone ? 'phone' : storeDevice
  const trying = !!ui.tryThemeId
  const doc = trying ? planTemplate(draft, ui.tryThemeId!, ui.tryKeep).doc : draft

  const scrollRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const storeRef = useRef<HTMLDivElement>(null)
  const [avail, setAvail] = useState(1000)
  const [availH, setAvailH] = useState(800)
  const [h, setH] = useState(2000)
  const [tick, setTick] = useState(0)
  const [view, setView] = useState({ top: 0, bottom: 800 })
  const [priceAt, setPriceAt] = useState<Box | null>(null)

  // laptop editor + phone size: a phone-shaped screen that scrolls inside the frame
  const phoneScreen = !phone && device === 'phone'
  const screenH = Math.max(560, Math.min(780, availH - 110))
  const W = phone ? Math.min(avail, 480) : device === 'phone' ? PHONE_W : DESKTOP_W
  const scale = phone ? 1 : device === 'phone' ? 1 : Math.min(1, avail / DESKTOP_W)

  // measure the space and the store height
  useLayoutEffect(() => {
    const sc = scrollRef.current!
    const measure = () => { setAvail(sc.clientWidth - (phone ? 0 : 48)); setAvailH(sc.clientHeight) }
    const ro = new ResizeObserver(measure)
    ro.observe(sc)
    measure()
    return () => ro.disconnect()
  }, [phone])
  useLayoutEffect(() => {
    const st = storeRef.current!
    let raf = 0
    const bump = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { setH(st.offsetHeight); setTick((x) => x + 1) }) }
    const ro = new ResizeObserver(bump)
    ro.observe(st)
    const mo = new MutationObserver(bump)
    mo.observe(st, { childList: true, subtree: true, attributes: true, characterData: true })
    bump()
    return () => { ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  useEffect(() => {
    const sc = (phoneScreen ? screenRef.current : scrollRef.current)!
    const on = () => {
      const top = sc.scrollTop - (stageRef.current!.offsetTop - 0)
      setView({ top, bottom: top + sc.clientHeight })
    }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [h, scale, phoneScreen, screenH, ui.page])

  const boxOf = useCallback((el: HTMLElement | null): Box | null => {
    if (!el || !stageRef.current) return null
    const r = el.getBoundingClientRect()
    const s = stageRef.current.getBoundingClientRect()
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }
  }, [])

  // scroll request from the outline
  useEffect(() => {
    if (!ui.scrollTo) return
    const el = findEl(storeRef.current, { sectionId: ui.scrollTo.id }, 'section')
    el?.scrollIntoView({ block: phone ? 'start' : 'center', behavior: 'smooth' })
  }, [ui.scrollTo, phone])
  // phone: keep the selected item fully visible above the sheet (EDT-02)
  useEffect(() => {
    if (!phone || !selection.sectionId || ui.editing || trying) return
    const lvl = selection.field ? 'field' : selection.itemId ? 'item' : 'section'
    const id = setTimeout(() => {
      const el = findEl(storeRef.current, selection as Target, lvl) ?? findEl(storeRef.current, selection as Target, 'section')
      const sc = scrollRef.current
      if (!el || !sc) return
      const r = el.getBoundingClientRect()
      const top = sc.getBoundingClientRect().top + 8
      const bottom = window.innerHeight - bottomPad - 8
      if (r.top >= top && r.bottom <= bottom) return
      const avail = bottom - top
      const delta = r.height >= avail ? r.top - top : r.top + r.height / 2 - (top + avail / 2)
      sc.scrollBy({ top: delta, behavior: 'smooth' })
    }, 80)
    return () => clearTimeout(id)
  }, [phone, selection.sectionId, selection.itemId, selection.field, bottomPad, ui.editing, trying]) // eslint-disable-line

  const setText = useCallback((sectionId: string, field: string, value: string, itemId?: string) => setCanvasText(sectionId, field, value, itemId), [])
  const interactive = !readOnly && !trying

  // ------ pointer ------
  const onClickCapture = (e: React.MouseEvent) => {
    const el = e.target as Element
    if (el.closest('.cv-ov')) return
    if (el.closest('[contenteditable="true"]')) return
    e.preventDefault()
    e.stopPropagation()
    if (!interactive) return
    setPriceAt(null)
    const tg = resolve(el)
    if (!tg) { ui.set({ priceNote: undefined, ...(phone ? { sheet: 'closed' as const, sheetPanel: undefined } : {}) }); return select({}) }
    // PHN-04: prices are set in Products
    const priceEl = el.closest('.sf-price, .sf-spot-price') as HTMLElement | null
    if (priceEl) {
      const products = useApp.getState().products
      const card = priceEl.closest('.sf-card')
      const cardName = card?.querySelector('.sf-card-name')?.textContent?.trim()
      const sec = draft.sections.find((x) => x.id === tg.sectionId)
      const p = (cardName && products.find((x) => x.name === cardName)) || products.find((x) => x.id === sec?.props.productId) || products[0]
      select({ sectionId: tg.sectionId })
      ui.set({ priceNote: { productId: p?.id, name: p?.name }, ...(phone ? { sheet: 'peek' as const, sheetPanel: undefined } : {}) })
      setPriceAt(boxOf(priceEl))
      return
    }
    ui.set({ priceNote: undefined })
    const textField = !!tg.field && !/image/i.test(tg.field)
    const same = tg.field && selection.sectionId === tg.sectionId && selection.itemId === tg.itemId && selection.field === tg.field
    if (same && textField) ui.set({ editing: { sectionId: tg.sectionId, field: tg.field!, itemId: tg.itemId }, ...(phone ? { sheet: 'closed' as const, sheetPanel: undefined } : {}) })
    else { select(tg); if (phone) ui.set({ sheet: 'peek', sheetPanel: undefined }) }
  }
  const onDouble = (e: React.MouseEvent) => {
    if (!interactive || phone) return
    if ((e.target as Element).closest('.sf-price, .sf-spot-price')) return
    const tg = resolve(e.target as Element)
    if (tg?.field) { select(tg); ui.set({ editing: { sectionId: tg.sectionId, field: tg.field, itemId: tg.itemId } }) }
  }
  const onMove = (e: React.MouseEvent) => {
    if (phone || !interactive || ui.editing) return
    const el = e.target as Element
    if (el.closest('.cv-ov')) return
    const tg = resolve(el)
    const cur = ui.hover
    if (!tg) { if (cur) ui.set({ hover: undefined }); return }
    if (cur?.sectionId === tg.sectionId && cur.itemId === tg.itemId && cur.field === tg.field) return
    ui.set({ hover: tg })
  }

  // ------ overlay boxes (recomputed after every render) ------
  const [boxes, setBoxes] = useState<{ sel?: Box; hov?: Box; secs: Record<string, Box> }>({ secs: {} })
  useLayoutEffect(() => {
    const root = storeRef.current
    const secs: Record<string, Box> = {}
    draft.sections.forEach((s) => { const b = boxOf(findEl(root, { sectionId: s.id }, 'section')); if (b) secs[s.id] = b })
    const selT: Target | undefined = selection.sectionId ? (selection as Target) : undefined
    const selLevel = selection.field ? 'field' : selection.itemId ? 'item' : 'section'
    let sel = boxOf(findEl(root, selT, selLevel))
    if (!sel && selT) sel = boxOf(findEl(root, selT, selection.itemId ? 'item' : 'section'))
    let hov: Box | null = null
    if (ui.hover) {
      const insideSel = ui.hover.sectionId === selection.sectionId
      const lvl = insideSel && ui.hover.field ? 'field' : insideSel && ui.hover.itemId ? 'item' : 'section'
      hov = boxOf(findEl(root, ui.hover, lvl)) ?? boxOf(findEl(root, ui.hover, 'section'))
    }
    const next = { sel: sel ?? undefined, hov: hov ?? undefined, secs }
    setBoxes((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next))
  })
  useEffect(() => {
    const on = () => setTick((x) => x + 1)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  // ------ render ------
  const selSection = draft.sections.find((s) => s.id === selection.sectionId)
  const activeId = selection.sectionId ?? ui.hover?.sectionId
  const showPlus = !phone && interactive
  const bounds = insertBounds(draft.sections)
  const pluses: { index: number; y: number }[] = []
  if (showPlus) {
    const ids = new Set([selection.sectionId, ui.hover?.sectionId].filter(Boolean) as string[])
    draft.sections.forEach((s, i) => {
      if (!ids.has(s.id) || !boxes.secs[s.id]) return
      if (i >= bounds.lo && i <= bounds.hi) pluses.push({ index: i, y: boxes.secs[s.id].y })
      if (i + 1 >= bounds.lo && i + 1 <= bounds.hi) pluses.push({ index: i + 1, y: boxes.secs[s.id].y + boxes.secs[s.id].h })
    })
  }
  const uniq = pluses.filter((p, i, a) => a.findIndex((q) => q.index === p.index) === i)

  const name = (tg: Target | undefined, s?: Section) => {
    if (!tg || !s) return ''
    if (tg.itemId && !tg.field) return t('editor.item.' + (s.items?.find((i) => i.id === tg.itemId)?.type ?? 'message'))
    if (tg.field) return t('editor.f.' + tg.field)
    return t('editor.sec.' + s.type)
  }

  const showHover = boxes.hov && interactive && !ui.editing && !(boxes.sel && boxes.hov && JSON.stringify(boxes.hov) === JSON.stringify(boxes.sel))
  const hoverSec = draft.sections.find((s) => s.id === ui.hover?.sectionId)

  // floating bar position: above the selection, clamped to what is visible
  const bar = (() => {
    if (!boxes.sel || !selSection || !interactive || ui.editing) return null
    // phone: when the sheet already offers Edit text / Photo, the floating pill would only duplicate it and cover the text
    if (phone && selection.field && selection.sectionId && ui.sheet !== 'closed') return null
    const bh = phone ? 52 : 40
    // small selections (text, buttons): the bar goes below so it never hides the neighbours
    const small = !!selection.field || !!selection.itemId
    let y = phone || small ? boxes.sel.y + boxes.sel.h + 8 : boxes.sel.y - bh - 6
    if (!phone && !small && y < view.top + 6) y = Math.max(boxes.sel.y + 6, view.top + 6)
    if (phone) y = Math.min(Math.max(y, boxes.sel.y + 8), view.bottom - bh - 8 - bottomPad)
    y = Math.max(y, 4)
    return { y, bh }
  })()

  const fieldSel = selection.field && selection.sectionId
  const itemDef = selSection && SECTION_DEFS[selSection.type].item
  const isImageField = !!selection.field && /image/i.test(selection.field)
  const startEdit = () => selection.sectionId && selection.field && ui.set({ editing: { sectionId: selection.sectionId, field: selection.field, itemId: selection.itemId }, priceNote: undefined, ...(phone ? { sheet: 'closed' as const, sheetPanel: undefined } : {}) })

  const scaleLabel = !phone && device === 'desktop' && scale < 1 ? t('editor.scaled', { n: Math.round(scale * 100) }) : ''

  const inner = (
    <>
          {ui.page !== 'home' && <PageFrame page={ui.page} W={W} scale={scale} productId={useApp.getState().products[0]?.id} />}
          <div className="cv-stage" ref={stageRef} data-tip="canvas" style={{ width: W * scale, height: h * scale, display: ui.page !== 'home' ? 'none' : undefined }}
            onClickCapture={onClickCapture} onDoubleClick={onDouble} onMouseMove={onMove} onMouseLeave={() => ui.hover && ui.set({ hover: undefined })}>
            <div ref={storeRef} className="cv-store" style={{ width: W, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: '0 0' }}>
              <StoreHome doc={doc} width={W} ctx={{ mode: 'edit', device, go: () => {}, setText, editing: ui.editing, doc } as any} />
            </div>

            {interactive && (
              <div className="cv-ov" data-tick={tick}>
                {showHover && boxes.hov && <div className="ov-box ov-hover" style={css(boxes.hov)}><span className="ov-tag ov-tag-hover">{name(ui.hover, hoverSec)}</span></div>}
                {boxes.sel && selSection && (
                  <div className={'ov-box ov-sel' + (ui.editing ? ' ov-editing' : '')} style={css(boxes.sel)}>
                    <span className="ov-tag">
                      <button onClick={() => select({ sectionId: selSection.id })}>{t('editor.sec.' + selSection.type)}</button>
                      {(selection.itemId || selection.field) && <><span aria-hidden>›</span><span>{name(selection as Target, selSection)}</span></>}
                    </span>
                  </div>
                )}
                {bar && boxes.sel && selSection && (
                  <div className={'ov-bar' + (phone ? ' ov-bar-phone' : '')} style={{ top: bar.y, ...(phone ? { left: 8 } : { right: Math.max(8, (stageRef.current?.clientWidth ?? 0) - (boxes.sel.x + boxes.sel.w)) }) }} onMouseDown={(e) => e.stopPropagation()}>
                    {fieldSel && !isImageField && <Btn icon={Pencil} label={t('editor.bar.editText')} text={phone || undefined} onClick={startEdit} primary={phone} />}
                    {fieldSel && isImageField && <Btn icon={ImageIcon} label={t('editor.bar.photo')} text={phone || undefined} onClick={() => ui.set({ picker: { sectionId: selection.sectionId!, itemId: selection.itemId, key: selection.field! } })} hint />}
                    {!selection.itemId && !selection.field && !isShared(selSection.type) && <>
                      <Btn icon={ArrowUp} label={t('editor.moveUp')} disabled={!canMove(draft.sections, selSection.id, -1)} onClick={() => moveSection(selSection.id, -1)} />
                      <Btn icon={ArrowDown} label={t('editor.moveDown')} disabled={!canMove(draft.sections, selSection.id, 1)} onClick={() => moveSection(selSection.id, 1)} />
                    </>}
                    {!selection.itemId && !selection.field && !isShared(selSection.type) && !phone && <Btn icon={Copy} label={t('editor.duplicate')} onClick={() => duplicateSection(selSection.id)} />}
                    {!selection.itemId && !selection.field && selSection.type !== 'header' && selSection.type !== 'footer' && !phone && <Btn icon={selSection.hidden ? Eye : EyeOff} label={selSection.hidden ? t('editor.show') : t('editor.hide')} onClick={() => toggleHidden(selSection.id)} />}
                    {!selection.itemId && !selection.field && !isShared(selSection.type) && !phone && <Btn icon={Trash2} label={t('core.delete')} danger onClick={() => deleteSection(selSection.id)} />}
                    {selection.itemId && itemDef && !phone && <>
                      <Btn icon={Copy} label={t('editor.duplicate')} onClick={() => duplicateItem(selSection.id, selection.itemId!)} />
                      <Btn icon={Trash2} label={t('core.delete')} danger disabled={(selSection.items?.length ?? 0) <= itemDef.min} onClick={() => deleteItem(selSection.id, selection.itemId!)} />
                    </>}
                    {phone && <PhoneMore section={selSection} />}
                  </div>
                )}
                {phone && ui.editing && boxes.sel && (
                  <div className="ov-bar ov-bar-phone ov-editbar" style={{ top: boxes.sel.y + boxes.sel.h + 8, left: 8 }}
                    onMouseDown={(e) => e.preventDefault()} onPointerDown={(e) => e.preventDefault()}>
                    <button className="ov-btn ov-done" onClick={() => (document.activeElement as HTMLElement | null)?.blur()}><Check size={16} /><span>{t('core.done')}</span></button>
                    <button className="ov-btn" onClick={() => useApp.getState().toast(t('editor.edit.later'))}><Bold size={16} /><span>{t('editor.edit.bold')}</span></button>
                    <button className="ov-btn" onClick={() => useApp.getState().toast(t('editor.edit.later'))}><Link2 size={16} /><span>{t('editor.edit.link')}</span></button>
                  </div>
                )}
                {!phone && ui.priceNote && priceAt && (
                  <div className="price-note" style={{ left: Math.max(8, priceAt.x), top: priceAt.y + priceAt.h + 8 }} onMouseDown={(e) => e.stopPropagation()}>
                    <PriceNote />
                  </div>
                )}
                {uniq.map((p) => (
                  <div key={p.index} className="ov-plus" style={{ top: p.y }}>
                    <button aria-label={t('editor.addSection')} onClick={() => ui.set({ addAt: p.index })}><Plus size={14} /></button>
                  </div>
                ))}
              </div>
            )}
            {readOnly && <div className="cv-ov" />}
          </div>
    </>
  )

  return (
    <div className="cv" ref={scrollRef} onMouseDown={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('cv-center')) select({}) }}>
      <div className="cv-center" style={{ paddingBottom: bottomPad }}>
        {trying && !phone && <TryBanner />}
        {ui.page !== 'home' ? <div className="cv-label t-helper">{t('editor.pages.note')}</div> : scaleLabel && <div className="cv-label t-helper">{scaleLabel}</div>}
        <div className={'cv-frame' + (phone ? ' cv-frame-bare' : device === 'phone' ? ' cv-frame-phone' : '')} style={{ width: W * scale }}>
          {!phone && device === 'desktop' && (
            <div className="cv-chrome" aria-hidden><i /><i /><i /><span>{slugify(doc.name)}.proseller.shop</span></div>
          )}
          {phoneScreen ? <div className="cv-screen" ref={screenRef} style={{ height: screenH }}>{inner}</div> : inner}
        </div>
      </div>
    </div>
  )
}

/** Product, cart and checkout pages: the real buyer pages in an iframe, so the canvas shows exactly what buyers see. */
function PageFrame({ page, W, scale, productId }: { page: string; W: number; scale: number; productId?: string }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [h, setH] = useState(900)
  const src = '#/shop/' + (page === 'product' ? 'product/' + (productId ?? '') : page) + '?mode=preview'
  useEffect(() => {
    const f = ref.current
    if (!f) return
    let ro: ResizeObserver | undefined
    const hook = () => {
      const body = f.contentDocument?.body
      if (!body) return
      ro?.disconnect()
      ro = new ResizeObserver(() => setH(Math.max(700, body.scrollHeight)))
      ro.observe(body)
    }
    f.addEventListener('load', hook)
    return () => { f.removeEventListener('load', hook); ro?.disconnect() }
  }, [src])
  return (
    <div className="cv-stage" data-tip="canvas" style={{ width: W * scale, height: h * scale }}>
      <iframe ref={ref} key={src} src={location.pathname + src} title={page} className="cv-page-frame"
        style={{ width: W, height: h, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: '0 0' }} />
    </div>
  )
}

function css(b: Box) { return { left: b.x, top: b.y, width: b.w, height: b.h } }

function Btn({ icon: I, label, onClick, disabled, danger, text, hint, primary }: { icon: any; label: string; onClick: () => void; disabled?: boolean; danger?: boolean; text?: boolean; hint?: boolean; primary?: boolean }) {
  return (
    <button className={'ov-btn' + (danger ? ' danger' : '') + (primary ? ' ov-edit' : '')} title={label} aria-label={label} disabled={disabled} onClick={onClick} data-hint={hint ? '1' : undefined}>
      <I size={16} />{text && <span>{label}</span>}
    </button>
  )
}

function PhoneMore({ section }: { section: Section }) {
  const t = useT()
  const sections = useApp((s) => s.draft.sections)
  const [open, setOpen] = useState(false)
  const sel = useApp((s) => s.selection)
  if (sel.itemId || sel.field) return null
  return (
    <>
      <Btn icon={MoreHorizontal} label={t('editor.more')} onClick={() => setOpen((o) => !o)} />
      {open && (
        <div className="ov-menu">
          {!isShared(section.type) && <button onClick={() => { duplicateSection(section.id); setOpen(false) }}><Copy size={16} />{t('editor.duplicate')}</button>}
          {section.type !== 'header' && section.type !== 'footer' && <button onClick={() => { toggleHidden(section.id); setOpen(false) }}>{section.hidden ? <Eye size={16} /> : <EyeOff size={16} />}{section.hidden ? t('editor.show') : t('editor.hide')}</button>}
          {!isShared(section.type) && <button className="danger" onClick={() => { deleteSection(section.id); setOpen(false) }}><Trash2 size={16} />{t('core.delete')}</button>}
        </div>
      )}
    </>
  )
}

/** PHN-04 / PRD-price: prices live in Products. */
export function PriceNote() {
  const t = useT()
  const n = useUi((s) => s.priceNote)
  if (!n) return null
  return (
    <div className="price-card">
      <b className="t-title">{t('editor.price.title')}</b>
      <span className="t-helper">{n.name ? t('editor.price.for', { name: n.name }) : t('editor.price.help')}</span>
      <button className="btn btn-primary btn-sm" onClick={() => navigate(n.productId ? '/dashboard/products/' + n.productId : '/dashboard/products')}>{t('editor.price.open')}</button>
    </div>
  )
}

/** TPL-01/03: what is being tried, "Keep my colours", and what that does, in one line. Nothing is saved while trying. */
export function TryBanner({ phone }: { phone?: boolean }) {
  const t = useT()
  const ui = useUi()
  const draft = useApp((s) => s.draft)
  if (!ui.tryThemeId) return null
  const plan = planTemplate(draft, ui.tryThemeId, ui.tryKeep)
  const note = ui.tryKeep
    ? plan.keptColours.length ? t('editor.try.kept', { names: namesList(plan.keptColours, 2) }) : ''
    : plan.replacedColours.length ? t('editor.try.replaced', { names: namesList(plan.replacedColours, 2) }) : ''
  return (
    <div className={'cv-try' + (phone ? ' cv-try-phone' : '')} role="status">
      <div className="cv-try-main">
        <span>{t('editor.try.banner', { name: t('editor.theme.' + ui.tryThemeId) })}</span>
        <label className="cv-try-keep"><Toggle label={t('editor.try.keep')} checked={ui.tryKeep} onChange={(v) => ui.set({ tryKeep: v })} /><span>{t('editor.try.keep')}</span></label>
        {!phone && <>
          <button className="btn btn-secondary btn-sm" onClick={() => ui.set({ tryThemeId: undefined })}>{t('editor.try.stop')}</button>
          <button className="btn btn-primary btn-sm" onClick={() => useTemplate(ui.tryThemeId!, ui.tryKeep)}>{t('editor.tpl.use')}</button>
        </>}
      </div>
      {note && <p className="cv-try-note t-helper">{note}</p>}
    </div>
  )
}
