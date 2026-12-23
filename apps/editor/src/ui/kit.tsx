'use client'
// Small shared UI kit for the seller's screens (docs/design/ui-system.md).
import { useRouter } from 'next/navigation'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import type { Locale } from '@store/schema'
import { call } from '@/lib/api'
import { useT, useUiLocale } from '@/lib/words'
import { useApp } from '@/state/app'

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} className="toggle" onClick={() => onChange(!checked)} />
}

export function Segmented<V extends string>({ value, options, onChange, label }: { value: V; options: { value: V; label: string }[]; onChange: (v: V) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  )
}

export function Field({ label, help, error, children }: { label: string; help?: ReactNode; error?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="t-label">{label}</span>
      {children}
      {error ? <span className="err" role="alert">{error}</span> : help ? <span className="t-helper">{help}</span> : null}
    </label>
  )
}

/** Without onClose it can't be dismissed: only for questions that need an answer. Keeps the keyboard inside while open. */
export function Modal({ title, onClose, children, footer, wide }: { title: string; onClose?: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const t = useT(), id = useId(), box = useRef<HTMLDivElement>(null), close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null, el = box.current!
    if (!el.contains(before)) el.focus()
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); close.current?.() }
      if (e.key !== 'Tab') return
      const all = [...el.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')].filter((x) => x.offsetParent)
      if (!all.length) return
      const first = all[0], last = all[all.length - 1], at = document.activeElement
      if (e.shiftKey && (at === first || at === el)) { e.preventDefault(); last.focus() } else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus() }
    }
    el.addEventListener('keydown', k)
    return () => { el.removeEventListener('keydown', k); before?.focus?.() }
  }, [])
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="modal" ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={id} style={wide ? { width: 'min(880px, 100%)' } : undefined}>
        <div className="modal-head">
          <h2 className="t-heading" id={id}>{title}</h2>
          {onClose && <button className="btn btn-text btn-icon" onClick={onClose} aria-label={t('core.close')}><X size={18} /></button>}
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}

export function Toasts() {
  const toasts = useApp((s) => s.toasts), dismiss = useApp((s) => s.dismissToast)
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast"><span>{t.text}</span>{t.action && <button onClick={() => { t.action!.run(); dismiss(t.id) }}>{t.action.label}</button>}</div>
      ))}
    </div>
  )
}

/** Language of the seller's own screens. Changing it never changes the store's language. */
export function UiLanguageSelect({ signedIn }: { signedIn?: boolean }) {
  const t = useT(), l = useUiLocale(), router = useRouter()
  const set = async (locale: Locale) => {
    document.cookie = `ui-locale=${locale}; path=/; max-age=31536000; samesite=lax`
    if (signedIn) await call('PATCH', '/api/me', { locale }).catch(() => {}) // the cookie already did it for this browser
    router.refresh()
  }
  return (
    <select className="select ui-lang-select" aria-label={t('core.language')} value={l} onChange={(e) => set(e.target.value as Locale)}>
      <option value="en">English</option><option value="th">ไทย</option><option value="id">Bahasa Indonesia</option>
    </select>
  )
}
