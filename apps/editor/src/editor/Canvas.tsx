'use client'
// The canvas: the real store at true width, scaled to fit, with the editor's marks in a separate layer on top.
// The store's own HTML is exactly what buyers get.
import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, Bold, Check, Copy, Eye, EyeOff, Image as ImageIcon, Link2, MoreHorizontal, Pencil, Plus, Trash2, Unlink, type LucideIcon } from 'lucide-react'
import { SECTION_SPEC, chatFor, currencyOf, localizeDoc, localizeProduct, pageSections, publicProducts, safeHref, type Section } from '@store/schema'
import { HomePage, ProductPage, StoreProvider, type StoreCtx } from '@store/sections'
import '@store/sections/store.css'
import { go } from '@/lib/nav'
import { pictureUrl } from '@/lib/pictures'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { useStoreAddress } from '@/state/StoreApp'
import { linkTo, useStoreFonts } from '@/view/StoreView'
import { TextEdit } from './TextEdit'
import { canMove, deleteItem, deleteSection, duplicateItem, duplicateSection, insertBounds, moveSection, sectionName, toggleHidden } from './actions'
import { isShared, mayHide } from './catalog'
import { openPage, usePage, useUi, type Target } from './ui'

interface Box { x: number; y: number; w: number; h: number }
const DESKTOP_W = 1280, PHONE_W = 390
const isPicture = (f?: string) => f === 'image' || f === 'logo'

/** What is under the pointer. */
function targetAt(el: Element): Target | null {
  const sec = el.closest<HTMLElement>('[data-section-id]')
  if (!sec) return null
  const field = el.closest<HTMLElement>('[data-field], [data-img-field]'), item = el.closest<HTMLElement>('[data-item-id]')
  return { sectionId: sec.dataset.sectionId!, itemId: item?.dataset.itemId, field: field?.dataset.field ?? field?.dataset.imgField }
}
function find(root: HTMLElement | null, t: Target): HTMLElement | null {
  const sec = root?.querySelector<HTMLElement>(`[data-section-id="${t.sectionId}"]`)
  if (!sec) return null
  const item = t.itemId ? `[data-item-id="${t.itemId}"]` : ':not([data-item-id])'
  // the same field can be drawn twice (phone and laptop): take the one on screen
  const seen = (q: string) => [...sec.querySelectorAll<HTMLElement>(q)].find((e) => e.offsetParent)
  return (t.field && seen(`[data-field="${t.field}"]${item}, [data-img-field="${t.field}"]${item}`)) || (t.itemId && seen(item)) || sec
}

