// Settings > Payments (PRD 7.5, 7.7; flows G). Gateway connect is a demo: no real keys, no real calls.
import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Banknote, Building2, CheckCircle2, ChevronRight, CreditCard, QrCode, Landmark, Wallet } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Field, Modal, Toggle } from '../ui/kit'
import { money } from '../lib/format'
import { NeverHold, Switch } from './lib'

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
  TH: ['กสิกรไทย', 'ไทยพาณิชย์', 'กรุงเทพ', 'กรุงไทย', 'กรุงศรีอยุธยา', 'ทีทีบี'],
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

const sampleQris = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" fill="#fff"/>' +
  [0, 1, 2].map((i) => `<rect x="${[16, 164, 16][i]}" y="${[16, 16, 164][i]}" width="60" height="60" fill="none" stroke="#111" stroke-width="10"/><rect x="${[34, 182, 34][i]}" y="${[34, 34, 182][i]}" width="24" height="24" fill="#111"/>`).join('') +
  Array.from({ length: 70 }, (_, i) => `<rect x="${90 + (i * 37) % 130}" y="${90 + (i * 53) % 130}" width="12" height="12" fill="#111"/>`).join('') +
  '<text x="120" y="232" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#111">QRIS DEMO</text></svg>')

const norm = (x: string) => x.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function Direct({ c }: { c: 'TH' | 'ID' }) {
  const t = useT()
  const s = useApp()
  const p = s.payments
  const TH = c === 'TH'
  const [open, setOpen] = useState(!p.direct)
  const [pp, setPp] = useState(p.promptpay ?? '')
  const [img, setImg] = useState(p.qrisImage ?? '')
  const [name, setName] = useState(p.accountName ?? '')
  const [bankOn, setBankOn] = useState(!!p.bank)
  const [bank, setBank] = useState(p.bank ?? { bank: BANKS[c][0], accountName: '', accountNumber: '' })
  const [err, setErr] = useState('')
  const file = useRef<HTMLInputElement>(null)

  const nameWarn = !!name.trim() && !norm(s.draft.name).split(' ').some((w) => w.length >= 3 && norm(name).includes(w))

  function pickFile(f?: File) {
    if (!f) return
    if (!f.type.startsWith('image/') || f.size > 2 * 1024 * 1024) return setErr(t('dash.pay.direct.badImg'))
    const r = new FileReader()
    r.onload = () => { setImg(String(r.result)); setErr('') }
    r.readAsDataURL(f)
  }

  function save() {
    const digits = pp.replace(/\D/g, '')
    const ppOk = TH && (digits.length === 10 || digits.length === 13)
    if (TH && pp.trim() && !ppOk) return setErr(t('dash.pay.direct.ppErr'))
    const hasBank = bankOn && !!bank.accountNumber.trim()
    const hasQr = TH ? ppOk : !!img
    if (!hasQr && !hasBank) return setErr(t('dash.pay.direct.needOne.' + c))
    if (!name.trim()) return setErr(t('dash.pay.direct.needName'))
    setErr('')
    s.setPayments((x) => {
      x.direct = true
      x.accountName = name.trim()
      x.promptpay = TH ? digits || undefined : undefined
      x.qrisImage = TH ? undefined : img || undefined
      x.qr = hasQr || !!x.gateway || x.partner === 'active'
      x.transfer = hasBank
      x.bank = hasBank ? { bank: bank.bank, accountName: name.trim(), accountNumber: bank.accountNumber.trim() } : undefined
    })
    setOpen(false)
    s.toast(t('dash.pay.direct.on'))
  }
  function turnOff() {
    s.setPayments((x) => { x.direct = false; x.transfer = false; x.qr = !!x.gateway || x.partner === 'active' })
    setOpen(true)
  }
  const summary = TH && p.promptpay ? 'PromptPay ' + p.promptpay : !TH && p.qrisImage ? 'QRIS' : p.bank ? `${p.bank.bank} ${p.bank.accountNumber}` : ''

  return (
    <section className="d-card pad d-stack" aria-labelledby="dir-h" style={{ gap: 12 }}>
      <div className="d-between">
        <div className="row"><span className="ic" aria-hidden><Wallet size={18} /></span><h3 id="dir-h" className="t-title">{t('dash.pay.direct.title')}</h3>{!p.direct && <span className="badge badge-info">{t('dash.pay.direct.easy')}</span>}</div>
        {p.direct && <span className="badge badge-success">{t('dash.pay.on')}</span>}
      </div>
      <p className="t-warm" style={{ margin: 0 }}>{t('dash.pay.direct.sub.' + c)}</p>
      {p.direct && !open ? (
        <div className="d-stack" style={{ gap: 8 }}>
          <div className="d-sub" style={{ color: 'var(--text)' }}>{t('dash.pay.direct.sum', { name: p.accountName ?? '' })} · {summary}</div>
          {!TH && p.qrisImage && <img className="d-qris" src={p.qrisImage} alt="QRIS" />}
          <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.direct.label')}</p>
          <div className="row"><button className="btn btn-secondary btn-sm" onClick={() => setOpen(true)}>{t('dash.pay.direct.edit')}</button><button className="btn btn-text btn-sm" onClick={turnOff}>{t('dash.pay.direct.off')}</button></div>
        </div>
      ) : (
        <div className="d-stack" style={{ gap: 12 }}>
          {TH ? (
            <Field label={t('dash.pay.direct.ppLabel')} help={t('dash.pay.direct.ppHelp')}>
              <input className="input" inputMode="numeric" value={pp} onChange={(e) => { setPp(e.target.value.replace(/[^0-9-]/g, '')); setErr('') }} autoComplete="off" />
            </Field>
          ) : (
            <div className="field">
              <span className="t-label">{t('dash.pay.direct.qrisLabel')}</span>
              <span className="t-helper">{t('dash.pay.direct.qrisHelp')}</span>
              {img && <img className="d-qris" src={img} alt="QRIS" />}
              <div className="row d-wrap">
                <input ref={file} type="file" accept="image/*" hidden onChange={(e) => pickFile(e.target.files?.[0])} />
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => file.current?.click()}>{img ? t('dash.pay.direct.replace') : t('dash.pay.direct.upload')}</button>
                {img ? <button type="button" className="btn btn-text btn-sm" onClick={() => setImg('')}>{t('dash.pay.direct.remove')}</button> : <button type="button" className="d-link" onClick={() => setImg(sampleQris)}>{t('dash.pay.direct.sample')}</button>}
              </div>
            </div>
          )}
          <Field label={t('dash.pay.direct.name')} help={t('dash.pay.direct.nameHelp', { shop: s.draft.name, name: name.trim() || '…' })}>
            <input className="input" value={name} onChange={(e) => { setName(e.target.value); setErr('') }} autoComplete="off" />
          </Field>
          {nameWarn && <p className="d-note" style={{ margin: 0, color: '#4a3200' }}><AlertTriangle size={14} aria-hidden />{t('dash.pay.direct.nameWarn')}</p>}
          <div className="row"><Toggle checked={bankOn} onChange={setBankOn} label={t('dash.pay.direct.bankToggle')} /><span className="t-label">{t('dash.pay.direct.bankToggle')}</span></div>
          {bankOn && (
            <div className="d-stack" style={{ gap: 12 }}>
              <Field label={t('dash.pay.bank')}><select className="select" value={bank.bank} onChange={(e) => setBank({ ...bank, bank: e.target.value })}>{BANKS[c].map((b) => <option key={b}>{b}</option>)}</select></Field>
              <Field label={t('dash.pay.number')}><input className="input" inputMode="numeric" value={bank.accountNumber} onChange={(e) => { setBank({ ...bank, accountNumber: e.target.value.replace(/[^0-9-]/g, '') }); setErr('') }} /></Field>
            </div>
          )}
          {err && <span className="err" role="alert">{err}</span>}
          <div className="row d-wrap">
            <button className="btn btn-primary" onClick={save}>{t('dash.pay.direct.save')}</button>
            {p.direct && <button className="btn btn-text" onClick={() => setOpen(false)}>{t('core.cancel')}</button>}
            {!p.direct && <button type="button" className="d-link" onClick={() => { if (TH) setPp('0812345678'); else setImg(sampleQris); setName('Demo Seller'); }}>{t('dash.pay.direct.fill')}</button>}
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('dash.pay.direct.label')}</p>
        </div>
      )}
    </section>
  )
}

