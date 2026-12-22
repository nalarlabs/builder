// Tiny hash router: #/editor, #/shop/product/p1 ... Keeps the prototype a static site.
import { useEffect, useRef, useState } from 'react'

export function currentPath(): string {
  const h = window.location.hash.replace(/^#/, '')
  return h || '/'
}

export function navigate(path: string) {
  if (currentPath() === path) return
  window.location.hash = path
}

/** Go to a page that takes the place of this one in the browser history. An open gallery's history entry goes first. */
export function goInstead(path: string) {
  const go = () => window.location.replace('#' + path)
  if (!window.history.state?.gallery) return go()
  window.addEventListener('popstate', () => setTimeout(go), { once: true })
  window.history.back()
}

/** While a full-screen layer is open, the browser's Back button (and the phone's back swipe) closes it instead of leaving the page. */
export function useBackCloses(back: () => boolean) {
  const run = useRef(back)
  run.current = back
  const timer = useRef<number>()
  useEffect(() => {
    clearTimeout(timer.current)
    const mark = () => window.history.pushState({ gallery: true }, '')
    if (!window.history.state?.gallery) mark()
    const on = () => { if (!window.history.state?.gallery && !run.current()) mark() }
    window.addEventListener('popstate', on)
    return () => {
      window.removeEventListener('popstate', on)
      timer.current = window.setTimeout(() => { if (window.history.state?.gallery) window.history.back() })
    }
  }, [])
}

export function useRoute(): { path: string; parts: string[]; query: URLSearchParams } {
  const [path, setPath] = useState(currentPath())
  useEffect(() => {
    const on = () => {
      setPath(currentPath())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const [p, q] = path.split('?')
  return { path: p, parts: p.split('/').filter(Boolean), query: new URLSearchParams(q ?? '') }
}