export function Canvas({ phone, bottomPad = 0 }: { phone?: boolean; bottomPad?: number }) {
  const t = useT(), { host } = useStoreAddress(), ui = useUi(), page = usePage()
  const { draft: doc, selection, select } = useApp(), device = useApp((s) => (phone ? 'phone' : s.device)), sections = pageSections(doc, page)
  const scrollRef = useRef<HTMLDivElement>(null), screenRef = useRef<HTMLDivElement>(null), stageRef = useRef<HTMLDivElement>(null), storeRef = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState({ w: 1000, h: 800 }), [height, setHeight] = useState(2000), [view, setView] = useState({ top: 0, bottom: 800 })
  const phoneScreen = !phone && device === 'phone' // a phone-shaped screen that scrolls inside its frame
  const W = phone ? room.w : device === 'phone' ? PHONE_W : DESKTOP_W
  const scale = !phone && device === 'desktop' ? Math.min(1, room.w / DESKTOP_W) : 1

  // ---------- sizes ----------
  const [boxes, setBoxes] = useState<{ sel?: Box; hov?: Box; body?: Box; secs: Record<string, Box> }>({ secs: {} })
  const measure = useCallback(() => {
    const stage = stageRef.current?.getBoundingClientRect(), root = storeRef.current
    if (!stage || !root) return
    setHeight(root.offsetHeight)
    const box = (el: HTMLElement | null): Box | undefined => { if (!el) return; const r = el.getBoundingClientRect(); return { x: r.left - stage.left, y: r.top - stage.top, w: r.width, h: r.height } }
    const { selection: sel, draft } = useApp.getState(), { hover } = useUi.getState()
    const secs: Record<string, Box> = {}
    for (const s of pageSections(draft, openPage(draft))) { const b = box(find(root, { sectionId: s.id })); if (b) secs[s.id] = b }
    // first the section, and inside the chosen section its items and texts
    const over = hover && (hover.sectionId === sel.sectionId ? hover : { sectionId: hover.sectionId })
    const next = { sel: sel.sectionId ? box(find(root, sel as Target)) : undefined, hov: over && box(find(root, over)), body: box(root.querySelector('.sf-own')), secs }
    setBoxes((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next))
  }, [])
  useLayoutEffect(measure)
  useLayoutEffect(() => {
    const sc = scrollRef.current!, st = storeRef.current
    const fit = () => setRoom({ w: sc.clientWidth - (phone ? 0 : 48), h: sc.clientHeight })
    const a = new ResizeObserver(fit), b = new ResizeObserver(measure)
    a.observe(sc); fit()
    if (st) b.observe(st)
    st?.addEventListener('load', measure, true) // pictures
    return () => { a.disconnect(); b.disconnect(); st?.removeEventListener('load', measure, true) }
  }, [phone, measure, ui.page])
  useEffect(() => {
    const sc = (phoneScreen ? screenRef.current : scrollRef.current)!
    const on = () => { const top = sc.scrollTop - (phoneScreen ? 0 : stageRef.current?.offsetTop ?? 0); setView({ top, bottom: top + sc.clientHeight }) }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [height, scale, phoneScreen, room.h, ui.page])

  // ---------- scrolling ----------
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); screenRef.current?.scrollTo({ top: 0 }) }, [ui.page])
  useEffect(() => { if (ui.scrollTo) find(storeRef.current, { sectionId: ui.scrollTo.id })?.scrollIntoView({ block: phone ? 'start' : 'center', behavior: 'smooth' }) }, [ui.scrollTo, phone])
  // laptop: another screen size keeps your place
  useEffect(() => {
    const id = useApp.getState().selection.sectionId
    const at = setTimeout(() => { if (id && !phone) find(storeRef.current, { sectionId: id })?.scrollIntoView({ block: 'center' }) }, 120)
    return () => clearTimeout(at)
  }, [device, phone])
  // phone: what is chosen stays fully visible above the sheet
  useEffect(() => {
    if (!phone || !selection.sectionId || ui.editing) return
    const id = setTimeout(() => {
      const r = find(storeRef.current, selection as Target)?.getBoundingClientRect(), sc = scrollRef.current
      if (!r || !sc) return
      const top = sc.getBoundingClientRect().top + 8, bottom = window.innerHeight - bottomPad - 8
      if (r.top >= top && r.bottom <= bottom) return
      sc.scrollBy({ top: r.height >= bottom - top ? r.top - top : r.top + r.height / 2 - (top + bottom) / 2, behavior: 'smooth' })
    }, 80)
    return () => clearTimeout(id)
  }, [phone, selection, bottomPad, ui.editing])

  // ---------- pointer ----------
  const edit = (tg: Target & { field: string }, at?: { x: number; y: number }) => ui.set({ editing: tg, editAt: at, product: undefined, ...(phone ? { sheet: 'closed', sheetPanel: undefined } : {}) })
  const onClick = (e: MouseEvent) => {
    const el = e.target as Element
    if (el.closest('.cv-ov, [contenteditable="true"]')) return
    e.preventDefault(); e.stopPropagation() // links and menus of the store do nothing here
    const tg = targetAt(el), at = { x: e.clientX, y: e.clientY }
    if (!tg) { ui.set({ product: undefined, ...(phone ? { sheet: 'closed', sheetPanel: undefined } : {}) }); return select({}) }
    const product = el.closest<HTMLElement>('[data-product-id]')?.dataset.productId
    if (product !== undefined && !tg.field) { select({ sectionId: tg.sectionId }); return ui.set({ product, ...(phone ? { sheet: 'peek', sheetPanel: undefined } : {}) }) }
    ui.set({ product: undefined })
    const again = tg.field && selection.sectionId === tg.sectionId && selection.itemId === tg.itemId && selection.field === tg.field
    if (again && isPicture(tg.field)) return ui.set({ picker: { sectionId: tg.sectionId, itemId: tg.itemId, key: tg.field! } })
    if (again) return edit(tg as Target & { field: string }, at)
    select(tg)
    if (phone) ui.set({ sheet: 'peek', sheetPanel: undefined })
  }
  const onMove = (e: MouseEvent) => {
    if (phone || ui.editing || (e.target as Element).closest('.cv-ov')) return
    const tg = targetAt(e.target as Element), h = ui.hover
    if (tg?.sectionId !== h?.sectionId || tg?.itemId !== h?.itemId || tg?.field !== h?.field) ui.set({ hover: tg ?? undefined })
  }

  // ---------- marks ----------
  const chosen = sections.find((s) => s.id === selection.sectionId), hovered = sections.find((s) => s.id === ui.hover?.sectionId)
  const label = (tg: Target, s: Section) => (tg.field && !isPicture(tg.field) ? t('editor.f.' + tg.field) : tg.itemId ? t('editor.item.' + s.items?.find((i) => i.id === tg.itemId)?.type) : tg.field ? t('editor.f.' + tg.field) : sectionName(s.type))
  const plus: Record<number, number> = {}
  if (!phone && !ui.editing) {
    const { lo, hi } = insertBounds(sections)
    sections.forEach((s, i) => { const b = boxes.secs[s.id]; if (!b || (s.id !== selection.sectionId && s.id !== ui.hover?.sectionId)) return; if (i >= lo && i <= hi) plus[i] = b.y; if (i + 1 >= lo && i + 1 <= hi) plus[i + 1] = b.y + b.h })
  }
  const small = !!selection.field || !!selection.itemId
  const barAt = () => {
    const b = boxes.sel!, h = phone ? 52 : 40
    if (small || phone) { const y = b.y + b.h + 8; return Math.max(4, phone ? Math.min(Math.max(y, b.y + 8), view.bottom - h - 8 - bottomPad) : y) }
    const y = b.y - h - 6
    return Math.max(4, y < view.top + 6 ? Math.max(b.y + 6, view.top + 6) : y)
  }
  const showBar = boxes.sel && chosen && !ui.product && !ui.editing && !(phone && ui.sheet !== 'closed')

  const stage = (
    <div className="cv-stage" ref={stageRef} data-tip="canvas" style={{ width: W * scale, height: height * scale }} onClickCapture={onClick} onMouseMove={onMove} onMouseLeave={() => ui.hover && ui.set({ hover: undefined })}
      onDoubleClick={(e) => { const tg = targetAt(e.target as Element); if (!phone && tg?.field && !isPicture(tg.field) && !ui.editing) edit(tg as Target & { field: string }, { x: e.clientX, y: e.clientY }) }}>
      <div ref={storeRef} className="cv-store" style={{ width: W, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: '0 0' }}><DraftStore /></div>
      <div className="cv-ov">
        {boxes.hov && hovered && !ui.editing && JSON.stringify(boxes.hov) !== JSON.stringify(boxes.sel) && <div className="ov-box ov-hover" style={place(boxes.hov)}><span className="ov-tag ov-tag-hover">{label(hovered.id === selection.sectionId ? ui.hover! : { sectionId: hovered.id }, hovered)}</span></div>}
        {boxes.sel && chosen && (
          <div className={'ov-box ov-sel' + (ui.editing ? ' ov-editing' : '')} style={place(boxes.sel)}>
            <span className="ov-tag"><button onClick={() => select({ sectionId: chosen.id })}>{sectionName(chosen.type)}</button>{small && <><span aria-hidden>›</span><span>{label(selection as Target, chosen)}</span></>}</span>
          </div>
        )}
        {showBar && <Bar phone={phone} section={chosen} style={{ top: barAt(), ...(phone ? { left: 8 } : { right: Math.max(8, W * scale - boxes.sel!.x - boxes.sel!.w) }) }} onEdit={edit} />}
        {ui.editing && boxes.sel && (phone || ui.rich) && <TypingBar phone={phone} style={{ top: boxes.sel.y + boxes.sel.h + 8, left: phone ? 8 : Math.max(8, boxes.sel.x) }} />}
        {!phone && ui.product !== undefined && boxes.sel && <div className="price-note" style={{ left: Math.max(8, boxes.sel.x + 16), top: Math.max(8, view.top + 24, boxes.sel.y + 16) }}><ProductNote /></div>}
        {page && !page.sections.length && boxes.body && !phone && <div className="cv-start" style={{ top: boxes.body.y + 140 * scale }}><p>{t('editor.pages.empty')}</p><button className="btn btn-primary" onClick={() => ui.set({ addAt: insertBounds(sections).lo })}><Plus size={16} />{t('editor.addSection')}</button></div>}
        {Object.entries(plus).map(([i, y]) => <div key={i} className="ov-plus" style={{ top: y }}><button aria-label={t('editor.addSection')} title={t('editor.addSection')} onClick={() => ui.set({ addAt: Number(i) })}><Plus size={14} /></button></div>)}
      </div>
    </div>
  )
  const inner = ui.page === 'product' ? <ProductStage W={W} scale={scale} /> : stage
  return (
    <div className="cv" ref={scrollRef} onMouseDown={(e) => { if (e.target === e.currentTarget || (e.target as Element).classList.contains('cv-center')) select({}) }}>
      <div className="cv-center" style={{ paddingBottom: bottomPad || undefined }}>
        {!phone && device === 'desktop' && scale < 1 && <div className="cv-label t-helper">{t('editor.scaled', { n: Math.round(scale * 100) })}</div>}
        <div className={'cv-frame' + (phone ? ' cv-frame-bare' : phoneScreen ? ' cv-frame-phone' : '')} style={{ width: W * scale }}>
          {!phone && !phoneScreen && <div className="cv-chrome" aria-hidden><i /><i /><i /><span>{host}</span></div>}
          {phoneScreen ? <div className="cv-screen" ref={screenRef} style={{ height: Math.max(560, Math.min(780, room.h - 110)) }}>{inner}</div> : inner}
        </div>
      </div>
    </div>
  )
}
const place = (b: Box): CSSProperties => ({ left: b.x, top: b.y, width: b.w, height: b.h })

