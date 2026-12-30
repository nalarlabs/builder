// Routes (hash based, so the prototype runs as static files):
//   #/                      The sign-in screen. Signing in starts a new store (a fresh interview)
//   #/onboarding            Answers → ready-made store; opens where the seller left off
//   #/editor                Store editor (laptop and phone layouts)
//   #/preview               Full preview with device switch and share
//   #/dashboard[/...]       Owner dashboard: home, products, orders, settings, plan
//   #/shop[/...]            The store as a buyer sees it: product, cart, checkout, order status
//   #/lab                   Test bench for layouts and templates (not part of the product)
//   #/demo?theme=<id>       One template with the seller's own content, shown inside the gallery
//   #/chat/:orderId         Simulated LINE / WhatsApp chat opened by chat orders
import { lazy, Suspense, useEffect } from 'react'
import { useRoute } from './lib/router'
import { useApp } from './state/store'
import { Toasts } from './ui/kit'
import { Onboarding } from './onboarding/Onboarding'
import { Editor } from './editor/Editor'
import { Preview } from './editor/Preview'
import { Dashboard } from './dashboard/Dashboard'
import { Shop } from './storefront/Shop'
import { ChatSim } from './storefront/ChatSim'
import './storefront/sections'

const Lab = lazy(() => import('./lab/Lab').then((m) => ({ default: m.Lab }))) // test bench, loaded only when opened

const Demo = lazy(() => import('./gallery/Demo').then((m) => ({ default: m.Demo })))

export function App() {
  const { parts } = useRoute()
  const ui = useApp((s) => s.uiLocale)
  useEffect(() => {
    document.documentElement.lang = ui
  }, [ui])

  let page
  switch (parts[0]) {
    case 'onboarding': page = <Onboarding />; break
    case 'editor': page = <Editor />; break
    case 'preview': page = <Preview />; break
    case 'dashboard': page = <Dashboard />; break
    case 'shop': page = <Shop />; break
    case 'chat': page = <ChatSim />; break
    case 'lab': page = <Suspense fallback={null}><Lab /></Suspense>; break
    case 'demo': page = <Suspense fallback={null}><Demo /></Suspense>; break
    default: page = <Onboarding first />
  }
  return (
    <>
      {page}
      <Toasts />
    </>
  )
}
