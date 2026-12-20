// Settings > Payments (PRD 7.5, 7.7; flows G). Gateway connect is a demo: no real keys, no real calls.
import { useEffect, useState } from 'react'
import { Banknote, Building2, CheckCircle2, ChevronRight, CreditCard, QrCode, Landmark } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Field, Modal, Toggle } from '../ui/kit'
import { money } from '../lib/format'
import { Switch } from './lib'

type GW = { id: string; name: string; f1: [string, string]; f2: [string, string] }
const GATEWAYS: Record<'TH' | 'ID', GW[]> = {
  TH: [
    { id: 'omise', name: 'Omise', f1: ['dash.pay.k.public', 'pkey_test_…'], f2: ['dash.pay.k.secret', 'skey_test_…'] },
    { id: 'stripe', name: 'Stripe Thailand', f1: ['dash.pay.k.public', 'pk_test_…'], f2: ['dash.pay.k.secret', 'sk_test_…'] },
    { id: 'paysolutions', name: 'Pay Solutions', f1: ['dash.pay.k.merchant', 'Merchant ID …'], f2: ['dash.pay.k.secret', 'API key …'] },
  ],
  ID: [
    { id: 'midtrans', name: 'Midtrans', f1: ['dash.pay.k.client', 'SB-Mid-client-…'], f2: ['dash.pay.k.server', 'SB-Mid-server-…'] },
    { id: 'doku', name: 'DOKU', f1: ['dash.pay.k.clientId', 'MCH-…'], f2: ['dash.pay.k.secret', 'SK-…'] },
  ],
}
const BANKS: Record<'TH' | 'ID', string[]> = {
  TH: ['Kasikorn', 'SCB', 'Bangkok Bank', 'Krungthai', 'Krungsri', 'TTB'],
  ID: ['BCA', 'Mandiri', 'BNI', 'BRI', 'CIMB Niaga'],
}

function ConnectDialog({ gw, onClose }: { gw: GW; onClose: () => void }) {
  const t = useT()
  const app = useApp()
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [state, setState] = useState<'idle' | 'checking' | 'ok'>('idle')
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (state !== 'checking') return
    const x = setTimeout(() => setStage(1), 700)
    const y = setTimeout(() => { setStage(2); setState('ok') }, 1500)
    return () => { clearTimeout(x); clearTimeout(y) }
  }, [state])

  function finish() {
    app.setPayments((p) => {
      p.gateway = gw.id
      p.qr = true
      if (app.country === 'TH') p.card = true
      else p.va = true
    })
    app.toast(t('dash.pay.connectedToast', { name: gw.name }))
    onClose()
  }
  const steps = [t('dash.pay.s1', { name: gw.name }), t('dash.pay.s2'), t('dash.pay.s3')]
  return (
    <Modal
      title={t('dash.pay.connectTitle', { name: gw.name })}
      onClose={onClose}
      footer={state === 'ok'
        ? <button className="btn btn-primary" onClick={finish}>{t('dash.pay.turnOn')}</button>
        : <><button className="btn btn-text" onClick={onClose}>{t('core.cancel')}</button><button className="btn btn-primary" disabled={!a.trim() || !b.trim() || state === 'checking'} onClick={() => { setStage(0); setState('checking') }}>{t('dash.pay.test')}</button></>}
    >
      <div className="d-stack">
        <ol className="d-steps">{steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
        <div className="d-banner calm" style={{ padding: '8px 12px' }}><div className="body" style={{ fontSize: 13 }}>{t('dash.pay.demoKeys')}</div></div>
        <Field label={t(gw.f1[0])}><input className="input" value={a} onChange={(e) => setA(e.target.value)} placeholder={gw.f1[1]} autoComplete="off" spellCheck={false} /></Field>
        <Field label={t(gw.f2[0])}><input className="input" type="password" value={b} onChange={(e) => setB(e.target.value)} placeholder={gw.f2[1]} autoComplete="off" /></Field>
        {!a && !b && <button className="d-link" onClick={() => { setA(gw.f1[1].replace('…', 'demo')); setB('demo-secret') }}>{t('dash.pay.fill')}</button>}
        {state === 'checking' && <div className="row" role="status"><span className="d-spin" />{stage === 0 ? t('dash.pay.checkingKeys') : t('dash.pay.checkingHook')}</div>}
        {state === 'ok' && (
          <div className="d-stack" style={{ gap: 6 }} role="status">
            <div className="row" style={{ color: 'var(--success)', fontWeight: 600 }}><CheckCircle2 size={18} />{t('dash.pay.connected')}</div>
            <div className="row" style={{ color: 'var(--success)' }}><CheckCircle2 size={18} />{t('dash.pay.webhook')}</div>
            <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.test1', { amount: money(app.country === 'TH' ? 1 : 1000, app.country) })}</p>
          </div>
        )}
      </div>
    </Modal>
  )
}

