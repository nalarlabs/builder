'use client'
// Saves the design by itself, a moment after every change.
//  * A save names the revision it started from. If something newer was saved elsewhere the server refuses, and the
//    seller chooses which one to keep. Nothing is ever overwritten without asking.
//  * Until the server has it, a copy stays in this browser: closing the tab or losing the connection loses nothing.
import type { StoreDoc } from '@store/schema'
import { ApiError, call } from '@/lib/api'
import type { EditorState } from '@/server/stores'
import { channel, replaceDoc, useApp } from './app'

const WAIT = 700
const get = useApp.getState, set = useApp.setState
let timer: ReturnType<typeof setTimeout> | undefined, running: Promise<void> | undefined, tries = 0, tab = ''
export const unsaved = () => get().draft !== get().saved

// ---------- the copy in this browser ----------
interface Copy { base: number; doc: StoreDoc; at: string }
const prefix = () => `draft-copy:${get().store.id}:`
function keepCopy() {
  try { if (unsaved()) localStorage.setItem(prefix() + tab, JSON.stringify({ base: get().base, doc: get().draft, at: new Date().toISOString() } satisfies Copy)); else localStorage.removeItem(prefix() + tab) } catch { /* storage full or off: saving to the server still works */ }
}
/** Copies left behind by tabs that are closed now. A tab that is still open holds a lock with its name. */
async function leftCopies(): Promise<{ key: string; copy: Copy }[]> {
  const out: { key: string; copy: Copy }[] = []
  try {
    const open = new Set((await navigator.locks?.query())?.held?.map((l) => l.name))
    for (const key of Object.keys(localStorage).filter((k) => k.startsWith(prefix()))) {
      if (open.has('tab:' + key.slice(prefix().length))) continue
      try { const copy = JSON.parse(localStorage.getItem(key)!) as Copy; if (copy.doc?.sections) out.push({ key, copy }) } catch { localStorage.removeItem(key) }
    }
  } catch { /* private window */ }
  return out.sort((a, b) => b.copy.at.localeCompare(a.copy.at))
}

// ---------- saving ----------
async function send(keepalive = false): Promise<void> {
  const { draft, base, store } = get()
  try {
    const r = await call<{ revision: number }>('PUT', `/api/stores/${store.id}/draft`, { doc: draft, base }, { keepalive })
    tries = 0
    if (get().store.id !== store.id) return
    set({ base: r.revision, saved: draft, save: get().draft === draft ? 'saved' : 'saving' })
    keepCopy()
    channel()?.postMessage({ storeId: store.id, what: 'draft', revision: r.revision })
  } catch (e) {
    const code = e instanceof ApiError ? e.code : 'server'
    if (code === 'newer_draft') {
      // the answer to our own save got lost on the way: the server already has exactly this
      const now = await call<EditorState>('GET', `/api/stores/${store.id}`).catch(() => null)
      if (now && same(now.draft.doc, draft)) { set({ base: now.draft.revision, saved: draft, save: get().draft === draft ? 'saved' : 'saving' }); keepCopy(); return }
      set({ save: 'conflict' })
    } else if (code === 'signed_out') set({ save: 'signedout' })
    else if (code === 'invalid' || code === 'not_found' || code === 'too_big') set({ save: 'error' })
    else { tries++; set({ save: 'offline' }); clearTimeout(timer); timer = setTimeout(kick, Math.min(30_000, 1500 * 2 ** tries)) }
  }
}
const stuck = () => ['conflict', 'signedout'].includes(get().save)
function kick() {
  clearTimeout(timer)
  if (running || !unsaved() || stuck()) return
  if (get().save !== 'offline') set({ save: 'saving' })
  running = send().finally(() => { running = undefined; if (unsaved() && !stuck() && get().save !== 'offline' && get().save !== 'error') kick() })
}
/** Saves now and waits for it (before Publish). False = not saved, the status says why. */
export async function saveNow(): Promise<boolean> {
  for (let i = 0; i < 4 && (running || unsaved()); i++) { if (stuck()) return false; if (!running) kick(); await running; if (get().save === 'offline' || get().save === 'error') return false }
  return !unsaved()
}
const sortKeys = (x: unknown): unknown => (Array.isArray(x) ? x.map(sortKeys) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, sortKeys(v)])) : x)
/** Same content, whatever order the database gives the keys back in. */
export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b))

