'use client'
// Right panel (a bottom sheet on phones): simple settings first, the rest behind "More options".
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, Eye, EyeOff, FileText, Image as ImageIcon, LayoutTemplate, Pencil, Plus, ShoppingBag, SlidersHorizontal, Trash2, Upload, X } from 'lucide-react'
import { CARD_LAYOUTS, LAYOUTS, MAX_MENU, PRODUCT_LAYOUTS, SECTION_SPEC, SETTING_VALUES, allSections, cardLayout, hasContent, isPlaceholder, isTextKind, layoutId, pageReady, pageSections, money, currencyOf, productLayout, str, type FieldSpec, type Item, type Locale, type OwnPage, type Section, type StoreDoc } from '@store/schema'
import { ART_KEYS, PAGE_WORDS, paletteTheme, themeById } from '@store/templates'
import { errorKey } from '@/lib/api'
import { go } from '@/lib/nav'
import { uploadPhoto } from '@/lib/photo'
import { pictureUrl } from '@/lib/pictures'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { Modal, Segmented, Toggle } from '@/ui/kit'
import { Thumb } from './Thumb'
import { addItem, canMove, commitEdit, deleteItem, deletePage, deleteSection, duplicateItem, duplicatePage, duplicateSection, liveEdit, liveWords, moveItem, moveSection, renamePage, sectionName, setLook, setPage, setProp, setSection, setShowOn, toggleHidden, wordsOf } from './actions'
import { CATALOG, isShared, mayHide } from './catalog'
import { usePage, useUi, type Target } from './ui'

const isPicture = (f: string) => f === 'image' || f === 'logo'
export const LANGUAGE: Record<Locale, string> = { en: 'English', th: 'ไทย', id: 'Bahasa Indonesia' }

/** Small pictures of layouts; one tap changes it. */
export function LayoutPicker({ label, type, ids, value, scheme, note, onPick }: { label: string; type: string; ids: readonly string[]; value: string; scheme?: string; note?: string; onPick: (v: string) => void }) {
  const t = useT(), themeId = useApp((s) => paletteTheme(s.draft).id), row = useRef<HTMLDivElement>(null)
  // phone: the row is swiped sideways, so bring the current layout into sight
  useEffect(() => {
    const el = row.current, on = el?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (el && on && el.scrollWidth > el.clientWidth) el.scrollLeft += on.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - on.clientWidth) / 2
  }, [type])
  return (
    <div className="grp" role="group" aria-label={label}>
      <div className="t-label">{label}</div>
      <div className="lay-row" ref={row}>
        {ids.map((v) => <button key={v} type="button" className="tile" data-layout={v} aria-pressed={value === v} onClick={() => { if (value !== v) onPick(v) }}><Thumb type={type} variant={v} themeId={themeId} scheme={scheme} /><span>{t(`editor.layout.${type}.${v}`)}</span></button>)}
      </div>
      {note && <p className="t-helper lay-note">{note}</p>}
    </div>
  )
}
/** What a layout does not show, so the seller knows their words are kept. */
function hiddenNote(s: Section, v: string) {
  if (s.type === 'footer' && v === 'simple' && s.props.about) return 'editor.lay.hidesAbout'
  if (s.type === 'chat-order-banner' && v === 'floating-button') return 'editor.lay.hidesChat'
  if (s.type === 'announcement-bar' && v === 'static' && (s.items?.length ?? 0) > 1) return 'editor.lay.phoneFirst'
}

