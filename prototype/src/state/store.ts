// One Zustand store holds the whole fake app: the store draft and live copy, products, settings,
// orders and the plan. Persisted to localStorage so a refresh keeps the demo state.
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

// The editor shows store pages in an iframe. That copy reads saved state but never writes it,
// so it can't overwrite an edit made in the editor at the same moment.
const inEditorFrame = typeof window !== 'undefined' && window.self !== window.top
/** The test bench (#/lab) never reads or writes the saved store. */
const inLab = typeof window !== 'undefined' && window.location.hash.startsWith('#/lab')
const noStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} }
const readOnlyStorage = { getItem: (k: string) => localStorage.getItem(k), setItem: () => {}, removeItem: () => {} }
import { produce } from 'immer'
import type {
  Country, DeliverySettings, Device, Locale, Order, OrderStatus, OrderingMode, PaymentSettings, PlanId, Product, Selection, StoreDoc,
} from '../types'
import { defaultZones, generateStore, type GenerateInput } from '../data/sample'
import { applyStatus } from '../lib/orders'

export interface Version { at: string; doc: StoreDoc; label: string; by: string; summary?: string; name?: string }

export interface Toast { id: number; text: string; action?: { label: string; run: () => void } }

export interface AppState {
  country: Country
  uiLocale: Locale
  onboarded: boolean
  chatHandle: string // LINE ID (TH) or WhatsApp number (ID); '' = not set
  draft: StoreDoc
  live: StoreDoc | null // null = never published
  past: StoreDoc[]
  future: StoreDoc[]
  changesSincePublish: number
  versions: Version[] // restore points (published versions), newest first
  products: Product[]
  orderingMode: OrderingMode
  orderingModeByHand: boolean
  chatAskDetails?: boolean // V1 D1: "Who is this for?" step before chat opens; undefined = on
  payments: PaymentSettings
  delivery: DeliverySettings
  orders: Order[]
  nextOrderNumber: number
  plan: PlanId
  billingDaysLate: number // 0 = paid; demo switch for late-payment states
  selection: Selection
  device: Device
  toasts: Toast[]

  setUiLocale: (l: Locale) => void
  /** After a country change: English stays English, a local language becomes that country's language. */
  matchUiLocale: (c: Country) => void
  setCountry: (c: Country) => void
  startStore: (input: GenerateInput) => void
  updateDraft: (recipe: (d: StoreDoc) => void, opts?: { undoable?: boolean }) => void
  undo: () => void
  redo: () => void
  select: (s: Selection) => void
  setDevice: (d: Device) => void
  publish: (opts?: { summary?: string; name?: string }) => void
  restoreVersion: (index: number) => void
  /** V1 founder decision 4: one step, puts a published version back live. */
  restoreAndPublish: (index: number) => void
  /** V1: phone Publish sheet "Back to last version" = restoreAndPublish(1). */
  backToLastVersion: () => void
  /** The seller's own page photos. Stores keep only the key ('own:…'), so old versions do not copy the picture. */
  photos: Record<string, string>
  addPhoto: (dataUrl: string) => string
  setProductHidden: (id: string, hidden: boolean) => void
  setChatHandle: (h: string) => void
  upsertProduct: (p: Product) => void
  deleteProduct: (id: string) => void
  setOrderingMode: (m: OrderingMode) => void
  setChatAskDetails: (on: boolean) => void
  setPayments: (recipe: (p: PaymentSettings) => void) => void
  setDelivery: (recipe: (d: DeliverySettings) => void) => void
  placeOrder: (o: Omit<Order, 'id' | 'number' | 'createdAt' | 'counted'>) => Order
  setOrderStatus: (id: string, status: OrderStatus) => void
  setPlan: (p: PlanId) => void
  setBillingDaysLate: (d: number) => void
  toast: (text: string, action?: Toast['action']) => void
  dismissToast: (id: number) => void
  resetDemo: () => void
}

const MAX_UNDO = 100

function initial(country: Country = 'TH', uiLocale: Locale = 'en') {
  const language: Locale = country === 'TH' ? 'th' : 'id'
  const { doc, products } = generateStore({
    storeName: country === 'TH' ? 'ร้านของฉัน' : 'Toko Saya', // V1: neutral name until onboarding; never another shop's name
    category: country === 'TH' ? 'beauty' : 'modest',
    country,
    language,
  })
  return {
    country,
    uiLocale,
    onboarded: false,
    chatHandle: '',
    draft: doc,
    live: null as StoreDoc | null,
    past: [] as StoreDoc[],
    future: [] as StoreDoc[],
    changesSincePublish: 0,
    versions: [] as AppState['versions'],
    products,
    photos: {} as Record<string, string>,
    orderingMode: 'chat' as OrderingMode,
    orderingModeByHand: false,
    payments: { qr: false, card: false, va: false, transfer: false, cod: false } as PaymentSettings,
    delivery: { set: false, mode: 'parcel', originCity: '', zones: defaultZones(country, language), pickup: false } as DeliverySettings,
    orders: [] as Order[],
    nextOrderNumber: 1001,
    plan: 'free' as PlanId,
    billingDaysLate: 0,
    selection: {} as Selection,
    device: 'desktop' as Device,
    toasts: [] as Toast[],
  }
}

let toastId = 0

