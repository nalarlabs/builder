// Dashboard home (PRD 6.2 AC-ONB-6, 10.1 AC-PLAN-1/3): checklist, usage, orders needing action, live link.
import { useState } from 'react'
import { Check, ChevronRight, Copy, ExternalLink, Share2, X, Inbox, Clock } from 'lucide-react'
import { useApp, useCheckoutsUsed } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { dateShort, money } from '../lib/format'
import { monthBill } from '../lib/orders'
import { PLAN_LIMITS, PLAN_PRICES } from '../data/sample'
import { useD } from './dstore'
import { Empty, PageHead, StatusBadge, copyText, needsAction, nextMonthStart, storeHost, useAnyPayment, useChatApp } from './lib'

export function UsageCard({ compact }: { compact?: boolean }) {
  const t = useT()
  const s = useApp()
  const used = useCheckoutsUsed()
  const dismissed = useD((d) => d.dismissed)
  const dismiss = useD((d) => d.dismiss)
  const limit = PLAN_LIMITS[s.plan]
  const pct = Math.min(100, Math.round((used / limit) * 100))
  const bill = monthBill(s.plan, used, s.country)
  const P = PLAN_PRICES[s.country]
  const nextPlan = s.plan === 'starter' ? 'pro' : s.plan === 'pro' ? 'growth' : 'growth'
  const cap = money(P[nextPlan], s.country)
  const level = used >= limit ? 100 : used >= limit * 0.8 ? 80 : 0
  const nkey = `${level}:${s.plan}:${used}`
  const showNotice = level > 0 && !dismissed.includes(nkey)
  const extra = Math.max(0, used - limit)
  const resets = dateShort(nextMonthStart().toISOString(), s.uiLocale)
  const amber = pct >= 80

  const noticeText =
    s.plan === 'free'
      ? level === 100 ? t('dash.usage.free100', { used, limit }) : t('dash.usage.free80', { used, limit })
      : s.plan === 'growth'
        ? t('dash.usage.growth', { used, limit, price: money(P.above, s.country).replace(/\.0+$/, '') })
        : t('dash.usage.notice', { used, limit, over: money(P.overage, s.country), cap: money(P[s.plan === 'starter' ? 'pro' : 'growth'], s.country) })

  return (
    <section className="d-card pad d-stack" aria-labelledby="usage-h" style={{ gap: 12 }}>
      <div className="d-between">
        <h2 id="usage-h" className="t-title">{t('dash.usage.title')}</h2>
        <span className="badge badge-neutral">{t('dash.plan.name.' + s.plan)}</span>
      </div>
      <div>
        <div className="d-big">{t('dash.usage.of', { used, limit })}</div>
        <div className="d-sub">{t('dash.usage.resets', { date: resets })}</div>
      </div>
      <div className={`d-meter ${amber ? 'amber' : ''}`} role="progressbar" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} aria-label={t('dash.usage.title')}><i style={{ width: pct + '%' }} /></div>
      {extra > 0 && s.plan !== 'free' && (
        <div className="d-sub">{t('dash.usage.extra', { n: extra, amount: money(bill.overage, s.country), cap })}</div>
      )}
      <hr className="d-divider" />
      <div className="d-between">
        <span className="d-sub">{t('dash.usage.billSoFar')}</span>
        <b>{money(bill.total, s.country)}</b>
      </div>
      {showNotice && (
        <div className="d-banner" role="status" style={{ padding: '10px 12px' }}>
          <Clock size={16} />
          <div className="body" style={{ fontSize: 13 }}>
            {noticeText}
            <div className="acts">
              {s.plan !== 'growth' && <button className="btn btn-secondary btn-sm" onClick={() => navigate('/dashboard/plan')}>{t(s.plan === 'free' ? 'dash.usage.keepMatching' : 'dash.usage.seePlans')}</button>}
            </div>
          </div>
          <button className="btn btn-text btn-icon btn-sm" aria-label={t('core.close')} onClick={() => dismiss(nkey)} style={{ width: 28, minHeight: 28 }}><X size={14} /></button>
        </div>
      )}
      {!compact && <button className="d-link" onClick={() => navigate('/dashboard/orders')}>{t('dash.usage.statement')}</button>}
    </section>
  )
}

