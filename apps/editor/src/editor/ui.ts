'use client'
// Editor-only screen state, never saved: what is hovered, being typed in, or open.
import type { Editor as TextEditor } from '@tiptap/core'
import { ownPages, type StoreDoc } from '@store/schema'
import { create } from 'zustand'
import { useApp } from '@/state/app'

export interface Target { sectionId: string; itemId?: string; field?: string }
export type LeftTab = 'pages' | 'sections' | 'style'
export type Sheet = 'peek' | 'half' | 'full' | 'closed'
export interface UiState {
  /** 'home', 'product' (every product page) or the id of a page the seller added. */
  page: string
  hover?: Target
  editing?: { sectionId: string; itemId?: string; field: string }
  /** Where the seller tapped, so the cursor lands there. */
  editAt?: { x: number; y: number }
  /** The open text editor, when its text may have bold and links. */
  rich?: TextEditor
  /** A product was tapped on the page. Products are changed in Products. '' = the empty "Add your product" card. */
  product?: string
  picker?: { sectionId: string; itemId?: string; key: string }
  leftTab: LeftTab
  addAt: number | null
  addPage: boolean
  gallery: boolean
  publish: boolean
  history: boolean
  sheet: Sheet
  sheetPanel?: LeftTab
  scrollTo?: { id: string; n: number }
  set: (p: Partial<Omit<UiState, 'set'>>) => void
}
const CLEAN = { page: 'home', hover: undefined, editing: undefined, rich: undefined, product: undefined, picker: undefined, leftTab: 'sections', addAt: null, addPage: false, gallery: false, publish: false, history: false, sheet: 'closed', sheetPanel: undefined, scrollTo: undefined } as const
export const useUi = create<UiState>((set) => ({ ...CLEAN, set: (p) => set(p) }))
export const cleanUi = () => useUi.setState({ ...CLEAN })
/** The seller's page that is open; undefined on Home and on the product page. */
export const openPage = (d: StoreDoc, id = useUi.getState().page) => ownPages(d).find((p) => p.id === id)
export function usePage() { const id = useUi((s) => s.page); return useApp((s) => openPage(s.draft, id)) }
/** Everything a page change must leave behind. */
export const goPage = (page: string) => { useApp.getState().select({}); useUi.setState({ page, editing: undefined, hover: undefined, product: undefined }) }
/** The blank page that was just added: its name box takes the keyboard once, never again. */
export const askName: { page?: string } = {}
let n = 0
export const scrollToSection = (id: string) => useUi.setState({ scrollTo: { id, n: ++n } })
