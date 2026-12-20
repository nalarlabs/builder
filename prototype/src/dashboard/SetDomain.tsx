// Settings > Domain (PRD 6.7, AC-DOM-1..3). Free: subdomain plus a short plan comparison, never a blocking screen.
import { useEffect, useState } from 'react'
import { Check, Globe } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { PLAN_PRICES } from '../data/sample'
import { Field } from '../ui/kit'
import { useD } from './dstore'
import { Copyable, storeHost } from './lib'

export function SetDomain() {
  const t = useT()
  const s = useApp()
  const plan = s.plan
  const dom = useD((d) => d.domain)
  const setD = useD((d) => d.set)
  const [input, setInput] = useState(dom.name)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const host = storeHost(s.draft.name)

  // Demo timers: the checks run on their own, and "Check now" speeds them up.
  useEffect(() => {
    if (dom.status === 'waiting') { const x = setTimeout(() => setD({ domain: { ...dom, status: 'securing' } }), 7000); return () => clearTimeout(x) }
    if (dom.status === 'securing') { const x = setTimeout(() => setD({ domain: { ...dom, status: 'connected' } }), 6000); return () => clearTimeout(x) }
  }, [dom.status])

  function connect() {
    const v = input.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '')
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(v)) return setErr(t('dash.dom.err'))
    setErr('')
    setD({ domain: { name: v, status: 'waiting' } })
  }
  function checkNow() {
    setBusy(true)
    setTimeout(() => { setBusy(false); setD({ domain: { ...dom, status: dom.status === 'waiting' ? 'securing' : 'connected' } }) }, 1000)
  }

  const P = PLAN_PRICES[s.country]
  const isFree = plan === 'free'
  const root = dom.name.replace(/^www\./, '')
  const status = dom.status

  return (
    <>
      <div>
        <h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.dom.title')}</h2>
        <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.dom.lead')}</p>
      </div>

      <section className="d-card pad d-stack" style={{ gap: 10 }}>
        <h3 className="t-title">{t('dash.dom.free')}</h3>
        <div className="row d-wrap"><span className="d-code">{host}</span><Copyable value={`https://${host}`} /></div>
        <p className="d-sub" style={{ margin: 0 }}>{status === 'connected' && !isFree ? t('dash.dom.redirect') : t('dash.dom.freeLine')}</p>
      </section>

      {isFree ? (
        <section className="d-card pad d-stack" aria-labelledby="dm-cmp">
          <div className="row"><Globe size={18} className="d-muted" /><h3 id="dm-cmp" className="t-title">{t('dash.dom.ownTitle')}</h3><span className="badge badge-info">{t('dash.plan.name.starter')}</span></div>
          <p className="t-warm" style={{ margin: 0 }}>{t('dash.dom.ownLine')}</p>
          <div className="d-grid2" style={{ gap: 12 }}>
            <div className="d-stack" style={{ gap: 6, padding: 14, border: '1px solid var(--color-border)', borderRadius: 'var(--r)' }}>
              <b>{t('dash.plan.name.free')} · {money(0, s.country)}</b>
              <span className="d-sub">{t('dash.dom.cmpFree1', { host: 'proseller.shop' })}</span>
              <span className="d-sub">{t('dash.dom.cmpFree2')}</span>
            </div>
            <div className="d-stack" style={{ gap: 6, padding: 14, border: '1px solid var(--color-primary)', borderRadius: 'var(--r)', background: '#fbfdff' }}>
              <b>{t('dash.plan.name.starter')} · {money(P.starter, s.country)}</b>
              <span className="d-sub row"><Check size={14} color="var(--success)" />{t('dash.dom.cmpSt1')}</span>
              <span className="d-sub row"><Check size={14} color="var(--success)" />{t('dash.dom.cmpSt2')}</span>
              <span className="d-sub row"><Check size={14} color="var(--success)" />{t('dash.dom.cmpSt3')}</span>
            </div>
          </div>
          <div><button className="btn btn-primary" onClick={() => navigate('/dashboard/plan')}>{t('dash.dom.seePlans')}</button></div>
        </section>
      ) : (
        <section className="d-card pad d-stack" aria-labelledby="dm-own">
          <h3 id="dm-own" className="t-title">{t('dash.dom.ownTitle')}</h3>
          {status === 'none' ? (
            <>
              <Field label={t('dash.dom.enter')} error={err} help={t('dash.dom.enterHelp')}>
                <input className={`input ${err ? 'error' : ''}`} value={input} onChange={(e) => setInput(e.target.value)} placeholder="www.myshop.com" style={{ maxWidth: 360 }} onKeyDown={(e) => e.key === 'Enter' && connect()} />
              </Field>
              <div><button className="btn btn-primary" onClick={connect}>{t('dash.dom.connect')}</button></div>
            </>
          ) : (
            <>
              <div className="d-between d-wrap">
                <b>{dom.name}</b>
                <span className={`badge ${status === 'connected' ? 'badge-success' : 'badge-warning'}`}>
                  {status === 'connected' ? <Check size={12} strokeWidth={3} /> : <span className="d-spin" style={{ width: 10, height: 10, borderWidth: 1.5 }} />}
                  {t('dash.dom.st.' + status)}
                </span>
              </div>
              {status !== 'connected' && (
                <>
                  <p className="t-warm" style={{ margin: 0 }}>{status === 'waiting' ? t('dash.dom.waitLine') : t('dash.dom.secLine')}</p>
                  <div role="table" aria-label={t('dash.dom.records')}>
                    {[
                      { type: 'CNAME', name: 'www', value: 'stores.proseller.shop' },
                      { type: 'A', name: '@', value: '203.0.113.10' },
                    ].map((r) => (
                      <div className="d-dns" role="row" key={r.type}>
                        <b>{r.type}</b><span className="d-code">{r.name === '@' ? root : `${r.name}.${root}`}</span><span className="d-code">{r.value}</span><Copyable value={r.value} />
                      </div>
                    ))}
                  </div>
                  <ol className="d-steps">
                    <li>{t('dash.dom.h1')}</li><li>{t('dash.dom.h2')}</li><li>{t('dash.dom.h3')}</li>
                  </ol>
                  <p className="t-helper" style={{ margin: 0 }}>{t('dash.dom.demoNote')}</p>
                  <div className="row"><button className="btn btn-secondary" disabled={busy} onClick={checkNow}>{busy ? <><span className="d-spin" />{t('dash.dom.checking')}</> : t('dash.dom.checkNow')}</button></div>
                </>
              )}
              {status === 'connected' && <p className="t-warm" style={{ margin: 0 }}>{t('dash.dom.doneLine', { domain: dom.name })}</p>}
              <div><button className="d-link" style={{ color: 'var(--danger)' }} onClick={() => { setD({ domain: { name: '', status: 'none' } }); setInput('') }}>{t('dash.dom.remove')}</button></div>
            </>
          )}
        </section>
      )}
    </>
  )
}
