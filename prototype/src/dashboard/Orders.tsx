// Order list (PRD 9, AC-OM-1/2/7): one list for checkout, chat and manual orders with a status filter.
import { useState } from 'react'
import { ChevronRight, Inbox, Plus, ReceiptText } from 'lucide-react'
import { useApp, useCheckoutsUsed } from '../state/store'
import { PLAN_LIMITS } from '../data/sample'
import { useT } from '../i18n'
import { useRoute, navigate } from '../lib/router'
import { dateShort, money } from '../lib/format'
import type { Order, PaymentMethod } from '../types'
import { Empty, PageHead, StatusBadge, WhatCountsLink, needsAction, notInCount, useNum } from './lib'
import { OrderDetail } from './OrderDetail'
import { ManualOrderDialog } from './ManualOrder'

export const FILTERS: { key: string; match: (o: Order) => boolean }[] = [
  { key: 'all', match: () => true },
  { key: 'action', match: needsAction },
  { key: 'slips', match: (o) => o.status === 'slip_received' },
  { key: 'paid', match: (o) => o.status === 'paid' || o.status === 'confirmed' },
  { key: 'shipped', match: (o) => o.status === 'shipped' },
  { key: 'done', match: (o) => o.status === 'done' },
  { key: 'cancelled', match: (o) => ['cancelled', 'expired', 'returned'].includes(o.status) },
]

export const payLabelKey = (m: PaymentMethod) => 'dash.pm.' + m
export const sourceKey = (s: Order['source']) => 'dash.src.' + s
export const countedKey = (o: Order) => (o.source === 'manual' ? 'dash.counted.free' : o.counted ? 'dash.counted.yes' : 'dash.counted.no')

export function OrdersRoute({ parts }: { parts: string[] }) {
  if (parts[0]) return <OrderDetail id={parts[0]} />
  return <OrderList />
}

