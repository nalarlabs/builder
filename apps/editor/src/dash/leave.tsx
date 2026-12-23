'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useT } from '@/lib/words'
import { Modal } from '@/ui/kit'

/** Asks before unsaved typing is lost: on links inside the app, and when the tab is closed or reloaded. */
const BACK = 'back'
const unsavedForms = new Set<object>()
let guarded = false
export function useLeaveGuard(dirty: boolean) {
  const t = useT(), router = useRouter()
  const [to, setTo] = useState<string | null>(null)
  const off = useRef(false)
  // Back: one extra entry in the history stands in front of the form, so there is a moment to ask
  useEffect(() => {
    const me = {}
    if (dirty) { unsavedForms.add(me); if (!window.history.state?.guard) window.history.pushState({ guard: 1 }, ''); guarded = true }
    const pop = () => {
      if (window.history.state?.guard || off.current) return
      if (dirty) { window.history.pushState({ guard: 1 }, ''); setTo(BACK) }
      else if (guarded && !unsavedForms.size) { guarded = false; window.history.back() } // saved meanwhile: just go
    }
    window.addEventListener('popstate', pop)
    return () => { unsavedForms.delete(me); window.removeEventListener('popstate', pop) }
  }, [dirty])
  useEffect(() => () => { guarded = false }, [])
  useEffect(() => {
    if (!dirty) return
    const unload = (e: BeforeUnloadEvent) => { if (!off.current) e.preventDefault() }
    // on window in the capture phase, so it runs before the link does anything
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (off.current || !a || a.target === '_blank' || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
      const u = new URL(a.href)
      if (u.origin !== location.origin) return
      e.preventDefault(); e.stopImmediatePropagation() // one question, even with two forms unsaved
      setTo(u.pathname + u.search)
    }
    window.addEventListener('beforeunload', unload)
    window.addEventListener('click', click, true)
    return () => { window.removeEventListener('beforeunload', unload); window.removeEventListener('click', click, true) }
  }, [dirty])
  const question = to !== null && (
    <Modal title={t('dash.leave.title')} onClose={() => setTo(null)} footer={<>
      <button className="btn btn-danger" onClick={() => { off.current = true; if (to === BACK) window.history.go(-2); else router.push(to) }}>{t('dash.leave.go')}</button>
      <button className="btn btn-primary" onClick={() => setTo(null)}>{t('dash.leave.stay')}</button>
    </>}><p>{t('dash.leave.line')}</p></Modal>
  )
  /** For leaving on purpose, after saving or deleting. */
  return { question, release: () => { off.current = true } }
}
