// What a section may know about where it is drawn. Sections never read app state, never fetch, and never keep state:
// the same HTML must come out of the editor's canvas, the preview and the live store.
//   edit    = the editor's canvas: nothing navigates, empty texts show their hint, hidden sections are dimmed
//   preview = looks exactly like live
//   live    = the published store
import { createContext, useContext, type ComponentType } from 'react'
import type { Chat, Country, Currency, Locale, OwnPage, Product, Section, StoreDoc } from '@store/schema'
import { storeT, type StoreT } from '@store/language/store'

export type StoreLink = { to: 'home' } | { to: 'products'; page?: number } | { to: 'product'; product: Product } | { to: 'page'; page: OwnPage } | { to: 'anchor'; id: 'product-grid' | 'image-with-text' | 'faq' }

export interface TextEditorProps { sectionId: string; itemId?: string; field: string; value: string; rich: boolean; max: number }

export interface StoreCtx {
  mode: 'edit' | 'preview' | 'live'
  doc: StoreDoc // already in `locale`
  products: Product[] // already in `locale`; only what a buyer may see
  country: Country
  currency: Currency
  locale: Locale
  /** The other language of this store and where this same page is in it. */
  languages?: { locale: Locale; href: string }[]
  chat: Chat | null
  href: (to: StoreLink) => string
  /** Full address (https://...) of a product, for the chat message. */
  shareUrl: (p: Product) => string
  /** Address of a picture at least `width` wide. undefined = nothing to show for this key. */
  img: (key: string, width: number) => string | undefined
  /** Edit mode: the text being edited, and the component that edits it. Passed in, so the live store ships no editor. */
  editing?: { sectionId: string; field: string; itemId?: string }
  TextEditor?: ComponentType<TextEditorProps>
}

const Ctx = createContext<StoreCtx | null>(null)
export const StoreProvider = Ctx.Provider
export function useStore(): StoreCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('A section was drawn outside <StoreProvider>')
  return c
}
export const useStoreT = (): StoreT => storeT(useStore().locale)
export interface SectionProps { section: Section }
