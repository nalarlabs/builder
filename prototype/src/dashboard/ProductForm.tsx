// Add / edit product (PRD 6.4, AC-PRD-1..5, 8). Name and price are the only required fields.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ImagePlus, Info, Plus, Trash2, X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money, uid } from '../lib/format'
import { Field, Modal, Toggle } from '../ui/kit'
import type { Product } from '../types'
import { useD, type VariantData } from './dstore'
import { MoneyInput } from './MoneyInput'

const MAX_OPTIONS = 3
const MAX_VARIANTS = 100
const MAX_PHOTOS = 9

type Opt = { name: string; values: string[] }

function combos(opts: Opt[]): string[][] {
  const live = opts.filter((o) => o.values.length)
  if (!live.length) return []
  return live.reduce<string[][]>((acc, o) => acc.flatMap((a) => o.values.map((v) => [...a, v])), [[]])
}

/** Shrink a picked image to about 1000px JPEG so localStorage stays small. */
export function downscale(file: File, max = 1000, type = 'image/jpeg'): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.round(img.width * k))
      c.height = Math.max(1, Math.round(img.height * k))
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL(type, 0.8))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')) }
    img.src = url
  })
}

const SHORTCUTS: Record<string, string[]> = {
  fashion: ['size', 'colour'], modest: ['size', 'colour'], food: ['flavour', 'size'], beauty: ['scent', 'size'], home: ['size', 'colour', 'model'], gadgets: ['size', 'colour', 'model'],
}

/** A whole row is the switch: tapping the label toggles it too. */
function SwitchRow({ label, line, checked, onChange }: { label: string; line?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="d-switchrow">
      <span style={{ minWidth: 0 }}><b style={{ fontWeight: 600, display: 'block' }}>{label}</b>{line && <span className="d-sub" style={{ display: 'block', marginTop: 2 }}>{line}</span>}</span>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </label>
  )
}