export function Inspector({ phone, peek }: { phone?: boolean; peek?: boolean }) {
  const t = useT(), { draft, selection: sel, select, words } = useApp(), page = useUi((s) => s.page), ownPage = usePage(), set = useUi((s) => s.set)
  const sections = pageSections(draft, ownPage), s = sections.find((x) => x.id === sel.sectionId)
  if (page === 'product') return <ProductPageSettings />
  if (!s) return ownPage ? <PageSettings key={ownPage.id + words} page={ownPage} phone={phone} /> : <Start />
  const item = sel.itemId ? s.items?.find((i) => i.id === sel.itemId) : undefined, field = phone ? sel.field : undefined, spec = SECTION_SPEC[s.type].item, count = s.items?.length ?? 0
  const Icon = CATALOG[s.type].icon, itemName = item && t('editor.item.' + item.type), own = !isShared(s.type)
  return (
    <div className="insp">
      <div className="insp-head">
        <div className="row">
          <span className="insp-ico"><Icon size={18} /></span>
          <h2 className="t-title">{field ? t('editor.f.' + field) : itemName ?? sectionName(s.type)}</h2>
          {phone && own && !item && !field && <span className="insp-move">{([-1, 1] as const).map((d) => <button key={d} className="btn btn-secondary btn-icon" aria-label={t(d < 0 ? 'editor.moveUp' : 'editor.moveDown')} disabled={!canMove(sections, s.id, d)} onClick={() => moveSection(s.id, d)}>{d < 0 ? <ArrowUp size={18} /> : <ArrowDown size={18} />}</button>)}</span>}
        </div>
        <div className="crumbs">
          <button onClick={() => select({})}>{ownPage?.title ?? t('editor.page.home')}</button><ChevronRight size={12} />
          <button onClick={() => select({ sectionId: s.id })} aria-current={!item && !field}>{sectionName(s.type)}</button>
          {item && <><ChevronRight size={12} /><button onClick={() => select({ sectionId: s.id, itemId: item.id })} aria-current={!field}>{itemName}</button></>}
        </div>
      </div>
      {phone && peek ? (
        <div className="peek-actions">
          {field && !isPicture(field) && <button className="btn btn-primary" onClick={() => set({ editing: { sectionId: s.id, field, itemId: sel.itemId }, editAt: undefined, sheet: 'closed' })}><Pencil size={16} />{t('editor.bar.editText')}</button>}
          {field && isPicture(field) && <button className="btn btn-primary" onClick={() => set({ picker: { sectionId: s.id, itemId: sel.itemId, key: field } })}><ImageIcon size={16} />{t('editor.bar.photo')}</button>}
          {LAYOUTS[s.type].length > 1 && <button className="btn btn-secondary peek-layout" onClick={() => { select({ sectionId: s.id }); set({ sheet: 'half' }) }}><LayoutTemplate size={16} />{t('editor.layout')}</button>}
          <button className="btn btn-secondary" onClick={() => set({ sheet: 'half' })}><SlidersHorizontal size={16} />{t('editor.peek.settings')}</button>
        </div>
      ) : <>
        <div className="insp-body">
          {words !== draft.language && <p className="words-note">{t('editor.words.note', { extra: LANGUAGE[words], main: LANGUAGE[draft.language] })}</p>}
          {s.type === 'collection-list' && !hasContent(s) && <p className="words-note">{t('editor.colNote')}</p>}
          {item ? spec!.fields.map((f) => <Field key={f.key} f={f} s={s} item={item} />) : <SectionFields s={s} phone={phone} />}
        </div>
        <div className="insp-foot">
          {item ? <>
            <button className="btn btn-secondary btn-sm" disabled={count >= spec!.max} onClick={() => duplicateItem(s.id, item.id)}><Copy size={14} />{t('editor.duplicate')}</button>
            <button className="btn btn-danger btn-sm foot-danger" disabled={count <= spec!.min} onClick={() => deleteItem(s.id, item.id)}><Trash2 size={14} />{t('core.delete')}</button>
          </> : <>
            {own && <button className="btn btn-secondary btn-sm" onClick={() => duplicateSection(s.id)}><Copy size={14} />{t('editor.duplicate')}</button>}
            {mayHide(s.type) && <button className="btn btn-secondary btn-sm" onClick={() => toggleHidden(s.id)}>{s.hidden ? <Eye size={14} /> : <EyeOff size={14} />}{t(s.hidden ? 'editor.show' : 'editor.hide')}</button>}
            {own && <button className="btn btn-danger btn-sm foot-danger" onClick={() => deleteSection(s.id)}><Trash2 size={14} />{t('core.delete')}</button>}
          </>}
        </div>
      </>}
    </div>
  )
}

