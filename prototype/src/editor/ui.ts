// Editor-only UI state (not part of the store document): hover, open dialogs, "try template".
import { create } from 'zustand'

export type LeftTab = 'pages' | 'sections' | 'style'

export interface UiState {
  hover?: { sectionId: string; itemId?: string; field?: string }
  leftTab: LeftTab
  page: 'home' | 'product' | 'cart' | 'checkout'
  editing?: { sectionId: string; field: string; itemId?: string }
  tryThemeId?: string
  tryKeep: boolean // 'Keep my colours' switch in the try banner
  priceNote?: { productId?: string; name?: string } // PHN-04: a price was tapped on the canvas
  restoreIdx?: number // version being previewed before 'Restore and publish'
  publishOpen: boolean
  historyOpen: boolean
  addAt: number | null // insert index while the Add section menu is open
  shareOpen: boolean
  picker?: { sectionId: string; itemId?: string; key: string }
  sheet: 'peek' | 'half' | 'full' | 'closed'
  sheetPanel?: 'pages' | 'sections' | 'style'
  dismissed: Record<string, boolean>
  tipsTick: number
  scrollTo?: { id: string; n: number }
  set: (p: Partial<UiState>) => void
  requestScroll: (id: string) => void
}

let n = 0
export const useUi = create<UiState>((set) => ({
  leftTab: 'sections',
  tryKeep: false,
  page: 'home',
  publishOpen: false,
  historyOpen: false,
  addAt: null,
  shareOpen: false,
  sheet: 'closed',
  dismissed: {},
  tipsTick: 0,
  set: (p) => set(p),
  requestScroll: (id) => set({ scrollTo: { id, n: ++n } }),
}))
