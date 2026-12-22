// What a section needs to know about where it is rendered.
// mode 'edit'  = editor canvas: links don't navigate, text is editable in place, overlays drawn by the editor.
// mode 'preview' = editor preview / share preview: looks live, orders are test orders.
// mode 'live'  = the published store a buyer sees (#/shop).
import { createContext, useContext } from 'react'
import type { Device, Product, StoreDoc } from '../types'

export interface StoreCtx {
  mode: 'edit' | 'preview' | 'live'
  device: Device
  /** Called by buy buttons, product cards, cart icon... The storefront app decides what to do. */
  go: (to: StoreLink) => void
  /** Edit mode only: write a text field back to the draft. */
  setText?: (sectionId: string, field: string, value: string, itemId?: string) => void
  /** Edit mode only: which text field is being edited now. */
  editing?: { sectionId: string; field: string; itemId?: string }
  /** The document being rendered (template try, version thumbnails). Sections prefer it over the saved draft/live. */
  doc?: StoreDoc
  /** Products to show instead of the shop's own (template demo with example products). */
  products?: Product[]
}

export type StoreLink =
  | { to: 'home' }
  | { to: 'product'; productId: string }
  | { to: 'cart' }
  | { to: 'add-to-cart'; productId: string; variant?: string; qty?: number; buyNow?: boolean }
  | { to: 'chat-order'; productId?: string; variant?: string; qty?: number }
  | { to: 'chat' }
  | { to: 'anchor'; id: string }

export const StoreContext = createContext<StoreCtx>({ mode: 'live', device: 'desktop', go: () => {} })
export const useStore = () => useContext(StoreContext)