function SectionFields({ s, phone }: { s: Section; phone?: boolean }) {
  const t = useT(), doc = useApp((x) => x.draft), spec = SECTION_SPEC[s.type], layouts = LAYOUTS[s.type], v = layoutId(s.type, s.variant), [more, setMore] = useState(false)
  // these two banner layouts show products instead of the banner photo
  const fromProducts = s.type === 'hero' && (v === 'shelf' || v === 'product-spotlight'), note = hiddenNote(s, v)
  const has = (k: string) => !!spec.settings?.includes(k)
  const sizes = (k: string) => <Choice s={s} k={k} fallback="m" name={(x) => t('editor.size.' + x)} label={t('editor.' + k)} />
  const fields = spec.fields.filter((f) => f.key !== 'logo' && !(fromProducts && f.key === 'image') && !(s.type === 'hero' && f.key === 'productId' && v !== 'product-spotlight'))
  return <>
    {layouts.length > 1 && <LayoutPicker key={s.id} label={t('editor.layout')} type={s.type} ids={layouts} value={v} scheme={s.scheme} note={note && t(note)} onPick={(x) => setSection(s.id, { variant: x })} />}
    {s.type === 'product-grid' && <LayoutPicker label={t('editor.lay.card')} type="card" ids={CARD_LAYOUTS} value={cardLayout(doc, themeById(doc.themeId))} scheme={s.scheme} note={t('editor.lay.card.all')} onPick={(x) => setLook((d) => { d.card = x as StoreDoc['card'] })} />}
    {s.type !== 'header' && (
      <div className="grp">
        <span className="t-label">{t('editor.colours')}</span>
        <p className="t-helper lay-note">{t('editor.colours.hint')}</p>
        <div className="swatches">
          {paletteTheme(doc).schemes.map((c) => (
            <button key={c.id} className="swatch-wrap" aria-pressed={s.scheme === c.id} onClick={() => setSection(s.id, { scheme: c.id })}>
              <span className="swatch" aria-hidden style={{ background: c.background }}><i style={{ background: c.buttonPrimaryBg }} /><b style={{ background: c.text }} /></span><span className="swatch-name">{t('editor.scheme.' + c.id)}</span>
            </button>
          ))}
        </div>
      </div>
    )}
    {s.type === 'header' && <>
      <div className="grp"><TextField label={t('editor.f.storeName')} value={doc.name} max={40} onChange={(x) => liveEdit((d) => { d.name = x })} /></div>
      <PhotoRow label={t('editor.logo')} button={t(s.props.logo ? 'editor.changeLogo' : 'editor.addLogo')} at={{ sectionId: s.id, field: 'logo' }} value={str(s.props.logo)} none={t('editor.noLogo')} removable />
      <MenuEditor s={s} />
    </>}
    {fields.map((f) => <Field key={f.key} f={f} s={s} />)}
    {fromProducts && <p className="t-helper grp">{t(v === 'shelf' ? 'editor.lay.shelfPics' : 'editor.lay.spotPics')}</p>}
    {has('height') && !fromProducts && v !== 'frame' && sizes('height')}
    {has('count') && <Choice s={s} k="count" fallback={8} label={t('editor.howMany')} />}
    {has('columns') && v !== 'list' && v !== 'carousel' && <Choice s={s} k="columns" fallback={4} label={t('editor.columns')} />}
    {spec.item && <ItemList s={s} phone={phone} />}
    {!phone && s.type !== 'header' && (
      <div className="grp more">
        <button className="more-btn" aria-expanded={more} onClick={() => setMore(!more)}>{more ? <ChevronDown size={16} /> : <ChevronRight size={16} />}{t('editor.moreOptions')}</button>
        {more && <>
          {sizes('spaceAbove')}{sizes('spaceBelow')}
          {mayHide(s.type) && (['phone', 'desktop'] as const).map((d) => { const name = t(d === 'phone' ? 'editor.showPhone' : 'editor.showDesktop'); return <div key={d} className="row between"><span className="t-label">{name}</span><Toggle label={name} checked={!s.hiddenOn?.[d]} onChange={(x) => setShowOn(s.id, d, x)} /></div> })}
        </>}
      </div>
    )}
  </>
}