function OrderList() {
  const t = useT()
  const num = useNum()
  const app = useApp()
  const { query } = useRoute()
  const [manual, setManual] = useState(false)
  const f = query.get('f') ?? 'all'
  const real = app.orders.filter((o) => !o.test)
  const cur = FILTERS.find((x) => x.key === f) ?? FILTERS[0]
  const list = real.filter(cur.match)
  const TH = app.country === 'TH'
  const used = useCheckoutsUsed()
  const slips = real.filter((o) => o.status === 'slip_received')

  function addSamples() {
    const L = app.draft.language
    const p = app.products
    const mk = (i: number) => p[i % p.length]
    const base = (i: number, qty = 1) => ({ productId: mk(i).id, name: mk(i).name, qty, price: mk(i).price })
    const names = TH ? ['คุณมะลิ', 'คุณนที', 'คุณพิมพ์', 'คุณธีร์'] : ['Sari', 'Budi', 'Dewi', 'Agus']
    const phone = TH ? '081-234-56' : '0812-3456-'
    const fee = TH ? 40 : 10000
    const mkO = (i: number, payment: PaymentMethod, status: Order['status'], source: Order['source'], qty = 1) => {
      const lines = [base(i, qty)]
      const sub = lines[0].price * qty
      app.placeOrder({ source, lines, deliveryFee: source === 'chat' ? 0 : fee, total: sub + (source === 'chat' ? 0 : fee), payment, status, buyer: { name: names[i % 4], phone: phone + (10 + i), address: TH ? '12 ถ.สุขุมวิท กรุงเทพฯ 10110' : 'Jl. Merdeka 12, Bandung 40111' } })
    }
    void L
    mkO(0, 'chat', 'waiting_shop', 'chat', 2)
    mkO(1, 'transfer', 'slip_received', 'checkout')
    useApp.setState((st) => ({ orders: st.orders.map((o, i) => (i === 0 ? { ...o, uniqueAdd: TH ? 0.37 : 237, total: o.total + (TH ? 0.37 : 237), slip: 'demo' } : o)) }))
    mkO(2, 'cod', 'to_confirm', 'checkout')
    mkO(3, 'qr', 'paid', 'checkout')
    app.toast(t('dash.orders.samplesAdded'))
  }

  return (
    <>
      <PageHead
        title={t('dash.orders.title')}
        lead={t('dash.orders.lead')}
        actions={<button className="btn btn-secondary" onClick={() => setManual(true)}><Plus size={16} />{t('dash.orders.manual')}</button>}
      />
      {real.length === 0 ? (
        <div className="d-card">
          <Empty icon={<Inbox size={28} />} title={t('dash.orders.emptyTitle')} line={t('dash.orders.emptyLine')}>
            <a className="btn btn-primary" href="#/shop">{t('dash.orders.openStore')}</a>
            <button className="btn btn-text" onClick={addSamples}>{t('dash.orders.addSamples')}</button>
          </Empty>
        </div>
      ) : (
        <>
          <p className="d-sub" style={{ margin: 0 }}>{t('dash.orders.counter', { used: num(used), limit: num(PLAN_LIMITS[app.plan]) })} · <WhatCountsLink /></p>
          {slips.length > 0 && f !== 'slips' && (
            <button className="d-banner" style={{ cursor: 'pointer', textAlign: 'left', width: '100%', font: 'inherit' }} onClick={() => navigate('/dashboard/orders?f=slips')}>
              <ReceiptText size={18} />
              <div className="body"><b>{t('dash.orders.slipBanner', { n: slips.length })}</b> {t('dash.orders.slipBannerLine')}</div>
              <ChevronRight size={18} />
            </button>
          )}
          <div className="d-tabs" role="group" aria-label={t('dash.orders.filter')}>
            {FILTERS.map((x) => (
              <button key={x.key} className="d-chip" aria-pressed={f === x.key} onClick={() => navigate('/dashboard/orders' + (x.key === 'all' ? '' : '?f=' + x.key))}>
                {t('dash.f.' + x.key)} <span className="n">{real.filter(x.match).length}</span>
              </button>
            ))}
          </div>
          <div className="d-card" style={{ overflow: 'hidden' }}>
            <div className="d-th d-orow" aria-hidden>
              <span>{t('dash.orders.colOrder')}</span><span>{t('dash.orders.colBuyer')}</span><span>{t('dash.orders.colTotal')}</span><span>{t('dash.orders.colPay')}</span><span>{t('dash.orders.colStatus')}</span><span>{t('dash.orders.colSource')}</span><span />
            </div>
            {list.length === 0 ? (
              <p className="t-warm" style={{ padding: 24, margin: 0, textAlign: 'center' }}>{t('dash.orders.noneHere')}</p>
            ) : (
              <ul className="d-list">
                {list.map((o) => (
                  <li key={o.id}>
                    <button className="d-row d-orow" onClick={() => navigate('/dashboard/orders/' + o.id)}>
                      <span className="c-num"><b>#{o.number}</b><span className="d-sub" style={{ display: 'block' }}>{dateShort(o.createdAt, app.uiLocale)}</span></span>
                      <span className="c-buyer ellipsis">{o.buyer.name}</span>
                      <span className="c-total">{money(o.total, app.country)}{o.status === 'slip_received' && <span className="d-sub" style={{ display: 'block', fontSize: 12 }}>{t('dash.orders.expect', { amount: money(o.total, app.country) })}</span>}{notInCount(o) && <span className="d-sub" style={{ display: 'block', fontSize: 12 }}>{t('dash.tag.notCounted')}</span>}</span>
                      <span className="c-pay hide-sm">{t(payLabelKey(o.payment), { qr: TH ? 'PromptPay QR' : 'QRIS' })}</span>
                      <span className="c-status"><StatusBadge status={o.status} /></span>
                      <span className="c-src hide-sm d-sub">{t(sourceKey(o.source))}</span>
                      <ChevronRight size={16} className="d-muted hide-sm" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
      {manual && <ManualOrderDialog onClose={() => setManual(false)} />}
    </>
  )
}
