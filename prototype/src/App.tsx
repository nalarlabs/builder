// Routes (hash based, so the prototype runs as static files):
//   #/                      Start: the interviewer's menu (language, country, jump to any step)
//   #/onboarding            Answers → ready-made store
//   #/editor                Store editor (laptop and phone layouts)
//   #/preview               Full preview with device switch and share
//   #/dashboard[/...]       Owner dashboard: home, products, orders, settings, plan
//   #/shop[/...]            The store as a buyer sees it: product, cart, checkout, order status
//   #/chat/:orderId         Simulated LINE / WhatsApp chat opened by chat orders
import { useEffect } from 'react'
import { useRoute } from './lib/router'
import { useApp } from './state/store'
import { Toasts } from './ui/kit'
import { Start } from './start/Start'
import { Onboarding } from './onboarding/Onboarding'
import { Editor } from './editor/Editor'
import { Preview } from './editor/Preview'
import { Dashboard } from './dashboard/Dashboard'
import { Shop } from './storefront/Shop'
import { ChatSim } from './storefront/ChatSim'
import './storefront/sections'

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
    default: page = <Start />
  }
  return (
    <>
      {page}
      <Toasts />
    </>
  )
}