function Choice({ s, k, fallback, label, name }: { s: Section; k: string; fallback: string | number; label: string; name?: (v: string) => string }) {
  const all = SETTING_VALUES[k] as readonly (string | number)[]
  return <div className="grp"><div className="t-label">{label}</div><Segmented label={label} value={String(s.props[k] ?? fallback)} options={all.map((v) => ({ value: String(v), label: name ? name(String(v)) : String(v) }))} onChange={(v) => setProp({ sectionId: s.id, field: k }, all.find((x) => String(x) === v)) } /></div>
}

function TextField({ label, value, onChange, long, max, hint, warn }: { label: string; value: string; onChange: (v: string) => void; long?: boolean; max: number; hint?: string; warn?: boolean }) {
  const t = useT()
  const props = { value, placeholder: hint || undefined, maxLength: max, onChange: (e: { target: { value: string } }) => onChange(e.target.value), onBlur: commitEdit }
  return (
    <label className="field">
      <span className="t-label">{label}</span>
      {long ? <textarea className="textarea" rows={3} {...props} /> : <input className="input" {...props} />}
      {value.length >= max ? <span className="t-helper">{t('editor.maxed', { n: max })}</span> : warn && value.length > 60 && <span className="t-helper">{t('editor.longHeading')}</span>}
    </label>
  )
}

function Field({ f, s, item }: { f: FieldSpec; s: Section; item?: Item }) {
  const t = useT(), { draft, words, products, country } = useApp(), at = { sectionId: s.id, itemId: item?.id, field: f.key }, props = (item ?? s).props
  if (f.kind === 'image') return <PhotoRow label={t('editor.f.image')} button={t('editor.choosePhoto')} at={at} value={str(props[f.key])} removable />
  if (f.kind === 'product') return (
    <div className="grp"><label className="field"><span className="t-label">{t('editor.f.productId')}</span>
      <select className="select" value={str(props[f.key])} onChange={(e) => setProp(at, e.target.value || undefined)}>
        <option value="">{t('editor.firstProduct')}</option>
        {products.filter((p) => !p.hidden).map((p) => <option key={p.id} value={p.id}>{p.name} ({money(p.price, currencyOf(country))})</option>)}
      </select></label></div>
  )
  if (!isTextKind(f.kind)) return null
  const { value, main } = wordsOf(draft, words, at)
  return <div className="grp"><TextField label={t('editor.f.' + f.key)} hint={str(main) || str(props[f.key + 'Hint'])} value={str(value)} long={f.kind === 'long'} max={f.max} warn={f.key === 'heading'} onChange={(v) => liveWords(at, v)} /></div>
}

function Small({ k }: { k: string }) {
  const { site, store } = useApp(), src = isPlaceholder(k) ? undefined : pictureUrl(site.mediaBase, store.id, k, 320)
  return src ? <img src={src} alt="" /> : null
}
function PhotoRow({ label, button, at, value, none, removable }: { label: string; button: string; at: Target & { field: string }; value: string; none?: string; removable?: boolean }) {
  const t = useT(), set = useUi((s) => s.set)
  return (
    <div className="grp"><div className="t-label">{label}</div>
      <div className="photo-row">
        <div className="photo-thumb">{isPlaceholder(value) ? <span className="t-helper">{none}</span> : <Small k={value} />}</div>
        <button className="btn btn-secondary btn-sm" onClick={() => set({ picker: { sectionId: at.sectionId, itemId: at.itemId, key: at.field } })}>{button}</button>
        {removable && !isPlaceholder(value) && <button className="btn btn-text btn-icon" aria-label={t('editor.removePhoto')} title={t('editor.removePhoto')} onClick={() => setProp(at, at.field === 'logo' ? undefined : 'ph-1')}><X size={16} /></button>}
      </div>
    </div>
  )
}