export function DashHome() {
  const t = useT()
  const s = useApp()
  const chatApp = useChatApp()
  const anyPay = useAnyPayment()
  const startedAt = useD((d) => d.onboardingStartedAt)
  const [shareOpen, setShareOpen] = useState(false)
  const hero = s.draft.sections.find((x) => x.type === 'hero')
  const header = s.draft.sections.find((x) => x.type === 'header')
  const heroOrig = hero && hero.props.image && /^hero-/.test(hero.props.image)
  const own = s.products.filter((p) => !p.sample).length
  const real = s.orders.filter((o) => !o.test)
  const pending = real.filter(needsAction)
  const link = `https://${storeHost(s.draft.name)}`

  const items: { key: string; done: boolean; run: () => void }[] = [
    { key: 'logo', done: !!header?.props.logo, run: () => { header && s.select({ sectionId: header.id }); navigate('/editor') } },
    { key: 'hero', done: !!hero && !heroOrig, run: () => { hero && s.select({ sectionId: hero.id }); navigate('/editor') } },
    { key: 'products', done: own >= 3, run: () => navigate('/dashboard/products/new') },
    { key: 'chat', done: !!s.chatHandle, run: () => navigate('/dashboard/settings/store') },
    { key: 'pay', done: anyPay, run: () => navigate('/dashboard/settings/payments') },
    { key: 'delivery', done: s.delivery.set, run: () => navigate('/dashboard/settings/delivery') },
    { key: 'publish', done: !!s.live, run: () => navigate('/editor?publish=1') },
  ]
  const done = items.filter((i) => i.done).length
  const next = items.find((i) => !i.done)

  let minutes: number | undefined
  if (s.live && startedAt && s.versions.length) {
    const first = s.versions[s.versions.length - 1].at
    minutes = Math.max(1, Math.round((new Date(first).getTime() - new Date(startedAt).getTime()) / 60000))
    if (minutes > 600) minutes = undefined
  }

  return (
    <>
      <PageHead title={t('dash.home.title')} lead={t('dash.home.lead', { name: s.draft.name })} />

      {pending.length > 0 && (
        <button className="d-banner" style={{ cursor: 'pointer', textAlign: 'left', width: '100%', font: 'inherit' }} onClick={() => navigate('/dashboard/orders?f=action')}>
          <Inbox size={18} />
          <div className="body"><b>{t('dash.home.needs', { n: pending.length })}</b> {t('dash.home.needsLine')}</div>
          <ChevronRight size={18} />
        </button>
      )}

      <div className="d-grid2" style={{ alignItems: 'start' }}>
        <div className="d-stack">
          <section className="d-card pad" aria-labelledby="chk-h">
            <div className="d-between">
              <h2 id="chk-h" className="t-title">{t('dash.check.title')}</h2>
              <span className="d-sub">{done}/{items.length}</span>
            </div>
            <div className="d-progress" style={{ margin: '10px 0 6px' }}><i style={{ width: `${(done / items.length) * 100}%` }} /></div>
            <ul className="d-check">
              {items.map((i) => (
                <li key={i.key}>
                  <button className={i.done ? 'done' : ''} onClick={i.run}>
                    <span className="d-tick" aria-hidden>{i.done && <Check size={13} strokeWidth={3} />}</span>
                    <span className="lbl">{t('dash.check.' + i.key, { app: chatApp })}</span>
                    <ChevronRight className="go" size={16} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            {next && <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={next.run}>{t('dash.check.next')}</button>}
            {!next && <p className="d-sub" style={{ margin: '12px 0 0' }}>{t('dash.check.all')}</p>}
          </section>

          <section className="d-card" aria-labelledby="ro-h">
            <div className="hd"><h2 id="ro-h" className="t-title">{t('dash.home.recent')}</h2><button className="d-link" onClick={() => navigate('/dashboard/orders')}>{t('dash.home.all')}</button></div>
            {real.length === 0 ? (
              <Empty icon={<Inbox size={28} />} title={t('dash.orders.emptyTitle')} line={t('dash.orders.emptyLine')}>
                <a className="btn btn-secondary" href="#/shop">{t('dash.orders.openStore')}</a>
              </Empty>
            ) : (
              <ul className="d-list" style={{ marginTop: 8 }}>
                {real.slice(0, 5).map((o) => (
                  <li key={o.id}>
                    <button className="d-row" style={{ gridTemplateColumns: 'minmax(0,1fr) auto auto' }} onClick={() => navigate('/dashboard/orders/' + o.id)}>
                      <span className="ellipsis"><b>#{o.number}</b> · {o.buyer.name}</span>
                      <span className="hide-sm">{money(o.total, s.country)}</span>
                      <StatusBadge status={o.status} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="d-stack">
          <UsageCard />

          <section className="d-card pad d-stack" style={{ gap: 12 }} aria-labelledby="link-h">
            <div className="d-between"><h2 id="link-h" className="t-title">{t('dash.link.title')}</h2><span className={`badge ${s.live ? 'badge-success' : 'badge-neutral'}`}><span className="dot" />{s.live ? t('dash.badge.live') : t('dash.badge.draft')}</span></div>
            {s.live ? (
              <>
                <div className="d-code ellipsis" style={{ display: 'block' }}>{link}</div>
                <div className="row d-wrap">
                  <button className="btn btn-secondary btn-sm" onClick={() => { copyText(link); s.toast(t('dash.toast.copied')) }}><Copy size={14} />{t('dash.copy')}</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setShareOpen((v) => !v)} aria-expanded={shareOpen}><Share2 size={14} />{t('dash.share')}</button>
                  <a className="btn btn-secondary btn-sm" href="#/shop" target="_blank" rel="noreferrer"><ExternalLink size={14} />{t('dash.viewStore')}</a>
                </div>
                {shareOpen && (
                  <div className="row d-wrap" role="group" aria-label={t('dash.share')}>
                    <button className="btn btn-ghost btn-sm" onClick={() => s.toast(t('dash.share.demo', { app: chatApp }))}>{chatApp}</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => s.toast(t('dash.share.demo', { app: 'Instagram' }))}>Instagram</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => s.toast(t('dash.share.demo', { app: 'Facebook' }))}>Facebook</button>
                  </div>
                )}
                {minutes != null && <p className="d-sub" style={{ margin: 0 }}>{t('dash.link.minutes', { n: minutes })}</p>}
              </>
            ) : (
              <>
                <p className="t-warm" style={{ margin: 0 }}>{t('dash.link.notYet')}</p>
                <div className="d-code ellipsis" style={{ display: 'block', opacity: 0.6 }}>{link}</div>
                <button className="btn btn-secondary" onClick={() => navigate('/editor?publish=1')}>{t('core.publish')}</button>
              </>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