/** Put another document in place of this one. Keys it does not have must go too, or the old look stays. */
export function replaceDoc(d: StoreDoc, next: StoreDoc) {
  for (const k of Object.keys(d)) delete (d as any)[k]
  Object.assign(d, structuredClone(next))
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial(),

      setUiLocale: (uiLocale) => set({ uiLocale }),
      matchUiLocale: (c) => { if (get().uiLocale !== 'en') set({ uiLocale: c === 'TH' ? 'th' : 'id' }) },
      setCountry: (country) => set({ ...initial(country, get().uiLocale) }),

      startStore: (input) => {
        const { doc, products } = generateStore(input)
        set({
          ...initial(input.country, get().uiLocale),
          onboarded: true,
          draft: doc,
          products,
          chatHandle: input.chatHandle ?? '',
          delivery: { set: false, mode: 'parcel', originCity: '', zones: defaultZones(input.country, input.language), pickup: false },
        })
      },

      updateDraft: (recipe, opts) => {
        const prev = get().draft
        const next = produce(prev, recipe)
        if (next === prev) return
        if (opts?.undoable === false) return set({ draft: next })
        set((s) => ({
          draft: next,
          past: [...s.past, prev].slice(-MAX_UNDO),
          future: [],
          changesSincePublish: s.changesSincePublish + 1,
        }))
      },

      undo: () => {
        const { past, draft, future } = get()
        if (!past.length) return
        set((s) => ({ draft: past[past.length - 1], past: past.slice(0, -1), future: [draft, ...future], changesSincePublish: Math.max(0, s.changesSincePublish - 1) }))
      },
      redo: () => {
        const { past, draft, future } = get()
        if (!future.length) return
        set((s) => ({ draft: future[0], future: future.slice(1), past: [...past, draft], changesSincePublish: s.changesSincePublish + 1 }))
      },

      select: (selection) => set({ selection }),
      setDevice: (device) => set({ device }),

      publish: (opts) => {
        const doc = get().draft
        set((s) => ({
          live: doc,
          changesSincePublish: 0,
          versions: [{ at: new Date().toISOString(), doc, label: s.versions.length ? 'publish' : 'first', by: 'owner', summary: opts?.summary, name: opts?.name }, ...s.versions].slice(0, 30),
        }))
      },

      restoreAndPublish: (index) => {
        const v = get().versions[index]
        if (!v) return
        get().updateDraft((d) => replaceDoc(d, v.doc))
        get().publish({ summary: 'restore', name: v.name })
      },

      backToLastVersion: () => get().restoreAndPublish(1),

      addPhoto: (dataUrl) => {
        const id = Date.now().toString(36) + Object.keys(get().photos).length
        set((s) => ({ photos: { ...s.photos, [id]: dataUrl } }))
        return 'own:' + id
      },

      setProductHidden: (id, hidden) => set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, hidden } : p)) })),

      restoreVersion: (index) => {
        const v = get().versions[index]
        if (v) get().updateDraft((d) => replaceDoc(d, v.doc))
      },

      setChatHandle: (chatHandle) => set({ chatHandle }),

      upsertProduct: (p) =>
        set((s) => {
          const i = s.products.findIndex((x) => x.id === p.id)
          const products = [...s.products]
          if (i >= 0) products[i] = p
          else products.unshift(p)
          return { products }
        }),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),

      setOrderingMode: (orderingMode) => set({ orderingMode, orderingModeByHand: true }),
      setChatAskDetails: (chatAskDetails) => set({ chatAskDetails }),

      setPayments: (recipe) => {
        const before = get().payments
        const payments = produce(before, recipe)
        const anyBefore = before.qr || before.card || before.va || before.transfer || before.cod
        const anyAfter = payments.qr || payments.card || payments.va || payments.transfer || payments.cod
        const patch: Partial<AppState> = { payments }
        // PRD AC-ORD-1: first payment method switches Chat only → Checkout + chat, unless chosen by hand.
        if (!anyBefore && anyAfter && !get().orderingModeByHand) patch.orderingMode = 'checkout_chat'
        if (!anyAfter && get().orderingMode !== 'chat') patch.orderingMode = 'chat'
        set(patch)
      },

      setDelivery: (recipe) => set((s) => ({ delivery: produce(s.delivery, recipe) })),

      placeOrder: (o) => {
        const order: Order = { ...o, id: 'o' + get().nextOrderNumber, number: get().nextOrderNumber, createdAt: new Date().toISOString(), counted: false }
        // V1: Free plan pays 1% on auto-confirmed payments (founder decision 2026-12-21); paid plans 0%.
        if (order.autoConfirmed && get().plan === 'free') order.platformFee = Math.round(order.total) / 100
        const placed = applyStatus(order, order.status)
        set((s) => ({ orders: [placed, ...s.orders], nextOrderNumber: s.nextOrderNumber + 1 }))
        return placed
      },

      setOrderStatus: (id, status) => set((s) => ({ orders: s.orders.map((o) => (o.id === id ? applyStatus(o, status) : o)) })),

      setPlan: (plan) => set({ plan }),
      setBillingDaysLate: (billingDaysLate) => set({ billingDaysLate }),

      toast: (text, action) => {
        const t = { id: ++toastId, text, action }
        set((s) => ({ toasts: [...s.toasts, t] }))
        setTimeout(() => get().dismissToast(t.id), 5000)
      },
      dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      resetDemo: () => set({ ...initial(get().country, get().uiLocale) }),
    }),
    {
      name: 'proseller-prototype-v1.1', // V1 data model: new key so old saved state is not reused
      version: 1, // 1: screens open in English; browsers that saved the old Thai default switch once
      migrate: (saved: any, from) => (from < 1 && saved ? { ...saved, uiLocale: 'en' } : saved),
      ...(inLab ? { storage: createJSONStorage(() => noStorage) } : inEditorFrame ? { storage: createJSONStorage(() => readOnlyStorage) } : {}),
      partialize: (s) => {
        const { toasts, past, future, selection, ...rest } = s
        return rest as any
      },
    },
  ),
)

/** Orders counted this month (PRD 7.9; UI word "orders", founder decision 10). Test orders never count. */
export const useCheckoutsUsed = () => useApp((s) => s.orders.filter((o) => o.counted && !o.test).length)
