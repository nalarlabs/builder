// From answers to a store. Every answer lands where the seller would otherwise type it again:
// store name, About text, category, language and products in the store; chat contact, city, business name and links in Settings.
import type { GenerateInput, Category } from '../data/sample'
import { useD } from '../dashboard/dstore'
import { normalizePhone } from '../dashboard/SetStore'
import { useShopDetails } from '../dashboard/shopDetails'
import { planTemplate } from '../editor/templates'
import { useUi } from '../editor/ui'
import { applyDemoKit } from '../start/demoKit'
import { replaceDoc, useApp } from '../state/store'
import { themeById, type SellerType } from '../themes'
import { rankTemplates, type Match } from '../themes/match'
import type { Country } from '../types'
import { PLACES, wordsOf, type Answers } from './answers'

/** What to put in a store when the seller only picked a template and never said what they sell. */
const TYPE_CATEGORY: Record<SellerType, Category> = { fashion: 'fashion', streetwear: 'streetwear', modest: 'modest', beauty: 'beauty', food: 'food', home: 'home', gadgets: 'gadgets', general: 'other' }

export const matchesFor = (a: Answers): Match[] => rankTemplates({ category: a.cats[0] ?? 'other', category2: a.cats[1], feel: a.feel, words: wordsOf(a) })

const chatOf = (a: Answers, country: Country) => {
  const h = a.handle.trim()
  if (a.noChat || !h) return ''
  return country === 'TH' ? (h.startsWith('@') ? h : '@' + h) : normalizePhone('ID', h)
}

export function storeInput(a: Answers, country: Country, themeId: string): GenerateInput {
  const TH = country === 'TH'
  return {
    storeName: a.name.trim() || (TH ? 'ร้านของฉัน' : 'Toko Saya'),
    about: a.about.trim(),
    category: a.cats[0] ?? (a.path === 'manual' ? TYPE_CATEGORY[themeById(themeId).type] : 'other'),
    category2: a.cats[1],
    country,
    language: a.lang ?? (TH ? 'th' : 'id'),
    chatHandle: chatOf(a, country),
    themeId,
    products: a.prods.filter((p) => p.name.trim() && Number(p.price) > 0).slice(0, 3).map((p) => ({ name: p.name.trim(), price: Number(p.price) })),
  }
}

export function buildStore(a: Answers, themeId: string) {
  const country = useApp.getState().country
  const input = storeInput(a, country, themeId)
  useD.getState().resetDash()
  useApp.getState().startStore(input)
  if (useD.getState().demoKit) applyDemoKit()
  const app = useApp.getState()
  if (a.noChat) app.setOrderingMode('checkout') // "I don't take orders by chat": no chat buttons anywhere
  if (a.alsoEn && input.language !== 'en') app.updateDraft((d) => { d.extraLanguage = 'en' }, { undoable: false })
  const city = a.city.trim()
  if (city) app.setDelivery((d) => { d.originCity = city })
  const { details, setDetails } = useShopDetails.getState()
  const links = { ...details.links }
  for (const k of PLACES[country]) links[k] = a.where.includes(k) ? (a.links[k] ?? '').trim() : ''
  setDetails({ ...details, businessName: a.name.trim() || details.businessName, city: city || details.city, links: a.path === 'manual' && !a.where.length ? details.links : links })
  useD.getState().set({ signedIn: true })
}

/** Another template for the store that was just built. The same plan as "Use this template", but with no undo step
 *  and no toast: it is part of creating the store, not an edit. */
export function applyLook(themeId: string) {
  const { draft, updateDraft } = useApp.getState()
  const plan = planTemplate(draft, themeId, false)
  updateDraft((d) => replaceDoc(d, plan.doc), { undoable: false })
  useUi.getState().set({ gallery: false })
}