function AutoPartner({ c }: { c: 'TH' | 'ID' }) {
  const t = useT()
  const s = useApp()
  const p = s.payments
  const TH = c === 'TH'
  const [name, setName] = useState('')
  const [bank, setBank] = useState(BANKS[c][0])
  const [err, setErr] = useState('')
  const [off, setOff] = useState(false)
  return (
    <div className="d-gwcard">
      <div className="d-between"><b style={{ fontWeight: 600 }}>{t('dash.pay.auto.title')}</b>
        {p.partner === 'active' ? <span className="badge badge-success">{t('dash.pay.on')}</span> : p.partner === 'pending' ? <span className="badge badge-warning">{t('dash.pay.auto.checking')}</span> : <span className="badge badge-neutral">{t('dash.pay.notSetUp')}</span>}</div>
      <p className="t-warm" style={{ margin: 0 }}>{t('dash.pay.auto.lead')}</p>
      {!p.partner && (
        <div className="d-stack" style={{ gap: 12 }}>
          <Field label={t('dash.pay.auto.name')}><input className="input" value={name} onChange={(e) => { setName(e.target.value); setErr('') }} autoComplete="off" /></Field>
          <Field label={t('dash.pay.auto.id')} help={t('dash.pay.auto.idDemo')}><input className="input" disabled value="" placeholder="—" /></Field>
          <Field label={t('dash.pay.auto.bank')}><select className="select" value={bank} onChange={(e) => setBank(e.target.value)}>{BANKS[c].map((b) => <option key={b}>{b}</option>)}</select></Field>
          {err && <span className="err" role="alert">{err}</span>}
          <div><button className="btn btn-primary" onClick={() => { if (!name.trim()) return setErr(t('dash.pay.auto.nameErr')); s.setPayments((x) => { x.partner = 'pending' }) }}>{t('dash.pay.auto.send')}</button></div>
        </div>
      )}
      {p.partner === 'pending' && (
        <div className="d-stack" style={{ gap: 8 }}>
          <div className="row" role="status"><span className="d-spin" />{t('dash.pay.auto.pending')}</div>
          <div className="d-demo-dashed"><span className="t-helper">{t('dash.pay.auto.demoTag')}</span><div><button className="btn btn-secondary btn-sm" onClick={() => { s.setPayments((x) => { x.partner = 'active'; x.qr = true }); s.toast(t('dash.pay.auto.active')) }}>{t('dash.pay.auto.approve')}</button></div></div>
        </div>
      )}
      {p.partner === 'active' && (
        <div className="d-stack" style={{ gap: 8 }}>
          <div className="row" style={{ color: 'var(--success)', fontWeight: 600 }}><CheckCircle2 size={18} />{t('dash.pay.auto.active')}</div>
          <div><button className="btn btn-text btn-sm" onClick={() => setOff(true)}>{t('dash.pay.auto.turnOff')}</button></div>
        </div>
      )}
      <div className="d-stack" style={{ gap: 4 }}>
        <b style={{ fontWeight: 600, fontSize: 13 }}>{t('dash.pay.auto.feeH')}</b>
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.pay.auto.fee1')}</p>
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.pay.auto.fee2.' + c)}</p>
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.pay.auto.fee3')}</p>
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.pay.auto.eg', { amount: money(TH ? 10000 : 1000000, c), fee: money(TH ? 100 : 10000, c) })}</p>
        <p className="d-note" style={{ margin: 0 }}><Check2 />{t('dash.pay.auto.hold')}</p>
      </div>
      {off && (
        <Modal title={t('dash.pay.disc.title', { name: t('dash.pay.auto.title') })} onClose={() => setOff(false)} footer={<><button className="btn btn-secondary" onClick={() => setOff(false)}>{t('dash.pay.disc.keep')}</button><button className="btn btn-danger" onClick={() => { s.setPayments((x) => { x.partner = undefined; x.qr = !!x.gateway || (!!x.direct && (TH ? !!x.promptpay : !!x.qrisImage)) }); setOff(false) }}>{t('dash.pay.disconnect')}</button></>}>
          <p style={{ margin: 0 }}>{t('dash.pay.disc.body', { off: t('dash.pay.disc.off.' + c) })}</p>
        </Modal>
      )}
    </div>
  )
}
const Check2 = () => <CheckCircle2 size={14} aria-hidden />

