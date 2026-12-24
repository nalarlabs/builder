// Right panel (or bottom sheet): Simple controls first, "More options" behind a disclosure.
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, Eye, EyeOff, Image as ImageIcon, LayoutPanelTop, SquarePen, Plus, SlidersHorizontal, Delete, Upload, X } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { Segmented, Toggle, Modal } from '../ui/kit'
import { setupChecklist } from '../dashboard/lib'
import { themeById, paletteTheme } from '../themes'
import { CARD_LAYOUTS, LAYOUTS, cardLayout, layoutId } from '../storefront/layouts'
import { Art } from '../data/art'
import { isPh, Pic } from '../storefront/sections/common'
import { downscale } from '../dashboard/ProductForm'
import type { Item, Section } from '../types'
import { useUi } from './ui'
import { PageInspector } from './PageSettings'
import { ART_KEYS, SECTION_DEFS, isShared, type FieldDef } from './catalog'
import { Thumb } from './Thumb'
import './layout-picker.css'
import { addItem, canMove, commitEdit, deleteItem, deleteSection, duplicateItem, duplicateSection, liveEdit, liveSectionProp, moveItem, moveSection, setScheme, setSectionProp, setShowOn, setVariant, toggleHidden } from './actions'

/** Small pictures of layouts; one tap changes it. Also used for product cards and the product page. */
export function LayoutPicker({ label, type, ids, value, scheme, note, onPick }: { label: string; type: string; ids: readonly string[]; value: string; scheme?: string; note?: string; onPick: (v: string) => void }) {
  const t = useT()
  const themeId = useApp((s) => paletteTheme(s.draft).id)
  const row = useRef<HTMLDivElement>(null)
  // phone: the row is swiped sideways, so bring the current layout into sight when it opens
  useEffect(() => {
    const el = row.current, on = el?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (el && on && el.scrollWidth > el.clientWidth) el.scrollLeft += on.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - on.clientWidth) / 2
  }, [type])
  return (
    <div className="grp" role="group" aria-label={label}>
      <div className="t-label">{label}</div>
      <div className="lay-row" ref={row}>
        {ids.map((v) => (
          <button key={v} type="button" className="tile" data-layout={v} aria-pressed={value === v} onClick={() => { if (value !== v) onPick(v) }}>
            <Thumb type={type} variant={v} themeId={themeId} scheme={scheme} />
            <span>{t(`editor.layout.${type}.${v}`)}</span>
          </button>
        ))}
      </div>
      {note && <p className="t-helper lay-note">{note}</p>}
    </div>
  )
}

/** What a layout does not show, so the seller knows their words are kept. */
function hiddenNote(section: Section, v: string) {
  if (section.type === 'footer' && v === 'simple' && section.props.about) return 'editor.lay.hidesAbout'
  if (section.type === 'chat-order-banner' && v === 'floating-button') return 'editor.lay.hidesChat'
  if (section.type === 'announcement-bar' && v === 'static' && (section.items?.length ?? 0) > 1) return 'editor.lay.phoneFirst'
  return undefined
}

export function Inspector({ phone, peek }: { phone?: boolean; peek?: boolean }) {
  const page = useUi((s) => s.page)
  return page === 'home' ? <HomeInspector phone={phone} peek={peek} /> : <PageInspector />
}