/** Where each link goes is fixed by its place, so only the words change. */
function MenuEditor({ s }: { s: Section }) {
  const t = useT(), { draft, words } = useApp(), at = { sectionId: s.id, field: 'menu' }, main = (s.props.menu as string[] | undefined) ?? [], extra = words !== draft.language
  const shown = extra ? main.map((_, i) => (wordsOf(draft, words, at).value as string[] | undefined)?.[i] ?? '') : main
  return (
    <div className="grp"><div className="t-label">{t('editor.menu')}</div>
      {shown.map((m, i) => (
        <div key={i} className="row">
          <input className="input" aria-label={`${t('editor.menu')} ${i + 1}`} value={m} placeholder={extra ? main[i] : undefined} maxLength={20} onChange={(e) => liveWords(at, shown.map((x, j) => (j === i ? e.target.value : x)))} onBlur={commitEdit} />
          {!extra && <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => setProp(at, main.filter((_, j) => j !== i))}><X size={16} /></button>}
        </div>
      ))}
      {!extra && main.length < MAX_MENU && <button className="btn btn-ghost btn-sm" onClick={() => setProp(at, [...main, t('editor.menu.new')])}><Plus size={14} />{t('editor.menu.add')}</button>}
      <p className="t-helper lay-note">{t('editor.menu.pages')}</p>
    </div>
  )
}

