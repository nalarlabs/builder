// Small shared UI kit for owner screens (ui-system.md). Keep it tiny; screens add their own CSS.
import { useEffect, useRef, type ReactNode } from 'react'
import { useRoute } from '../lib/router'
import { X } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import type { Country, Locale } from '../types'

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

/** Buyer routes: owner toasts never show there, and toasts do not follow the user to another route. */
const isBuyerRoute = (first?: string) => first === 'shop' || first === 'chat'

export function Toasts() {
  const toasts = useApp((s) => s.toasts)
  const dismiss = useApp((s) => s.dismissToast)
  const { parts } = useRoute()
  const route = parts.join('/')
  const buyer = isBuyerRoute(parts[0])
  // where each toast was first drawn: it belongs to that route and that side (owner or buyer)
  const seen = useRef(new Map<number, { route: string; buyer: boolean }>())
  for (const t of toasts) if (!seen.current.has(t.id)) seen.current.set(t.id, { route, buyer })
  useEffect(() => {
    const stale = useApp.getState().toasts.filter((t) => {
      const at = seen.current.get(t.id)
      return at && at.route !== route
    })
    if (stale.length) useApp.setState((s) => ({ toasts: s.toasts.filter((t) => !stale.some((x) => x.id === t.id)) }))
    for (const id of seen.current.keys()) if (!useApp.getState().toasts.some((t) => t.id === id)) seen.current.delete(id)
  }, [route])
  const shown = toasts.filter((t) => (seen.current.get(t.id)?.buyer ?? buyer) === buyer)
  return (
    <div className="toasts" role="status" aria-live="polite">
      {shown.map((t) => (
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

/** The screen-language list follows the country pack: TH = ไทย + English, ID = Bahasa Indonesia + English. */
const LANGS: Record<Country, { value: Locale; label: string }[]> = {
  TH: [{ value: 'th', label: 'ไทย' }, { value: 'en', label: 'English' }],
  ID: [{ value: 'id', label: 'Bahasa Indonesia' }, { value: 'en', label: 'English' }],
}

/** Owner UI language. Changing it never changes the store's own content language. */
export function UiLanguageSelect({ compact, country: forCountry }: { compact?: boolean; country?: Country }) {
  const t = useT()
  const l = useApp((s) => s.uiLocale)
  const set = useApp((s) => s.setUiLocale)
  const saved = useApp((s) => s.country)
  const country = forCountry ?? saved
  const opts = LANGS[country] ?? LANGS.TH
  // a language outside the pack (e.g. left over from another country) stays selectable until changed
  const all = opts.some((o) => o.value === l) ? opts : [...opts, ...Object.values(LANGS).flat().filter((o) => o.value === l).slice(0, 1)]
  return (
    <select className="select ui-lang-select" style={{ width: compact ? 120 : 170 }} aria-label={t('core.language')} value={l} onChange={(e) => set(e.target.value as Locale)}>
      {all.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}
