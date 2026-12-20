// Small shared UI kit for owner screens (ui-system.md). Keep it tiny; screens add their own CSS.
import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import type { Locale } from '../types'

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} className="toggle" onClick={() => onChange(!checked)} />
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Field({ label, help, error, children }: { label: string; help?: string; error?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="t-label">{label}</span>
      {children}
      {error ? <span className="err">{error}</span> : help ? <span className="t-helper">{help}</span> : null}
    </label>
  )
}

export function Modal({ title, onClose, children, footer, wide }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const t = useT()
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} style={wide ? { width: 'min(880px, 100%)' } : undefined}>
        <div className="modal-head">
          <h2 className="t-heading">{title}</h2>
          <button className="btn btn-text btn-icon" onClick={onClose} aria-label={t('core.close')}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}

export function Toasts() {
  const toasts = useApp((s) => s.toasts)
  const dismiss = useApp((s) => s.dismissToast)
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <span>{t.text}</span>
          {t.action && (
            <button onClick={() => { t.action!.run(); dismiss(t.id) }}>{t.action.label}</button>
          )}
        </div>
      ))}
    </div>
  )
}

const LANGS: { value: Locale; label: string }[] = [
  { value: 'th', label: 'ไทย' },
  { value: 'id', label: 'Indonesia' },
  { value: 'en', label: 'English' },
]

/** Owner UI language. Changing it never changes the store's own content language. */
export function UiLanguageSelect({ compact }: { compact?: boolean }) {
  const t = useT()
  const l = useApp((s) => s.uiLocale)
  const set = useApp((s) => s.setUiLocale)
  return (
    <select className="select ui-lang-select" style={{ width: compact ? 110 : 160 }} aria-label={t('core.language')} value={l} onChange={(e) => set(e.target.value as Locale)}>
      {LANGS.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}
