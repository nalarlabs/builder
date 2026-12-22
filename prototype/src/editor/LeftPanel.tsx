// Left panel: Pages, Sections (outline with drag to reorder) and Style.
import { useState } from 'react'
import { DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Eye, EyeOff, FileText, GripVertical, Home, Plus, Power, ShoppingBag, ShoppingCart, CreditCard } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Segmented } from '../ui/kit'
import { paletteTheme, themeById } from '../themes'
import { templatePicture } from '../gallery/Gallery'
import type { Section } from '../types'
import { useUi, type LeftTab } from './ui'
import { StorePageInfo } from './PageSettings'
import { SECTION_DEFS } from './catalog'
import { canMove, insertBounds, moveItem, moveSection, reorderItems, reorderSections, sectionLabel, switchOn, toggleHidden } from './actions'

export function LeftPanel({ phone }: { phone?: boolean }) {
  const t = useT()
  const tab = useUi((s) => s.leftTab)
  const set = useUi((s) => s.set)
  const tabs: LeftTab[] = ['pages', 'sections', 'style']
  return (
    <div className="lp">
      {!phone && (
        <div className="lp-tabs" role="tablist">
          {tabs.map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => set({ leftTab: k })}>{t('editor.tab.' + k)}</button>
          ))}
        </div>
      )}
      <div className="lp-body">
        {tab === 'pages' && <PagesTab phone={phone} />}
        {tab === 'sections' && <OutlineTab phone={phone} />}
        {tab === 'style' && <StyleTab phone={phone} />}
      </div>
    </div>
  )
}

// ---------- Pages ----------
export function PagesTab({ phone }: { phone?: boolean }) {
  const t = useT()
  const ui = useUi()
  const select = useApp((s) => s.select)
  const store = [
    { k: 'product', icon: ShoppingBag },
    { k: 'cart', icon: ShoppingCart },
    { k: 'checkout', icon: CreditCard },
  ] as const
  const open = (k: 'home' | 'product' | 'cart' | 'checkout') => {
    select({})
    ui.set({ page: k, editing: undefined, hover: undefined, ...(phone ? { sheetPanel: undefined, sheet: 'half' as const } : {}) })
  }
  const here = <span className="badge badge-info">{t('editor.here')}</span>
  return (
    <div className="pad">
      <div className="lp-h">{t('editor.pages.yours')}</div>
      <button className={'prow' + (ui.page === 'home' ? ' active' : '')} onClick={() => open('home')}><Home size={16} /><span>{t('editor.page.home')}</span>{ui.page === 'home' ? here : <ChevronRight size={14} className="muted" />}</button>
      <div className="lp-h" style={{ marginTop: 16 }}>{t('editor.pages.store')}</div>
      {store.map((p) => (
        <button key={p.k} className={'prow' + (ui.page === p.k ? ' active' : '')} onClick={() => open(p.k)}><p.icon size={16} /><span>{t('editor.page.' + p.k)}</span>{ui.page === p.k ? here : <ChevronRight size={14} className="muted" />}</button>
      ))}
      <p className="t-helper" style={{ marginTop: 12 }}><FileText size={12} style={{ verticalAlign: -2 }} /> {t('editor.pages.note')}</p>
    </div>
  )
}

