// Add / edit product (PRD 6.4, AC-PRD-1..5, 8). Name and price are the only required fields.
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Info, Plus, Trash2, X, Upload } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money, uid } from '../lib/format'
import { Art } from '../data/art'
import { Field, Modal, Toggle } from '../ui/kit'
import type { Product } from '../types'
import { useD, type VariantData } from './dstore'

const ART_KEYS = ['beauty', 'fashion', 'home', 'food', 'modest'].flatMap((c) => [1, 2, 3, 4].map((i) => `${c}-${i}`))
const MAX_OPTIONS = 3
const MAX_VARIANTS = 100

type Opt = { name: string; values: string[] }

function combos(opts: Opt[]): string[][] {
  const live = opts.filter((o) => o.values.length)
  if (!live.length) return []
  return live.reduce<string[][]>((acc, o) => acc.flatMap((a) => o.values.map((v) => [...a, v])), [[]])
}

export function ProductForm({ id }: { id?: string }) {
  const t = useT()
  const app = useApp()
  const vstore = useD((d) => d.variants)
  const setD = useD((d) => d.set)
  const existing = id ? app.products.find((p) => p.id === id) : undefined
  const defArt = (app.products[0]?.art ?? 'home-1').split('-')[0] + '-1'

  const [name, setName] = useState(existing?.name ?? '')
  const [price, setPrice] = useState(existing ? String(existing.price) : '')
  const [desc, setDesc] = useState(existing?.description ?? '')
  const [art, setArt] = useState(existing?.art ?? defArt)
  const [opts, setOpts] = useState<Opt[]>(existing?.options ?? [])
  const [track, setTrack] = useState(existing ? existing.stock != null : false)
  const [stock, setStock] = useState(existing?.stock != null ? String(existing.stock) : '')
  const [weight, setWeight] = useState(existing && existing.weightG !== 500 ? String(existing.weightG) : '')
  const [vdata, setVdata] = useState<Record<string, { price: string; stock: string }>>(() => {
    const m: Record<string, { price: string; stock: string }> = {}
    for (const v of (id && vstore[id]) || []) m[v.key] = { price: String(v.price), stock: String(v.stock) }
    return m
  })
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({})
  const [confirmDel, setConfirmDel] = useState(false)
  const [newVal, setNewVal] = useState<Record<number, string>>({})

  const rows = useMemo(() => combos(opts), [opts])
  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (id && !existing) {
    return <div className="d-card pad"><p>{t('dash.prod.notFound')}</p><button className="btn btn-secondary" onClick={() => navigate('/dashboard/products')}>{t('core.back')}</button></div>
  }

  const tooMany = rows.length > MAX_VARIANTS
  const basePrice = Number(price) || 0
  const vget = (label: string) => vdata[label] ?? { price: String(basePrice || ''), stock: '0' }
  const vset = (label: string, patch: Partial<{ price: string; stock: string }>) => setVdata((d) => ({ ...d, [label]: { ...vget(label), ...patch } }))

  const setOpt = (i: number, patch: Partial<Opt>) => setOpts((o) => o.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const addValue = (i: number) => {
    const v = (newVal[i] ?? '').trim()
    if (!v || opts[i].values.includes(v)) return
    setOpt(i, { values: [...opts[i].values, v] })
    setNewVal((n) => ({ ...n, [i]: '' }))
  }

  function save() {
    const e: typeof errors = {}
    if (!name.trim()) e.name = t('dash.prod.errName')
    const pn = Number(price)
    if (!price.trim() || !Number.isFinite(pn) || pn <= 0) e.price = t('dash.prod.errPrice')
    setErrors(e)
    if (e.name || e.price) return
    const keyOf = (c: string[]) => c.join(' / ')
    const vlist: VariantData[] = rows.map((c) => {
      const v = vget(keyOf(c))
      return { key: keyOf(c), price: Number(v.price) || pn, stock: Math.max(0, Math.floor(Number(v.stock) || 0)) }
    })
    const cleanOpts = opts.filter((o) => o.name.trim() && o.values.length).map((o) => ({ name: o.name.trim(), values: o.values }))
    const total = vlist.length ? vlist.reduce((a, v) => a + v.stock, 0) : Math.max(0, Math.floor(Number(stock) || 0))
    const p: Product = {
      ...(existing ?? {}),
      id: existing?.id ?? uid('p'),
      name: name.trim(),
      price: Math.round(pn),
      description: desc.trim(),
      art,
      options: cleanOpts.length ? cleanOpts : undefined,
      stock: track ? total : undefined,
      weightG: Math.max(1, Math.round(Number(weight) || 500)),
      sample: undefined,
    }
    app.upsertProduct(p)
    setD({ variants: { ...useD.getState().variants, [p.id]: vlist } })
    app.toast(t('dash.prod.saved'))
    navigate('/dashboard/products')
  }

  return (
    <>
      <div>
        <button className="d-link row" onClick={() => navigate('/dashboard/products')}><ArrowLeft size={16} />{t('dash.prod.title')}</button>
        <h1 className="t-heading" style={{ marginTop: 8 }}>{existing ? existing.name : t('dash.prod.addTitle')}</h1>
      </div>

      <div className="d-pf">
        <div className="d-stack">
          <section className="d-card pad d-stack">
            <Field label={t('dash.prod.fName')} error={errors.name}>
              <input className={`input ${errors.name ? 'error' : ''}`} value={name} onChange={(e) => setName(e.target.value)} autoFocus={!existing} aria-required="true" />
            </Field>
            <Field label={t('dash.prod.fPrice')} error={errors.price} help={price && !errors.price ? money(Number(price) || 0, app.country) : undefined}>
              <input className={`input ${errors.price ? 'error' : ''}`} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ''))} aria-required="true" style={{ maxWidth: 200 }} placeholder={app.country === 'TH' ? '390' : '129000'} />
            </Field>
            <Field label={t('dash.prod.fDesc')} help={t('dash.prod.optional')}>
              <textarea className="textarea" value={desc} onChange={(e) => setDesc(e.target.value)} />
            </Field>
            <div className="field">
              <span className="t-label">{t('dash.prod.fPhoto')} <span className="d-muted" style={{ fontWeight: 400 }}>· {t('dash.prod.optional')}</span></span>
              <div className="row" style={{ alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div className="d-thumb" style={{ width: 96, height: 96 }}><Art k={art} /></div>
                <div className="d-stack" style={{ flex: 1, minWidth: 220, gap: 8 }}>
                  <div className="row" style={{ flexWrap: 'wrap' }}>
                    <button className="btn btn-secondary btn-sm" disabled><Upload size={14} />{t('dash.prod.upload')}</button>
                    <span className="t-helper">{t('dash.prod.uploadOff')}</span>
                  </div>
                  <div className="d-photos" role="group" aria-label={t('dash.prod.pickPhoto')}>
                    {ART_KEYS.map((k) => (
                      <button key={k} type="button" className="d-photo" aria-pressed={art === k} aria-label={k} onClick={() => setArt(k)}><Art k={k} /></button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="d-card pad d-stack">
            <div>
              <h2 className="t-title">{t('dash.prod.options')}</h2>
              <p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.prod.optionsLine')}</p>
            </div>
            {opts.map((o, i) => (
              <div key={i} className="d-stack" style={{ gap: 8, padding: 12, background: 'var(--color-canvas)', borderRadius: 'var(--r)' }}>
                <div className="row">
                  <input className="input" value={o.name} onChange={(e) => setOpt(i, { name: e.target.value })} aria-label={t('dash.prod.optName')} placeholder={t('dash.prod.optNamePh')} />
                  <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => setOpts((x) => x.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
                </div>
                <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
                  {o.values.map((v) => (
                    <span key={v} className="d-tag">{v}<button aria-label={t('core.delete') + ' ' + v} onClick={() => setOpt(i, { values: o.values.filter((x) => x !== v) })}><X size={12} /></button></span>
                  ))}
                  <input className="input" style={{ width: 150, minHeight: 30 }} placeholder={t('dash.prod.optValuePh')} aria-label={t('dash.prod.optValue')} value={newVal[i] ?? ''} onChange={(e) => setNewVal((n) => ({ ...n, [i]: e.target.value }))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addValue(i) } }} onBlur={() => addValue(i)} />
                </div>
              </div>
            ))}
            <div className="row" style={{ flexWrap: 'wrap' }}>
              {opts.length < MAX_OPTIONS && (
                <button className="btn btn-secondary btn-sm" onClick={() => setOpts((o) => [...o, { name: '', values: [] }])}><Plus size={14} />{t('dash.prod.addOption')}</button>
              )}
              {opts.length === 0 && (
                <button className="btn btn-text btn-sm" onClick={() => setOpts([{ name: t('dash.prod.size'), values: ['S', 'M', 'L'] }])}>{t('dash.prod.sizeExample')}</button>
              )}
            </div>
            {tooMany && <p className="err" role="alert">{t('dash.prod.tooMany')}</p>}
            {rows.length > 0 && !tooMany && (
              <div style={{ overflowX: 'auto' }}>
                <table className="d-vtable">
                  <thead><tr><th>{t('dash.prod.variant')}</th><th>{t('dash.prod.fPrice')}</th>{track && <th>{t('dash.prod.stock')}</th>}</tr></thead>
                  <tbody>
                    {rows.map((c) => {
                      const k = c.join(' / ')
                      const v = vget(k)
                      return (
                        <tr key={k}>
                          <td style={{ whiteSpace: 'nowrap', paddingRight: 12 }}>{k}</td>
                          <td><input className="input" style={{ minHeight: 32, width: 110 }} inputMode="numeric" aria-label={`${k} ${t('dash.prod.fPrice')}`} value={v.price} onChange={(e) => vset(k, { price: e.target.value.replace(/[^0-9]/g, '') })} /></td>
                          {track && <td><input className="input" style={{ minHeight: 32, width: 80 }} inputMode="numeric" aria-label={`${k} ${t('dash.prod.stock')}`} value={v.stock} onChange={(e) => vset(k, { stock: e.target.value.replace(/[^0-9]/g, '') })} /></td>}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="d-stack">
          <section className="d-card pad d-stack">
            <div className="d-between">
              <div><h2 className="t-title">{t('dash.prod.track')}</h2><p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.prod.trackLine')}</p></div>
              <Toggle checked={track} onChange={setTrack} label={t('dash.prod.track')} />
            </div>
            {track && rows.length === 0 && (
              <Field label={t('dash.prod.stockQty')}>
                <input className="input" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value.replace(/[^0-9]/g, ''))} style={{ maxWidth: 140 }} />
              </Field>
            )}
            {track && rows.length > 0 && <p className="d-sub" style={{ margin: 0 }}>{t('dash.prod.stockPerVariant')}</p>}
            <hr className="d-divider" />
            <Field label={t('dash.prod.weight')} help={t('dash.prod.weightHelp')}>
              <div className="row"><input className="input" inputMode="numeric" value={weight} placeholder="500" onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ''))} style={{ maxWidth: 120 }} /><span className="d-sub">g</span></div>
            </Field>
          </section>
          <p className="d-note" style={{ margin: 0 }}><Info size={14} />{t('dash.prod.liveNote')}</p>
        </div>
      </div>

      <div className="d-sticky-save">
        <button className="btn btn-primary btn-lg" onClick={save}>{t('core.save')}</button>
        <button className="btn btn-text" onClick={() => navigate('/dashboard/products')}>{t('core.cancel')}</button>
        <span className="spacer" />
        {existing && <button className="btn btn-danger" onClick={() => setConfirmDel(true)}><Trash2 size={14} />{t('core.delete')}</button>}
      </div>

      {confirmDel && existing && (
        <Modal title={t('dash.prod.delTitle')} onClose={() => setConfirmDel(false)} footer={<><button className="btn btn-secondary" onClick={() => setConfirmDel(false)}>{t('core.cancel')}</button><button className="btn btn-danger" onClick={() => { app.deleteProduct(existing.id); app.toast(t('dash.prod.deleted')); navigate('/dashboard/products') }}>{t('core.delete')}</button></>}>
          <p style={{ margin: 0 }}>{t('dash.prod.delLine', { name: existing.name })}</p>
        </Modal>
      )}
    </>
  )
}