export function SetPayments() {
  const t = useT()
  const s = useApp()
  const c = s.country
  const TH = c === 'TH'
  const p = s.payments
  const [dlg, setDlg] = useState<GW | null>(null)
  const [disc, setDisc] = useState<GW | null>(null)
  const [optOpen, setOptOpen] = useState(!!p.gateway || !!p.partner)
  const qrName = TH ? 'PromptPay QR' : 'QRIS'
  const autoOn = !!p.gateway || p.partner === 'active'

  return (
    <>
      <div>
        <h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.pay.how')}</h2>
        <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.pay.lead')}</p>
      </div>
      <NeverHold />

      <Direct c={c} />

      <section className="d-card" aria-labelledby="cod-h">
        <div className="d-method" style={{ flexWrap: 'wrap' }}>
          <span className="ic"><Banknote size={18} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <b id="cod-h" style={{ fontWeight: 600 }}>{t('dash.pm.cod')}</b> <span className="badge badge-neutral" style={{ marginLeft: 4 }}>{t('dash.pay.tagCod')}</span>
            <div className="d-sub">{s.chatHandle !== '' ? t('dash.pay.codLine', { app: TH ? 'LINE' : 'WhatsApp' }) : t('dash.pay.codLineNo')}</div>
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
      </section>

      <section aria-labelledby="opt-h">
        <button type="button" id="opt-h" className="d-fold" aria-expanded={optOpen} aria-controls="pay-opt" onClick={() => setOptOpen((v) => !v)}>
          <ChevronRight size={18} aria-hidden />
          <span style={{ flex: 1 }}>{t('dash.pay.opt.title')}<span className="d-sub" style={{ display: 'block', fontWeight: 400 }}>{t('dash.pay.opt.sub')}</span></span>
        </button>
        {optOpen && (
          <div id="pay-opt" className="d-foldbody d-stack" style={{ gap: 14 }}>
            <AutoPartner c={c} />
            <div>
              <h3 className="t-title">{t('dash.pay.opt.own')}</h3>
              <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.pay.opt.ownLead')}</p>
            </div>
            {GATEWAYS[c].map((g) => {
              const on = p.gateway === g.id
              return (
                <div className="d-gwcard" key={g.id}>
                  <div className="d-between">
                    <div className="row"><span className="logo" aria-hidden style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--color-border)', display: 'grid', placeItems: 'center', fontWeight: 700 }}>{g.name[0]}</span><b style={{ fontWeight: 600 }}>{g.name}</b></div>
                    {on ? <span className="badge badge-success">{t('dash.pay.on')}</span> : <span className="badge badge-neutral">{t('dash.pay.notSetUp')}</span>}
                  </div>
                  <dl>
                    {(['money', 'speed', 'fee', 'who', 'docs'] as const).map((k) => <div key={k} style={{ display: 'contents' }}><dt>{t('dash.gw.l.' + k)}</dt><dd>{t(`dash.gw.${g.id}.${k}`)}</dd></div>)}
                  </dl>
                  <p className="t-helper" style={{ margin: 0 }}>{t('dash.gw.asof', { name: g.name })}</p>
                  <div>{on
                    ? <button className="btn btn-text btn-sm" onClick={() => setDisc(g)}>{t('dash.pay.disconnect')}</button>
                    : <button className="btn btn-secondary btn-sm" onClick={() => setDlg(g)}>{p.gateway ? t('dash.pay.switch') : t('dash.pay.connect')}</button>}</div>
                </div>
              )
            })}

            <div>
              <h3 className="t-title">{t('dash.pay.autoMethods')}</h3>
              <div style={{ marginTop: 8 }}>
                <div className="d-method">
                  <span className="ic"><QrCode size={18} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontWeight: 600 }}>{qrName}</b> <span className="badge badge-info" style={{ marginLeft: 4 }}>{t('dash.pay.auto')}</span>
                    <div className="d-sub">{t('dash.pay.qrLine')}</div>
                    {!autoOn && <div className="d-sub">{t('dash.pay.needAuto')}</div>}
                  </div>
                  <Switch on={p.qr && autoOn} disabled={!autoOn} label={qrName} onChange={(v) => s.setPayments((x) => { x.qr = v })} />
                </div>
                {!!p.gateway && (
                  <div className="d-method">
                    <span className="ic">{TH ? <CreditCard size={18} /> : <Building2 size={18} />}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ fontWeight: 600 }}>{TH ? t('dash.pm.card') : t('dash.pm.va')}</b> <span className="badge badge-info" style={{ marginLeft: 4 }}>{t('dash.pay.auto')}</span>
                      <div className="d-sub">{TH ? t('dash.pay.cardLine') : t('dash.pay.vaLine')}</div>
                    </div>
                    <Switch on={TH ? p.card : p.va} label={TH ? t('dash.pm.card') : t('dash.pm.va')} onChange={(v) => s.setPayments((x) => { if (TH) x.card = v; else x.va = v })} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {dlg && <ConnectDialog gw={dlg} onClose={() => setDlg(null)} />}
      {disc && (
        <Modal title={t('dash.pay.disc.title', { name: disc.name })} onClose={() => setDisc(null)} footer={<><button className="btn btn-secondary" onClick={() => setDisc(null)}>{t('dash.pay.disc.keep')}</button><button className="btn btn-danger" onClick={() => { s.setPayments((x) => { x.gateway = undefined; x.card = false; x.va = false; x.qr = x.partner === 'active' || (!!x.direct && (TH ? !!x.promptpay : !!x.qrisImage)) }); setDisc(null); s.toast(t('dash.pay.disconnected')) }}>{t('dash.pay.disconnect')}</button></>}>
          <p style={{ margin: 0 }}>{t('dash.pay.disc.body', { off: t('dash.pay.disc.off.' + c) })}</p>
        </Modal>
      )}
    </>
  )
}
