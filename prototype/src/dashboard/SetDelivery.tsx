// Settings > Delivery (PRD 8, AC-DLV-1..5; flows N): shop city first, then ready-made zones the owner edits.
import { useState } from 'react'
import { Store } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { money } from '../lib/format'
import { defaultZones } from '../data/sample'
import { Field, Toggle } from '../ui/kit'
import type { DeliverySettings } from '../types'

const CITIES = {
  TH: ['กรุงเทพมหานคร', 'นนทบุรี', 'เชียงใหม่', 'ภูเก็ต', 'ขอนแก่น', 'ชลบุรี', 'สงขลา'],
  ID: ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Yogyakarta', 'Denpasar', 'Makassar'],
}
const num = (v: string) => Number(v.replace(/\D/g, '')) || 0

export function SetDelivery() {
  const t = useT()
  const s = useApp()
  const c = s.country
  const [confirmReset, setConfirmReset] = useState(false)
  const [d, setD] = useState<DeliverySettings>(() => structuredClone(s.delivery))
  const suggested = c === 'TH' ? 1000 : 200000
  const upd = (recipe: (x: DeliverySettings) => void) => setD((x) => { const y = structuredClone(x); recipe(y); return y })
  const active = d.zones.filter((z) => z.on)
  const z0 = active[0]
  const example = z0 ? z0.firstKg + Math.ceil(1.5 - 1) * (z0.extraKg ?? 0) : 0

  function save() {
    s.setDelivery((x) => { Object.assign(x, d, { set: true }) })
    s.toast(t('dash.del.saved'))
  }

  return (
    <>
      <div>
        <h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.del.title')}</h2>
        <p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.del.lead')}</p>
      </div>
      {!s.delivery.set && <div className="d-banner info"><div className="body">{t('dash.del.notSet')}</div></div>}

      <section className="d-card pad d-stack" aria-labelledby="dl-city">
        <h3 id="dl-city" className="t-title">{t('dash.del.city')}</h3>
        <Field label={t('dash.del.cityLabel')} help={t('dash.del.cityHelp')}>
          <input className="input" list="dash-cities" value={d.originCity} onChange={(e) => upd((x) => { x.originCity = e.target.value })} style={{ maxWidth: 320 }} />
        </Field>
        <datalist id="dash-cities">{CITIES[c].map((x) => <option key={x} value={x} />)}</datalist>
      </section>

      <section className="d-stack" aria-labelledby="dl-zones" style={{ gap: 12 }}>
        <div className="d-between">
          <h3 id="dl-zones" className="t-title">{t('dash.del.zones')}</h3>
          {!confirmReset && <button className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(true)}>{t('dash.del.reset')}</button>}
        </div>
        {confirmReset && (
          <div className="d-banner calm" role="alertdialog" aria-label={t('dash.del.resetAsk')}>
            <div className="body">
              <b>{t('dash.del.resetAsk')}</b>
              <div className="acts">
                <button className="btn btn-secondary btn-sm" onClick={() => { upd((x) => { x.zones = defaultZones(c, s.draft.language) }); setConfirmReset(false) }}>{t('dash.del.resetYes')}</button>
                <button className="btn btn-text btn-sm" onClick={() => setConfirmReset(false)}>{t('core.cancel')}</button>
              </div>
            </div>
          </div>
        )}
        {d.zones.map((z, i) => (
          <div key={z.id} className="d-card pad d-stack" style={{ gap: 12, opacity: z.on ? 1 : 0.75 }}>
            <div className="d-between">
              <input className="input" style={{ fontWeight: 600, maxWidth: 320 }} value={z.name} aria-label={t('dash.del.zoneName')} onChange={(e) => upd((x) => { x.zones[i].name = e.target.value })} />
              <div className="row"><span className="d-sub">{z.on ? t('core.on') : t('core.off')}</span><Toggle checked={z.on} onChange={(v) => upd((x) => { x.zones[i].on = v })} label={`${z.name}: ${t('dash.del.zoneOn')}`} /></div>
            </div>
            {z.on && (
              <div className="d-grid3">
                <Field label={t('dash.del.firstKg')}><input className="input" inputMode="numeric" value={String(z.firstKg)} onChange={(e) => upd((x) => { x.zones[i].firstKg = num(e.target.value) })} /></Field>
                <Field label={t('dash.del.extraKg')} help={t('dash.prod.optional')}><input className="input" inputMode="numeric" value={z.extraKg != null ? String(z.extraKg) : ''} onChange={(e) => upd((x) => { x.zones[i].extraKg = e.target.value ? num(e.target.value) : undefined })} /></Field>
                <Field label={t('dash.del.eta')} help={t('dash.del.etaHelp')}><input className="input" value={z.eta} onChange={(e) => upd((x) => { x.zones[i].eta = e.target.value })} /></Field>
              </div>
            )}
          </div>
        ))}
        {z0 && <p className="d-note" style={{ margin: 0 }}>{t('dash.del.example', { zone: z0.name, fee: money(example, c) })}</p>}
      </section>

      <section className="d-card pad d-stack" aria-labelledby="dl-free">
        <div className="d-between">
          <div><h3 id="dl-free" className="t-title">{t('dash.del.free')}</h3><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.del.freeLine')}</p></div>
          <Toggle checked={d.freeAbove != null} onChange={(v) => upd((x) => { x.freeAbove = v ? suggested : undefined })} label={t('dash.del.free')} />
        </div>
        {d.freeAbove != null && (
          <Field label={t('dash.del.freeAbove')} help={t('dash.del.suggest', { amount: money(suggested, c) })}>
            <input className="input" inputMode="numeric" style={{ maxWidth: 180 }} value={String(d.freeAbove)} onChange={(e) => upd((x) => { x.freeAbove = num(e.target.value) })} />
          </Field>
        )}
        <hr className="d-divider" />
        <div className="d-between">
          <div className="row" style={{ alignItems: 'flex-start' }}><Store size={18} className="d-muted" style={{ marginTop: 2 }} /><div><b style={{ fontWeight: 600 }}>{t('dash.del.pickup')}</b><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.del.pickupLine')}</p></div></div>
          <Toggle checked={d.pickup} onChange={(v) => upd((x) => { x.pickup = v })} label={t('dash.del.pickup')} />
        </div>
      </section>

      <div className="d-sticky-save">
        <button className="btn btn-primary btn-lg" onClick={save} disabled={active.length === 0 && !d.pickup}>{t('core.save')}</button>
        {active.length === 0 && !d.pickup && <span className="err">{t('dash.del.needZone')}</span>}
      </div>
    </>
  )
}
