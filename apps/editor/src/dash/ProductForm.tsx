'use client'
// Add or edit one product. Nothing is saved until Save, and nothing typed is thrown away without asking.
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { currencyOf, variantKeys, MAX_PRODUCTS, type OwnerProduct } from '@store/schema'
import { ApiError, errorKey } from '@/lib/api'
import { go, pathTo } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { Field, Modal, Toggle } from '@/ui/kit'
import { useLeaveGuard } from './leave'
import { atLimit, digits, formOf, toInput, usedOptions, type Errors, type Form } from './logic'
import { MoneyInput } from './MoneyInput'
import { Options } from './Options'
import { PhotoGrid } from './PhotoGrid'
import { usePhotos } from './photos'
import { Shell } from './Shell'

/** A whole row is the switch: tapping the words flips it too. */
function SwitchRow({ label, line, checked, onChange }: { label: string; line: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="d-switchrow">
      <span className="d-min"><b>{label}</b><span className="d-sub">{line}</span></span>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </label>
  )
}

const Back = () => { const t = useT(); return <Link className="d-back" href={pathTo('products')}><ArrowLeft size={16} aria-hidden />{t('dash.nav.products')}</Link> }

export function ProductScreen({ id }: { id?: string }) {
  const t = useT()
  const found = useApp((s) => s.products.find((p) => p.id === id))
  const full = useApp((s) => atLimit(s.products.length))
  // kept once seen: if another tab deletes it, what is being typed stays on screen
  const [had] = useState(!!found)
  if (id ? !had : full) {
    return <Shell at="products"><Back /><div className="d-card pad"><p className="d-p">{id ? t('dash.prod.notFound') : t('dash.prod.full', { n: MAX_PRODUCTS })}</p></div></Shell>
  }
  return <Shell at="products"><Editor id={id} found={found} /></Shell>
}

