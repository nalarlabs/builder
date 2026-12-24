'use client'
// What is different from the live store. The same public copy that Publish makes is made here and compared,
// so "nothing to publish" is only said when buyers would really see no difference.
import { useMemo } from 'react'
import type { SummaryLine } from '@store/db'
import { buildPublicStore, ownPages, type PublicStore, type Section, type StoreDoc } from '@store/schema'
import { useApp } from './app'
import { same } from './save'

export function listChanges(now: PublicStore, live: PublicStore, draft?: StoreDoc): SummaryLine[] {
  const out: SummaryLine[] = []
  const add = (key: string, values?: SummaryLine['values']) => out.push(values ? { key, values } : { key })
  if (now.name !== live.name) add('name')
  if (!same(now.chat, live.chat)) add('chat')
  const look = (s: PublicStore) => [s.doc.themeId, s.doc.paletteId, s.doc.fontId, s.doc.corners, s.doc.spacing, s.doc.buttons, s.doc.card, s.doc.pages?.product]
  if (now.doc.themeId !== live.doc.themeId) add('template', { theme: now.doc.themeId })
  else if (!same(look(now), look(live))) add('look')
  if (!same(now.doc.seo, live.doc.seo)) add('seo')
  if (now.extraLanguage !== live.extraLanguage || now.language !== live.language) add('language')
  const was = new Map(live.doc.sections.map((s) => [s.id, s])), is = new Map(now.doc.sections.map((s) => [s.id, s]))
  for (const s of now.doc.sections) { const o = was.get(s.id); if (!o) add('section_added', { type: s.type }); else if (!sameSection(s, o, now.doc.themeId !== live.doc.themeId)) add('section_changed', { type: s.type }) }
  for (const s of live.doc.sections) if (!is.has(s.id)) add(draft?.sections.some((x) => x.id === s.id) ? 'section_hidden' : 'section_removed', { type: s.type })
  const order = (a: Section[], b: Map<string, Section>) => a.filter((s) => b.has(s.id)).map((s) => s.id).join()
  if (order(now.doc.sections, was) !== order(live.doc.sections, is)) add('order')
  const w0 = new Map(ownPages(live.doc).map((p) => [p.id, p])), w1 = new Set(ownPages(now.doc).map((p) => p.id))
  for (const p of ownPages(now.doc)) { const o = w0.get(p.id); if (!o) add('page_added', { name: p.title }); else if (!same(p, o)) add('page_changed', { name: p.title }) }
  for (const p of ownPages(live.doc)) if (!w1.has(p.id)) add(draft && ownPages(draft).some((x) => x.id === p.id) ? 'page_hidden' : 'page_removed', { name: p.title })
  const p0 = new Map(live.products.map((p) => [p.id, p])), p1 = new Map(now.products.map((p) => [p.id, p]))
  const added = now.products.filter((p) => !p0.has(p.id)).length, gone = live.products.filter((p) => !p1.has(p.id)).length, changed = now.products.filter((p) => p0.has(p.id) && !same(p, p0.get(p.id))).length
  if (added) add('products_added', { n: added })
  if (changed) add('products_changed', { n: changed })
  if (gone) add('products_removed', { n: gone })
  if (!added && !gone && now.products.map((p) => p.id).join() !== live.products.map((p) => p.id).join()) add('products_order')
  if (!out.length && !same(now, live)) add('look')
  return out
}
/** With a new template every layout changes: that is one change, not one per section. */
const sameSection = (a: Section, b: Section, template: boolean) => same(template ? { ...a, variant: '', scheme: '' } : a, template ? { ...b, variant: '', scheme: '' } : b)

export function useChanges(): { never: boolean; lines: SummaryLine[]; now: PublicStore } {
  const { draft: doc, products, store, live } = useApp()
  const now = useMemo(() => buildPublicStore({ country: store.country, chatHandle: store.chatHandle, doc, products }), [doc, products, store.country, store.chatHandle])
  const lines = useMemo(() => (live ? listChanges(now, live.snapshot, doc) : [{ key: 'first' }]), [now, live, doc])
  return { never: !live, lines, now }
}
