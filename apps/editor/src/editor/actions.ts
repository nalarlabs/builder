'use client'
// Every change the editor makes to the design goes through here, so each one is one undo step.
import { MAX_PAGES, MAX_SECTIONS, SECTION_SPEC, allSections, cleanText, ownPages, pageSections, pageSlug, uid, type I18n, type Item, type OwnPage, type PropValue, type Props, type Section, type SectionType, type StoreDoc } from '@store/schema'
import { newItem, planTemplate, starterPage, starterSection, type PageKind } from '@store/templates'
import { tt } from '@/lib/words'
import { replaceDoc, useApp } from '@/state/app'
import { isBottom, isShared, isTop } from './catalog'
import { askName, goPage, openPage, scrollToSection, useUi, type Target } from './ui'

const app = useApp.getState
const update = (recipe: (d: StoreDoc) => void) => { commitEdit(); app().updateDraft(recipe) }
const find = (d: StoreDoc, id: string) => allSections(d).find((s) => s.id === id)
/** The list a section stands in: Home's or that of a page. */
const listOf = (d: StoreDoc, id: string) => ownPages(d).find((p) => p.sections.some((s) => s.id === id))?.sections ?? d.sections
export const sectionName = (type: SectionType) => tt('editor.sec.' + type)
const undoButton = () => ({ label: tt('core.undo'), run: () => app().undo() })

// ---------- order ----------
/** Where a section may stand: after the shared ones on top, before the footer. */
export function insertBounds(sections: Section[]) {
  let lo = 0, hi = sections.length
  while (lo < sections.length && isTop(sections[lo].type)) lo++
  while (hi > lo && isBottom(sections[hi - 1].type)) hi--
  return { lo, hi }
}
export function canMove(sections: Section[], id: string, dir: -1 | 1) {
  const i = sections.findIndex((s) => s.id === id)
  if (i < 0 || isShared(sections[i].type)) return false
  const { lo, hi } = insertBounds(sections)
  return dir < 0 ? i > lo : i < hi - 1
}
const shift = <X extends { id: string }>(list: X[], from: number, to: number) => { list.splice(to, 0, ...list.splice(from, 1)) }
export function moveSection(id: string, dir: -1 | 1) {
  if (!canMove(listOf(app().draft, id), id, dir)) return
  update((d) => { const list = listOf(d, id), i = list.findIndex((s) => s.id === id); shift(list, i, i + dir) })
  scrollToSection(id)
}
export function reorderSections(fromId: string, toId: string) {
  update((d) => {
    const list = listOf(d, fromId), from = list.findIndex((s) => s.id === fromId), to = list.findIndex((s) => s.id === toId), { lo, hi } = insertBounds(list)
    if (from >= lo && from < hi && to >= lo && to < hi) shift(list, from, to)
  })
}
export function reorderItems(sectionId: string, fromId: string, toId: string) {
  update((d) => {
    const items = find(d, sectionId)?.items ?? [], from = items.findIndex((x) => x.id === fromId), to = items.findIndex((x) => x.id === toId)
    if (from >= 0 && to >= 0) shift(items, from, to)
  })
}
export function moveItem(sectionId: string, itemId: string, dir: -1 | 1) {
  const items = find(app().draft, sectionId)?.items ?? [], other = items[items.findIndex((x) => x.id === itemId) + dir]
  if (other) reorderItems(sectionId, itemId, other.id)
}