/** Takes the newer design from the server. The one on screen goes into Undo, so it is one click away. */
function take(s: EditorState) {
  const { draft } = get(), next = s.draft.doc
  const differs = !same(draft, next)
  set((x) => ({ store: s.store, products: s.products, live: s.live, base: s.draft.revision, saved: next, draft: next, save: 'saved', selection: {}, words: next.language, ...(differs ? { past: [...x.past, draft].slice(-100), future: [] } : {}) }))
  keepCopy()
}
/** The seller's choice when two tabs or phones changed the same store. */
export async function settle(choice: 'newer' | 'mine') {
  const s = await call<EditorState>('GET', `/api/stores/${get().store.id}`)
  if (choice === 'newer') return take(s)
  set((x) => ({ store: s.store, products: s.products, live: s.live, base: s.draft.revision, saved: s.draft.doc, save: 'saving', past: [...x.past, s.draft.doc].slice(-100) }))
  kick()
}

/** Has anything newer been saved elsewhere? Asked when this tab comes back to the front. */
async function look() {
  if (document.visibilityState !== 'visible' || !navigator.onLine || running || stuck()) return
  const { store, base } = get()
  try {
    const r = await call<{ revision: number; contentRev: number }>('GET', `/api/stores/${store.id}/state`)
    if (running) return
    if (r.revision > get().base && r.revision !== base) { if (unsaved()) set({ save: 'conflict' }); else take(await get().refresh()) } else if (r.contentRev !== get().store.contentRev) await get().refresh()
  } catch (e) { if (e instanceof ApiError && e.code === 'signed_out') set({ save: 'signedout' }) }
}

/** Starts watching. Called once per opened store; the answer stops it. */
export function startSaving(onRecovered: (kind: 'restored' | 'older') => void): () => void {
  tab = Math.random().toString(36).slice(2, 10)
  let release = () => {}
  navigator.locks?.request('tab:' + tab, () => new Promise<void>((ok) => { release = ok })).catch(() => {})
  const stop = useApp.subscribe((s, p) => {
    if (s.draft === p.draft || s.store?.id !== p.store?.id) return
    keepCopy()
    if (stuck()) return
    // undone back to what the server has, before the save began: there is nothing left to save
    if (!unsaved()) { if (!running && s.save !== 'saved') { clearTimeout(timer); tries = 0; set({ save: 'saved' }) } return }
    if (s.save === 'saved' || s.save === 'error') set({ save: 'saving' })
    if (get().save === 'offline') return
    clearTimeout(timer)
    timer = setTimeout(kick, WAIT)
  })
  const online = () => { tries = 0; if (get().save === 'offline') set({ save: 'saving' }); kick(); void look() }
  const hide = () => { if (document.visibilityState === 'hidden' && unsaved() && !running && !stuck()) { clearTimeout(timer); running = send(JSON.stringify(get().draft).length < 50_000).finally(() => { running = undefined; if (unsaved()) kick() }) } else void look() }
  const leave = (e: BeforeUnloadEvent) => { if (unsaved()) e.preventDefault() }
  const heard = (e: MessageEvent) => { if (e.data?.storeId === get().store.id) void look() }
  window.addEventListener('online', online)
  window.addEventListener('focus', look)
  document.addEventListener('visibilitychange', hide)
  window.addEventListener('beforeunload', leave)
  channel()?.addEventListener('message', heard)
  // work that never reached the server last time
  void leftCopies().then((all) => {
    if (!all.length || unsaved()) return
    const { key, copy } = all[0]
    for (const c of all) localStorage.removeItem(c.key)
    if (same(copy.doc, get().draft)) return
    const older = copy.base < get().base
    void key
    // newer work exists on the server: it stays, and the copy goes into Undo instead of on top of it
    if (older) set((x) => ({ future: [], past: [...x.past, copy.doc] }))
    else get().updateDraft((d) => replaceDoc(d, copy.doc))
    onRecovered(older ? 'older' : 'restored')
  })
  return () => {
    stop(); release(); clearTimeout(timer)
    window.removeEventListener('online', online); window.removeEventListener('focus', look); document.removeEventListener('visibilitychange', hide); window.removeEventListener('beforeunload', leave); channel()?.removeEventListener('message', heard)
    if (unsaved() && !stuck()) void send(true)
  }
}
