// Every change the editor makes to the draft goes through here, so each is one undo step.
import { useApp } from '../state/store'
import { uid } from '../lib/format'
import { themeById } from '../themes'
import type { Item, Section, SectionType, StoreDoc } from '../types'
import { useUi } from './ui'
import { SECTION_DEFS, starterSection, isTopShared, isBottomShared } from './catalog'
import { translate } from '../i18n'

const app = () => useApp.getState()
const tt = (k: string, v?: Record<string, string | number>) => translate(app().uiLocale, k, v)

export function sectionName(type: SectionType) {
  return tt('editor.sec.' + type)
}

function cloneIds<T extends Section | Item>(x: T): T {
  const c = structuredClone(x) as any
  c.id = uid(c.type?.length > 12 ? 'sec' : 'x')
  if (c.items) c.items = c.items.map((i: Item) => ({ ...i, id: uid('it') }))
  return c
}

/** Valid insert indexes: after the top shared sections, before the footer. */
export function insertBounds(sections: Section[]) {
  let lo = 0
  while (lo < sections.length && isTopShared(sections[lo].type)) lo++
  let hi = sections.length
  while (hi > lo && isBottomShared(sections[hi - 1].type)) hi--
  return { lo, hi }
}

export function canMove(sections: Section[], id: string, dir: -1 | 1) {
  const i = sections.findIndex((s) => s.id === id)
  if (i < 0) return false
  const s = sections[i]
  if (isTopShared(s.type) || isBottomShared(s.type)) return false
  const { lo, hi } = insertBounds(sections)
  return dir < 0 ? i > lo : i < hi - 1
}

export function moveSection(id: string, dir: -1 | 1) {
  if (!canMove(app().draft.sections, id, dir)) return
  app().updateDraft((d) => {
    const i = d.sections.findIndex((s) => s.id === id)
    const [s] = d.sections.splice(i, 1)
    d.sections.splice(i + dir, 0, s)
  })
  useUi.getState().requestScroll(id)
}

export function reorderSections(fromId: string, toId: string) {
  app().updateDraft((d) => {
    const from = d.sections.findIndex((s) => s.id === fromId)
    const to = d.sections.findIndex((s) => s.id === toId)
    if (from < 0 || to < 0) return
    const { lo, hi } = insertBounds(d.sections)
    if (to < lo || to >= hi) return
    const [s] = d.sections.splice(from, 1)
    d.sections.splice(to, 0, s)
  })
}

export function reorderItems(sectionId: string, fromId: string, toId: string) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === sectionId)
    if (!s?.items) return
    const from = s.items.findIndex((x) => x.id === fromId)
    const to = s.items.findIndex((x) => x.id === toId)
    if (from < 0 || to < 0) return
    const [it] = s.items.splice(from, 1)
    s.items.splice(to, 0, it)
  })
}

export function moveItem(sectionId: string, itemId: string, dir: -1 | 1) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === sectionId)
    if (!s?.items) return
    const i = s.items.findIndex((x) => x.id === itemId)
    const j = i + dir
    if (i < 0 || j < 0 || j >= s.items.length) return
    const [it] = s.items.splice(i, 1)
    s.items.splice(j, 0, it)
  })
}

export function duplicateSection(id: string) {
  const sec = app().draft.sections.find((s) => s.id === id)
  if (!sec) return
  const copy: Section = { ...structuredClone(sec), id: uid('sec') }
  if (copy.items) copy.items = copy.items.map((i) => ({ ...i, id: uid('it') }))
  app().updateDraft((d) => {
    const i = d.sections.findIndex((s) => s.id === id)
    d.sections.splice(i + 1, 0, copy)
  })
  app().select({ sectionId: copy.id })
  useUi.getState().requestScroll(copy.id)
}

export function toggleHidden(id: string) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === id)
    if (s) s.hidden = !s.hidden
  })
}

