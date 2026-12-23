'use client'
import { parsePrice, type Currency } from '@store/schema'
import { priceText } from './logic'

/** A price box with the currency sign inside. Separators are added when the seller leaves it. */
export function MoneyInput({ name, value, onChange, currency, label, invalid, placeholder }: { name?: string; value: string; onChange: (v: string) => void; currency: Currency; label?: string; invalid?: boolean; placeholder?: string }) {
  const tidy = () => { const n = parsePrice(value, currency); if (n !== null) onChange(priceText(n, currency)) }
  return (
    <span className="d-money">
      <span className="d-money-sign" aria-hidden>{currency === 'THB' ? '฿' : 'Rp'}</span>
      <input name={name} className={`input ${invalid ? 'error' : ''}`} inputMode={currency === 'THB' ? 'decimal' : 'numeric'} autoComplete="off" maxLength={18}
        aria-label={label} aria-invalid={invalid || undefined} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} onBlur={tidy} />
    </span>
  )
}
