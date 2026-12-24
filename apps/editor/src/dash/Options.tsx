'use client'
import { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { MAX_OPTIONS, MAX_VARIANTS, variantKeys, type Currency } from '@store/schema'
import { useT } from '@/lib/words'
import { cleanValue, digits, usedOptions, type Errors, type Form, type Option, type Variant } from './logic'
import { MoneyInput } from './MoneyInput'

const SHORTCUTS = ['size', 'colour', 'model']
const MAX_VALUES = 50

export function Options({ form, set, currency, errors }: { form: Form; set: (x: Partial<Form>) => void; currency: Currency; errors: Errors }) {
  const t = useT()
  const { options, variants, track } = form
  const rows = variantKeys(usedOptions(options))
  const tooMany = rows.length > MAX_VARIANTS
  const change = (i: number, x: Partial<Option>) => set({ options: options.map((o, j) => (j === i ? { ...o, ...x } : o)) })
  const variant = (k: string, x: Variant) => set({ variants: { ...variants, [k]: { ...variants[k], ...x } } })
  const add = (name: string) => set({ options: [...options, { name, values: [] }] })

  return (
    <section className="d-card pad d-stack" aria-labelledby="opt-h">
      <div>
        <h2 id="opt-h" className="t-title">{t('dash.prod.options')}</h2>
        <p className="d-sub d-p">{t('dash.prod.optionsLine')}</p>
      </div>
      {options.map((o, i) => <OptionBox key={i} o={o} onChange={(x) => change(i, x)} onRemove={() => set({ options: options.filter((_, j) => j !== i) })} invalid={!!errors.options && !o.name.trim()} />)}
      {options.length < MAX_OPTIONS && (
        <div className="d-acts">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => add('')}><Plus size={14} aria-hidden />{t('dash.prod.addOption')}</button>
          {SHORTCUTS.map((k) => t(`dash.prod.opt.${k}`)).filter((name) => !options.some((o) => o.name === name)).map((name) => (
            <button key={name} type="button" className="btn btn-text btn-sm" onClick={() => add(name)}>+ {name}</button>
          ))}
        </div>
      )}
      {(errors.options || tooMany) && <p className="err d-p" role="alert">{t(tooMany ? 'dash.prod.tooMany' : errors.options!)}</p>}
      {rows.length > 0 && !tooMany && (
        <div className="d-stack d-tight">
          <p className="d-sub d-p">{t('dash.prod.sameAsBase')}</p>
          {(errors.variants || errors.stock) && <p className="err d-p" role="alert">{t((errors.variants || errors.stock)!)}</p>}
          <ul className="d-list">
            {rows.map((k) => (
              <li key={k} className="d-vrow">
                <span className="d-vname">{k}</span>
                <MoneyInput value={variants[k]?.price ?? ''} onChange={(price) => variant(k, { price })} currency={currency} placeholder={form.price} label={t('dash.prod.priceOf', { name: k })} invalid={!!errors.variants && !!variants[k]?.price} />
                {track && <input className={`input d-qty ${errors.stock && !variants[k]?.stock ? 'error' : ''}`} inputMode="numeric" placeholder={t('dash.prod.qtyPh')} aria-label={t('dash.prod.stockOf', { name: k })} aria-invalid={(!!errors.stock && !variants[k]?.stock) || undefined}
                  value={variants[k]?.stock ?? ''} onChange={(e) => variant(k, { stock: digits(e.target.value) })} />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

function OptionBox({ o, onChange, onRemove, invalid }: { o: Option; onChange: (x: Partial<Option>) => void; onRemove: () => void; invalid: boolean }) {
  const t = useT()
  const [typed, setTyped] = useState('')
  // also on leaving the box, so a value typed but not added is not lost on Save
  const addValue = () => {
    const v = cleanValue(typed)
    if (v && !o.values.includes(v) && o.values.length < MAX_VALUES) onChange({ values: [...o.values, v] })
    setTyped('')
  }
  return (
    <div className="d-opt">
      <div className="row">
        <input className={`input ${invalid ? 'error' : ''}`} value={o.name} maxLength={30} onChange={(e) => onChange({ name: e.target.value })} aria-label={t('dash.prod.optName')} aria-invalid={invalid || undefined} placeholder={t('dash.prod.optNamePh')} />
        <button type="button" className="btn btn-text btn-icon" aria-label={t('dash.prod.removeOption', { name: o.name })} onClick={onRemove}><Trash2 size={16} aria-hidden /></button>
      </div>
      {o.values.length > 0 && (
        <div className="d-acts">
          {o.values.map((v) => (
            <span key={v} className="d-tag"><span>{v}</span><button type="button" aria-label={t('dash.prod.removeValue', { name: v })} onClick={() => onChange({ values: o.values.filter((x) => x !== v) })}><X size={12} aria-hidden /></button></span>
          ))}
        </div>
      )}
      <div className="row">
        <input className="input" value={typed} maxLength={40} placeholder={t('dash.prod.optValuePh')} aria-label={t('dash.prod.optValue')} enterKeyHint="enter"
          onChange={(e) => setTyped(e.target.value)} onBlur={addValue} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); addValue() } }} />
        <button type="button" className="btn btn-secondary btn-sm" onClick={addValue} disabled={!typed.trim()}><Plus size={14} aria-hidden />{t('dash.prod.addValue')}</button>
      </div>
    </div>
  )
}
