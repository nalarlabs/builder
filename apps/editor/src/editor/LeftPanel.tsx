'use client'
// Left panel: Pages, Sections (drag to reorder) and Style. On phones each tab opens as a sheet.
import { useState, type CSSProperties, type ReactNode } from 'react'
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { restrictToVertical } from './drag'
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Eye, EyeOff, FileText, GripVertical, Home, Monitor, Plus, Power, ShoppingBag, Smartphone } from 'lucide-react'
import { SECTION_SPEC, ownPages, pageSections, str, type Section, type StoreDoc } from '@store/schema'
import { THEMES, fontTheme, paletteTheme, templatePicture, themeById, type Theme } from '@store/templates'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { Segmented } from '@/ui/kit'
import { useStoreFonts } from '@/view/StoreView'
import { canMove, insertBounds, isFull, moveItem, moveSection, reorderItems, reorderSections, sectionLabel, setLook, switchOn, toggleHidden } from './actions'
import { CATALOG, mayHide } from './catalog'
import { goPage, scrollToSection, usePage, useUi, type LeftTab } from './ui'

const TABS: LeftTab[] = ['pages', 'sections', 'style']
export function LeftPanel() {
  const t = useT(), tab = useUi((s) => s.leftTab), set = useUi((s) => s.set)
  return (
    <div className="lp">
      <div className="lp-tabs" role="tablist">{TABS.map((k) => <button key={k} id={'tab-' + k} role="tab" aria-selected={tab === k} aria-controls="lp-body" onClick={() => set({ leftTab: k })}>{t('editor.tab.' + k)}</button>)}</div>
      <div className="lp-body" id="lp-body" role="tabpanel" aria-labelledby={'tab-' + tab}><PanelTab tab={tab} /></div>
    </div>
  )
}
export const PanelTab = ({ tab, phone }: { tab: LeftTab; phone?: boolean }) => (tab === 'pages' ? <PagesTab phone={phone} /> : tab === 'sections' ? <Outline phone={phone} /> : <StyleTab phone={phone} />)

function PagesTab({ phone }: { phone?: boolean }) {
  const t = useT(), page = useUi((s) => s.page), set = useUi((s) => s.set), own = ownPages(useApp((s) => s.draft))
  const open = (k: string) => { goPage(k); if (phone) set({ sheetPanel: undefined, sheet: k === 'home' ? 'closed' : 'half' }) }
  const row = (k: string, I: typeof Home, name: string, off?: boolean) => (
    <button key={k} className={'prow' + (page === k ? ' active' : '')} aria-current={page === k} onClick={() => open(k)}><I size={16} /><span className="ellipsis">{name}</span>{off && <EyeOff size={14} className="muted" aria-label={t('editor.pages.hidden')} />}{page === k ? <span className="badge badge-info">{t('editor.here')}</span> : <ChevronRight size={14} className="muted" />}</button>
  )
  return (
    <div className="pad">
      {row('home', Home, t('editor.page.home'))}
      {own.map((p) => row(p.id, FileText, p.title, p.hidden))}
      {row('product', ShoppingBag, t('editor.page.product'))}
      {phone ? <p className="phone-note" role="note">{t('editor.pages.phone')}</p> : <>
        <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} data-add-page="" onClick={() => set({ addPage: true })}><Plus size={16} />{t('editor.pages.add')}</button>
        <p className="t-helper" style={{ marginTop: 12 }}>{t('editor.pages.help')}</p>
      </>}
    </div>
  )
}

// ---------- sections ----------
function useDrag(id: string, disabled?: boolean) {
  const s = useSortable({ id, disabled })
  const style: CSSProperties = { transform: CSS.Transform.toString(s.transform), transition: s.transition, ...(s.isDragging ? { opacity: 0.6, position: 'relative', zIndex: 2 } : {}) }
  return { ref: s.setNodeRef, style, grip: { ...s.attributes, ...s.listeners } }
}
function Movers({ up, down }: { up?: () => void; down?: () => void }) {
  const t = useT()
  return <><button className="mini" aria-label={t('editor.moveUp')} disabled={!up} onClick={up}><ArrowUp size={14} /></button><button className="mini" aria-label={t('editor.moveDown')} disabled={!down} onClick={down}><ArrowDown size={14} /></button></>
}