export function ProductForm({ id }: { id?: string }) {
  const t = useT()
  const app = useApp()
  const vstore = useD((d) => d.variants)
  const setD = useD((d) => d.set)
  const existing = id ? app.products.find((p) => p.id === id) : undefined
  const newId = useRef(uid('p')) // one id per form, so a double tap on Save cannot create two products
  const saving = useRef(false)

  const [name, setName] = useState(existing?.name ?? '')
  const [price, setPrice] = useState<number | undefined>(existing?.price)
  const [desc, setDesc] = useState(existing?.description ?? '')
  const [hidden, setHidden] = useState(!!existing?.hidden)
  const [photos, setPhotos] = useState<string[]>(existing?.photos ?? [])
  const [photoMsg, setPhotoMsg] = useState('')
  const [drag, setDrag] = useState(false)
  const [dragIdx, setDragIdx] = useState<number | null>(null)
  const [opts, setOpts] = useState<Opt[]>(existing?.options ?? [])
  const [track, setTrack] = useState(existing ? existing.stock != null : false)
  const [hideSold, setHideSold] = useState(!!existing?.hideWhenSoldOut)
  const [stock, setStock] = useState<number | undefined>(existing?.stock != null ? existing.stock : undefined)
  const [weight, setWeight] = useState(existing && existing.weightG !== 500 ? String(existing.weightG) : '')
  const [vdata, setVdata] = useState<Record<string, { price?: number; stock?: number }>>(() => {
    const m: Record<string, { price?: number; stock?: number }> = {}
    for (const v of (id && vstore[id]) || []) m[v.key] = { price: existing?.variantPrices?.[v.key], stock: v.stock }
    return m
  })
  const [errors, setErrors] = useState<{ name?: string; price?: string; stock?: string }>({})
  const [confirmDel, setConfirmDel] = useState(false)
  const [newVal, setNewVal] = useState<Record<number, string>>({})
  const fileRef = useRef<HTMLInputElement>(null)

  const rows = useMemo(() => combos(opts), [opts])
  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (id && !existing) {
    return <div className="d-card pad"><p>{t('dash.prod.notFound')}</p><button className="btn btn-secondary" onClick={() => navigate('/dashboard/products')}>{t('core.back')}</button></div>
  }

  const tooMany = rows.length > MAX_VARIANTS
  const basePrice = price ?? 0
  const vprice = (label: string) => vdata[label]?.price ?? price
  const vset = (label: string, patch: Partial<{ price: number | undefined; stock: number | undefined }>) => setVdata((d) => ({ ...d, [label]: { ...d[label], ...patch } }))
  const cat = (app.products.find((p) => p.art)?.art ?? '').split('-')[0]
  const shortcuts = SHORTCUTS[cat] ?? ['size', 'colour', 'model']

  const setOpt = (i: number, patch: Partial<Opt>) => setOpts((o) => o.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const addValue = (i: number) => {
    const v = (newVal[i] ?? '').trim()
    if (!v || opts[i].values.includes(v)) return
    setOpt(i, { values: [...opts[i].values, v] })
    setNewVal((n) => ({ ...n, [i]: '' }))
  }

  async function addFiles(list: FileList | File[] | null) {
    const files = Array.from(list ?? []).filter((f) => f.type.startsWith('image/'))
    if (!files.length) return
    const room = MAX_PHOTOS - photos.length
    if (room <= 0) return setPhotoMsg(t('dash.prod.photoFull', { n: MAX_PHOTOS }))
    setPhotoMsg(files.length > room ? t('dash.prod.photoFull', { n: MAX_PHOTOS }) : '')
    const done: string[] = []
    for (const f of files.slice(0, room)) { try { done.push(await downscale(f)) } catch { /* skip unreadable file */ } }
    setPhotos((p) => [...p, ...done].slice(0, MAX_PHOTOS))
  }
  const movePhoto = (from: number, to: number) => {
    if (to < 0 || to >= photos.length || from === to) return
    setPhotos((p) => { const a = [...p]; const [x] = a.splice(from, 1); a.splice(to, 0, x); return a })
  }

  function toggleHidden(v: boolean) {
    setHidden(v)
    if (existing) { app.setProductHidden(existing.id, v); app.toast(v ? t('dash.prod.nowHidden') : t('dash.prod.nowShown')) }
  }

  function save() {
    if (saving.current) return
    const e: typeof errors = {}
    if (!name.trim()) e.name = t('dash.prod.errName')
    if (!price || price <= 0) e.price = t('dash.prod.errPrice')
    if (track && !tooMany) {
      const missing = rows.length ? rows.some((c) => vdata[c.join(' / ')]?.stock == null) : stock == null
      if (missing) e.stock = t('dash.prod.errStock')
    }
    setErrors(e)
    if (e.name || e.price || e.stock) return
    saving.current = true
    const pn = price!
    const keyOf = (c: string[]) => c.join(' / ')
    const vlist: VariantData[] = rows.map((c) => ({ key: keyOf(c), price: vprice(keyOf(c)) ?? pn, stock: Math.max(0, vdata[keyOf(c)]?.stock ?? 0) }))
    const variantPrices: Record<string, number> = {}
    for (const v of vlist) if (v.price !== pn) variantPrices[v.key] = v.price
    const cleanOpts = opts.filter((o) => o.name.trim() && o.values.length).map((o) => ({ name: o.name.trim(), values: o.values }))
    const total = vlist.length ? vlist.reduce((a, v) => a + v.stock, 0) : Math.max(0, stock ?? 0)
    const p: Product = {
      ...(existing ?? {}),
      id: existing?.id ?? newId.current,
      name: name.trim(),
      price: Math.round(pn),
      description: desc.trim(),
      art: existing?.art ?? '', // owner products have no stock photo: placeholder until a photo is added
      photos,
      hidden,
      options: cleanOpts.length ? cleanOpts : undefined,
      stock: track ? total : undefined,
      hideWhenSoldOut: track ? hideSold : false,
      variantPrices: Object.keys(variantPrices).length ? variantPrices : undefined,
      weightG: Math.max(1, Math.round(Number(weight) || 500)),
      sample: undefined,
    }
    app.upsertProduct(p)
    setD({ variants: { ...useD.getState().variants, [p.id]: vlist } })
    app.toast(t('dash.prod.saved'))
    navigate('/dashboard/products')
  }

  const delProduct = () => { app.deleteProduct(existing!.id); app.toast(t('dash.prod.deleted')); navigate('/dashboard/products') }

  return (
    <>
      <div>
        <button className="d-link row" onClick={() => navigate('/dashboard/products')}><ArrowLeft size={16} />{t('dash.prod.title')}</button>
        <h1 className="t-heading" style={{ marginTop: 8 }}>{existing ? existing.name : t('dash.prod.addTitle')}</h1>
      </div>

      <section className="d-card pad">
        <SwitchRow label={hidden ? t('dash.prod.hiddenState') : t('dash.prod.onStore')} line={hidden ? t('dash.prod.hiddenLine') : t('dash.prod.onStoreLine')} checked={!hidden} onChange={(on) => toggleHidden(!on)} />
      </section>

      <div className="d-pf">
        <div className="d-stack">
          <section className="d-card pad d-stack">
            <Field label={t('dash.prod.fName')} error={errors.name}>
              <input className={`input ${errors.name ? 'error' : ''}`} value={name} onChange={(e) => setName(e.target.value)} autoFocus={!existing} aria-required="true" />
            </Field>
            <div className="field">
              <span className="t-label">{t('dash.prod.fPrice')}</span>
              <MoneyInput value={price} onChange={setPrice} label={t('dash.prod.fPrice')} invalid={!!errors.price} />
              {errors.price ? <span className="err">{errors.price}</span> : price ? <span className="t-helper">{money(price, app.country)}</span> : null}
            </div>
            <Field label={t('dash.prod.fDesc')} help={t('dash.prod.optional')}>
              <textarea className="textarea" value={desc} onChange={(e) => setDesc(e.target.value)} />
            </Field>
            <div className="field">
              <span className="t-label">{t('dash.prod.fPhotos')} <span className="d-muted" style={{ fontWeight: 400 }}>· {t('dash.prod.photoCount', { n: photos.length, max: MAX_PHOTOS })}</span></span>
              <div className="d-photogrid">
                {photos.map((src, i) => (
                  <div key={src.slice(-40) + i} className="d-ph" draggable onDragStart={() => setDragIdx(i)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (dragIdx != null) movePhoto(dragIdx, i); setDragIdx(null) }}>
                    <img src={src} alt="" />
                    {i === 0 && <span className="d-cover">{t('dash.prod.cover')}</span>}
                    <div className="d-ph-acts">
                      <button type="button" aria-label={t('dash.prod.moveEarlier')} disabled={i === 0} onClick={() => movePhoto(i, i - 1)}><ArrowLeft size={14} /></button>
                      <button type="button" aria-label={t('dash.prod.moveLater')} disabled={i === photos.length - 1} onClick={() => movePhoto(i, i + 1)}><ArrowRight size={14} /></button>
                      <button type="button" aria-label={t('dash.prod.removePhoto')} onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}><X size={14} /></button>
                    </div>
                  </div>
                ))}
                {photos.length < MAX_PHOTOS && (
                  <button
                    type="button"
                    className={`d-ph d-ph-add ${drag ? 'drag' : ''}`}
                    onClick={() => fileRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={(e) => { e.preventDefault(); setDrag(false); if (dragIdx == null) addFiles(e.dataTransfer.files) }}
                  >
                    <ImagePlus size={22} />
                    <span>{t('dash.prod.addPhotos')}</span>
                  </button>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
              <span className="t-helper" role={photoMsg ? 'alert' : undefined}>{photoMsg || (photos.length === 0 ? t('dash.prod.noPhotoHelp') : t('dash.prod.photoHelp'))}</span>
            </div>
          </section>

          <section className="d-card pad d-stack">
            <div>
              <h2 className="t-title">{t('dash.prod.options')}</h2>
              <p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.prod.optionsLine')}</p>
              <p className="d-sub" style={{ margin: '2px 0 0' }}>{t('dash.prod.optionsEx')}</p>
            </div>
            {opts.map((o, i) => (
              <div key={i} className="d-stack" style={{ gap: 8, padding: 12, background: 'var(--color-canvas)', borderRadius: 'var(--r)' }}>
                <div className="row">
                  <input className="input" value={o.name} onChange={(e) => setOpt(i, { name: e.target.value })} aria-label={t('dash.prod.optName')} placeholder={t('dash.prod.optNamePh')} />
                  <button className="btn btn-text btn-icon" aria-label={t('core.delete')} onClick={() => setOpts((x) => x.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
                </div>
                {o.values.length > 0 && (
                  <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
                    {o.values.map((v) => (
                      <span key={v} className="d-tag">{v}<button aria-label={t('core.delete') + ' ' + v} onClick={() => setOpt(i, { values: o.values.filter((x) => x !== v) })}><X size={12} /></button></span>
                    ))}
                  </div>
                )}
                <div className="row" style={{ flexWrap: 'wrap' }}>
                  <input className="input" style={{ flex: '1 1 160px', minWidth: 0 }} placeholder={t('dash.prod.optValuePh')} aria-label={t('dash.prod.optValue')} value={newVal[i] ?? ''} onChange={(e) => setNewVal((n) => ({ ...n, [i]: e.target.value }))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addValue(i) } }} />
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => addValue(i)} disabled={!(newVal[i] ?? '').trim()}><Plus size={14} />{t('dash.prod.addValue')}</button>
                </div>
                <span className="t-helper">{t('dash.prod.valueHint')}</span>
              </div>
            ))}
            <div className="row" style={{ flexWrap: 'wrap' }}>
              {opts.length < MAX_OPTIONS && (
                <button className="btn btn-secondary btn-sm" onClick={() => setOpts((o) => [...o, { name: '', values: [] }])}><Plus size={14} />{t('dash.prod.addOption')}</button>
              )}
              {opts.length < MAX_OPTIONS && shortcuts.map((k) => (
                <button key={k} type="button" className="btn btn-text btn-sm" onClick={() => setOpts((o) => [...o, { name: t('dash.prod.opt.' + k), values: [] }])}>+ {t('dash.prod.opt.' + k)}</button>
              ))}
            </div>
            {tooMany && <p className="err" role="alert">{t('dash.prod.tooMany')}</p>}
            {rows.length > 0 && !tooMany && (
              <div className="d-stack" style={{ gap: 8 }}>
                <p className="d-sub" style={{ margin: 0 }}>{t('dash.prod.sameAsBase')}</p>
                <div style={{ overflowX: 'auto' }}>
                  <table className="d-vtable">
                    <thead><tr><th>{t('dash.prod.variant')}</th><th>{t('dash.prod.fPrice')}</th>{track && <th>{t('dash.prod.stock')}</th>}</tr></thead>
                    <tbody>
                      {rows.map((c) => {
                        const k = c.join(' / ')
                        return (
                          <tr key={k}>
                            <td style={{ whiteSpace: 'nowrap', paddingRight: 12 }}>{k}</td>
                            <td><MoneyInput small width={130} value={vprice(k)} onChange={(v) => vset(k, { price: v })} label={`${k} ${t('dash.prod.fPrice')}`} /></td>
                            {track && <td><input className={`input ${errors.stock && vdata[k]?.stock == null ? 'error' : ''}`} style={{ minHeight: 32, width: 84 }} inputMode="numeric" placeholder="0" aria-label={`${k} ${t('dash.prod.stock')}`} value={vdata[k]?.stock ?? ''} onChange={(e) => { const d = e.target.value.replace(/\D/g, ''); vset(k, { stock: d ? Number(d) : undefined }) }} /></td>}
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>

        <div className="d-stack">
          <section className="d-card pad d-stack">
            <SwitchRow label={t('dash.prod.track')} line={t('dash.prod.trackLine')} checked={track} onChange={setTrack} />
            {track && rows.length === 0 && (
              <Field label={t('dash.prod.stockQty')} error={errors.stock}>
                <input className={`input ${errors.stock ? 'error' : ''}`} inputMode="numeric" placeholder={t('dash.prod.stockPh')} value={stock ?? ''} onChange={(e) => { const d = e.target.value.replace(/\D/g, ''); setStock(d ? Number(d) : undefined) }} style={{ maxWidth: 140 }} />
              </Field>
            )}
            {track && rows.length > 0 && <p className={errors.stock ? 'err' : 'd-sub'} style={{ margin: 0 }}>{errors.stock || t('dash.prod.stockPerVariant')}</p>}
            {track && <SwitchRow label={t('dash.prod.hideSold')} line={t('dash.prod.hideSoldLine')} checked={hideSold} onChange={setHideSold} />}
            <hr className="d-divider" />
            <Field label={t('dash.prod.weight')} help={t('dash.prod.weightHelp')}>
              <div className="row"><input className="input" inputMode="numeric" value={weight} placeholder="500" onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ''))} style={{ maxWidth: 120 }} /><span className="d-sub">g</span></div>
            </Field>
          </section>
          <p className="d-note" style={{ margin: 0 }}><Info size={14} />{t('dash.prod.liveNote')}</p>
        </div>
      </div>

      <div className="d-sticky-save">
        <button className="btn btn-primary btn-lg" onClick={save}>{hidden && !existing ? t('dash.prod.saveHidden') : t('core.save')}</button>
        <button className="btn btn-text" onClick={() => navigate('/dashboard/products')}>{t('core.cancel')}</button>
        <span className="spacer" />
        {existing && <button className="btn btn-danger" onClick={() => setConfirmDel(true)}><Trash2 size={14} />{t('core.delete')}</button>}
      </div>

      {confirmDel && existing && (
        <Modal
          title={t('dash.prod.delTitle')}
          onClose={() => setConfirmDel(false)}
          footer={<>
            <button className="btn btn-text" onClick={() => setConfirmDel(false)}>{t('core.cancel')}</button>
            <button className="btn btn-danger" onClick={delProduct}>{t('dash.prod.delForGood')}</button>
            <button className="btn btn-primary" onClick={() => { app.setProductHidden(existing.id, true); app.toast(t('dash.prod.nowHidden')); navigate('/dashboard/products') }}>{t('dash.prod.hideInstead')}</button>
          </>}
        >
          <p style={{ margin: 0 }}>{t('dash.prod.delLine2', { name: existing.name })}</p>
        </Modal>
      )}
    </>
  )
}
