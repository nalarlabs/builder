// Interview helpers: demo payments + delivery, and the one-click "Start an interview" reset.
// Not part of the product. Uses only existing store actions.
import { useApp } from '../state/store'
import { useCart } from '../storefront/cart'
import { useD } from '../dashboard/dstore'
import type { Country } from '../types'

/** Demo payments (gateway, QR, card or VA, transfer, COD, bank), delivery rates, a chat handle, and Checkout + chat. */
export function applyDemoKit(opts: { publish?: boolean } = {}) {
  const st = useApp.getState()
  const c = st.country
  st.setPayments((p) => {
    p.gateway = c === 'TH' ? 'omise' : 'midtrans'
    p.qr = true
    p.card = c === 'TH'
    p.va = c === 'ID'
    p.transfer = true
    p.cod = true
    p.bank = c === 'TH' ? { bank: 'Kasikorn', accountName: 'Rin Skin', accountNumber: '123-4-56789-0' } : { bank: 'BCA', accountName: 'Sekar Studio', accountNumber: '1234567890' }
  })
  st.setDelivery((d) => { d.set = true })
  if (!st.chatHandle) st.setChatHandle(c === 'TH' ? '@rinskin' : '+6281234567890')
  st.setOrderingMode('checkout_chat')
  if (opts.publish && !useApp.getState().live) useApp.getState().publish()
}

/** Reset everything, pick the country and language, turn on the demo kit (not published), clear the cart. */
export function startInterview(country: Country) {
  const st = useApp.getState()
  st.setCountry(country) // resets the whole store for that country
  useApp.getState().setUiLocale(country === 'TH' ? 'th' : 'id')
  useCart.getState().clear()
  const d = useD.getState()
  d.resetDash()
  useD.setState({ onboardingStartedAt: undefined, signedIn: false, phone: '', demoKit: true })
  applyDemoKit()
}

export function clearInterviewFlag() {
  useD.setState({ demoKit: false })
}