function Row({ s, phone, fixed, open, onToggle, children }: { s: Section; phone?: boolean; fixed?: boolean; open: boolean; onToggle: () => void; children: ReactNode }) {
  const t = useT(), { selection: sel, select, draft } = useApp(), sections = pageSections(draft, usePage()), hover = useUi((x) => x.hover), set = useUi((x) => x.set), drag = useDrag('s:' + s.id, fixed)
  const on = sel.sectionId === s.id && !sel.itemId, name = sectionLabel(sections, s), Icon = CATALOG[s.type].icon
  const mover = (d: -1 | 1) => (canMove(sections, s.id, d) ? () => moveSection(s.id, d) : undefined)
  return (
    <div ref={drag.ref} style={drag.style} className="orow-wrap">
      <div className={'orow' + (on ? ' sel' : '') + (hover?.sectionId === s.id && !hover.itemId ? ' hov' : '') + (phone ? ' big' : '') + (s.hidden ? ' hid' : '')} onMouseEnter={() => !phone && set({ hover: { sectionId: s.id } })} onMouseLeave={() => !phone && set({ hover: undefined })}>
        {fixed ? <span className="grip off" /> : <button className="grip" {...drag.grip} aria-label={`${t('editor.drag')}: ${name}`}><GripVertical size={16} /></button>}
        {s.items?.length ? <button className="chev" aria-label={`${t('editor.expand')}: ${name}`} aria-expanded={open} onClick={onToggle}>{open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button> : <span className="chev" />}
        <button className="oname" onClick={() => { select({ sectionId: s.id }); scrollToSection(s.id); set({ product: undefined, ...(phone ? { sheetPanel: undefined, sheet: 'peek' } : {}) }) }}>
          <Icon size={16} /><span className="ellipsis">{name}</span>
          {s.hiddenOn?.phone && <Monitor size={13} className="muted" aria-label={t('editor.hiddenPhone')} />}{s.hiddenOn?.desktop && <Smartphone size={13} className="muted" aria-label={t('editor.hiddenDesktop')} />}
        </button>
        {(on || phone) && !fixed && <Movers up={mover(-1)} down={mover(1)} />}
        {mayHide(s.type) && <button className="mini" aria-label={`${t(s.hidden ? 'editor.show' : 'editor.hide')}: ${name}`} onClick={() => toggleHidden(s.id)}>{s.hidden ? <EyeOff size={15} /> : <Eye size={15} />}</button>}
      </div>
      {open && children}
    </div>
  )
}
function ItemRow({ s, i, phone }: { s: Section; i: number; phone?: boolean }) {
  const t = useT(), { selection: sel, select } = useApp(), hover = useUi((x) => x.hover), set = useUi((x) => x.set), it = s.items![i], spec = SECTION_SPEC[s.type].item!, drag = useDrag(`i:${s.id}:${it.id}`), on = sel.itemId === it.id
  const name = (spec.summary !== 'image' && str(it.props[spec.summary])) || `${t('editor.item.' + it.type)} ${i + 1}`
  return (
    <div ref={drag.ref} style={drag.style} className={'orow item' + (on ? ' sel' : '') + (hover?.itemId === it.id ? ' hov' : '') + (phone ? ' big' : '')} onMouseEnter={() => !phone && set({ hover: { sectionId: s.id, itemId: it.id } })} onMouseLeave={() => !phone && set({ hover: undefined })}>
      <button className="grip" {...drag.grip} aria-label={`${t('editor.drag')}: ${name}`}><GripVertical size={14} /></button>
      <button className="oname" onClick={() => { select({ sectionId: s.id, itemId: it.id }); set({ product: undefined, ...(phone ? { sheetPanel: undefined, sheet: 'half' } : {}) }) }}><span className="ellipsis">{name}</span></button>
      {(on || phone) && <Movers up={i ? () => moveItem(s.id, it.id, -1) : undefined} down={i < s.items!.length - 1 ? () => moveItem(s.id, it.id, 1) : undefined} />}
    </div>
  )
}
function Outline({ phone }: { phone?: boolean }) {
  const t = useT(), { draft, selection: sel } = useApp(), page = useUi((s) => s.page), own = usePage(), set = useUi((s) => s.set), [open, setOpen] = useState<Record<string, boolean>>({})
  // Dragging starts on the grip only, so a swipe on the list still scrolls and no long press is needed.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
  if (page === 'product') return <div className="pad"><p>{t('editor.pg.about.product')}</p><button className="btn btn-ghost btn-block" onClick={() => set({ page: 'home', sheetPanel: undefined })}><Home size={16} />{t('editor.pg.goHome')}</button></div>
  const all = pageSections(draft, own), { lo, hi } = insertBounds(all)
  const ready = phone ? all.filter((s) => s.optional && s.hidden) : [], shown = (s: Section) => !ready.includes(s)
  const end = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    const [k, a, ai] = String(active.id).split(':'), [k2, b, bi] = String(over.id).split(':')
    if (k === 's') reorderSections(a, b); else if (k2 === 'i' && a === b) reorderItems(a, ai, bi)
  }
  const isOpen = (s: Section) => open[s.id] ?? sel.sectionId === s.id
  const row = (s: Section, fixed?: boolean) => (
    <Row key={s.id} s={s} phone={phone} fixed={fixed} open={isOpen(s) && !!s.items?.length} onToggle={() => setOpen({ ...open, [s.id]: !isOpen(s) })}>
      <div className="oitems"><SortableContext items={(s.items ?? []).map((i) => `i:${s.id}:${i.id}`)} strategy={verticalListSortingStrategy}>{(s.items ?? []).map((it, i) => <ItemRow key={it.id} s={s} i={i} phone={phone} />)}</SortableContext></div>
    </Row>
  )
  const mid = all.slice(lo, hi).filter(shown), full = isFull(draft)
  return (
    <div className="pad outline">
      <DndContext id="outline" sensors={sensors} collisionDetection={closestCenter} modifiers={[restrictToVertical]} onDragEnd={end}>
        <div className="lp-h">{t('editor.outline.every')}</div>
        {all.slice(0, lo).filter(shown).map((s) => row(s, true))}
        <div className="lp-h">{own?.title ?? t('editor.outline.page')}</div>
        <SortableContext items={mid.map((s) => 's:' + s.id)} strategy={verticalListSortingStrategy}>{mid.map((s) => row(s))}</SortableContext>
        <div className="lp-h">{t('editor.outline.every')}</div>
        {all.slice(hi).map((s) => row(s, true))}
      </DndContext>
      {ready.length > 0 && <>
        <div className="lp-h">{t('editor.ready.title')}</div>
        <p className="t-helper" style={{ margin: '0 0 6px' }}>{t('editor.ready.help')}</p>
        {ready.map((s) => { const Icon = CATALOG[s.type].icon; return (
          <div key={s.id} className="orow big ready"><span className="oname static"><Icon size={16} /><span className="ellipsis">{sectionLabel(all, s)}</span></span><button className="btn btn-secondary switch-on" onClick={() => { set({ sheetPanel: undefined, sheet: 'peek' }); switchOn(s.id) }}><Power size={14} />{t('editor.switchOn')}</button></div>
        ) })}
      </>}
      {phone ? <p className="phone-note" role="note">{t('editor.phone.note')}</p> : <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} disabled={full} onClick={() => set({ addAt: hi })}><Plus size={16} />{t('editor.addSection')}</button>}
    </div>
  )
}

