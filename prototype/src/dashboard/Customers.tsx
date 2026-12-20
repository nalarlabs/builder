// Customers: a simple list built from orders. Same phone number = same customer (PRD AC-OM-5).
import { Users } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { dateShort, money } from '../lib/format'
import { Empty, PageHead } from './lib'

export function Customers() {
  const t = useT()
  const app = useApp()
  const map = new Map<string, { name: string; phone: string; orders: typeof app.orders }>()
  for (const o of app.orders.filter((x) => !x.test)) {
    const key = o.buyer.phone || 'name:' + o.buyer.name
    const c = map.get(key) ?? { name: o.buyer.name, phone: o.buyer.phone, orders: [] }
    c.orders.push(o)
    map.set(key, c)
  }
  const list = [...map.values()]
  return (
    <>
      <PageHead title={t('dash.cust.title')} lead={t('dash.cust.lead')} />
      {list.length === 0 ? (
        <div className="d-card"><Empty icon={<Users size={28} />} title={t('dash.cust.emptyTitle')} line={t('dash.cust.emptyLine')}><a className="btn btn-primary" href="#/shop">{t('dash.orders.openStore')}</a></Empty></div>
      ) : (
        <div className="d-card" style={{ overflow: 'hidden' }}>
          <ul className="d-list">
            {list.map((c, i) => {
              const spent = c.orders.filter((o) => o.counted || o.source === 'manual').reduce((a, o) => a + o.total, 0)
              return (
                <li key={i}>
                  <button className="d-row" style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }} onClick={() => navigate('/dashboard/orders/' + c.orders[0].id)}>
                    <span style={{ minWidth: 0 }}>
                      <b className="ellipsis" style={{ display: 'block', fontWeight: 600 }}>{c.name}</b>
                      <span className="d-sub ellipsis" style={{ display: 'block' }}>{c.phone || '—'} · {t('dash.cust.last', { date: dateShort(c.orders[0].createdAt, app.uiLocale) })}</span>
                    </span>
                    <span style={{ textAlign: 'right' }}>{t('dash.cust.orders', { n: c.orders.length })}<span className="d-sub" style={{ display: 'block' }}>{money(spent, app.country)}</span></span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </>
  )
}
