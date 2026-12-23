'use client'
// Editor-only screen state, never saved: what is hovered, being typed in, or open.
import type { Editor as TextEditor } from '@tiptap/core'
import { create } from 'zustand'

export interface Target { sectionId: string; itemId?: string; field?: string }
export type LeftTab = 'pages' | 'sections' | 'style'
export type Sheet = 'peek' | 'half' | 'full' | 'closed'
export interface UiState {
  page: 'home' | 'product'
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
  gallery: boolean
  publish: boolean
  history: boolean
  sheet: Sheet
  sheetPanel?: LeftTab
  scrollTo?: { id: string; n: number }
  set: (p: Partial<Omit<UiState, 'set'>>) => void
}
const CLEAN = { page: 'home', hover: undefined, editing: undefined, rich: undefined, product: undefined, picker: undefined, leftTab: 'sections', addAt: null, gallery: false, publish: false, history: false, sheet: 'closed', sheetPanel: undefined, scrollTo: undefined } as const
export const useUi = create<UiState>((set) => ({ ...CLEAN, set: (p) => set(p) }))
export const cleanUi = () => useUi.setState({ ...CLEAN })
let n = 0
export const scrollToSection = (id: string) => useUi.setState({ scrollTo: { id, n: ++n } })
