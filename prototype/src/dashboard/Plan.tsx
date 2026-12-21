// Plan and billing (PRD 10, AC-PLAN-1..9, AC-BILL-1..5; flows M). Fake money: nothing is charged.
import { useState } from 'react'
import { Check } from 'lucide-react'
import { useApp, useCheckoutsUsed } from '../state/store'
import { useT } from '../i18n'
import { dateShort, money } from '../lib/format'
import { PLAN_STAFF, monthBill, recommendPlan } from '../lib/orders'
import { PLAN_LIMITS, PLAN_PRICES } from '../data/sample'
import { Modal, Segmented, Toggle } from '../ui/kit'
import type { PlanId } from '../types'
import { useD } from './dstore'
import { NeverHold, PageHead, WhatCountsLink, nextMonthStart } from './lib'
import { UsageCard } from './Home'

const ORDER: PlanId[] = ['free', 'starter', 'pro', 'growth']
const ADDS: Record<PlanId, string[]> = {
  free: ['dash.plan.f.free1', 'dash.plan.f.free2', 'dash.plan.f.free3'],
  starter: ['dash.plan.f.st1', 'dash.plan.f.st2', 'dash.plan.f.st3'],
  pro: ['dash.plan.f.pro1', 'dash.plan.f.pro3'],
  growth: ['dash.plan.f.gr1', 'dash.plan.f.gr2'],
}