function HomeInspector({ phone, peek }: { phone?: boolean; peek?: boolean }) {
  const t = useT()
  const draft = useApp((s) => s.draft)
  const sel = useApp((s) => s.selection)
  const select = useApp((s) => s.select)
  const section = draft.sections.find((s) => s.id === sel.sectionId)
  if (!section) return <EmptyInspector />
  const def = SECTION_DEFS[section.type]
  const item = sel.itemId ? section.items?.find((i) => i.id === sel.itemId) : undefined
  const field = phone ? sel.field : undefined
  const isImg = !!field && /image/i.test(field)
  const title = field ? t('editor.f.' + field) : item ? t('editor.item.' + item.type) : t('editor.sec.' + section.type)

  return (
    <div className="insp">
      <div className="insp-head">
        <div className="row">
          <span className="insp-ico"><def.icon size={18} /></span>
          <h2 className="t-title">{title}</h2>
          {phone && !item && !field && !isShared(section.type) && <span className="insp-move">{([-1, 1] as const).map((d) =>
            <button key={d} className="btn btn-secondary btn-icon" aria-label={t(d < 0 ? 'editor.moveUp' : 'editor.moveDown')} disabled={!canMove(useApp.getState().draft.sections, section.id, d)} onClick={() => moveSection(section.id, d)}>{d < 0 ? <ArrowUp size={18} /> : <ArrowDown size={18} />}</button>)}</span>}
        </div>
        <div className="crumbs">
          <button onClick={() => select({})}>{t('editor.crumb.home')}</button>
          <ChevronRight size={12} />
          <button onClick={() => select({ sectionId: section.id })} aria-current={!item && !field}>{t('editor.sec.' + section.type)}</button>
          {item && <><ChevronRight size={12} /><button onClick={() => select({ sectionId: section.id, itemId: item.id })} aria-current={!field}>{t('editor.item.' + item.type)}</button></>}
          {field && <><ChevronRight size={12} /><span>{t('editor.f.' + field)}</span></>}
        </div>
      </div>
      {phone && peek ? (
        <div className="peek-actions">
          {field && !isImg && <button className="btn btn-primary" onClick={() => useUi.getState().set({ editing: { sectionId: section.id, field, itemId: sel.itemId }, sheet: 'closed' })}><SquarePen size={16} />{t('editor.bar.editText')}</button>}
          {field && isImg && <button className="btn btn-primary" onClick={() => useUi.getState().set({ picker: { sectionId: section.id, itemId: sel.itemId, key: field } })}><ImageIcon size={16} />{t('editor.bar.photo')}</button>}
          {LAYOUTS[section.type].length > 1 && <button className="btn btn-secondary peek-layout" onClick={() => { select({ sectionId: section.id }); useUi.getState().set({ sheet: 'half' }) }}><LayoutPanelTop size={16} />{t('editor.layout')}</button>}
          <button className="btn btn-secondary" onClick={() => useUi.getState().set({ sheet: 'half' })}><SlidersHorizontal size={16} />{t('editor.peek.settings')}</button>
        </div>
      ) : (<>
      <div className="insp-body">
        {item ? <ItemFields section={section} item={item} /> : <SectionFields section={section} phone={phone} />}
      </div>
      <div className="insp-foot">
        {item ? (
          <>
            <button className="btn btn-secondary btn-sm" onClick={() => duplicateItem(section.id, item.id)}><Copy size={14} />{t('editor.duplicate')}</button>
            <button className="btn btn-danger btn-sm foot-danger" disabled={(section.items?.length ?? 0) <= (def.item?.min ?? 0)} onClick={() => deleteItem(section.id, item.id)}><Delete size={14} />{t('core.delete')}</button>
          </>
        ) : (
          <>
            {!isShared(section.type) && <button className="btn btn-secondary btn-sm" onClick={() => duplicateSection(section.id)}><Copy size={14} />{t('editor.duplicate')}</button>}
            {section.type !== 'header' && section.type !== 'footer' && <button className="btn btn-secondary btn-sm" onClick={() => toggleHidden(section.id)}>{section.hidden ? <Eye size={14} /> : <EyeOff size={14} />}{section.hidden ? t('editor.show') : t('editor.hide')}</button>}
            {!isShared(section.type) && <button className="btn btn-danger btn-sm foot-danger" onClick={() => deleteSection(section.id)}><Delete size={14} />{t('core.delete')}</button>}
          </>
        )}
      </div>
      </>)}
    </div>
  )
}

