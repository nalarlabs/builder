'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { setNav } from '@/lib/nav'
import { setWords, useT } from '@/lib/words'
import type { EditorState } from '@/server/stores'
import { Modal, Toasts } from '@/ui/kit'
import { errorKey } from '@/lib/api'
import { useApp, type Site } from './app'
import { settle, startSaving } from './save'

/** `site` addresses hold {slug}, because the seller may still change it. */
export const useStoreAddress = () => { const site = useApp((s) => s.site), slug = useApp((s) => s.store.slug); return { url: site.storeUrl.replace('{slug}', slug), host: site.storeHost.replace('{slug}', slug) } }

/** Everything under /stores/<id>: the store's data in the browser, saving, toasts and the questions about saving. */
export function StoreApp({ state, email, site, children }: { state: EditorState; email: string; site: Site; children: ReactNode }) {
  const t = useT(), router = useRouter(), id = state.store.id
  const [ready, setReady] = useState(false)
  setWords(t)
  // Only in the browser: this state must never exist on the server, where sellers would share it.
  useLayoutEffect(() => { useApp.getState().load(state, site, email); setNav(router, id); setReady(true) }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ready) return
    return startSaving((kind) => useApp.getState().toast(t(kind === 'older' ? 'editor.recovered.older' : 'editor.recovered')))
  }, [ready, id]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!ready) return <main className="plain" aria-busy="true"><p className="t-warm">{t('core.loading')}</p></main>
  return <>{children}<Toasts /><SaveQuestion /></>
}

/** Two tabs or phones changed the same store, or the seller was signed out while working. */
function SaveQuestion() {
  const t = useT(), save = useApp((s) => s.save), toast = useApp((s) => s.toast)
  const [busy, setBusy] = useState(false)
  if (save === 'signedout') return (
    <Modal title={t('editor.out.h')} footer={<a className="btn btn-primary" href="/signin">{t('editor.out.go')}</a>}><p>{t('editor.out.lead')}</p></Modal>
  )
  if (save !== 'conflict') return null
  const choose = async (c: 'newer' | 'mine') => { setBusy(true); try { await settle(c); toast(t(c === 'mine' ? 'editor.two.keptMine' : 'editor.two.tookNewer')) } catch (e) { toast(t(errorKey(e))) } finally { setBusy(false) } }
  return (
    <Modal title={t('editor.two.h')} footer={<>
      <button className="btn btn-secondary" disabled={busy} onClick={() => choose('mine')}>{t('editor.two.mine')}</button>
      <button className="btn btn-primary" disabled={busy} onClick={() => choose('newer')}>{t('editor.two.newer')}</button>
    </>}><p>{t('editor.two.lead')}</p></Modal>
  )
}