function ItemList({ s, phone }: { s: Section; phone?: boolean }) {
  const t = useT(), select = useApp((x) => x.select), spec = SECTION_SPEC[s.type].item!, items = s.items ?? [], name = t('editor.item.' + spec.type)
  return (
    <div className="grp"><div className="t-label">{t('editor.items.' + spec.type)}</div>
      <div className="items">
        {items.map((it, i) => (
          <div key={it.id} className="irow">
            <button className="irow-main" onClick={() => select({ sectionId: s.id, itemId: it.id })}>
              {spec.fields.some((f) => f.kind === 'image') && <span className="photo-thumb sm"><Small k={str(it.props.image)} /></span>}
              <span className="ellipsis">{(spec.summary !== 'image' && str(it.props[spec.summary])) || `${name} ${i + 1}`}</span><ChevronRight size={14} className="muted" />
            </button>
            {!phone && <><button className="btn btn-text btn-icon" aria-label={t('editor.moveUp')} disabled={!i} onClick={() => moveItem(s.id, it.id, -1)}><ArrowUp size={14} /></button><button className="btn btn-text btn-icon" aria-label={t('editor.moveDown')} disabled={i === items.length - 1} onClick={() => moveItem(s.id, it.id, 1)}><ArrowDown size={14} /></button></>}
            <button className="btn btn-text btn-icon irow-del" aria-label={`${t('core.delete')}: ${name} ${i + 1}`} disabled={items.length <= spec.min} onClick={() => deleteItem(s.id, it.id)}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
      {items.length < spec.max && <button className="btn btn-secondary btn-sm add-row" onClick={() => addItem(s.id)}><Plus size={14} />{t('editor.items.add.' + spec.type)}</button>}
    </div>
  )
}

/** Settings of the product page: the same for every product. */
function ProductPageSettings() {
  const t = useT(), doc = useApp((s) => s.draft), related = doc.pages?.product?.related !== false
  return (
    <div className="insp">
      <div className="insp-head"><div className="row"><span className="insp-ico"><ShoppingBag size={18} /></span><h2 className="t-title">{t('editor.page.product')}</h2></div><p className="t-helper" style={{ margin: '6px 0 0' }}>{t('editor.pg.about.product')}</p></div>
      <div className="insp-body">
        <LayoutPicker label={t('editor.layout')} type="product-page" ids={PRODUCT_LAYOUTS} value={productLayout(doc, themeById(doc.themeId))} onPick={(v) => setLook((d) => { d.pages = { ...d.pages, product: { ...d.pages?.product, layout: v } } })} />
        <div className="grp"><div className="row between"><span className="t-label">{t('editor.pg.related')}</span><Toggle label={t('editor.pg.related')} checked={related} onChange={(v) => setLook((d) => { d.pages = { ...d.pages, product: { ...d.pages?.product, related: v } } })} /></div></div>
      </div>
    </div>
  )
}

/** A page the seller added: its name, and where buyers find it. */
function PageSettings({ page: p, phone }: { page: OwnPage; phone?: boolean }) {
  const t = useT(), { draft, words } = useApp(), extra = words !== draft.language, saved = extra ? p.i18n?.[words]?.title ?? '' : p.title
  // the box may be empty for a moment while typing; the page keeps its last name
  const [name, setName] = useState(saved), empty = !extra && !name.trim(), ready = pageReady(p), box = useRef<HTMLInputElement>(null), fresh = !phone && !extra && p.title === PAGE_WORDS.blank.title[draft.language]
  // a new blank page asks for its name first; the menu it came from takes the keyboard back when it closes, so wait for that
  useEffect(() => { if (!fresh) return; const id = setTimeout(() => box.current?.select(), 60); return () => clearTimeout(id) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const flip = (label: string, help: string, on: boolean, run: (v: boolean) => void) => <div className="grp"><div className="row between"><span className="t-label">{label}</span><Toggle label={label} checked={on} onChange={run} /></div><p className="t-helper lay-note">{help}</p></div>
  return (
    <div className="insp">
      <div className="insp-head"><div className="row"><span className="insp-ico"><FileText size={18} /></span><h2 className="t-title ellipsis">{p.title}</h2></div><p className="t-helper" style={{ margin: '6px 0 0' }}>{t('editor.pages.tip')}</p></div>
      <div className="insp-body">
        {!p.hidden && !ready && <p className="words-note" data-page-waiting="">{t('editor.pages.waiting')}</p>}
        <div className="grp"><label className="field">
          <span className="t-label">{t('editor.pages.name')}</span>
          <input ref={box} className="input" name="page-name" value={name} maxLength={40} placeholder={extra ? p.title : undefined}
            onChange={(e) => { setName(e.target.value); renamePage(p.id, e.target.value) }} onBlur={() => { commitEdit(); if (empty) setName(p.title) }} />
          <span className="t-helper page-path">/pages/{p.path}</span>
        </label></div>
        {flip(t('editor.pages.inMenu'), t('editor.pages.inMenu.help'), !p.noMenu, (v) => setPage(p.id, { noMenu: !v }))}
        {flip(t('editor.pages.visible'), t('editor.pages.visible.help'), !p.hidden, (v) => setPage(p.id, { hidden: !v }))}
      </div>
      {!phone && <div className="insp-foot">
        <button className="btn btn-secondary btn-sm" onClick={() => duplicatePage(p.id)}><Copy size={14} />{t('editor.duplicate')}</button>
        <button className="btn btn-danger btn-sm foot-danger" onClick={() => deletePage(p.id)}><Trash2 size={14} />{t('core.delete')}</button>
      </div>}
    </div>
  )
}

/** Nothing chosen yet: what is left to do before the store is ready. */
function Start() {
  const t = useT(), { draft, products, store, country, live, select } = useApp(), set = useUi((s) => s.set)
  const header = draft.sections.find((s) => s.type === 'header'), hero = draft.sections.find((s) => s.type === 'hero' && !s.hidden)
  const list = [
    { key: 'products', done: products.length >= 3, run: () => go('products/new') },
    ...(hero ? [{ key: 'hero', done: str(hero.props.image).startsWith('own:'), run: () => set({ picker: { sectionId: hero.id, key: 'image' } }) }] : []),
    { key: 'logo', done: !!header?.props.logo, run: () => { if (header) select({ sectionId: header.id }) } },
    { key: country === 'TH' ? 'addLine' : 'addWa', done: !!store.chatHandle, run: () => go('settings') },
    { key: 'publish', done: !!live, run: () => set({ publish: true }) },
  ]
  const done = list.filter((i) => i.done).length
  return (
    <div className="insp">
      <div className="insp-head"><h2 className="t-title">{draft.name}</h2><p className="t-helper" style={{ margin: '4px 0 0' }}>{t('editor.empty.tip')}</p></div>
      <div className="insp-body">
        <div className="checklist">
          <div className="row between"><b className="t-title">{t('editor.check.title')}</b><span className="t-helper">{done}/{list.length}</span></div>
          <div className="bar"><i style={{ width: `${(done / list.length) * 100}%` }} /></div>
          <ul>{list.map((i) => <li key={i.key}><button onClick={i.run} className={i.done ? 'done' : ''}><span className="tick" aria-hidden>{i.done ? '✓' : ''}</span><span>{t('editor.check.' + i.key)}</span></button></li>)}</ul>
        </div>
      </div>
    </div>
  )
}

export function PhotoPicker() {
  const t = useT(), at = useUi((s) => s.picker), set = useUi((s) => s.set), { store, draft, toast } = useApp(), [busy, setBusy] = useState(false), [err, setErr] = useState('')
  if (!at) return null
  const close = () => { setErr(''); set({ picker: undefined }) }, target = { sectionId: at.sectionId, itemId: at.itemId, field: at.key }
  const s = allSections(draft).find((x) => x.id === at.sectionId), now = (at.itemId ? s?.items?.find((i) => i.id === at.itemId) : s)?.props[at.key]
  // photos the store already has: products first, then other places on the page
  const own = [...new Set([...useApp.getState().products.flatMap((p) => p.photos), ...allSections(draft).flatMap((x) => [x.props.image, ...(x.items ?? []).map((i) => i.props.image)])])].filter((k): k is string => typeof k === 'string' && k.startsWith('own:')).slice(0, 24)
  const send = async (file?: File) => {
    if (!file) return
    setBusy(true); setErr('')
    try { setProp(target, await uploadPhoto(store.id, file)); toast(t('editor.upload.done')); close() } catch (e) { setErr(t(errorKey(e))) } finally { setBusy(false) }
  }
  const tiles = (keys: string[]) => <div className="art-grid">{keys.map((k) => <button key={k} className="art-tile" aria-pressed={now === k} aria-label={t('editor.usePhoto')} onClick={() => { setProp(target, k); close() }}><img src={pictureUrl(useApp.getState().site.mediaBase, store.id, k, 320)} alt="" loading="lazy" /></button>)}</div>
  return (
    <Modal title={t(at.key === 'logo' ? 'editor.addLogo' : 'editor.choosePhoto')} onClose={close} wide>
      <label className="btn btn-primary btn-lg pick-up" aria-busy={busy}><Upload size={16} />{t(busy ? 'editor.upload.busy' : 'editor.upload')}<input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => { void send(e.target.files?.[0]); e.target.value = '' }} /></label>
      {err && <p className="err" role="alert">{err}</p>}
      {own.length > 0 && <><p className="t-label pick-h">{t('editor.upload.own')}</p>{tiles(own)}</>}
      {at.key !== 'logo' && <><p className="t-label pick-h">{t('editor.upload.or')}</p>{tiles(ART_KEYS)}</>}
    </Modal>
  )
}