// ---------- Sections outline ----------
function Row({ section, phone, children, draggable, expanded, onToggle, first, last, count }: { section: Section; phone?: boolean; children?: React.ReactNode; draggable: boolean; expanded: boolean; onToggle: () => void; first: boolean; last: boolean; count: number }) {
  const t = useT()
  const sel = useApp((s) => s.selection)
  const select = useApp((s) => s.select)
  const hover = useUi((s) => s.hover)
  const set = useUi((s) => s.set)
  const sections = useApp((s) => s.draft.sections)
  const sortable = useSortable({ id: 's:' + section.id, disabled: !draggable })
  const def = SECTION_DEFS[section.type]
  const isSel = sel.sectionId === section.id && !sel.itemId
  const style = { transform: CSS.Transform.toString(sortable.transform), transition: sortable.transition, opacity: sortable.isDragging ? 0.5 : 1 }
  void first; void last
  return (
    <div ref={sortable.setNodeRef} style={style} className="orow-wrap">
      <div className={'orow' + (isSel ? ' sel' : '') + (hover?.sectionId === section.id && !hover.itemId ? ' hov' : '') + (phone ? ' big' : '')}
        onMouseEnter={() => set({ hover: { sectionId: section.id } })} onMouseLeave={() => set({ hover: undefined })}>
        {draggable ? <button className="grip" aria-label={t('editor.drag')} {...sortable.attributes} {...sortable.listeners}><GripVertical size={16} /></button> : <span className="grip off" />}
        {count ? <button className="chev" aria-label={t('editor.expand')} aria-expanded={expanded} onClick={onToggle}>{expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button> : <span className="chev" />}
        <button className="oname" onClick={() => { select({ sectionId: section.id }); useUi.getState().requestScroll(section.id); if (phone) set({ sheetPanel: undefined, sheet: 'peek' }) }}>
          <def.icon size={16} /><span className="ellipsis">{sectionLabel(sections, section)}</span>
          {section.hiddenOn?.phone && <span className="t-helper" title={t('editor.hiddenPhone')}>🖥</span>}
          {section.hiddenOn?.desktop && <span className="t-helper" title={t('editor.hiddenDesktop')}>📱</span>}
        </button>
        {(isSel || phone) && draggable && <>
          <button className="mini" aria-label={t('editor.moveUp')} disabled={!canMove(sections, section.id, -1)} onClick={() => moveSection(section.id, -1)}><ArrowUp size={14} /></button>
          <button className="mini" aria-label={t('editor.moveDown')} disabled={!canMove(sections, section.id, 1)} onClick={() => moveSection(section.id, 1)}><ArrowDown size={14} /></button>
        </>}
        {section.type !== 'header' && section.type !== 'footer' && (
          <button className="mini" aria-label={section.hidden ? t('editor.show') : t('editor.hide')} onClick={() => toggleHidden(section.id)}>{section.hidden ? <EyeOff size={15} /> : <Eye size={15} />}</button>
        )}
      </div>
      {expanded && children}
    </div>
  )
}

function ItemRows({ section, phone }: { section: Section; phone?: boolean }) {
  const t = useT()
  const sel = useApp((s) => s.selection)
  const select = useApp((s) => s.select)
  const hover = useUi((s) => s.hover)
  const set = useUi((s) => s.set)
  const def = SECTION_DEFS[section.type].item!
  const items = section.items ?? []
  return (
    <SortableContext items={items.map((i) => `i:${section.id}:${i.id}`)} strategy={verticalListSortingStrategy}>
      {items.map((it, i) => <ItemRow key={it.id} id={`i:${section.id}:${it.id}`} active={sel.itemId === it.id} hov={hover?.itemId === it.id}
        label={String(it.props[def.summary === 'image' ? 'name' : def.summary] || `${t('editor.item.' + it.type)} ${i + 1}`)} phone={phone}
        onSelect={() => { select({ sectionId: section.id, itemId: it.id }); if (phone) set({ sheetPanel: undefined, sheet: 'half' }) }}
        onHover={(h) => set({ hover: h ? { sectionId: section.id, itemId: it.id } : undefined })}
        up={i > 0 ? () => moveItem(section.id, it.id, -1) : undefined} down={i < items.length - 1 ? () => moveItem(section.id, it.id, 1) : undefined} />)}
    </SortableContext>
  )
}

function ItemRow({ id, label, active, hov, onSelect, onHover, up, down, phone }: { id: string; label: string; active: boolean; hov: boolean; onSelect: () => void; onHover: (h: boolean) => void; up?: () => void; down?: () => void; phone?: boolean }) {
  const t = useT()
  const s = useSortable({ id })
  return (
    <div ref={s.setNodeRef} style={{ transform: CSS.Transform.toString(s.transform), transition: s.transition }} className={'orow item' + (active ? ' sel' : '') + (hov ? ' hov' : '') + (phone ? ' big' : '')} onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
      <button className="grip" aria-label={t('editor.drag')} {...s.attributes} {...s.listeners}><GripVertical size={14} /></button>
      <button className="oname" onClick={onSelect}><span className="ellipsis">{label}</span></button>
      {(active || phone) && <>
        <button className="mini" aria-label={t('editor.moveUp')} disabled={!up} onClick={up}><ArrowUp size={14} /></button>
        <button className="mini" aria-label={t('editor.moveDown')} disabled={!down} onClick={down}><ArrowDown size={14} /></button>
      </>}
    </div>
  )
}

export function OutlineTab({ phone }: { phone?: boolean }) {
  const page = useUi((s) => s.page)
  return page === 'home' ? <HomeOutline phone={phone} /> : <StorePageInfo phone={phone} />
}

function HomeOutline({ phone }: { phone?: boolean }) {
  const t = useT()
  const sections = useApp((s) => s.draft.sections)
  const sel = useApp((s) => s.selection)
  const set = useUi((s) => s.set)
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
  const { lo, hi } = insertBounds(sections)
  // PHN-02: on a phone, sections that shipped hidden wait under "Ready to switch on"
  const ready = phone ? sections.filter((s) => s.optional && s.hidden) : []
  const shown = (s: Section) => !ready.includes(s)
  const top = sections.slice(0, lo).filter(shown)
  const mid = sections.slice(lo, hi).filter(shown)
  const bottom = sections.slice(hi).filter(shown)

  const onEnd = (e: DragEndEvent) => {
    const a = String(e.active.id), o = e.over ? String(e.over.id) : ''
    if (!o || a === o) return
    if (a.startsWith('s:') && o.startsWith('s:')) reorderSections(a.slice(2), o.slice(2))
    else if (a.startsWith('i:') && o.startsWith('i:')) {
      const [, s1, i1] = a.split(':'); const [, s2, i2] = o.split(':')
      if (s1 === s2) reorderItems(s1, i1, i2)
    }
  }
  const isOpen = (s: Section) => open[s.id] ?? sel.sectionId === s.id
  const render = (s: Section, draggable: boolean) => (
    <Row key={s.id} section={s} phone={phone} draggable={draggable} expanded={isOpen(s) && !!s.items?.length} count={s.items?.length ?? 0}
      onToggle={() => setOpen({ ...open, [s.id]: !isOpen(s) })} first={false} last={false}>
      {s.items?.length ? <div className="oitems"><ItemRows section={s} phone={phone} /></div> : null}
    </Row>
  )
  return (
    <div className="pad outline">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onEnd}>
        <div className="lp-h">{t('editor.outline.every')}</div>
        {top.map((s) => render(s, false))}
        <div className="lp-h" style={{ marginTop: 12 }}>{t('editor.outline.page')}</div>
        <SortableContext items={mid.map((s) => 's:' + s.id)} strategy={verticalListSortingStrategy}>
          {mid.map((s) => render(s, true))}
        </SortableContext>
        {bottom.length > 0 && <div className="lp-h" style={{ marginTop: 12 }}>{t('editor.outline.every')}</div>}
        {bottom.map((s) => render(s, false))}
      </DndContext>
      {ready.length > 0 && (
        <>
          <div className="lp-h" style={{ marginTop: 16 }}>{t('editor.ready.title')}</div>
          <p className="t-helper" style={{ margin: '0 0 6px' }}>{t('editor.ready.help')}</p>
          {ready.map((s) => {
            const def = SECTION_DEFS[s.type]
            return (
              <div key={s.id} className="orow big ready">
                <span className="grip off" />
                <span className="oname static"><def.icon size={16} /><span className="ellipsis">{sectionLabel(sections, s)}</span></span>
                <button className="btn btn-secondary switch-on" onClick={() => switchOn(s.id)}><Power size={14} />{t('editor.switchOn')}</button>
              </div>
            )
          })}
        </>
      )}
      {!phone && <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} onClick={() => set({ addAt: hi })}><Plus size={16} />{t('editor.addSection')}</button>}
      {phone && <p className="phone-note" role="note">{t('editor.phone.note')}</p>}
    </div>
  )
}