// ---------- sections ----------
/** Is the page that is open as long as a page may be? */
export const isFull = (d: StoreDoc) => (openPage(d) ?? d).sections.length >= MAX_SECTIONS
const full = () => { const no = isFull(app().draft); if (no) app().toast(tt('editor.full', { n: MAX_SECTIONS })); return no }
function putIn(at: number, s: Section) {
  update((d) => { (openPage(d) ?? d).sections.splice(at, 0, s) })
  app().select({ sectionId: s.id })
  scrollToSection(s.id)
}
export function insertSection(index: number, type: SectionType) {
  if (full()) return
  // index counts what is drawn, so on a page it includes the shared top
  const { draft, country } = app(), page = openPage(draft), { lo, hi } = insertBounds(pageSections(draft, page))
  putIn(Math.min(Math.max(index, lo), hi) - (page ? lo : 0), starterSection(type, draft, country))
}
export function duplicateSection(id: string) {
  const s = find(app().draft, id)
  if (!s || isShared(s.type) || full()) return
  putIn(listOf(app().draft, id).indexOf(s) + 1, copyOf(s))
}
/** `off` = hidden by the seller: a template never switches it back on. */
export function toggleHidden(id: string) {
  update((d) => { const s = find(d, id); if (!s) return; s.hidden = !s.hidden; if (s.hidden) s.off = true; else delete s.off })
}
/** A section that came with the template, waiting to be used. */
export function switchOn(id: string) {
  const s = find(app().draft, id)
  if (!s) return
  toggleHidden(id)
  app().select({ sectionId: id })
  scrollToSection(id)
  app().toast(tt('editor.toast.switchedOn', { name: sectionName(s.type) }), undoButton())
}
export function deleteSection(id: string) {
  const s = find(app().draft, id)
  if (!s || isShared(s.type)) return
  update((d) => { const list = listOf(d, id); list.splice(list.findIndex((x) => x.id === id), 1) })
  app().select({})
  app().toast(tt('editor.toast.deleted', { name: sectionName(s.type) }), undoButton())
}
/** "Questions", "Questions 2": a second section of a type gets a number; a ready-made extra one is known by its heading. */
export function sectionLabel(sections: Section[], s: Section) {
  const own = (x: Section) => (x.optional && typeof x.props.heading === 'string' ? x.props.heading.trim() : ''), all = sections.filter((x) => x.type === s.type)
  if (all.length < 2) return sectionName(s.type)
  const same = all.filter((x) => !own(x))
  return own(s) || (same.length < 2 ? sectionName(s.type) : `${sectionName(s.type)} ${same.indexOf(s) + 1}`)
}
export const setSection = (id: string, x: Partial<Pick<Section, 'variant' | 'scheme'>>) => update((d) => { const s = find(d, id); if (s) Object.assign(s, x) })
export const setShowOn = (id: string, device: 'phone' | 'desktop', show: boolean) => update((d) => { const s = find(d, id); if (s) s.hiddenOn = { ...s.hiddenOn, [device]: !show } })

// ---------- pages ----------
export function addPage(kind: PageKind) {
  const { draft, country, store, toast } = app()
  if (ownPages(draft).length >= MAX_PAGES) return toast(tt('editor.pages.full', { n: MAX_PAGES }))
  const page = starterPage(kind, draft, country, !!store.chatHandle)
  askName.page = kind === 'blank' ? page.id : undefined
  putPage(page)
}
function putPage(page: OwnPage, after?: string) {
  update((d) => { const own = ((d.pages ??= {}).own ??= []); own.splice(after ? own.findIndex((p) => p.id === after) + 1 : own.length, 0, page) })
  goPage(page.id)
}
const copyOf = (s: Section): Section => ({ ...structuredClone(s), id: uid('sec'), ...(s.items ? { items: s.items.map((i) => ({ ...structuredClone(i), id: uid('it') })) } : {}) })
export function duplicatePage(id: string) {
  const { draft, toast } = app(), p = openPage(draft, id), own = ownPages(draft)
  if (!p) return
  if (own.length >= MAX_PAGES) return toast(tt('editor.pages.full', { n: MAX_PAGES }))
  let n = 2
  while (own.some((x) => x.title === `${p.title} ${n}`)) n++
  const title = `${p.title.slice(0, 50)} ${n}`
  putPage({ id: uid('pg'), path: pageSlug(title, own.map((x) => x.path), p.path), title, ...(p.noMenu ? { noMenu: true } : {}), sections: p.sections.map(copyOf) }, id)
}
export function deletePage(id: string) {
  const p = openPage(app().draft, id)
  if (!p) return
  goPage('home')
  update((d) => { d.pages!.own = d.pages!.own!.filter((x) => x.id !== id) })
  app().toast(tt('editor.toast.deleted', { name: p.title }), undoButton())
}
export const setPage = (id: string, x: Partial<Pick<OwnPage, 'hidden' | 'noMenu'>>) => update((d) => { const p = openPage(d, id); if (p) Object.assign(p, x) })
/** The address follows the name until the page is live; after that a shared link must keep working. */
export function renamePage(id: string, typed: string) {
  const { words, live } = app(), title = cleanText(typed).replace(/\n/g, ' '), known = live?.snapshot.doc.pages?.own?.some((p) => p.id === id)
  liveEdit((d) => {
    const p = openPage(d, id)
    if (!p) return
    if (words !== d.language) { if (title.trim()) (p.i18n ??= {})[words] = { title }; else if (p.i18n) delete p.i18n[words]; return }
    if (!title.trim()) return // a page always has a name
    p.title = title
    if (!known) p.path = pageSlug(title, ownPages(d).filter((x) => x.id !== id).map((x) => x.path), p.path)
  })
}