export function SetPayments() {
  const t = useT()
  const s = useApp()
  const c = s.country
  const TH = c === 'TH'
  const p = s.payments
  const [dlg, setDlg] = useState<GW | null>(null)
  const [bankOpen, setBankOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [bank, setBank] = useState(p.bank ?? { bank: BANKS[c][0], accountName: '', accountNumber: '' })
  const [bankErr, setBankErr] = useState(false)
  const connected = GATEWAYS[c].find((g) => g.id === p.gateway)
  const qrName = TH ? 'PromptPay QR' : 'QRIS'

  const saveBank = () => {
    if (!bank.accountName.trim() || !bank.accountNumber.trim()) return setBankErr(true)
    setBankErr(false)
    s.setPayments((x) => { x.bank = { ...bank, accountName: bank.accountName.trim(), accountNumber: bank.accountNumber.trim() }; x.transfer = true })
    setBankOpen(false)
    s.toast(t('dash.toast.saved'))
  }

  return (
    <>
      <div>
        <h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.pay.title')}</h2>
        <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.pay.lead')}</p>
      </div>

      <section className="d-stack" aria-labelledby="gw-h" style={{ gap: 10 }}>
        <h3 id="gw-h" className="t-title">{t('dash.pay.gwTitle')}</h3>
        {GATEWAYS[c].map((g) => {
          const on = p.gateway === g.id
          return (
            <div className="d-gw" key={g.id}>
              <span className="logo" aria-hidden>{g.name[0]}</span>
              <div style={{ flex: 1, minWidth: 180 }}>
                <b style={{ fontWeight: 600 }}>{g.name}</b>
                <div className="d-sub">{t('dash.pay.gw.' + g.id)}</div>
              </div>
              <span className={`badge ${on ? 'badge-success' : 'badge-neutral'}`}>{on ? t('dash.pay.on') : t('dash.pay.notSetUp')}</span>
              {on ? (
                <button className="btn btn-text btn-sm" onClick={() => { s.setPayments((x) => { x.gateway = undefined; x.qr = false; x.card = false; x.va = false }); s.toast(t('dash.pay.disconnected')) }}>{t('dash.pay.disconnect')}</button>
              ) : (
                <button className={`btn btn-sm ${connected || g !== GATEWAYS[c][0] ? 'btn-secondary' : 'btn-primary'}`} onClick={() => setDlg(g)}>{connected ? t('dash.pay.switch') : t('dash.pay.connect')}</button>
              )}
            </div>
          )
        })}
        <div>
          <button type="button" className="d-fold" aria-expanded={guideOpen} aria-controls="pay-guide" onClick={() => setGuideOpen((v) => !v)}>
            <ChevronRight size={18} aria-hidden />{t('dash.pay.noAccount')}
          </button>
          {guideOpen && (
            <div id="pay-guide" className="d-foldbody d-stack" style={{ gap: 8 }}>
              <p className="t-warm" style={{ margin: 0 }}>{t('dash.pay.guideLead')}</p>
              <ol className="d-steps">
                <li>{t('dash.pay.g1')}</li>
                <li>{t('dash.pay.g2')}</li>
                <li>{t('dash.pay.g3')}</li>
              </ol>
              <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.guideNote')}</p>
            </div>
          )}
        </div>
      </section>

      <section className="d-card" aria-labelledby="pm-h">
        <div className="hd"><h3 id="pm-h" className="t-title">{t('dash.pay.methods')}</h3></div>
        <div style={{ marginTop: 8 }}>
          <div className="d-method">
            <span className="ic"><QrCode size={18} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontWeight: 600 }}>{qrName}</b> <span className="badge badge-info" style={{ marginLeft: 4 }}>{t('dash.pay.auto')}</span>
              <div className="d-sub">{t('dash.pay.qrLine')}</div>
              {!connected && <div className="d-sub">{t('dash.pay.needGw')}</div>}
            </div>
            <Switch on={p.qr} disabled={!connected} label={qrName} onChange={(v) => s.setPayments((x) => { x.qr = v })} />
          </div>
          <div className="d-method">
            <span className="ic">{TH ? <CreditCard size={18} /> : <Building2 size={18} />}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontWeight: 600 }}>{TH ? t('dash.pm.card') : t('dash.pm.va')}</b> <span className="badge badge-info" style={{ marginLeft: 4 }}>{t('dash.pay.auto')}</span>
              <div className="d-sub">{TH ? t('dash.pay.cardLine') : t('dash.pay.vaLine')}</div>
              {!connected && <div className="d-sub">{t('dash.pay.needGw')}</div>}
            </div>
            <Switch on={TH ? p.card : p.va} disabled={!connected} label={TH ? t('dash.pm.card') : t('dash.pm.va')} onChange={(v) => s.setPayments((x) => { if (TH) x.card = v; else x.va = v })} />
          </div>
          <div className="d-method" style={{ flexWrap: 'wrap' }}>
            <span className="ic"><Landmark size={18} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontWeight: 600 }}>{t('dash.pm.transfer')}</b> <span className="badge badge-neutral" style={{ marginLeft: 4 }}>{t('dash.pay.tagSlip')}</span>
              <div className="d-sub">{t('dash.pay.trLine')}</div>
              {p.transfer && p.bank && !bankOpen && <div className="d-sub" style={{ color: 'var(--text)' }}>{p.bank.bank} · {p.bank.accountNumber} · {p.bank.accountName} <button className="d-link" onClick={() => { setBank(p.bank!); setBankOpen(true) }}>{t('core.edit')}</button></div>}
            </div>
            <Switch on={p.transfer} label={t('dash.pm.transfer')} onChange={(v) => {
              if (!v) return s.setPayments((x) => { x.transfer = false })
              if (p.bank) s.setPayments((x) => { x.transfer = true }); else setBankOpen(true)
            }} />
            {bankOpen && (
              <div className="d-stack" style={{ width: '100%', marginLeft: 48, paddingRight: 48, gap: 12, flexBasis: '100%' }}>
                <Field label={t('dash.pay.bank')}>
                  <select className="select" value={bank.bank} onChange={(e) => setBank({ ...bank, bank: e.target.value })}>{BANKS[c].map((b) => <option key={b}>{b}</option>)}</select>
                </Field>
                <Field label={t('dash.pay.holder')}><input className={`input ${bankErr && !bank.accountName.trim() ? 'error' : ''}`} value={bank.accountName} onChange={(e) => setBank({ ...bank, accountName: e.target.value })} /></Field>
                <Field label={t('dash.pay.number')}><input className={`input ${bankErr && !bank.accountNumber.trim() ? 'error' : ''}`} inputMode="numeric" value={bank.accountNumber} onChange={(e) => setBank({ ...bank, accountNumber: e.target.value.replace(/[^0-9-]/g, '') })} /></Field>
                {bankErr && <span className="err">{t('dash.pay.bankErr')}</span>}
                <div className="row"><button className="btn btn-primary btn-sm" onClick={saveBank}>{t('core.save')}</button><button className="btn btn-text btn-sm" onClick={() => { setBankOpen(false); setBankErr(false) }}>{t('core.cancel')}</button></div>
                <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.labelled')}</p>
              </div>
            )}
          </div>
          <div className="d-method" style={{ flexWrap: 'wrap' }}>
            <span className="ic"><Banknote size={18} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontWeight: 600 }}>{t('dash.pm.cod')}</b> <span className="badge badge-neutral" style={{ marginLeft: 4 }}>{t('dash.pay.tagCod')}</span>
              <div className="d-sub">{t('dash.pay.codLine', { app: TH ? 'LINE' : 'WhatsApp' })}</div>
            </div>
            <Switch on={p.cod} label={t('dash.pm.cod')} onChange={(v) => s.setPayments((x) => { x.cod = v; if (!v) x.codFee = undefined })} />
            {p.cod && (
              <div className="d-stack" style={{ flexBasis: '100%', paddingLeft: 48, gap: 8 }}>
                <div className="d-between" style={{ justifyContent: 'flex-start', gap: 12 }}>
                  <Toggle checked={p.codFee != null} onChange={(v) => s.setPayments((x) => { x.codFee = v ? (TH ? 20 : 5000) : undefined })} label={t('dash.pay.codFee')} />
                  <span className="t-label">{t('dash.pay.codFee')}</span>
                  {p.codFee != null && <input className="input" style={{ width: 110 }} inputMode="numeric" aria-label={t('dash.pay.codFee')} value={String(p.codFee)} onChange={(e) => { const v = Number(e.target.value.replace(/\D/g, '')); s.setPayments((x) => { x.codFee = v }) }} />}
                </div>
                <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.codNote')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
      {dlg && <ConnectDialog gw={dlg} onClose={() => setDlg(null)} />}
    </>
  )
}