// ---------- Style ----------
export function StyleTab({ phone }: { phone?: boolean }) {
  const t = useT()
  const doc = useApp((s) => s.draft)
  const update = useApp((s) => s.updateDraft)
  const country = useApp((s) => s.country)
  const set = useUi((s) => s.set)
  const th = themeById(doc.themeId)
  const corners = doc.corners ?? (th.radius.default as any)
  const spacing = doc.spacing ?? (th.spacing.default as any)
  const buttons = doc.buttons ?? 'filled'
  const p = paletteTheme(doc).palette
  return (
    <div className="pad style">
      <div className="lp-h">{t('editor.style.template')}</div>
      <div className="tpl-now">
        <img src={templatePicture(doc.themeId, country, 'd')} width={720} height={630} alt="" decoding="async" />
        <b className="t-title">{t('editor.theme.' + doc.themeId)}</b>
        <button className={'btn btn-secondary btn-block' + (phone ? ' big' : '')} onClick={() => set({ gallery: true })}>{t('gal.change')}</button>
      </div>

      <div className="lp-h">{t('editor.style.colours')}</div>
      <div className="palette" role="img" aria-label={t('editor.style.colours')}>
        {[p.background, p.primary, p.accent, p.text].map((c, i) => <i key={i} style={{ background: c }} />)}
      </div>
      {doc.paletteId && <button className={'btn btn-ghost btn-sm' + (phone ? ' big' : '')} onClick={() => update((d) => { delete d.paletteId })}>{t('gal.ownColours')}</button>}
      <p className="t-helper" style={{ margin: 0 }}>{t(phone ? 'editor.style.ownPhone' : 'editor.style.ownLater')}</p>

      <div className="lp-h">{t('editor.style.fonts')}</div>
      <div className="fonts">
        <div style={{ fontFamily: th.typography.heading.stack, fontSize: 20 }}>{th.typography.heading.latin} · ก ข ค</div>
        <div style={{ fontFamily: th.typography.body.stack, fontSize: 14 }}>{th.typography.body.latin} · {t('editor.style.fontSample')}</div>
      </div>

      <div className="lp-h">{t('editor.style.corners')}</div>
      <Segmented label={t('editor.style.corners')} value={corners} options={[{ value: 'sharp', label: t('editor.corners.sharp') }, { value: 'soft', label: t('editor.corners.soft') }, { value: 'round', label: t('editor.corners.round') }]} onChange={(v) => update((d) => { d.corners = v as any })} />
      <div className="lp-h">{t('editor.style.buttons')}</div>
      <Segmented label={t('editor.style.buttons')} value={buttons} options={[{ value: 'filled', label: t('editor.buttons.filled') }, { value: 'outline', label: t('editor.buttons.outline') }]} onChange={(v) => update((d) => { d.buttons = v as any })} />
      <div className="lp-h">{t('editor.style.spacing')}</div>
      <Segmented label={t('editor.style.spacing')} value={spacing} options={[{ value: 'compact', label: t('editor.spacing.compact') }, { value: 'comfortable', label: t('editor.spacing.comfortable') }, { value: 'airy', label: t('editor.spacing.airy') }]} onChange={(v) => update((d) => { d.spacing = v as any })} />
    </div>
  )
}