// ---------- items ----------
export function addItem(sectionId: string) {
  const { draft } = app(), s = find(draft, sectionId), spec = s && SECTION_SPEC[s.type].item
  if (!s || !spec || (s.items?.length ?? 0) >= spec.max) return
  const it: Item = { id: uid('it'), type: spec.type, props: newItem(s.type, draft.language) }
  update((d) => { const x = find(d, sectionId)!; (x.items ??= []).push(it) })
  app().select({ sectionId, itemId: it.id })
}
export function duplicateItem(sectionId: string, itemId: string) {
  update((d) => {
    const s = find(d, sectionId), i = s?.items?.findIndex((x) => x.id === itemId) ?? -1
    if (s?.items && i >= 0 && s.items.length < SECTION_SPEC[s.type].item!.max) s.items.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(s.items[i])), id: uid('it') })
  })
}
export function deleteItem(sectionId: string, itemId: string) {
  const s = find(app().draft, sectionId), spec = s && SECTION_SPEC[s.type].item
  if (!s || !spec || (s.items?.length ?? 0) <= spec.min) return
  update((d) => { const x = find(d, sectionId)!; x.items = x.items!.filter((i) => i.id !== itemId) })
  app().select({ sectionId })
  app().toast(tt('editor.toast.deleted', { name: tt('editor.item.' + spec.type) }), undoButton())
}

// ---------- values ----------
type Holder = { props: Props; i18n?: I18n }
const holder = (d: StoreDoc, t: Target): Holder | undefined => { const s = find(d, t.sectionId); return t.itemId ? s?.items?.find((i) => i.id === t.itemId) : s }
export function setProp(t: Target & { field: string }, value: PropValue) {
  update((d) => { const h = holder(d, t); if (!h) return; if (value === undefined) delete h.props[t.field]; else h.props[t.field] = value })
}
/** The words of a field in the language being edited. `main` = the store's own words, shown as a hint for the extra language. */
export function wordsOf(d: StoreDoc, words: string, t: Target & { field: string }): { value: PropValue; main?: PropValue } {
  const h = holder(d, t)
  if (words === d.language) return { value: h?.props[t.field] }
  return { value: h?.i18n?.[words as keyof I18n]?.[t.field], main: h?.props[t.field] }
}

// Typing: the page follows every key, undo sees one step per visit to the field.
let before: StoreDoc | null = null
export function liveEdit(recipe: (d: StoreDoc) => void) { before ??= app().draft; app().updateDraft(recipe, { undoable: false }) }
export function commitEdit() {
  const b = before
  before = null
  if (b && app().draft !== b) useApp.setState((s) => ({ past: [...s.past, b].slice(-100), future: [] }))
}
export function liveWords(t: Target & { field: string }, typed: string | string[]) {
  const value = Array.isArray(typed) ? typed.map(cleanText) : cleanText(typed)
  const { words } = app()
  liveEdit((d) => {
    const h = holder(d, t)
    if (!h) return
    if (words === d.language) { h.props[t.field] = value; return }
    const o = ((h.i18n ??= {})[words] ??= {})
    if (value.length) o[t.field] = value; else delete o[t.field]
  })
}
export function undo() { commitEdit(); app().undo() }
export function redo() { commitEdit(); app().redo() }

// ---------- look ----------
export const setLook = (recipe: (d: StoreDoc) => void) => update(recipe)
export function applyTemplate(themeId: string, keepColours: boolean) {
  const next = planTemplate(app().draft, themeId, keepColours)
  update((d) => replaceDoc(d, next))
  app().select({})
  useUi.setState({ gallery: false, page: 'home', hover: undefined, editing: undefined, product: undefined, sheet: 'closed', sheetPanel: undefined })
  app().toast(tt('editor.toast.template.ok'), undoButton())
}
/** From Publish: "this text is still empty" leads straight to it. */
export function scrollAndEdit(at: Target, phone: boolean) {
  useUi.setState({ page: ownPages(app().draft).find((p) => p.sections.some((s) => s.id === at.sectionId))?.id ?? 'home', product: undefined, sheet: phone ? 'half' : 'closed', sheetPanel: undefined })
  app().select(phone ? { sectionId: at.sectionId, itemId: at.itemId } : at)
  scrollToSection(at.sectionId)
}