/** The design being edited, in the language being edited, with only the products buyers can see. */
function useDraftCtx(): StoreCtx {
  const { draft, words, store, country, site, products: all } = useApp(), editing = useUi((s) => s.editing), list = useDeferredValue(all)
  useStoreFonts(draft)
  const products = useMemo(() => publicProducts(list).map((p) => localizeProduct(p, words)), [list, words])
  return useMemo(() => ({
    mode: 'edit', doc: localizeDoc(draft, words), products, country, currency: currencyOf(country), locale: words, chat: chatFor(country, store.chatHandle) ?? null, href: linkTo, editing, TextEditor: TextEdit,
    languages: draft.extraLanguage ? [draft.language, draft.extraLanguage].map((l) => ({ locale: l, href: '#' })) : undefined,
    shareUrl: () => '', img: (k, w) => pictureUrl(site.mediaBase, store.id, k, w),
  }), [draft, words, products, country, store.chatHandle, store.id, site, editing])
}
function DraftStore() { const ctx = useDraftCtx(), id = useUi((s) => s.page); return <StoreProvider value={ctx}><HomePage page={openPage(ctx.doc, id)} /></StoreProvider> }

/** The product page is the same for every product, so one product stands for all. */
function ProductStage({ W, scale }: { W: number; scale: number }) {
  const t = useT(), ctx = useDraftCtx(), ref = useRef<HTMLDivElement>(null), [h, setH] = useState(800)
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => setH(el.offsetHeight)); ro.observe(el); return () => ro.disconnect() }, [])
  const product = ctx.products.find((p) => p.photos.length) ?? ctx.products[0]
  if (!product) return <div className="cv-none"><p>{t('editor.pg.none')}</p><button className="btn btn-primary" onClick={() => go('products/new')}>{t('editor.pg.addProduct')}</button></div>
  return (
    <div className="cv-stage" style={{ width: W * scale, height: h * scale }} inert>
      <div ref={ref} className="cv-store" style={{ width: W, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: '0 0' }}><StoreProvider value={{ ...ctx, mode: 'preview' }}><ProductPage product={product} /></StoreProvider></div>
    </div>
  )
}

