// What the seller told us. Saved on every keystroke, so closing the page loses nothing, and copied into the
// store and its settings when the store is built (build.ts), so no question is asked twice.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Category } from '../data/sample'
import type { LinkKey } from '../dashboard/shopDetails'
import type { Feel } from '../themes/match'
import type { Country, Locale } from '../types'

export type Step = 'welcome' | 'code' | 'email' | 'choose' | 'about' | 'cat' | 'feel' | 'where' | 'buyers' | 'products' | 'building' | 'templates'
export type Path = 'describe' | 'manual'

export interface Answers {
  step: Step
  path: Path
  name: string
  about: string
  city: string
  cats: Category[] // at most 2
  otherText: string
  feel: Feel | null // null = we choose
  where: LinkKey[]
  links: Partial<Record<LinkKey, string>>
  handle: string
  noChat: boolean
  lang: Locale | null // null = the country's language
  alsoEn: boolean
  prods: { name: string; price: string }[]
}

export const NO_ANSWERS: Answers = {
  step: 'welcome', path: 'describe', name: '', about: '', city: '', cats: [], otherText: '', feel: null, where: [], links: {}, handle: '', noChat: false, lang: null, alsoEn: false, prods: [{ name: '', price: '' }],
}

export const useAnswers = create<Answers & { set: (p: Partial<Answers>) => void; reset: () => void }>()(
  persist((set) => ({ ...NO_ANSWERS, set: (p) => set(p), reset: () => set({ ...NO_ANSWERS }) }), { name: 'proseller-onboarding-v1' }),
)

/** Marketplaces and social pages to ask about. The chat app has its own question. */
export const PLACES: Record<Country, LinkKey[]> = {
  TH: ['shopee', 'lazada', 'tiktok', 'instagram', 'facebook'],
  ID: ['shopee', 'tokopedia', 'tiktok', 'lazada', 'instagram', 'facebook'],
}

/** Everything they wrote, for matching a template. */
export const wordsOf = (a: Answers) => [a.about, a.cats.includes('other') ? a.otherText : '', ...a.prods.map((p) => p.name)].join(' \n ')
