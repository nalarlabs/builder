// Settings > Store (name, chat handle, languages) and Settings > Staff (by plan limit).
import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { uid } from '../lib/format'
import { Field } from '../ui/kit'
import type { Locale, PlanId } from '../types'
import { useD } from './dstore'
import { useChatApp } from './lib'
import { ScreenLang } from './ScreenLang'
import { EMPTY_DETAILS, useShopDetails, type LinkKey, type ReturnPreset, type ShopDetails } from './shopDetails'

const LANG_NAME: Record<Locale, string> = { th: 'ไทย (Thai)', id: 'Bahasa Indonesia', en: 'English' }

/** 08… / +62… / 62… all become +62…; Thai 08… / +66… / 66… become +66… (AC-ACC-1). */
export function normalizePhone(country: 'TH' | 'ID', raw: string): string {
  const d = raw.replace(/[^\d+]/g, '')
  const cc = country === 'TH' ? '66' : '62'
  if (d.startsWith('+')) return d
  if (d.startsWith('0')) return '+' + cc + d.slice(1)
  if (d.startsWith(cc)) return '+' + d
  return '+' + cc + d
}

export function SetStore() {
  const t = useT()
  const s = useApp()
  const chatApp = useChatApp()
  const TH = s.country === 'TH'
  const [name, setName] = useState(s.draft.name)
  const [handle, setHandle] = useState(s.chatHandle)
  const [main, setMain] = useState<Locale>(s.draft.language)
  const [extra, setExtra] = useState<Locale | ''>(s.draft.extraLanguage ?? '')
  const [err, setErr] = useState('')
  const stored = useShopDetails((x) => x.details)
  const setDetails = useShopDetails((x) => x.setDetails)
  const dPhone = useD((x) => x.phone)
  const [det, setDet] = useState<ShopDetails>(() => ({ ...EMPTY_DETAILS, ...stored, phone: stored.phone || dPhone }))
  const patch = (p: Partial<ShopDetails>) => setDet((x) => ({ ...x, ...p }))
  const linkKeys: LinkKey[] = TH ? ['shopee', 'lazada', 'tiktok', 'instagram', 'facebook', 'line'] : ['shopee', 'tokopedia', 'tiktok', 'instagram', 'facebook', 'lazada']
  const presets: ReturnPreset[] = ['days7', 'exchange', 'noReturn', 'custom']

  function save() {
    setDetails(det)
    if (!name.trim()) return setErr(t('dash.store.errName'))
    setErr('')
    let h = handle.trim()
    if (h) h = TH ? (h.startsWith('@') ? h : '@' + h) : normalizePhone('ID', h)
    s.setChatHandle(h)
    setHandle(h)
    s.updateDraft((d) => { d.name = name.trim(); d.language = main; d.extraLanguage = extra && extra !== main ? extra : undefined })
    s.toast(t('dash.toast.saved'))
  }
  const langs = (['th', 'id', 'en'] as Locale[]).filter((l) => l === 'en' || l === (TH ? 'th' : 'id'))

  return (
    <>
      <div><h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.store.title')}</h2><p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.store.lead')}</p></div>
      <section className="d-card pad d-stack">
        <Field label={t('dash.store.name')} error={err}><input className={`input ${err ? 'error' : ''}`} value={name} onChange={(e) => setName(e.target.value)} style={{ maxWidth: 420 }} /></Field>
        <Field label={TH ? t('dash.store.line') : t('dash.store.wa')} help={TH ? t('dash.store.lineHelp') : t('dash.store.waHelp')}>
          <input className="input" value={handle} onChange={(e) => setHandle(e.target.value)} placeholder={TH ? '@yourshop' : '0812 3456 7890'} style={{ maxWidth: 320 }} inputMode={TH ? 'text' : 'tel'} />
        </Field>
        {!TH && handle.trim() && <p className="d-sub" style={{ margin: 0 }}>{t('dash.store.savedAs', { v: normalizePhone('ID', handle) })}</p>}
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.store.chatUsed', { app: chatApp })}</p>
      </section>
      <section className="d-card pad d-stack">
        <div><h3 className="t-title">{t('dash.shop.title')}</h3><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.shop.lead')}</p></div>
        <div className="d-grid2">
          <Field label={t('dash.shop.business')}><input className="input" value={det.businessName} onChange={(e) => patch({ businessName: e.target.value })} /></Field>
          <Field label={t('dash.shop.owner')}><input className="input" value={det.ownerName} onChange={(e) => patch({ ownerName: e.target.value })} /></Field>
          <Field label={t('dash.shop.phone')}><input className="input" inputMode="tel" value={det.phone} onChange={(e) => patch({ phone: e.target.value })} /></Field>
          <Field label={t('dash.shop.city')}><input className="input" value={det.city} onChange={(e) => patch({ city: e.target.value })} /></Field>
        </div>
        <Field label={t('dash.shop.address')} help={t('dash.prod.optional')}><input className="input" value={det.address} onChange={(e) => patch({ address: e.target.value })} /></Field>
        <div className="d-stack" style={{ gap: 8 }}>
          <span className="t-label">{t('dash.shop.links')}</span>
          <span className="t-helper">{t('dash.shop.linksHelp')}</span>
          <div className="d-grid2">
            {linkKeys.map((k) => (
              <Field key={k} label={t('dash.shop.link.' + k)}><input className="input" value={det.links[k] ?? ''} placeholder={t('dash.shop.linkPh')} onChange={(e) => patch({ links: { ...det.links, [k]: e.target.value } })} /></Field>
            ))}
          </div>
        </div>
        <div className="d-stack" style={{ gap: 8 }} role="radiogroup" aria-label={t('dash.shop.returns')}>
          <span className="t-label">{t('dash.shop.returns')}</span>
          {presets.map((k) => (
            <label key={k} className="d-choice"><input type="radio" name="ret" checked={det.returnPreset === k} onChange={() => patch({ returnPreset: k })} />{t('dash.shop.ret.' + k)}</label>
          ))}
          {det.returnPreset === 'custom' && <input className="input" aria-label={t('dash.shop.ret.custom')} value={det.returnCustom} onChange={(e) => patch({ returnCustom: e.target.value })} placeholder={t('dash.shop.retPh')} />}
        </div>
      </section>
      <section className="d-card pad d-stack">
        <h3 className="t-title">{t('dash.lang.storeTitle')}</h3>
        <Field label={t('dash.lang.storeMain')} help={t('dash.lang.storeMainHelp')}>
          <select className="select" value={main} onChange={(e) => setMain(e.target.value as Locale)} style={{ maxWidth: 260 }}>
            {langs.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
          </select>
        </Field>
        <Field label={t('dash.store.extra')} help={t('dash.store.extraHelp')}>
          <select className="select" value={extra} onChange={(e) => setExtra(e.target.value as Locale | '')} style={{ maxWidth: 260 }}>
            <option value="">{t('dash.store.none')}</option>
            {langs.filter((l) => l !== main).map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}
          </select>
        </Field>
        <p className="d-sub" style={{ margin: 0 }}>{t('dash.store.langNote')}</p>
      </section>
      <section className="d-card pad d-stack">
        <h3 className="t-title">{t('dash.lang.screenTitle')}</h3>
        <Field label={t('dash.lang.screen')} help={t('dash.lang.screenHelp')}><ScreenLang /></Field>
      </section>
      <div className="d-sticky-save"><button className="btn btn-primary btn-lg" onClick={save}>{t('core.save')}</button></div>
    </>
  )
}