function Editor({ id, found }: { id?: string; found?: OwnerProduct }) {
  const t = useT()
  const { country, draft, live, addProduct, changeProduct, hideProduct, deleteProduct, toast } = useApp()
  const currency = currencyOf(country), extra = draft.extraLanguage
  const [base, setBase] = useState(found) // the version the form started from
  const [form, setForm] = useState(() => formOf(found, currency, extra))
  const photos = usePhotos(found?.photos ?? [])
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState('')
  const [newer, setNewer] = useState(false)
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const working = useRef(false), box = useRef<HTMLDivElement>(null)

  const keys = photos.photos.flatMap((p) => (p.key ? [p.key] : []))
  const pending = photos.photos.some((p) => !p.key)
  const dirty = pending || JSON.stringify([form, keys]) !== JSON.stringify([formOf(base, currency, extra), base?.photos ?? []])
  const { question, release } = useLeaveGuard(dirty)
  const rows = variantKeys(usedOptions(form.options))
  const set = (x: Partial<Form>) => setForm((f) => ({ ...f, ...x }))

  const load = (p: OwnerProduct) => { setBase(p); setForm(formOf(p, currency, extra)); photos.reset(p.photos); setErrors({}); setFailed(''); setNewer(false) }
  // another tab or phone saved a newer one and nothing is being typed here: just show it
  useEffect(() => { if (found && base && found.revision !== base.revision && !dirty && !working.current) load(found) }, [found?.revision]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (Object.keys(errors).length) box.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus() }, [errors])

  /** `over` = the revision being replaced; the newer one after "save mine anyway". */
  async function save(over = base?.revision) {
    if (working.current) return
    if (pending) return setFailed(photos.photos.some((p) => p.error) ? 'dash.prod.photoFailed' : 'dash.prod.photoWait')
    const r = toInput(form, { photos: keys, currency, extra, old: found ?? base })
    setErrors(r.errors ?? {}); setFailed(r.errors?.other ?? '')
    if (!r.input) return
    working.current = true; setBusy(true)
    try {
      if (id) await changeProduct(id, r.input, over!)
      else await addProduct(r.input)
      release()
      toast(t(live ? 'dash.prod.savedLive' : 'dash.prod.saved'))
      go('products')
    } catch (e) {
      working.current = false; setBusy(false)
      if (e instanceof ApiError && e.code === 'newer_product') setNewer(true)
      else setFailed(errorKey(e))
    }
  }

  async function remove(how: 'delete' | 'hide') {
    if (working.current) return
    working.current = true; setBusy(true)
    try {
      if (how === 'delete') await deleteProduct(id!)
      else await hideProduct(id!, true)
      release()
      toast(t(how === 'delete' ? 'dash.prod.deleted' : 'dash.prod.nowHidden'))
      go('products')
    } catch (e) { working.current = false; setBusy(false); setAsking(false); setFailed(errorKey(e)) }
  }

  return (
    <div className="d-stack" ref={box}>
      <div><Back /><h1 className="t-heading d-title">{base ? base.name : t('dash.prod.addTitle')}</h1></div>

      <section className="d-card pad">
        <SwitchRow label={t(form.hidden ? 'dash.prod.hiddenState' : 'dash.prod.shown')} line={t(form.hidden ? 'dash.prod.hiddenLine' : 'dash.prod.shownLine')} checked={!form.hidden} onChange={(on) => set({ hidden: !on })} />
      </section>

      <div className="d-pf">
        <div className="d-stack">
          <section className="d-card pad d-stack">
            <Field label={t('dash.prod.name')} error={errors.name && t(errors.name)}>
              <input name="name" className={`input ${errors.name ? 'error' : ''}`} value={form.name} maxLength={120} onChange={(e) => set({ name: e.target.value })} autoFocus={!id} aria-required="true" aria-invalid={!!errors.name || undefined} />
            </Field>
            <div className="d-prices">
              <Field label={t('dash.prod.price')} error={errors.price && t(errors.price)}>
                <MoneyInput name="price" value={form.price} onChange={(price) => set({ price })} currency={currency} invalid={!!errors.price} />
              </Field>
              <Field label={t('dash.prod.was')} help={t('dash.prod.wasHelp')} error={errors.compareAt && t(errors.compareAt)}>
                <MoneyInput value={form.compareAt} onChange={(compareAt) => set({ compareAt })} currency={currency} invalid={!!errors.compareAt} />
              </Field>
            </div>
            <Field label={t('dash.prod.desc')} help={t('dash.optional')}>
              <textarea className="textarea" rows={4} maxLength={5000} value={form.description} onChange={(e) => set({ description: e.target.value })} />
            </Field>
            <PhotoGrid x={photos} />
          </section>

          {extra && (
            <section className="d-card pad d-stack" aria-labelledby="extra-h">
              <div>
                <h2 id="extra-h" className="t-title">{t('dash.prod.extra', { lang: t(`dash.lang.${extra}`) })}</h2>
                <p className="d-sub d-p">{t('dash.prod.extraHelp')}</p>
              </div>
              <Field label={t('dash.prod.name')}><input className="input" lang={extra} value={form.name2} maxLength={120} onChange={(e) => set({ name2: e.target.value })} /></Field>
              <Field label={t('dash.prod.desc')}><textarea className="textarea" lang={extra} rows={4} maxLength={5000} value={form.description2} onChange={(e) => set({ description2: e.target.value })} /></Field>
            </section>
          )}

          <Options form={form} set={set} currency={currency} errors={errors} />
        </div>

        <section className="d-card pad d-stack">
          <SwitchRow label={t('dash.prod.track')} line={t('dash.prod.trackLine')} checked={form.track} onChange={(track) => set({ track })} />
          {form.track && (rows.length === 0 ? (
            <Field label={t('dash.prod.stockQty')} error={errors.stock && t(errors.stock)}>
              <input className={`input d-qty ${errors.stock ? 'error' : ''}`} inputMode="numeric" placeholder={t('dash.prod.qtyPh')} aria-invalid={!!errors.stock || undefined} value={form.stock} onChange={(e) => set({ stock: digits(e.target.value) })} />
            </Field>
          ) : <p className="d-sub d-p">{t('dash.prod.stockPerVariant')}</p>)}
          {form.track && <SwitchRow label={t('dash.prod.hideSold')} line={t('dash.prod.hideSoldLine')} checked={form.hideSold} onChange={(hideSold) => set({ hideSold })} />}
        </section>
      </div>

      <div className="d-savebar">
        {failed && <p className="err d-p" role="alert">{t(failed)}</p>}
        <div className="d-acts">
          <button type="button" className="btn btn-primary btn-lg" data-save-product="" onClick={() => save()} disabled={busy}>{t(busy ? 'dash.saving' : 'core.save')}</button>
          <Link className="btn btn-text btn-lg" href={pathTo('products')}>{t('core.cancel')}</Link>
          <span className="spacer" />
          {id && <button type="button" className="btn btn-danger" onClick={() => setAsking(true)} disabled={busy}><Trash2 size={14} aria-hidden />{t('core.delete')}</button>}
        </div>
      </div>

      {newer && found && (
        <Modal title={t('dash.newer.title')} onClose={() => setNewer(false)} footer={<>
          <button className="btn btn-secondary" onClick={() => load(found)}>{t('dash.newer.load')}</button>
          <button className="btn btn-primary" onClick={() => { setNewer(false); void save(found.revision) }}>{t('dash.newer.mine')}</button>
        </>}><p>{t('dash.newer.line')}</p></Modal>
      )}
      {asking && (
        <Modal title={t('dash.prod.delTitle')} onClose={() => setAsking(false)} footer={<>
          <button className="btn btn-text" onClick={() => setAsking(false)}>{t('core.cancel')}</button>
          <button className="btn btn-danger" onClick={() => remove('delete')} disabled={busy}>{t('core.delete')}</button>
          {!base?.hidden && <button className="btn btn-primary" onClick={() => remove('hide')} disabled={busy}>{t('dash.prod.hideInstead')}</button>}
        </>}><p className="d-wordbreak">{t(live ? 'dash.prod.delLineLive' : 'dash.prod.delLine', { name: base?.name ?? '' })}</p></Modal>
      )}
      {question}
    </div>
  )
}
