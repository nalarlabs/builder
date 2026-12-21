import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import type { Locale, StoreDoc } from '../types'

export function useWinWidth() {
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

export function slugify(name: string) {
  const s = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  if (s.length >= 3) return s
  // Thai or very short names have no Latin letters: derive a stable short address from the name instead of one shared word.
  let h = 0
  for (const c of name.trim()) h = (Math.imul(h, 31) + c.codePointAt(0)!) >>> 0
  return (s ? s + '-' : 'shop-') + h.toString(36).slice(0, 5)
}

/** A decorative QR look-alike. Not scannable: the prototype never makes real codes. */
export function FakeQr({ seed, size = 132 }: { seed: string; size?: number }) {
  const N = 25
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296)
  const cells: JSX.Element[] = []
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push(<rect key={x + '-' + y} x={x} y={y} width={1} height={1} />)
  const finder = (x: number, y: number) => (
    <g key={x + ',' + y}>
      <rect x={x} y={y} width={7} height={7} /><rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" /><rect x={x + 2} y={y + 2} width={3} height={3} />
    </g>
  )
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} style={{ background: '#fff', borderRadius: 8, border: '1px solid var(--color-border)' }} aria-hidden>
      {cells}{finder(0, 0)}{finder(N - 7, 0)}{finder(0, N - 7)}
    </svg>
  )
}

export function copyText(t: string) {
  try { navigator.clipboard?.writeText(t) } catch { /* demo */ }
}

// ---------- live / draft state: one source for editor, preview and dashboard ----------
export const sameDoc = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)

/** True when the draft differs from what buyers see (or nothing is live yet). */
export function useDirty() {
  const live = useApp((s) => s.live)
  const draft = useApp((s) => s.draft)
  return useMemo(() => !live || !sameDoc(live, draft), [live, draft])
}
/** Changes waiting to publish. Never 0 while the draft differs from live (undo after a publish). */
export function useChangeCount() {
  const n = useApp((s) => s.changesSincePublish)
  const live = useApp((s) => s.live)
  const dirty = useDirty()
  return live && dirty ? Math.max(n, 1) : live ? 0 : n
}
export type LiveStatus = 'never' | 'live' | 'draft'
export function useLiveStatus(): LiveStatus {
  const live = useApp((s) => s.live)
  const dirty = useDirty()
  return !live ? 'never' : dirty ? 'draft' : 'live'
}
export function storeLink(name: string) { return `https://${slugify(name)}.proseller.shop` }

/** "9 minutes ago" in the owner's language (past tense). */
export function relativeTime(iso: string, locale: Locale, justNow: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000
  const abs = Math.abs(diff)
  if (abs < 60) return justNow
  const tag = locale === 'th' ? 'th-TH' : locale === 'id' ? 'id-ID' : 'en-GB'
  const rtf = new Intl.RelativeTimeFormat(tag, { numeric: 'auto' })
  if (abs < 3600) return rtf.format(Math.round(diff / 60), 'minute')
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), 'hour')
  if (abs < 86400 * 30) return rtf.format(Math.round(diff / 86400), 'day')
  return rtf.format(Math.round(diff / (86400 * 30)), 'month')
}

export interface EmptyField { sectionId: string; itemId?: string; field: string }
/**
 * Text fields on visible sections that are still empty (they carry a `<field>Hint`).
 * Local copy of the logic of emptyFields() in storefront/placeholders.ts (not there yet when written).
 */
export function findEmptyFields(doc: StoreDoc): EmptyField[] {
  const out: EmptyField[] = []
  const scan = (props: Record<string, any>, sectionId: string, itemId?: string) => {
    for (const k of Object.keys(props)) {
      if (!k.endsWith('Hint') || k.length <= 4) continue
      const field = k.slice(0, -4)
      if (field in props && typeof props[field] === 'string' && !props[field].trim()) out.push({ sectionId, itemId, field })
    }
  }
  for (const s of doc.sections) {
    if (s.hidden) continue
    scan(s.props, s.id)
    for (const it of s.items ?? []) scan(it.props, s.id, it.id)
  }
  return out
}