const STAFF_LIMIT: Record<PlanId, number> = { free: 0, starter: 1, pro: 3, growth: 10 }

export function SetStaff() {
  const t = useT()
  const s = useApp()
  const staff = useD((d) => d.staff)
  const setD = useD((d) => d.set)
  const limit = STAFF_LIMIT[s.plan]
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [role, setRole] = useState<'manager' | 'orders'>('orders')
  const [err, setErr] = useState('')
  const full = staff.length >= limit

  function invite() {
    if (!name.trim() || !contact.trim()) return setErr(t('dash.staff.err'))
    setErr('')
    setD({ staff: [...staff, { id: uid('st'), name: name.trim(), contact: contact.trim(), role }] })
    s.toast(t('dash.staff.invited', { name: name.trim() }))
    setName(''); setContact('')
  }

  return (
    <>
      <div><h2 className="t-heading" style={{ fontSize: 18 }}>{t('dash.staff.title')}</h2><p className="t-warm" style={{ margin: '4px 0 0' }}>{t('dash.staff.lead')}</p></div>
      <section className="d-card">
        <div className="hd"><h3 className="t-title">{t('dash.staff.people')}</h3><span className="d-sub">{t('dash.staff.count', { n: staff.length, limit })}</span></div>
        <ul className="d-list" style={{ marginTop: 8 }}>
          <li><div className="d-row" style={{ cursor: 'default', gridTemplateColumns: 'minmax(0,1fr) auto' }}><span><b style={{ fontWeight: 600 }}>{t('dash.staff.you')}</b><span className="d-sub" style={{ display: 'block' }}>{s.draft.name}</span></span><span className="badge badge-neutral">{t('dash.staff.owner')}</span></div></li>
          {staff.map((m) => (
            <li key={m.id}><div className="d-row" style={{ cursor: 'default', gridTemplateColumns: 'minmax(0,1fr) auto auto' }}>
              <span style={{ minWidth: 0 }}><b className="ellipsis" style={{ fontWeight: 600, display: 'block' }}>{m.name}</b><span className="d-sub ellipsis" style={{ display: 'block' }}>{m.contact}</span></span>
              <span className="badge badge-neutral">{t('dash.staff.role.' + m.role)}</span>
              <button className="btn btn-text btn-sm" onClick={() => setD({ staff: staff.filter((x) => x.id !== m.id) })}>{t('dash.staff.remove')}</button>
            </div></li>
          ))}
        </ul>
      </section>
      {limit === 0 ? (
        <div className="d-card pad d-stack" style={{ gap: 8 }}>
          <h3 className="t-title">{t('dash.staff.freeTitle')}</h3>
          <p className="t-warm" style={{ margin: 0 }}>{t('dash.staff.freeLine')}</p>
          <div><button className="btn btn-primary" onClick={() => navigate('/dashboard/plan')}>{t('dash.dom.seePlans')}</button></div>
        </div>
      ) : full ? (
        <div className="d-card pad d-stack" style={{ gap: 8 }}>
          <p className="t-warm" style={{ margin: 0 }}>{t('dash.staff.full', { n: limit })}</p>
          {s.plan !== 'growth' && <div><button className="btn btn-secondary" onClick={() => navigate('/dashboard/plan')}>{t('dash.staff.moreOn')}</button></div>}
        </div>
      ) : (
        <section className="d-card pad d-stack" aria-labelledby="st-inv">
          <h3 id="st-inv" className="t-title">{t('dash.staff.invite')}</h3>
          <Field label={t('dash.staff.name')}><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label={t('dash.staff.contact')}><input className="input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="name@email.com" /></Field>
          <Field label={t('dash.staff.roleLabel')}>
            <select className="select" value={role} onChange={(e) => setRole(e.target.value as 'manager' | 'orders')}>
              <option value="orders">{t('dash.staff.role.orders')} — {t('dash.staff.role.orders.line')}</option>
              <option value="manager">{t('dash.staff.role.manager')} — {t('dash.staff.role.manager.line')}</option>
            </select>
          </Field>
          {err && <span className="err">{err}</span>}
          <div><button className="btn btn-primary" onClick={invite}><UserPlus size={16} />{t('dash.staff.send')}</button></div>
        </section>
      )}
    </>
  )
}
