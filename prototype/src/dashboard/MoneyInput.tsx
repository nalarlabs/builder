// Money field: currency sign inside the field, thousand separators while typing, numeric keypad, whole numbers only.
import { useLayoutEffect, useRef } from 'react'
import { useApp } from '../state/store'
import { groupDigits } from '../storefront/delivery'

interface Props {
  value: number | undefined
  onChange: (v: number | undefined) => void
  label?: string
  invalid?: boolean
  placeholder?: number
  width?: number
  small?: boolean
}

export function MoneyInput({ value, onChange, label, invalid, placeholder, width = 180, small }: Props) {
  const country = useApp((s) => s.country)
  const ref = useRef<HTMLInputElement>(null)
  const digitsBefore = useRef<number | null>(null)
  const text = value == null ? '' : groupDigits(value, country)
  const sign = country === 'TH' ? '฿' : 'Rp'

  // Keep the caret next to the same digit after the separators change.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || digitsBefore.current == null) return
    let n = digitsBefore.current, i = 0
    while (i < el.value.length && n > 0) { if (/\d/.test(el.value[i])) n--; i++ }
    el.setSelectionRange(i, i)
    digitsBefore.current = null
  })

  return (
    <span className="d-money" style={{ width }}>
      <span className="d-money-sign" aria-hidden>{sign}</span>
      <input
        ref={ref}
        className={`input ${invalid ? 'error' : ''}`}
        style={small ? { minHeight: 32 } : undefined}
        inputMode="numeric"
        autoComplete="off"
        aria-label={label}
        value={text}
        placeholder={placeholder != null ? groupDigits(placeholder, country) : undefined}
        onChange={(e) => {
          const el = e.target
          digitsBefore.current = el.value.slice(0, el.selectionStart ?? el.value.length).replace(/\D/g, '').length
          const d = el.value.replace(/\D/g, '').slice(0, 9)
          onChange(d ? Number(d) : undefined)
        }}
      />
    </span>
  )
}
