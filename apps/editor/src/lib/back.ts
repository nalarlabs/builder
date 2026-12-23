'use client'
import { useEffect, useRef } from 'react'

/** Back on a phone closes the open sheet first. One entry in the browser's history stands for "a sheet is open". */
export function useBackCloses(open: boolean, close: () => void) {
  const now = useRef({ open, close }), ours = useRef(false)
  now.current = { open, close }
  useEffect(() => {
    ours.current = !!window.history.state?.sheet
    const pop = () => {
      const { state } = window.history
      if (state?.sheet) { ours.current = true; return }
      if (!ours.current || state?.gallery) return
      ours.current = false
      // closed already with its own button: this press was meant for the screen
      if (now.current.open) now.current.close(); else window.history.back()
    }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  useEffect(() => { if (open && !window.history.state?.sheet) { window.history.pushState({ sheet: 1 }, ''); ours.current = true } }, [open])
}
