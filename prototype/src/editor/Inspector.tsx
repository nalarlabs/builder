// Right panel (or bottom sheet): Simple controls first, "More options" behind a disclosure.
import { useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, Eye, EyeOff, Image as ImageIcon, Pencil, Plus, SlidersHorizontal, Trash2, Upload, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { Segmented, Toggle, Modal } from '../ui/kit'
import { setupChecklist } from '../dashboard/lib'
import { themeById } from '../themes'
import { Art } from '../data/art'
import type { Item, Section } from '../types'
import { useUi } from './ui'
import { PageInspector } from './PageSettings'
import { ART_KEYS, SECTION_DEFS, isShared, type FieldDef } from './catalog'
import { Thumb } from './Thumb'
import { addItem, canMove, commitEdit, deleteItem, deleteSection, duplicateItem, duplicateSection, liveEdit, liveSectionProp, moveItem, moveSection, setScheme, setSectionProp, setShowOn, setVariant, toggleHidden } from './actions'

function layoutLabel(t: ReturnType<typeof useT>, type: string, id: string) {
  const k = `editor.layout.${type}.${id}`
  const a = t(k)
  return a !== k ? a : t('editor.layout.' + id)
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
          {field && !isImg && <button className="btn btn-primary" onClick={() => useUi.getState().set({ editing: { sectionId: section.id, field, itemId: sel.itemId }, sheet: 'closed' })}><Pencil size={16} />{t('editor.bar.editText')}</button>}
          {field && isImg && <button className="btn btn-primary" onClick={() => useUi.getState().set({ picker: { sectionId: section.id, itemId: sel.itemId, key: field } })}><ImageIcon size={16} />{t('editor.bar.photo')}</button>}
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
            <button className="btn btn-danger btn-sm foot-danger" disabled={(section.items?.length ?? 0) <= (def.item?.min ?? 0)} onClick={() => deleteItem(section.id, item.id)}><Trash2 size={14} />{t('core.delete')}</button>
          </>
        ) : (
          <>
            {!isShared(section.type) && <button className="btn btn-secondary btn-sm" onClick={() => duplicateSection(section.id)}><Copy size={14} />{t('editor.duplicate')}</button>}
            {section.type !== 'header' && section.type !== 'footer' && <button className="btn btn-secondary btn-sm" onClick={() => toggleHidden(section.id)}>{section.hidden ? <Eye size={14} /> : <EyeOff size={14} />}{section.hidden ? t('editor.show') : t('editor.hide')}</button>}
            {!isShared(section.type) && <button className="btn btn-danger btn-sm foot-danger" onClick={() => deleteSection(section.id)}><Trash2 size={14} />{t('core.delete')}</button>}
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
  const th = themeById(doc.themeId)
  const def = SECTION_DEFS[section.type]
  const allowed: string[] = (th.sectionVariants as any)[section.type]?.allowed ?? []
  const [more, setMore] = useState(false)

  return (
    <>
      {allowed.length > 1 && (
        <div className="grp">
          <div className="t-label">{t('editor.layout')}</div>
          <div className="tiles">
            {allowed.map((v) => (
              <button key={v} className="tile" aria-pressed={section.variant === v} onClick={() => setVariant(section.id, v)}>
                <Thumb type={section.type} variant={v} themeId={doc.themeId} scheme={section.scheme} />
                <span>{layoutLabel(t, section.type, v)}</span>
              </button>
            ))}
          </div>
        </div>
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
      {def.fields.map((fd) => <Field key={fd.key} fd={fd} section={section} />)}
      {def.extra?.includes('height') && (
        <div className="grp"><div className="t-label">{t('editor.height')}</div>
          <Segmented label={t('editor.height')} value={section.props.height ?? 'm'} options={[{ value: 's', label: t('editor.size.s') }, { value: 'm', label: t('editor.size.m') }, { value: 'l', label: t('editor.size.l') }]} onChange={(v) => setSectionProp(section.id, 'height', v)} /></div>
      )}
      {def.extra?.includes('count') && (
        <div className="grp"><div className="t-label">{t('editor.howMany')}</div>
          <Segmented label={t('editor.howMany')} value={String(section.props.count ?? 4)} options={['4', '6', '8'].map((v) => ({ value: v, label: v }))} onChange={(v) => setSectionProp(section.id, 'count', Number(v))} /></div>
      )}
      {def.extra?.includes('columns') && (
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
        <div className="photo-thumb">{value ? <Art k={value} /> : null}</div>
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
        <div className="photo-thumb">{v ? <Art k={v} /> : <span className="t-helper" style={{ padding: 4 }}>{t('editor.noLogo')}</span>}</div>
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
              {def.summary === 'image' ? <span className="photo-thumb sm"><Art k={it.props.image} /></span> : null}
              <span className="ellipsis">{def.summary === 'image' ? `${t('editor.item.photo')} ${i + 1}` : String(it.props[def.summary] || t('editor.item.' + def.type))}</span>
              <ChevronRight size={14} className="muted" />
            </button>
            {!phone && <>
              <button className="btn btn-text btn-icon" aria-label={t('editor.moveUp')} disabled={i === 0} onClick={() => moveItem(section.id, it.id, -1)}><ArrowUp size={14} /></button>
              <button className="btn btn-text btn-icon" aria-label={t('editor.moveDown')} disabled={i === items.length - 1} onClick={() => moveItem(section.id, it.id, 1)}><ArrowDown size={14} /></button>
            </>}
            <button className="btn btn-text btn-icon irow-del" aria-label={t('core.delete')} title={t('core.delete')} disabled={items.length <= def.min} onClick={() => deleteItem(section.id, it.id)}><Trash2 size={14} /></button>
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
      footer={<><span className="t-helper" style={{ marginRight: 'auto' }}><Upload size={12} style={{ verticalAlign: -2 }} /> {t('editor.upload.no')}</span><button className="btn btn-secondary" onClick={() => set({ picker: undefined })}>{t('core.close')}</button></>}>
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
