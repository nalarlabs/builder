// Interview helpers: demo "Get paid directly" + delivery, and the one-click "Start an interview" reset.
// Not part of the product. Uses only existing store actions. V1 rules:
//  - the account name buyers see is the seller's OWN store name (never a sample name);
//  - TH: demo PromptPay number; ID: a drawn "QRIS demo" placeholder image + a bank;
//  - no sample chat contact unless the interviewer switches it on.
import { useApp } from '../state/store'
import { useCart } from '../storefront/cart'
import { useD } from '../dashboard/dstore'
import { useAnswers } from '../onboarding/answers'
import { useShopDetails, EMPTY_DETAILS } from '../dashboard/shopDetails'
import type { Country } from '../types'

export const DEMO_PROMPTPAY = '0812345678'
export const SAMPLE_CHAT = { TH: '@demoshop', ID: '+6281234567890' } as const

/** A placeholder QR picture labelled "QRIS demo" (drawn SVG data URL, not a real QRIS code). */
export function demoQrisImage(): string {
  const finder = (x: number, y: number) => `<rect x="${x}" y="${y}" width="60" height="60" fill="none" stroke="#111" stroke-width="10"/><rect x="${x + 18}" y="${y + 18}" width="24" height="24" fill="#111"/>`
  const dots = Array.from({ length: 70 }, (_, i) => `<rect x="${90 + ((i * 37) % 130)}" y="${90 + ((i * 53) % 130)}" width="12" height="12" fill="#111"/>`).join('')
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" fill="#fff"/>${finder(16, 16)}${finder(164, 16)}${finder(16, 164)}${dots}<text x="120" y="232" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#111">QRIS demo</text></svg>`,
  )
}

/** Demo "Get paid directly" (PromptPay or QRIS + bank), COD, per-parcel delivery rates, Checkout + chat. No chat contact. */
export function applyDemoKit(opts: { publish?: boolean } = {}) {
  const st = useApp.getState()
  const c: Country = st.country
  const shop = st.draft.name.trim() || (c === 'TH' ? 'ร้านของฉัน' : 'Toko Saya')
  st.setPayments((p) => {
    p.direct = true
    p.accountName = shop // buyers see "Paying to <shop> (<account name>)": the seller's own name
    p.promptpay = c === 'TH' ? DEMO_PROMPTPAY : undefined
    p.qrisImage = c === 'ID' ? demoQrisImage() : undefined
    p.qr = true
    p.transfer = true
    p.cod = true
    p.gateway = undefined
    p.card = false
    p.va = false
    p.bank = c === 'TH' ? { bank: 'กสิกรไทย', accountName: shop, accountNumber: '123-4-56789-0' } : { bank: 'BCA', accountName: shop, accountNumber: '1234567890' }
  })
  st.setDelivery((d) => {
    d.set = true
    d.mode = 'parcel'
    d.zones.forEach((z) => { if (z.price == null) z.price = z.firstKg })
  })
  st.setOrderingMode('checkout_chat')
  if (opts.publish && !useApp.getState().live) useApp.getState().publish()
}

/** Interviewer switch: a sample chat contact on or off. Off by default so the "add your chat" nudge shows. */
export function setSampleChat(on: boolean) {
  const st = useApp.getState()
  st.setChatHandle(on ? SAMPLE_CHAT[st.country] : '')
}

/** Reset everything, pick the country (screens stay in English unless a local language was chosen), turn on the demo kit (not published), clear the cart. */
export function startInterview(country: Country) {
  const st = useApp.getState()
  st.setCountry(country) // resets the whole store for that country
  useApp.getState().matchUiLocale(country)
  useCart.getState().clear()
  useAnswers.getState().reset()
  const d = useD.getState()
  d.resetDash()
  useD.setState({ onboardingStartedAt: undefined, signedIn: false, phone: '', demoKit: true })
  useShopDetails.getState().setDetails(EMPTY_DETAILS)
  applyDemoKit() // onboarding applies it again once the store (and its name) exists
}

/** "Reset everything": the store, the dashboard state, shop details, onboarding answers and the cart. */
export function resetEverything() {
  useApp.getState().resetDemo()
  useCart.getState().clear()
  useAnswers.getState().reset()
  useD.getState().resetDash()
  useD.setState({ onboardingStartedAt: undefined, signedIn: false, phone: '', demoKit: false })
  useShopDetails.getState().setDetails(EMPTY_DETAILS)
}

export function clearInterviewFlag() {
  useD.setState({ demoKit: false })
}