function Btn({ icon: I, label, onClick, disabled, danger, text, primary, on }: { icon: LucideIcon; label: string; onClick: () => void; disabled?: boolean; danger?: boolean; text?: boolean; primary?: boolean; on?: boolean }) {
  return <button type="button" className={'ov-btn' + (danger ? ' danger' : '') + (primary ? ' ov-edit' : '') + (on ? ' on' : '')} title={label} aria-label={label} aria-pressed={on} disabled={disabled} onClick={onClick}><I size={16} />{text && <span>{label}</span>}</button>
}

function Bar({ phone, section: s, style, onEdit }: { phone?: boolean; section: Section; style: CSSProperties; onEdit: (t: Target & { field: string }) => void }) {
  const t = useT(), { selection: sel, draft } = useApp(), page = usePage(), sections = pageSections(draft, page), set = useUi((x) => x.set), [more, setMore] = useState(false)
  const own = !isShared(s.type), spec = SECTION_SPEC[s.type].item, count = s.items?.length ?? 0
  const hide = { icon: s.hidden ? Eye : EyeOff, label: t(s.hidden ? 'editor.show' : 'editor.hide'), onClick: () => toggleHidden(s.id) }
  const copy = { icon: Copy, label: t('editor.duplicate'), onClick: () => duplicateSection(s.id) }, del = { icon: Trash2, label: t('core.delete'), danger: true, onClick: () => deleteSection(s.id) }
  let body: ReactNode
  if (sel.field && isPicture(sel.field)) body = <Btn icon={ImageIcon} label={t('editor.bar.photo')} text primary={phone} onClick={() => set({ picker: { sectionId: s.id, itemId: sel.itemId, key: sel.field! } })} />
  else if (sel.field) body = <Btn icon={Pencil} label={t('editor.bar.editText')} text={phone} primary={phone} onClick={() => onEdit(sel as Target & { field: string })} />
  if (sel.field || sel.itemId) body = <>{body}{sel.itemId && spec && !phone && <>
    <Btn icon={Copy} label={t('editor.duplicate')} disabled={count >= spec.max} onClick={() => duplicateItem(s.id, sel.itemId!)} />
    <Btn icon={Trash2} label={t('core.delete')} danger disabled={count <= spec.min} onClick={() => deleteItem(s.id, sel.itemId!)} />
  </>}</>
  else {
    const list = [own && copy, mayHide(s.type) && hide, own && del].filter((x) => !!x)
    body = <>
      {own && <><Btn icon={ArrowUp} label={t('editor.moveUp')} disabled={!canMove(sections, s.id, -1)} onClick={() => moveSection(s.id, -1)} /><Btn icon={ArrowDown} label={t('editor.moveDown')} disabled={!canMove(sections, s.id, 1)} onClick={() => moveSection(s.id, 1)} /></>}
      {!phone && list.map((b) => <Btn key={b.label} {...b} />)}
      {phone && list.length > 0 && <Btn icon={MoreHorizontal} label={t('editor.more')} onClick={() => setMore(!more)} />}
      {more && <div className="ov-menu">{list.map((b) => <button key={b.label} className={'danger' in b ? 'danger' : ''} onClick={() => { setMore(false); b.onClick() }}><b.icon size={16} />{b.label}</button>)}</div>}
    </>
  }
  if (!sel.field && sel.itemId && phone) return null
  if (!own && !small(sel) && !mayHide(s.type)) return null
  return <div className={'ov-bar' + (phone ? ' ov-bar-phone' : '')} style={style}>{body}</div>
}
const small = (s: { itemId?: string; field?: string }) => !!s.field || !!s.itemId

