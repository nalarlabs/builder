'use client'
// A store page inside a box of any size. Store styles measure their container, so the inner width decides the layout.
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import './preview.css'

export type FrameDevice = 'desktop' | 'phone' | 'screen'

const PHONE = '(max-width: 767px)'
const watch = (on: () => void) => { const m = matchMedia(PHONE); m.addEventListener('change', on); return () => m.removeEventListener('change', on) }
/** Is the seller on a phone? */
export const useNarrow = () => useSyncExternalStore(watch, () => matchMedia(PHONE).matches, () => false)

/** Fills its parent. desktop = a 1280 px page scaled to fit; phone = 390 px; screen = as wide as it really is. */
export function Frame({ device, scrollKey, children }: { device: FrameDevice; /** a new value goes back to the top */ scrollKey?: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null), page = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(outer.current!)
    return () => ro.disconnect()
  }, [])
  useLayoutEffect(() => { page.current?.scrollTo(0, 0) }, [scrollKey])

  const w = device === 'desktop' ? 1280 : device === 'phone' ? 390 : size.w
  const scale = device === 'desktop' ? Math.min(1, size.w / 1280) : device === 'phone' ? Math.min(1, size.w / 390, size.h / 700) : 1
  const h = device === 'screen' ? size.h : Math.min(size.h / (scale || 1), device === 'phone' ? 844 : Infinity)
  return (
    <div ref={outer} className={`fr fr-${device}`}>
      {size.w > 0 && (
        <div className="fr-box" style={{ width: w * scale, height: h * scale }}>
          <div ref={page} className="fr-page" style={{ width: w, height: h, transform: scale === 1 ? undefined : `scale(${scale})`, '--fr-h': `${h}px` } as CSSProperties}>{children}</div>
        </div>
      )}
    </div>
  )
}