export function deleteSection(id: string) {
  const sec = app().draft.sections.find((s) => s.id === id)
  if (!sec || isTopShared(sec.type) && sec.type === 'header' || sec.type === 'footer') return
  app().updateDraft((d) => {
    d.sections = d.sections.filter((s) => s.id !== id)
  })
  app().select({})
  app().toast(tt('editor.toast.deleted', { name: sectionName(sec.type) }), { label: tt('core.undo'), run: () => app().undo() })
}

export function insertSection(index: number, type: SectionType) {
  const s = starterSection(type, app().draft, app().country, app().products)
  const { lo, hi } = insertBounds(app().draft.sections)
  const at = Math.min(Math.max(index, lo), hi)
  app().updateDraft((d) => {
    d.sections.splice(at, 0, s)
  })
  app().select({ sectionId: s.id })
  useUi.getState().requestScroll(s.id)
  return s
}

export function setSectionProp(id: string, key: string, value: any, itemId?: string) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === id)
    if (!s) return
    if (itemId) {
      const it = s.items?.find((x) => x.id === itemId)
      if (it) it.props[key] = value
    } else s.props[key] = value
  })
}

export function setVariant(id: string, v: string) {
  app().updateDraft((d) => { const s = d.sections.find((x) => x.id === id); if (s) s.variant = v })
}
export function setScheme(id: string, v: string) {
  app().updateDraft((d) => { const s = d.sections.find((x) => x.id === id); if (s) s.scheme = v })
}
export function setShowOn(id: string, device: 'phone' | 'desktop', show: boolean) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === id)
    if (!s) return
    s.hiddenOn = { ...(s.hiddenOn ?? {}), [device]: !show }
  })
}

export function addItem(sectionId: string) {
  const sec = app().draft.sections.find((s) => s.id === sectionId)
  const def = sec && SECTION_DEFS[sec.type].item
  if (!sec || !def) return
  const it: Item = { id: uid('it'), type: def.type, props: def.make(app().draft.language) }
  app().updateDraft((d) => {
    d.sections.find((s) => s.id === sectionId)!.items!.push(it)
  })
  app().select({ sectionId, itemId: it.id })
}

export function duplicateItem(sectionId: string, itemId: string) {
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === sectionId)
    const i = s?.items?.findIndex((x) => x.id === itemId) ?? -1
    if (!s?.items || i < 0) return
    s.items.splice(i + 1, 0, { ...structuredClone(s.items[i]), id: uid('it') })
  })
}

export function deleteItem(sectionId: string, itemId: string) {
  const sec = app().draft.sections.find((s) => s.id === sectionId)
  const def = sec && SECTION_DEFS[sec.type].item
  if (!sec || !def || (sec.items?.length ?? 0) <= def.min) return false
  app().updateDraft((d) => {
    const s = d.sections.find((x) => x.id === sectionId)!
    s.items = s.items!.filter((x) => x.id !== itemId)
  })
  app().select({ sectionId })
  app().toast(tt('editor.toast.deleted', { name: tt('editor.item.' + def.type) }), { label: tt('core.undo'), run: () => app().undo() })
  return true
}

/** Writes text typed on the canvas (one undo step per editing session). */
export function setCanvasText(sectionId: string, field: string, value: string, itemId?: string) {
  setSectionProp(sectionId, field, value, itemId)
  useUi.getState().set({ editing: undefined })
}

// ---- live typing in the inspector: the canvas follows every key, but undo sees one step ----
let base: StoreDoc | null = null
export function liveEdit(recipe: (d: StoreDoc) => void) {
  if (!base) base = app().draft
  app().updateDraft(recipe, { undoable: false })
}
export function commitEdit() {
  if (base && app().draft !== base) {
    const b = base
    useApp.setState((s) => ({ past: [...s.past, b].slice(-100), future: [], changesSincePublish: s.changesSincePublish + 1 }))
  }
  base = null
}
export function liveSectionProp(id: string, key: string, value: any, itemId?: string) {
  liveEdit((d) => {
    const s = d.sections.find((x) => x.id === id)
    if (!s) return
    if (itemId) {
      const it = s.items?.find((x) => x.id === itemId)
      if (it) it.props[key] = value
    } else s.props[key] = value
  })
}