// ---------- style ----------
const byKey = (key: (t: Theme) => string) => THEMES.filter((t, i) => THEMES.findIndex((x) => key(x) === key(t)) === i)
const PALETTES = byKey((t) => JSON.stringify([t.palette.background, t.palette.primary, t.palette.accent, t.palette.text]))
const FONT_PAIRS = byKey((t) => t.style.heading.font + t.style.body.font)

function StyleTab({ phone }: { phone?: boolean }) {
  const t = useT(), { draft: doc, country } = useApp(), set = useUi((s) => s.set), th = themeById(doc.themeId), colours = paletteTheme(doc), fonts = fontTheme(doc)
  const pick = <K extends 'corners' | 'buttons' | 'spacing'>(k: K, all: NonNullable<StoreDoc[K]>[], now: string) => <>
    <div className="lp-h">{t('editor.style.' + k)}</div>
    <Segmented label={t('editor.style.' + k)} value={now} options={all.map((v) => ({ value: v as string, label: t(`editor.${k}.${v}`) }))} onChange={(v) => setLook((d) => { d[k] = v as StoreDoc[K] })} />
  </>
  // the template's own choice always comes first, and choosing it means "follow the template"
  const list = (all: Theme[], same: (x: Theme) => boolean) => [th, ...all.filter((x) => !same(x) && x.id !== th.id)]
  return (
    <div className="pad style">
      <div className="lp-h">{t('editor.style.template')}</div>
      <div className="tpl-now"><img src={templatePicture(doc.themeId, country, false)} width={720} height={630} alt="" decoding="async" /><b className="t-title">{t('editor.theme.' + doc.themeId)}</b><button className="btn btn-secondary btn-block" onClick={() => set({ gallery: true, ...(phone ? { sheetPanel: undefined, sheet: 'closed' } : {}) })}>{t('gal.change')}</button></div>
      <More title={t('editor.style.colours')} now={<Dots t={colours} />} button={t('editor.style.changeColours')}>
        <div className="pals">{list(PALETTES, (x) => x.palette.primary === th.palette.primary && x.palette.background === th.palette.background).map((x) => <button key={x.id} className="pal" aria-pressed={colours.id === x.id} aria-label={x.id === th.id ? t('editor.style.fromTemplate') : t('editor.theme.' + x.id)} onClick={() => setLook((d) => { if (x.id === th.id) delete d.paletteId; else d.paletteId = x.id })}><Dots t={x} />{x.id === th.id && <span>{t('editor.style.fromTemplate')}</span>}</button>)}</div>
      </More>
      <More title={t('editor.style.fonts')} now={<FontSample t={fonts} />} button={t('editor.style.changeFonts')}>
        <div className="fontlist">{list(FONT_PAIRS, (x) => x.style.heading.font === th.style.heading.font && x.style.body.font === th.style.body.font).map((x) => <button key={x.id} className="fontpick" aria-pressed={fonts.id === x.id} onClick={() => setLook((d) => { if (x.id === th.id) delete d.fontId; else d.fontId = x.id })}><FontSample t={x} />{x.id === th.id && <span className="t-helper">{t('editor.style.fromTemplate')}</span>}</button>)}</div>
      </More>
      {pick('corners', ['sharp', 'soft', 'round'], doc.corners ?? th.radius.default)}
      {pick('buttons', ['filled', 'outline'], doc.buttons ?? 'filled')}
      {pick('spacing', ['compact', 'comfortable', 'airy'], doc.spacing ?? th.spacing.default)}
    </div>
  )
}
function More({ title, now, button, children }: { title: string; now: ReactNode; button: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <><div className="lp-h">{title}</div>{now}<button className="btn btn-secondary btn-block btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{button}{open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button>{open && children}</>
}
const Dots = ({ t: { palette: p } }: { t: Theme }) => <span className="palette" aria-hidden>{[p.background, p.primary, p.accent, p.text].map((c, i) => <i key={i} style={{ background: c }} />)}</span>
function FontSample({ t: x }: { t: Theme }) {
  const t = useT(), name = useApp((s) => s.draft.name)
  useStoreFonts({ themeId: x.id } as StoreDoc)
  return <span className="fonts"><span style={{ fontFamily: x.typography.heading.stack, fontWeight: x.style.heading.weight, fontSize: 20 }}>{name}</span><span style={{ fontFamily: x.typography.body.stack }}>{t('editor.style.fontSample')}</span></span>
}