/** While typing: Done on phones, bold and links in longer texts. */
function TypingBar({ phone, style }: { phone?: boolean; style: CSSProperties }) {
  const t = useT(), rich = useUi((s) => s.rich), [, redraw] = useState(0), [link, setLink] = useState<string | null>(null)
  useEffect(() => { if (!rich) return; const on = () => redraw((n) => n + 1); rich.on('transaction', on); return () => { rich.off('transaction', on) } }, [rich])
  const linked = rich?.isActive('link')
  const save = () => {
    const raw = (link ?? '').trim(), href = safeHref(/^[a-z]+:/i.test(raw) ? raw : 'https://' + raw)
    if (!raw || !rich) return setLink(null)
    if (!href || !/\.[a-z]{2,}/i.test(raw)) return
    rich.chain().focus().extendMarkRange('link').setLink({ href }).run(); setLink(null)
  }
  // keep: a press here must not end the typing
  return (
    <div className={'ov-bar ov-editbar' + (phone ? ' ov-bar-phone' : '')} style={style} tabIndex={-1} onMouseDown={(e) => { if (!(e.target as Element).closest('input')) e.preventDefault() }}>
      {link === null ? <>
        {phone && <button className="ov-btn ov-done" onClick={() => (document.activeElement as HTMLElement | null)?.blur()}><Check size={16} /><span>{t('core.done')}</span></button>}
        {rich && <>
          <Btn icon={Bold} label={t('editor.edit.bold')} text={phone} on={rich.isActive('bold')} onClick={() => rich.chain().focus().toggleBold().run()} />
          <Btn icon={Link2} label={t('editor.edit.link')} text={phone} on={linked} disabled={!linked && rich.state.selection.empty} onClick={() => setLink(String(rich.getAttributes('link').href ?? ''))} />
          {linked && <Btn icon={Unlink} label={t('editor.edit.unlink')} onClick={() => rich.chain().focus().extendMarkRange('link').unsetLink().run()} />}
        </>}
      </> : <form className="ov-link" onSubmit={(e) => { e.preventDefault(); save() }}>
        <input className="input" autoFocus inputMode="url" autoCapitalize="none" placeholder="instagram.com/…" aria-label={t('editor.edit.linkTo')} value={link} maxLength={300} onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); setLink(null); rich?.commands.focus() } }} />
        <button className="ov-btn ov-edit" aria-label={t('core.save')}><Check size={16} /></button>
      </form>}
    </div>
  )
}

/** Names, photos and prices belong to the product, not to the page. */
export function ProductNote() {
  const t = useT(), id = useUi((s) => s.product), p = useApp((s) => s.products.find((x) => x.id === id)), set = useUi((s) => s.set)
  if (id === undefined) return null
  return (
    <div className="price-card">
      <b className="t-title">{p ? p.name : t('editor.price.new')}</b>
      <span className="t-helper">{t(p ? 'editor.price.help' : 'editor.price.newHelp')}</span>
      <button className="btn btn-primary btn-sm" onClick={() => { set({ product: undefined, sheet: 'closed' }); go(p ? `products/${p.id}` : 'products/new') }}>{t(p ? 'editor.price.open' : 'editor.pg.addProduct')}</button>
    </div>
  )
}