function SectionFields({ section, phone }: { section: Section; phone?: boolean }) {
  const t = useT()
  const doc = useApp((s) => s.draft)
  const th = paletteTheme(doc)
  const def = SECTION_DEFS[section.type]
  const allowed: string[] = LAYOUTS[section.type]
  const variant = layoutId(section.type, section.variant)
  // these two hero layouts show products instead of the banner photo
  const fromProducts = section.type === 'hero' && (variant === 'shelf' || variant === 'product-spotlight')
  const note = hiddenNote(section, variant)
  const [more, setMore] = useState(false)

  return (
    <>
      {allowed.length > 1 && <LayoutPicker key={section.id} label={t('editor.layout')} type={section.type} ids={allowed} value={variant} scheme={section.scheme} note={note && t(note)} onPick={(v) => setVariant(section.id, v)} />}
      {section.type === 'product-grid' && (
        <LayoutPicker label={t('editor.lay.card')} type="card" ids={CARD_LAYOUTS} value={cardLayout(doc, themeById(doc.themeId))} scheme={section.scheme} note={t('editor.lay.card.all')}
          onPick={(v) => useApp.getState().updateDraft((d) => { d.card = v as typeof d.card })} />
      )}
      {section.type !== 'header' && (
        <div className="grp">
          <span className="t-label">{t('editor.colours')}</span>
          <p className="t-helper" style={{ margin: 0 }}>{t('editor.colours.hint')}</p>
          <div className="swatches">
            {th.schemes.map((sc) => (
              <button key={sc.id} className="swatch-wrap" aria-pressed={section.scheme === sc.id} onClick={() => setScheme(section.id, sc.id)}>
                <span className="swatch" aria-hidden style={{ background: sc.background }}><i style={{ background: sc.buttonPrimaryBg }} /><b style={{ background: sc.text }} /></span>
                <span className="swatch-name">{t('editor.scheme.' + sc.id)}</span>
              </button>
            ))}
          </div>
          {phone && <p className="t-helper" style={{ margin: 0 }}>{t('editor.style.ownPhone')}</p>}
        </div>
      )}
      {def.extra?.includes('name') && (
        <div className="grp"><TextField label={t('editor.f.storeName')} value={doc.name} max={40} onChange={(v) => liveEdit((d) => { d.name = v })} /></div>
      )}
      {def.extra?.includes('logo') && <LogoRow section={section} />}
      {def.extra?.includes('menu') && <MenuEditor section={section} />}
      {def.fields.filter((fd) => !(fromProducts && fd.key === 'image')).map((fd) => <Field key={fd.key} fd={fd} section={section} />)}
      {fromProducts && <div className="grp"><p className="t-helper lay-note">{t(variant === 'shelf' ? 'editor.lay.shelfPics' : 'editor.lay.spotPics')}</p></div>}
      {fromProducts && variant === 'product-spotlight' && <Field fd={{ key: 'productId', label: 'editor.f.productId', kind: 'product' }} section={section} />}
      {def.extra?.includes('height') && !fromProducts && variant !== 'frame' && (
        <div className="grp"><div className="t-label">{t('editor.height')}</div>
          <Segmented label={t('editor.height')} value={section.props.height ?? 'm'} options={[{ value: 's', label: t('editor.size.s') }, { value: 'm', label: t('editor.size.m') }, { value: 'l', label: t('editor.size.l') }]} onChange={(v) => setSectionProp(section.id, 'height', v)} /></div>
      )}
      {def.extra?.includes('count') && (
        <div className="grp"><div className="t-label">{t('editor.howMany')}</div>
          <Segmented label={t('editor.howMany')} value={String(section.props.count ?? 4)} options={['4', '6', '8'].map((v) => ({ value: v, label: v }))} onChange={(v) => setSectionProp(section.id, 'count', Number(v))} /></div>
      )}
      {def.extra?.includes('columns') && variant !== 'list' && variant !== 'carousel' && (
        <div className="grp"><div className="t-label">{t('editor.columns')}</div>
          <Segmented label={t('editor.columns')} value={String(section.props.columns ?? 4)} options={['2', '3', '4'].map((v) => ({ value: v, label: v }))} onChange={(v) => setSectionProp(section.id, 'columns', Number(v))} /></div>
      )}
      {def.item && <ItemList section={section} phone={phone} />}
      {!phone && (
        <div className="grp more">
          <button className="more-btn" aria-expanded={more} onClick={() => setMore(!more)}>{more ? <ChevronDown size={16} /> : <ChevronRight size={16} />}{t('editor.moreOptions')}</button>
          {more && (
            <div className="col" style={{ gap: 14, marginTop: 8 }}>
              {(['spaceAbove', 'spaceBelow'] as const).map((k) => (
                <div key={k}><div className="t-label" style={{ marginBottom: 6 }}>{t('editor.' + k)}</div>
                  <Segmented label={t('editor.' + k)} value={section.props[k] ?? 'm'} options={[{ value: 's', label: t('editor.size.s') }, { value: 'm', label: t('editor.size.m') }, { value: 'l', label: t('editor.size.l') }]} onChange={(v) => setSectionProp(section.id, k, v)} /></div>
              ))}
              <div className="row between"><span className="t-label">{t('editor.showPhone')}</span><Toggle label={t('editor.showPhone')} checked={!section.hiddenOn?.phone} onChange={(v) => setShowOn(section.id, 'phone', v)} /></div>
              <div className="row between"><span className="t-label">{t('editor.showDesktop')}</span><Toggle label={t('editor.showDesktop')} checked={!section.hiddenOn?.desktop} onChange={(v) => setShowOn(section.id, 'desktop', v)} /></div>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export function TextField({ label, value, onChange, long, max, hint }: { label: string; value: string; onChange: (v: string) => void; long?: boolean; max?: number; hint?: string }) {
  const t = useT()
  const [v, setV] = useState<string | null>(null)
  const shown = v ?? value
  const props = {
    value: shown, placeholder: hint || undefined, maxLength: max && max <= 40 ? max : undefined,
    onFocus: () => setV(value),
    onChange: (e: any) => { setV(e.target.value); onChange(e.target.value) },
    onBlur: () => { commitEdit(); setV(null) },
  }
  return (
    <label className="field">
      <span className="t-label">{label}</span>
      {long ? <textarea className="textarea" rows={3} {...props} /> : <input className="input" {...props} />}
      {max && shown.length > 60 && max > 60 && <span className="t-helper">{t('editor.longHeading')}</span>}
    </label>
  )
}

function Field({ fd, section, item }: { fd: FieldDef; section: Section; item?: Item }) {
  const t = useT()
  const products = useApp((s) => s.products)
  const country = useApp((s) => s.country)
  const src = item ? item.props : section.props
  const value = src[fd.key] ?? ''
  if (fd.kind === 'image') return <PhotoRow label={t(fd.label)} value={value} onPick={() => useUi.getState().set({ picker: { sectionId: section.id, itemId: item?.id, key: fd.key } })} />
  if (fd.kind === 'product')
    return (
      <div className="grp">
        <label className="field"><span className="t-label">{t('editor.f.productId')}</span>
          <select className="select" value={value} onChange={(e) => setSectionProp(section.id, fd.key, e.target.value)}>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name} · {money(p.price, country)}</option>)}
          </select></label>
      </div>
    )
  return <div className="grp"><TextField label={t(fd.label)} hint={typeof src[fd.key + 'Hint'] === 'string' ? src[fd.key + 'Hint'] : undefined} value={value} long={fd.kind === 'long'} max={fd.max} onChange={(v) => liveSectionProp(section.id, fd.key, v, item?.id)} /></div>
}

function PhotoRow({ label, value, onPick }: { label: string; value: string; onPick: () => void }) {
  const t = useT()
  return (
    <div className="grp"><div className="t-label">{label}</div>
      <div className="photo-row">
        <div className="photo-thumb">{isPh(value) ? null : <Pic k={value} />}</div>
        <button className="btn btn-secondary btn-sm" onClick={onPick}>{t('editor.choosePhoto')}</button>
      </div>
    </div>
  )
}

function LogoRow({ section }: { section: Section }) {
  const t = useT()
  const v = section.props.logo as string | undefined
  return (
    <div className="grp"><div className="t-label">{t('editor.logo')}</div>
      <div className="photo-row">
        <div className="photo-thumb">{v ? <Pic k={v} /> : <span className="t-helper" style={{ padding: 4 }}>{t('editor.noLogo')}</span>}</div>
        <button className="btn btn-secondary btn-sm" onClick={() => useUi.getState().set({ picker: { sectionId: section.id, key: 'logo' } })}>{t('editor.addLogo')}</button>
      </div>
    </div>
  )
}

function MenuEditor({ section }: { section: Section }) {
  const t = useT()
  const menu: string[] = section.props.menu ?? []
  const set = (m: string[]) => setSectionProp(section.id, 'menu', m)
  return (
    <div className="grp"><div className="t-label">{t('editor.menu')}</div>
      <div className="col" style={{ gap: 6 }}>
        {menu.map((m, i) => (
          <div key={i} className="row">
            <input className="input" value={m} maxLength={20} onChange={(e) => liveSectionProp(section.id, 'menu', menu.map((x, j) => (j === i ? e.target.value : x)))} onBlur={commitEdit} />
            <button className="btn btn-text btn-icon" aria-label={t('core.delete')} disabled={menu.length <= 1} onClick={() => set(menu.filter((_, j) => j !== i))}><X size={16} /></button>
          </div>
        ))}
        {menu.length < 6 && <button className="btn btn-ghost btn-sm" onClick={() => set([...menu, t('editor.menu.new')])}><Plus size={14} />{t('editor.menu.add')}</button>}
      </div>
    </div>
  )
}

function ItemList({ section, phone }: { section: Section; phone?: boolean }) {
  const t = useT()
  const select = useApp((s) => s.select)
  const def = SECTION_DEFS[section.type].item!
  const items = section.items ?? []
  return (
    <div className="grp"><div className="t-label">{t('editor.items.' + def.type)}</div>
      <div className="items">
        {items.map((it, i) => (
          <div key={it.id} className="irow">
            <button className="irow-main" onClick={() => select({ sectionId: section.id, itemId: it.id })}>
              {def.summary === 'image' ? <span className="photo-thumb sm">{isPh(it.props.image) ? null : <Pic k={it.props.image} />}</span> : null}
              <span className="ellipsis">{def.summary === 'image' ? `${t('editor.item.photo')} ${i + 1}` : String(it.props[def.summary] || t('editor.item.' + def.type))}</span>
              <ChevronRight size={14} className="muted" />
            </button>
            {!phone && <>
              <button className="btn btn-text btn-icon" aria-label={t('editor.moveUp')} disabled={i === 0} onClick={() => moveItem(section.id, it.id, -1)}><ArrowUp size={14} /></button>
              <button className="btn btn-text btn-icon" aria-label={t('editor.moveDown')} disabled={i === items.length - 1} onClick={() => moveItem(section.id, it.id, 1)}><ArrowDown size={14} /></button>
            </>}
            <button className="btn btn-text btn-icon irow-del" aria-label={t('core.delete')} title={t('core.delete')} disabled={items.length <= def.min} onClick={() => deleteItem(section.id, it.id)}><Delete size={14} /></button>
          </div>
        ))}
      </div>
      {items.length < def.max && <button className="btn btn-secondary btn-sm add-row" onClick={() => addItem(section.id)}><Plus size={14} />{t('editor.items.add.' + def.type)}</button>}
    </div>
  )
}

function ItemFields({ section, item }: { section: Section; item: Item }) {
  const def = SECTION_DEFS[section.type].item!
  return <>{def.fields.map((fd) => <Field key={fd.key} fd={fd} section={section} item={item} />)}</>
}

// ------------- empty state + checklist -------------
function EmptyInspector() {
  const t = useT()
  const s = useApp()
  const ui = useUi()
  const hero = s.draft.sections.find((x) => x.type === 'hero')
  const chatApp = s.country === 'TH' ? 'LINE' : 'WhatsApp'
  // Same helper as the dashboard Home, so both lists tick the same things (ONB-07).
  const runs: Record<string, () => void> = {
    products: () => navigate('/dashboard/products/new'),
    payments: () => navigate('/dashboard/settings/payments'),
    delivery: () => navigate('/dashboard/settings/delivery'),
    chat: () => navigate('/dashboard/settings/store'),
    look: () => hero && s.select({ sectionId: hero.id }),
    publish: () => ui.set({ publishOpen: true }),
  }
  const items = setupChecklist(s)
  const done = items.filter((i) => i.done).length
  return (
    <div className="insp">
      <div className="insp-head"><h2 className="t-title">{s.draft.name}</h2><p className="t-helper" style={{ margin: '4px 0 0' }}>{t('editor.empty.tip')}</p></div>
      <div className="insp-body">
        <div className="checklist">
          <div className="row between"><b className="t-title">{t('editor.check.title')}</b><span className="t-helper">{done}/{items.length}</span></div>
          <div className="bar"><i style={{ width: `${(done / items.length) * 100}%` }} /></div>
          <ul>
            {items.map((i) => (
              <li key={i.key}>
                <button onClick={runs[i.key]} className={i.done ? 'done' : ''}>
                  <span className="tick" aria-hidden>{i.done ? '✓' : ''}</span>
                  <span>{t(i.labelKey, { app: chatApp, n: i.n ?? 0 })}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ------------- photo picker -------------
export function PhotoPicker() {
  const t = useT()
  const p = useUi((s) => s.picker)
  const set = useUi((s) => s.set)
  const sections = useApp((s) => s.draft.sections)
  if (!p) return null
  const sec = sections.find((x) => x.id === p.sectionId)
  const cur = p.itemId ? sec?.items?.find((i) => i.id === p.itemId)?.props[p.key] : sec?.props[p.key]
  return (
    <Modal title={t('editor.choosePhoto')} onClose={() => set({ picker: undefined })} wide
      footer={<><button className="btn btn-secondary" onClick={() => set({ picker: undefined })}>{t('core.close')}</button></>}>
      <label className="btn btn-primary btn-lg pick-up">
        <Upload size={16} />{t('editor.upload')}
        <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          try {
            // a logo keeps its see-through background; photos become small JPEGs
            const key = useApp.getState().addPhoto(p.key === 'logo' ? await downscale(file, 320, 'image/png') : await downscale(file, 1200))
            setSectionProp(p.sectionId, p.key, key, p.itemId)
            set({ picker: undefined })
          } catch { useApp.getState().toast(t('editor.upload.bad')) }
        }} />
      </label>
      <p className="t-label" style={{ margin: '20px 0 8px' }}>{t('editor.upload.or')}</p>
      <div className="art-grid">
        {ART_KEYS.map((k) => (
          <button key={k} className="art-tile" aria-pressed={cur === k} onClick={() => { setSectionProp(p.sectionId, p.key, k, p.itemId); set({ picker: undefined }) }}>
            <Art k={k} />
          </button>
        ))}
      </div>
    </Modal>
  )
}
