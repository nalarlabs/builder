// Owner dashboard shell: left nav on laptop, bottom nav on phone, routes to each screen.
import { Home as HomeIc, Box, ShoppingBag, Users, Settings as SettingsIc, CreditCard, ExternalLink, SquarePen, BadgeAlert, Lock } from '../ui/icons'
import { useRoute, navigate } from '../lib/router'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { ScreenLang } from './ScreenLang'
import { money } from '../lib/format'
import { PLAN_PRICES } from '../data/sample'
import { needsAction } from './lib'
import { DashHome } from './Home'
import { ProductsRoute } from './Products'
import { OrdersRoute } from './Orders'
import { Customers } from './Customers'
import { SettingsRoute } from './Settings'
import { PlanBilling } from './Plan'
import { ServicesNav } from './Services'
import './dashboard.css'

const NAV = [
  { key: 'home', path: '/dashboard', icon: HomeIc, label: 'dash.nav.home' },
  { key: 'products', path: '/dashboard/products', icon: Box, label: 'dash.nav.products' },
  { key: 'orders', path: '/dashboard/orders', icon: ShoppingBag, label: 'dash.nav.orders' },
  { key: 'customers', path: '/dashboard/customers', icon: Users, label: 'dash.nav.customers' },
  { key: 'settings', path: '/dashboard/settings', icon: SettingsIc, label: 'dash.nav.settings' },
  { key: 'plan', path: '/dashboard/plan', icon: CreditCard, label: 'dash.nav.plan' },
] as const

export function Dashboard() {
  const { parts } = useRoute()
  const t = useT()
  const s = useApp()
  const section = parts[1] ?? 'home'
  const pending = s.orders.filter((o) => !o.test && needsAction(o)).length
  const late = s.billingDaysLate
  const bill = PLAN_PRICES[s.country][s.plan === 'free' ? 'starter' : s.plan]

  let page
  switch (section) {
    case 'products': page = <ProductsRoute parts={parts.slice(2)} />; break
    case 'orders': page = <OrdersRoute parts={parts.slice(2)} />; break
    case 'customers': page = <Customers />; break
    case 'settings': page = <SettingsRoute parts={parts.slice(2)} />; break
    case 'plan': page = <PlanBilling />; break
    default: page = <DashHome />
  }

  // Phone: same tab (the store has a way back). Desktop: new tab plus a short toast.
  const viewStore = () => {
    if (window.matchMedia('(max-width: 767px)').matches) { navigate('/shop?from=dashboard'); return }
    window.open('#/shop', '_blank', 'noopener')
    s.toast(t('dash.viewStoreToast'))
  }
  const payNow = () => { s.setBillingDaysLate(0); s.toast(t('dash.late.paidToast')) }
  const payWord = s.country === 'TH' ? 'PromptPay' : 'QRIS'

  return (
    <div className="dash ui">
      <aside className="d-side" aria-label={t('dash.nav.label')}>
        <div className="d-brand"><span className="d-mark" aria-hidden>P</span>{t('core.brand')}</div>
        <nav className="d-nav">
          {NAV.map((n) => (
            <a key={n.key} href={'#' + n.path} aria-current={section === n.key || (n.key === 'home' && section === 'home') ? 'page' : undefined}>
              <n.icon size={18} />
              <span>{t(n.label)}</span>
              {n.key === 'orders' && pending > 0 && <span className="count">{pending}</span>}
            </a>
          ))}
        </nav>
        <ServicesNav />
        <div className="d-side-foot">
          <a className="btn btn-secondary btn-sm" href="#/" style={{ justifyContent: 'flex-start' }}>{t('dash.nav.startOver')}</a>
        </div>
      </aside>

      <div className="d-main">
        <header className="d-top">
          <div className="d-id">
            <span className="name">{s.draft.name}</span>
            <span className={`badge ${s.live ? 'badge-success' : 'badge-neutral'}`}><span className="dot" />{s.live ? t('dash.badge.live') : t('dash.badge.draft')}</span>
          </div>
          <span className="spacer hide-phone" />
          <span className="hide-phone"><ScreenLang compact withLabel /></span>
          <button className="btn btn-text btn-sm" onClick={viewStore}><ExternalLink size={14} />{t('dash.viewStore')}</button>
          <button className="btn btn-secondary btn-sm btn-edit" onClick={() => navigate('/editor')}><SquarePen size={14} />{t('core.editor')}</button>
        </header>

        <main className="d-content">
          {late >= 1 && late <= 14 && (
            <div className="d-banner calm" role="status">
              <BadgeAlert size={18} />
              <div className="body">
                <b>{t('dash.late.dueTitle')}</b> {t('dash.late.dueText', { pay: payWord })}
                <div className="acts"><button className="btn btn-primary btn-sm" onClick={() => navigate('/dashboard/plan')}>{t('dash.late.pay', { pay: payWord })}</button></div>
              </div>
            </div>
          )}
          {late >= 15 && late <= 30 && (
            <div className="d-banner" role="status">
              <Lock size={18} />
              <div className="body">
                <b>{t('dash.late.roTitle')}</b> {t('dash.late.roText')}
                <div className="acts"><button className="btn btn-primary btn-sm" onClick={payNow}>{t('dash.late.payAmount', { amount: money(bill, s.country) })}</button></div>
              </div>
            </div>
          )}
          {late >= 31 && (
            <div className="d-banner info" role="status">
              <BadgeAlert size={18} />
              <div className="body"><b>{t('dash.late.freeTitle')}</b> {t('dash.late.freeText')}
                <div className="acts"><button className="btn btn-primary btn-sm" onClick={payNow}>{t('dash.late.restore')}</button></div>
              </div>
            </div>
          )}
          {page}
        </main>
      </div>

      <nav className="d-bottom" aria-label={t('dash.nav.label')}>
        {NAV.map((n) => (
          <a key={n.key} href={'#' + n.path} aria-current={section === n.key ? 'page' : undefined}>
            <n.icon size={20} />
            <span>{t(n.label + 'Short')}</span>
            {n.key === 'orders' && pending > 0 && <i className="dotn">{pending}</i>}
          </a>
        ))}
      </nav>
    </div>
  )
}
