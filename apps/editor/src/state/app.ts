'use client'
// One store in the browser: the design being edited, products, settings and what is live. Saving is in save.ts.
import { produce } from 'immer'
import { create } from 'zustand'
import type { Country, Device, Locale, OwnerProduct, ProductInput, PublicStore, StoreDoc } from '@store/schema'
import { ApiError, call } from '@/lib/api'
import type { EditorState, StoreInfo } from '@/server/stores'

export interface Selection { sectionId?: string; itemId?: string; field?: string }
export interface Toast { id: number; text: string; action?: { label: string; run: () => void } }
/** saved · saving · offline (kept on this device, tries again) · conflict (someone saved something newer) · signedout · error */
export type SaveStatus = 'saved' | 'saving' | 'offline' | 'conflict' | 'signedout' | 'error'
export interface Live { number: number; publishedAt: string; snapshot: PublicStore }
export interface Site { mediaBase: string; storeUrl: string; storeHost: string }

export interface AppState {
  store: StoreInfo
  country: Country
  site: Site
  sellerEmail: string
  draft: StoreDoc
  products: OwnerProduct[]
  live: Live | null
  past: StoreDoc[]
  future: StoreDoc[]
  base: number // revision of the last saved draft
  saved: StoreDoc // the document that revision holds
  save: SaveStatus
  selection: Selection
  device: Device
  /** Language whose words are being edited: the store's own, or its extra one. */
  words: Locale
  toasts: Toast[]

  load: (s: EditorState, site: Site, email: string) => void
  updateDraft: (recipe: (d: StoreDoc) => void, opts?: { undoable?: boolean }) => void
  undo: () => void
  redo: () => void
  select: (s: Selection) => void
  setDevice: (d: Device) => void
  setWords: (l: Locale) => void
  toast: (text: string, action?: Toast['action']) => void
  dismissToast: (id: number) => void
  /** Products and settings are saved on the server first; the screen follows the answer. They throw ApiError. */
  addProduct: (p: ProductInput) => Promise<OwnerProduct>
  changeProduct: (id: string, p: ProductInput, base: number) => Promise<OwnerProduct>
  hideProduct: (id: string, hidden: boolean) => Promise<void>
  deleteProduct: (id: string) => Promise<void>
  orderProducts: (ids: string[]) => Promise<void>
  changeStore: (x: { slug?: string; chatHandle?: string }) => Promise<void>
  /** Another tab or phone changed products or settings. */
  refresh: () => Promise<EditorState>
}
const MAX_UNDO = 100
let toastId = 0

/** Put another document in place of this one. Keys it does not have must go too, or the old look stays. */
export function replaceDoc(d: StoreDoc, next: StoreDoc) {
  for (const k of Object.keys(d)) delete (d as unknown as Record<string, unknown>)[k]
  Object.assign(d, structuredClone(next))
}

export const useApp = create<AppState>()((set, get) => {
  const api = (path = '') => `/api/stores/${get().store.id}${path}`
  const put = (p: OwnerProduct) => set((s) => ({ products: s.products.map((x) => (x.id === p.id ? p : x)) }))
  /** Tells other tabs of this browser to look again. */
  const changed = () => channel()?.postMessage({ storeId: get().store.id, what: 'content' })
  return {
    store: undefined as never, country: 'TH', site: { mediaBase: '/media', storeUrl: '', storeHost: '' }, sellerEmail: '', draft: undefined as never, products: [], live: null, past: [], future: [], base: 0, saved: undefined as never,
    save: 'saved', selection: {}, device: 'desktop', words: 'en', toasts: [],

    load: (s, site, sellerEmail) => set({ store: s.store, country: s.store.country, site, sellerEmail, draft: s.draft.doc, saved: s.draft.doc, base: s.draft.revision, products: s.products, live: s.live, past: [], future: [], save: 'saved', selection: {}, words: s.draft.doc.language }),

    updateDraft: (recipe, opts) => {
      const prev = get().draft, next = produce(prev, recipe)
      if (next === prev) return
      if (opts?.undoable === false) return set({ draft: next })
      set((s) => ({ draft: next, past: [...s.past, prev].slice(-MAX_UNDO), future: [] }))
    },
    undo: () => { const { past, draft, future } = get(); if (past.length) set({ draft: past[past.length - 1], past: past.slice(0, -1), future: [draft, ...future], ...keepWords(past[past.length - 1], get().words) }) },
    redo: () => { const { past, draft, future } = get(); if (future.length) set({ draft: future[0], future: future.slice(1), past: [...past, draft], ...keepWords(future[0], get().words) }) },
    select: (selection) => set({ selection }),
    setDevice: (device) => set({ device }),
    setWords: (words) => set({ words }),
    toast: (text, action) => {
      const t = { id: ++toastId, text, action }
      set((s) => ({ toasts: [...s.toasts, t].slice(-3) }))
      setTimeout(() => get().dismissToast(t.id), action ? 8000 : 5000)
    },
    dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

    addProduct: async (p) => { const { product } = await call<{ product: OwnerProduct }>('POST', api('/products'), p); set((s) => ({ products: [product, ...s.products] })); changed(); return product },
    changeProduct: async (id, p, base) => {
      try { const { product } = await call<{ product: OwnerProduct }>('PUT', api(`/products/${id}`), { product: p, base }); put(product); changed(); return product } catch (e) {
        if (e instanceof ApiError && e.code === 'newer_product') put(e.data.product as OwnerProduct)
        throw e
      }
    },
    hideProduct: async (id, hidden) => { const { product } = await call<{ product: OwnerProduct }>('PATCH', api(`/products/${id}`), { hidden }); put(product); changed() },
    deleteProduct: async (id) => { await call('DELETE', api(`/products/${id}`)); set((s) => ({ products: s.products.filter((p) => p.id !== id) })); changed() },
    orderProducts: async (ids) => {
      const before = get().products
      set({ products: [...before].sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)) })
      try { set({ products: (await call<{ products: OwnerProduct[] }>('PUT', api('/products/order'), { ids })).products }); changed() } catch (e) { set({ products: before }); throw e }
    },
    changeStore: async (x) => { const { store } = await call<{ store: StoreInfo }>('PATCH', api(), x); set({ store }); changed() },
    refresh: async () => {
      const s = await call<EditorState>('GET', api())
      set({ store: s.store, products: s.products, live: s.live })
      return s
    },
  }
})
const keepWords = (d: StoreDoc, words: Locale) => (words === d.language || words === d.extraLanguage ? {} : { words: d.language })

let ch: BroadcastChannel | null | undefined
export const channel = () => (ch === undefined ? (ch = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('store-editor')) : ch)