// ---- templates ----
export interface TemplatePlan {
  doc: StoreDoc
  layoutChanged: SectionType[] // sections that got another layout because the template does not have the old one
  keptColours: SectionType[] // sections where the seller's own colour set is kept (Keep my colours on)
  replacedColours: SectionType[] // sections whose own colour set is replaced by the template's (Keep my colours off)
}

const defaultScheme = (themeId: string, type: SectionType): string | undefined =>
  ((themeById(themeId) as any).homeSections as { section: string; scheme: string }[]).find((h) => h.section === type)?.scheme

/**
 * One function for both "Try" and "Use this template", so the result of Use always equals the try (TPL-01).
 * keep=false: every section takes the template's own colour set. keep=true: sections the seller coloured keep their set.
 */
export function planTemplate(doc: StoreDoc, themeId: string, keep: boolean): TemplatePlan {
  const th = themeById(themeId)
  const next = structuredClone(doc)
  next.themeId = themeId
  const layoutChanged: SectionType[] = [], keptColours: SectionType[] = [], replacedColours: SectionType[] = []
  for (const s of next.sections) {
    const v = (th.sectionVariants as any)[s.type] as { allowed: string[]; default: string } | undefined
    if (v && !v.allowed.includes(s.variant)) { s.variant = v.default; if (!layoutChanged.includes(s.type)) layoutChanged.push(s.type) }
    const before = defaultScheme(doc.themeId, s.type)
    const own = before !== undefined && s.scheme !== before
    if (keep) { if (own) keptColours.push(s.type) }
    else { const d = defaultScheme(themeId, s.type); if (own) replacedColours.push(s.type); if (d) s.scheme = d }
    if (!th.schemes.some((x) => x.id === s.scheme)) s.scheme = th.schemes[0].id
  }
  return { doc: next, layoutChanged, keptColours, replacedColours }
}

export function namesList(types: SectionType[], max = 3) {
  const names = types.map((x) => sectionName(x))
  return names.length > max ? names.slice(0, max).join(', ') + ' +' + (names.length - max) : names.join(', ')
}

export function useTemplate(themeId: string, keep = useUi.getState().tryKeep) {
  const plan = planTemplate(app().draft, themeId, keep)
  app().updateDraft((d) => {
    d.themeId = plan.doc.themeId
    d.sections = plan.doc.sections
  })
  useUi.getState().set({ tryThemeId: undefined })
  app().toast(plan.layoutChanged.length ? tt('editor.toast.template.changed', { names: namesList(plan.layoutChanged, 4) }) : tt('editor.toast.template.ok'), { label: tt('core.undo'), run: () => app().undo() })
}

/** PHN-02: switch on a section that shipped hidden. Undoable. */
export function switchOn(id: string) {
  const sec = app().draft.sections.find((s) => s.id === id)
  if (!sec) return
  app().updateDraft((d) => { const x = d.sections.find((y) => y.id === id); if (x) x.hidden = false })
  app().select({ sectionId: id })
  useUi.getState().requestScroll(id)
  app().toast(tt('editor.toast.switchedOn', { name: sectionName(sec.type) }), { label: tt('core.undo'), run: () => app().undo() })
}

/** "FAQ", "FAQ 2": a repeated section type gets a number (EDT-04). */
export function sectionLabel(sections: Section[], s: Section) {
  const same = sections.filter((x) => x.type === s.type)
  const n = same.findIndex((x) => x.id === s.id)
  if (same.length > 1 && s.optional && typeof s.props.heading === 'string' && s.props.heading.trim()) return s.props.heading.trim()
  return same.length > 1 ? `${tt('editor.sec.' + s.type)} ${n + 1}` : tt('editor.sec.' + s.type)
}