export function PlanBilling() {
  const t = useT()
  const s = useApp()
  const used = useCheckoutsUsed()
  const annual = useD((d) => d.annual)
  const billMethod = useD((d) => d.billMethod)
  const pending = useD((d) => d.pendingPlan)
  const setD = useD((d) => d.set)
  const [dlg, setDlg] = useState<PlanId | null>(null)
  const [hOrders, setHOrders] = useState('')
  const [hStaff, setHStaff] = useState('')
  const c = s.country
  const TH = c === 'TH'
  const P = PLAN_PRICES[c]
  const bill = monthBill(s.plan, used, c)
  const now = new Date()
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  const left = daysInMonth - now.getDate() + 1
  const nextBilling = nextMonthStart().toISOString()
  const cur = ORDER.indexOf(s.plan)
  const capPlan = s.plan === 'starter' ? 'pro' : 'growth'
  const hN = Number(hOrders.replace(/\D/g, ''))
  const pick = hOrders.trim() && hN > 0 ? recommendPlan(hN, Number(hStaff.replace(/\D/g, '')) || 0, c) : null
  const each = money(P.overage, c)
  const eg = (plan: 'starter' | 'pro', n: number) => {
    const b = monthBill(plan, n, c)
    return t('dash.plan.rule.eg', { n, plan: t('dash.plan.name.' + plan), price: money(P[plan], c), x: n - PLAN_LIMITS[plan], each, total: money(b.total, c), cap: money(P[plan === 'starter' ? 'pro' : 'growth'], c) })
  }

  function demoAdd() {
    const names = TH ? ['คุณแพร', 'คุณก้อง', 'คุณนุ่น', 'คุณต้น', 'คุณฟ้า', 'คุณเบน'] : ['Rina', 'Joko', 'Wati', 'Hadi', 'Lestari', 'Fajar']
    for (let i = 0; i < 12; i++) {
      const p = s.products[i % s.products.length]
      const fee = TH ? 40 : 10000
      s.placeOrder({ source: 'checkout', lines: [{ productId: p.id, name: p.name, qty: 1, price: p.price }], deliveryFee: fee, total: p.price + fee, payment: 'qr', status: 'paid', buyer: { name: names[i % names.length], phone: (TH ? '089-000-' : '0813-000-') + (1000 + i) } })
    }
    s.toast(t('dash.demo.added', { n: useApp.getState().orders.filter((o) => o.counted && !o.test).length, limit: PLAN_LIMITS[s.plan] }))
  }

  const prorated = (to: PlanId) => Math.max(0, Math.round(((P[to] - P[s.plan]) * left) / daysInMonth))
  const yearly = (p: PlanId) => P[p] * 10

  function confirm(to: PlanId) {
    if (ORDER.indexOf(to) > cur) {
      s.setPlan(to)
      setD({ pendingPlan: undefined })
      s.toast(t('dash.plan.upgraded', { plan: t('dash.plan.name.' + to) }))
    } else {
      setD({ pendingPlan: { plan: to, at: nextBilling } })
      s.toast(t('dash.plan.downgradeSet', { plan: t('dash.plan.name.' + to), date: dateShort(nextBilling, s.uiLocale) }))
    }
    setDlg(null)
  }


  const invoices = s.plan === 'free' ? [] : [1, 2, 3].map((i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i + 1, 1)
    return { id: `INV-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`, date: d.toISOString(), amount: P[s.plan], paid: true }
  })

  return (
    <>
      <PageHead title={t('dash.plan.title')} lead={t('dash.plan.lead')} actions={
        <Segmented value={annual ? 'y' : 'm'} label={t('dash.plan.billing')} onChange={(v) => setD({ annual: v === 'y' })} options={[{ value: 'm', label: t('dash.plan.monthly') }, { value: 'y', label: t('dash.plan.yearly') }]} />
      } />
      {annual && <p className="d-note" style={{ margin: 0 }}><Check size={14} />{t('dash.plan.yearlyNote')}</p>}
      {s.billingDaysLate >= 31 && <div className="d-banner info"><div className="body">{t('dash.late.freeText')}</div></div>}
      {pending && (
        <div className="d-banner calm" role="status"><div className="body">{t('dash.plan.pendingNote', { plan: t('dash.plan.name.' + pending.plan), date: dateShort(pending.at, s.uiLocale) })}
          <div className="acts"><button className="btn btn-secondary btn-sm" onClick={() => setD({ pendingPlan: undefined })}>{t('dash.plan.cancelChange')}</button></div></div></div>
      )}

      <section className="d-card pad d-stack" style={{ gap: 10 }} aria-labelledby="help-h">
        <h2 id="help-h" className="t-title">{t('dash.help.title')}</h2>
        <div className="d-helper">
          <label className="field"><span className="t-label">{t('dash.help.orders')}</span><input className="input" inputMode="numeric" value={hOrders} onChange={(e) => setHOrders(e.target.value.replace(/\D/g, ''))} /></label>
          <label className="field"><span className="t-label">{t('dash.help.staff')}</span><input className="input" inputMode="numeric" value={hStaff} onChange={(e) => setHStaff(e.target.value.replace(/\D/g, ''))} /></label>
        </div>
        <p role="status" style={{ margin: 0, fontWeight: pick ? 600 : 400 }} className={pick ? '' : 't-warm'}>{pick ? t('dash.help.result', { plan: t('dash.plan.name.' + pick.plan), bill: money(pick.total, c) }) : t('dash.help.none')}</p>
        <p className="t-helper" style={{ margin: 0 }}>{t('dash.help.note')}</p>
      </section>

      <div className="d-plans">
        {ORDER.map((p) => {
          const isCur = p === s.plan
          const fits = !!pick && pick.plan === p
          const up = ORDER.indexOf(p) > cur
          return (
            <section key={p} className={`d-plan ${isCur ? 'cur' : ''}`} aria-labelledby={'pl-' + p}>
              <div className="d-between"><h2 id={'pl-' + p} className="t-title">{t('dash.plan.name.' + p)}</h2>{isCur ? <span className="badge badge-info">{t('dash.plan.current')}</span> : fits ? <span className="badge badge-success">{t('dash.plan.fits')}</span> : null}</div>
              <div>
                <div className="d-price">{money(annual ? yearly(p) : P[p], c)}<small> {annual ? t('dash.plan.perYear') : t('dash.plan.perMonth')}</small></div>
                <div className="d-sub">{t('dash.plan.sub.' + p)}</div>
                <div style={{ marginTop: 6, fontWeight: 600 }}>{t('dash.plan.checkouts', { n: PLAN_LIMITS[p].toLocaleString('en-US') })}</div>
              </div>
              <ul>
                <li><Check size={14} aria-hidden /><span>{t('dash.plan.staff.' + p)}</span></li>
                <li><Check size={14} aria-hidden /><span>{t(p === 'pro' || p === 'growth' ? 'dash.plan.tpl.incl' : 'dash.plan.tpl.sold')}</span></li>
                {ADDS[p].map((k) => <li key={k}><Check size={14} aria-hidden /><span>{t(k)}</span></li>)}
              </ul>
              <div>
                {p === 'free' && <><p className="d-rule"><b style={{ fontWeight: 600 }}>{t('dash.plan.free.nofee')}</b></p>
                  <p className="d-rule">{t('dash.plan.free.pct')}</p>
                  <p className="d-rule">{t('dash.plan.free.eg', { amount: money(TH ? 10000 : 1000000, c), fee: money(TH ? 100 : 10000, c) })}</p>
                  <p className="d-rule">{t('dash.plan.free.over', { limit: PLAN_LIMITS.free })}</p></>}
                {(p === 'starter' || p === 'pro') && <><p className="d-rule">{t('dash.plan.rule.paid', { each, cap: money(P[p === 'starter' ? 'pro' : 'growth'], c) })}</p>
                  <p className="d-rule">{eg(p, p === 'starter' ? 180 : 700)}</p></>}
                {p === 'growth' && <p className="d-rule">{t('dash.plan.rule.growth', { limit: PLAN_LIMITS.growth.toLocaleString('en-US'), each: money(P.above, c).replace(/\.0+$/, '') })}</p>}
                {p !== 'free' && <p className="d-rule">{t('dash.plan.pct0')}</p>}
              </div>
              {isCur ? <button className="btn btn-secondary" disabled>{t('dash.plan.current')}</button>
                : <button className={`btn ${fits && up ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setDlg(p)}>{up ? t('dash.plan.upgrade') : t('dash.plan.downgrade')}</button>}
            </section>
          )
        })}
      </div>
      <p className="d-sub" style={{ margin: 0 }}>{t('dash.plan.never')} <WhatCountsLink /></p>
      <NeverHold />

      <div className="d-grid2" style={{ alignItems: 'start' }}>
        <div className="d-stack">
          <UsageCard compact />
          <section className="d-card pad d-stack" style={{ gap: 8 }}>
            <h2 className="t-title">{t('dash.plan.billTitle')}</h2>
            {s.plan === 'free' ? <p className="t-warm" style={{ margin: 0 }}>{t('dash.plan.freeBill')}</p> : (
              <>
                <dl className="d-kv" style={{ gridTemplateColumns: '1fr auto' }}>
                  <dt>{t('dash.plan.name.' + s.plan)}</dt><dd style={{ textAlign: 'right' }}>{money(bill.price, c)}</dd>
                  <dt>{t('dash.plan.extra')}</dt><dd style={{ textAlign: 'right' }}>{money(bill.overage, c)}</dd>
                  <dt style={{ color: 'var(--text)', fontWeight: 600 }}>{t('dash.plan.soFar')}</dt><dd style={{ textAlign: 'right', fontWeight: 700 }}>{money(bill.total, c)}</dd>
                </dl>
                {s.plan !== 'growth'
                  ? <p className="d-sub" style={{ margin: 0 }}>{t('dash.plan.capNote', { overage: money(P.overage, c), cap: money(P[capPlan], c) })}</p>
                  : <p className="d-sub" style={{ margin: 0 }}>{t('dash.plan.growthNote', { each: money(P.above, c).replace(/\.0+$/, '') })}</p>}
                <p className="d-sub" style={{ margin: 0 }}>{t('dash.plan.noBlock')}</p>
              </>
            )}
          </section>
        </div>

        <div className="d-stack">
          <section className="d-card pad d-stack" aria-labelledby="how-h">
            <h2 id="how-h" className="t-title">{t('dash.bill.how')}</h2>
            {TH ? (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.bill.th')}</p>
                <div className="d-between"><div><b style={{ fontWeight: 600 }}>{t('dash.bill.cardAuto')}</b><div className="d-sub">{t('dash.bill.cardAutoLine')}</div></div><Toggle checked={billMethod === 'auto'} onChange={(v) => { setD({ billMethod: v ? 'auto' : 'invoice' }); s.toast(t('dash.toast.saved')) }} label={t('dash.bill.cardAuto')} /></div>
              </>
            ) : (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.bill.id')}</p>
                <div className="d-between"><div><b style={{ fontWeight: 600 }}>{t('dash.bill.xendit')}</b><div className="d-sub">{t('dash.bill.xenditLine')}</div></div><Toggle checked={billMethod === 'auto'} onChange={(v) => { setD({ billMethod: v ? 'auto' : 'invoice' }); s.toast(t('dash.toast.saved')) }} label={t('dash.bill.xendit')} /></div>
                <p className="d-sub" style={{ margin: 0 }}>{t('dash.bill.qrisFallback')}</p>
              </>
            )}
            <p className="d-sub" style={{ margin: 0 }}>{t('dash.bill.annual')}</p>
            <p className="d-sub" style={{ margin: 0 }}>{t('dash.bill.next', { date: dateShort(nextBilling, s.uiLocale) })}</p>
          </section>

          <section className="d-card" aria-labelledby="inv-h">
            <div className="hd"><h2 id="inv-h" className="t-title">{t('dash.inv.title')}</h2></div>
            {s.plan === 'free' ? <p className="t-warm" style={{ padding: '12px 20px 20px', margin: 0 }}>{t('dash.inv.none')}</p> : (
              <ul className="d-list" style={{ marginTop: 8 }}>
                {s.billingDaysLate > 0 && (
                  <li><div className="d-row" style={{ gridTemplateColumns: 'minmax(0,1fr) auto auto', cursor: 'default' }}>
                    <span><b style={{ fontWeight: 600 }}>{t('dash.inv.current')}</b><span className="d-sub" style={{ display: 'block' }}>{t('dash.inv.overdue', { n: s.billingDaysLate })}</span></span>
                    <b>{money(bill.total || P[s.plan], c)}</b>
                    <button className="btn btn-primary btn-sm" onClick={() => { s.setBillingDaysLate(0); s.toast(t('dash.late.paidToast')) }}>{t('dash.inv.pay', { pay: TH ? 'PromptPay' : 'QRIS' })}</button>
                  </div></li>
                )}
                {invoices.map((v) => (
                  <li key={v.id}><div className="d-row" style={{ gridTemplateColumns: 'minmax(0,1fr) auto auto', cursor: 'default' }}>
                    <span><b style={{ fontWeight: 600 }}>{v.id}</b><span className="d-sub" style={{ display: 'block' }}>{dateShort(v.date, s.uiLocale)}</span></span>
                    <span>{money(v.amount, c)} <span className="badge badge-success" style={{ marginLeft: 4 }}><Check size={12} strokeWidth={3} />{t('dash.st.paid')}</span></span>
                    <button className="btn btn-text btn-sm" onClick={() => s.toast(t('dash.demo.noFile'))}>{t('dash.inv.view')}</button>
                  </div></li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <section className="demo-box d-stack" style={{ gap: 12 }} aria-labelledby="demo-h">
        <div><h2 id="demo-h" className="t-title">{t('dash.demo.title')}</h2><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.demo.lead')}</p></div>
        <div className="d-stack" style={{ gap: 6 }}>
          <span className="t-label">{t('dash.demo.late')}</span>
          <div className="d-tabs" role="group" aria-label={t('dash.demo.late')}>
            {[0, 5, 20, 35].map((n) => (
              <button key={n} className="d-chip" aria-pressed={s.billingDaysLate === n} onClick={() => s.setBillingDaysLate(n)}>{n === 0 ? t('dash.demo.paid') : t('dash.demo.days', { n })}</button>
            ))}
          </div>
        </div>
        <div className="row d-wrap">
          <button className="btn btn-secondary btn-sm" onClick={demoAdd}>{t('dash.demo.add12')}</button>
          <span className="d-sub">{t('dash.usage.of', { used, limit: PLAN_LIMITS[s.plan] })}</span>
        </div>
      </section>

      {dlg && (
        <Modal
          title={ORDER.indexOf(dlg) > cur ? t('dash.plan.upTitle', { plan: t('dash.plan.name.' + dlg) }) : t('dash.plan.downTitle', { plan: t('dash.plan.name.' + dlg) })}
          onClose={() => setDlg(null)}
          footer={<><button className="btn btn-text" onClick={() => setDlg(null)}>{t('core.cancel')}</button><button className="btn btn-primary" onClick={() => confirm(dlg)}>{ORDER.indexOf(dlg) > cur ? t('dash.plan.confirmUp') : t('dash.plan.confirmDown')}</button></>}
        >
          <div className="d-stack" style={{ gap: 10 }}>
            {ORDER.indexOf(dlg) > cur ? (
              <>
                <p style={{ margin: 0 }}>{t('dash.plan.upLine', { amount: money(annual ? yearly(dlg) - P[s.plan] : prorated(dlg), c), days: left })}</p>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.plan.thenLine', { price: money(annual ? yearly(dlg) : P[dlg], c), per: annual ? t('dash.plan.perYear') : t('dash.plan.perMonth') })}</p>
                <b style={{ fontWeight: 600 }}>{t('dash.plan.youGet')}</b>
                <ul style={{ margin: 0, paddingLeft: 20 }}>{ORDER.slice(cur + 1, ORDER.indexOf(dlg) + 1).flatMap((p) => ADDS[p].slice(p === 'free' ? 0 : 1)).map((k) => <li key={k}>{t(k)}</li>)}</ul>
              </>
            ) : (
              <>
                <p style={{ margin: 0 }}>{t('dash.plan.downLine', { plan: t('dash.plan.name.' + s.plan), date: dateShort(nextBilling, s.uiLocale) })}</p>
                <b style={{ fontWeight: 600 }}>{t('dash.plan.youLose')}</b>
                <ul style={{ margin: 0, paddingLeft: 20 }}>{ORDER.slice(ORDER.indexOf(dlg) + 1, cur + 1).flatMap((p) => ADDS[p].slice(1)).map((k) => <li key={k}>{t(k)}</li>)}</ul>
              </>
            )}
            <p className="t-helper" style={{ margin: 0 }}>{t('dash.plan.demoCharge')}</p>
          </div>
        </Modal>
      )}
    </>
  )
}
