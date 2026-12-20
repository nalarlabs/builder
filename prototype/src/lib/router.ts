// Tiny hash router: #/editor, #/shop/product/p1 ... Keeps the prototype a static site.
import { useEffect, useState } from 'react'

export function currentPath(): string {
  const h = window.location.hash.replace(/^#/, '')
  return h || '/'
}

export function navigate(path: string) {
  if (currentPath() === path) return
  window.location.hash = path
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
