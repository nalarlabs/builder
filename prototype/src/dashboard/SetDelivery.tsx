// Settings > Delivery (PRD 8, AC-DLV-1..5; flows N): shop city first, then ready-made zones the owner edits.
// Default is one flat price per parcel per zone; per-kg prices are behind "Charge by weight instead".
import { useState } from 'react'
import { Store } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { money } from '../lib/format'
import { defaultZones } from '../data/sample'
import { Field, Toggle } from '../ui/kit'
import { suggestFreeAbove } from '../storefront/delivery'
import type { DeliverySettings } from '../types'
import { MoneyInput } from './MoneyInput'

export const CITIES = {
  TH: ['กรุงเทพมหานคร', 'นนทบุรี', 'เชียงใหม่', 'ภูเก็ต', 'ขอนแก่น', 'ชลบุรี', 'สงขลา'],
  ID: ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Yogyakarta', 'Denpasar', 'Makassar'],
}

export function SetDelivery() {
  const t = useT()
  const s = useApp()
  const c = s.country
  const [confirmReset, setConfirmReset] = useState(false)
  const [d, setD] = useState<DeliverySettings>(() => structuredClone({ ...s.delivery, mode: s.delivery.mode ?? 'parcel' }))
  const [cityText, setCityText] = useState(s.delivery.originCity)
  const [pendingCity, setPendingCity] = useState<string | null>(null)
  const weight = d.mode === 'weight'
  const suggested = suggestFreeAbove(c, s.products)
  const upd = (recipe: (x: DeliverySettings) => void) => setD((x) => { const y = structuredClone(x); recipe(y); return y })
  const active = d.zones.filter((z) => z.on)
  const z0 = active[0]
  const example = z0 ? (weight ? z0.firstKg + Math.ceil(1.5 - 1) * (z0.extraKg ?? 0) : z0.price ?? z0.firstKg) : 0
  const freshZones = () => defaultZones(c, s.draft.language).map((z) => ({ ...z, price: z.firstKg }))

  function commitCity() {
    const v = cityText.trim()
    if (v === d.originCity) return
    if (d.originCity && v) setPendingCity(v) // changing a chosen city: ask before touching zones
    else upd((x) => { x.originCity = v })
  }

  function save() {
    const city = d.originCity || cityText.trim()
    s.setDelivery((x) => { Object.assign(x, d, { originCity: city, set: true }) })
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
        <Field label={t('dash.del.cityLabel')} help={d.originCity ? t('dash.del.cityHelp') : t('dash.del.cityAsk')}>
          <input className="input" list="dash-cities" value={cityText} placeholder={t('dash.del.cityPh')} onChange={(e) => setCityText(e.target.value)} onBlur={commitCity} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); commitCity() } }} style={{ maxWidth: 320 }} />
        </Field>
        <datalist id="dash-cities">{CITIES[c].map((x) => <option key={x} value={x} />)}</datalist>
        {pendingCity && (
          <div className="d-banner calm" role="alertdialog" aria-label={t('dash.del.cityChange', { city: pendingCity })}>
            <div className="body">
              <b>{t('dash.del.cityChange', { city: pendingCity })}</b> {t('dash.del.cityChangeLine')}
              <div className="acts">
                <button className="btn btn-secondary btn-sm" onClick={() => { upd((x) => { x.originCity = pendingCity; x.zones = freshZones() }); setPendingCity(null) }}>{t('dash.del.cityUpdate')}</button>
                <button className="btn btn-text btn-sm" onClick={() => { upd((x) => { x.originCity = pendingCity }); setPendingCity(null) }}>{t('dash.del.cityKeep')}</button>
                <button className="btn btn-text btn-sm" onClick={() => { setCityText(d.originCity); setPendingCity(null) }}>{t('core.cancel')}</button>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="d-stack" aria-labelledby="dl-zones" style={{ gap: 12 }}>
        <div className="d-between">
          <div>
            <h3 id="dl-zones" className="t-title">{t('dash.del.zones')}</h3>
            <p className="d-sub" style={{ margin: '2px 0 0' }}>{weight ? t('dash.del.modeWeight') : t('dash.del.modeParcel')}</p>
          </div>
          {!confirmReset && <button className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(true)}>{t('dash.del.reset')}</button>}
        </div>
        {confirmReset && (
          <div className="d-banner calm" role="alertdialog" aria-label={t('dash.del.resetAsk')}>
            <div className="body">
              <b>{t('dash.del.resetAsk')}</b>
              <div className="acts">
                <button className="btn btn-secondary btn-sm" onClick={() => { upd((x) => { x.zones = freshZones() }); setConfirmReset(false) }}>{t('dash.del.resetYes')}</button>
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
              <div className={weight ? 'd-grid3' : 'd-grid2'}>
                {weight ? (
                  <>
                    <div className="field"><span className="t-label">{t('dash.del.firstKg')}</span><MoneyInput width={170} value={z.firstKg} label={t('dash.del.firstKg')} onChange={(v) => upd((x) => { x.zones[i].firstKg = v ?? 0 })} /></div>
                    <div className="field"><span className="t-label">{t('dash.del.extraKg')}</span><MoneyInput width={170} value={z.extraKg} label={t('dash.del.extraKg')} onChange={(v) => upd((x) => { x.zones[i].extraKg = v })} /><span className="t-helper">{t('dash.prod.optional')}</span></div>
                  </>
                ) : (
                  <div className="field"><span className="t-label">{t('dash.del.perParcel')}</span><MoneyInput width={170} value={z.price ?? z.firstKg} label={`${z.name}: ${t('dash.del.perParcel')}`} onChange={(v) => upd((x) => { x.zones[i].price = v ?? 0 })} /></div>
                )}
                <Field label={t('dash.del.eta')} help={t('dash.del.etaHelp')}><input className="input" value={z.eta} onChange={(e) => upd((x) => { x.zones[i].eta = e.target.value })} /></Field>
              </div>
            )}
          </div>
        ))}
        {z0 && <p className="d-note" style={{ margin: 0 }}>{weight ? t('dash.del.example', { zone: z0.name, fee: money(example, c) }) : t('dash.del.exampleParcel', { zone: z0.name, fee: money(example, c) })}</p>}
        <div>
          <button className="d-link" onClick={() => upd((x) => { x.mode = weight ? 'parcel' : 'weight' })}>{weight ? t('dash.del.backToParcel') : t('dash.del.byWeight')}</button>
        </div>
      </section>

      <section className="d-card pad d-stack" aria-labelledby="dl-free">
        <div className="d-between">
          <div>
            <h3 id="dl-free" className="t-title">{t('dash.del.free')}</h3>
            <p className="d-sub" style={{ margin: '2px 0 0' }}>{d.freeAbove != null ? t('dash.del.freeOn', { amount: money(d.freeAbove, c) }) : t('dash.del.freeOff')}</p>
          </div>
          <Toggle checked={d.freeAbove != null} onChange={(v) => upd((x) => { x.freeAbove = v ? suggested : undefined })} label={t('dash.del.free')} />
        </div>
        {d.freeAbove != null && (
          <div className="field">
            <span className="t-label">{t('dash.del.freeAbove')}</span>
            <MoneyInput width={200} value={d.freeAbove} label={t('dash.del.freeAbove')} onChange={(v) => upd((x) => { x.freeAbove = v ?? 0 })} />
            <span className="t-helper">{t('dash.del.suggest', { amount: money(suggested, c) })}</span>
          </div>
        )}
        <hr className="d-divider" />
        <div className="d-between">
          <div className="row" style={{ alignItems: 'flex-start' }}><Store size={18} className="d-muted" style={{ marginTop: 2 }} /><div><b style={{ fontWeight: 600 }}>{t('dash.del.pickup')}</b><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.del.pickupLine')}</p></div></div>
          <Toggle checked={d.pickup} onChange={(v) => upd((x) => { x.pickup = v })} label={t('dash.del.pickup')} />
        </div>
      </section>

      <div className="d-sticky-save">
        <button className="btn btn-primary btn-lg" onClick={save} disabled={(active.length === 0 && !d.pickup) || !(d.originCity || cityText).trim()}>{t('core.save')}</button>
        {active.length === 0 && !d.pickup ? <span className="err">{t('dash.del.needZone')}</span> : !(d.originCity || cityText).trim() ? <span className="err">{t('dash.del.needCity')}</span> : null}
      </div>
    </>
  )
}
