// A template running live inside a frame. Used by the gallery and by onboarding.
import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n'

/** Address of the running template. fresh = no store yet, see Demo.tsx. */
export const demoAddress = (id: string, o: { keep?: boolean; products?: 'own' | 'examples'; fresh?: boolean } = {}) =>
  `${location.pathname}#/demo?theme=${id}&keep=${o.keep ? 1 : 0}&with=${o.products ?? 'examples'}${o.fresh ? '&new=1' : ''}`

export function TemplateFrame({ src, name, width, height, scale, onEscape }: { src: string; name: string; width: number; height: number; scale: number; onEscape?: () => void }) {
  const t = useT()
  const [ready, setReady] = useState('')
  const timer = useRef<number>()
  useEffect(() => () => clearTimeout(timer.current), [])
  const escape = useRef(onEscape)
  escape.current = onEscape
  // "load" fires before the demo page has drawn the store: wait for the first section
  const onLoad = (frame: HTMLIFrameElement) => {
    clearTimeout(timer.current)
    frame.contentWindow?.addEventListener('keydown', (e) => { if (e.key === 'Escape') escape.current?.() })
    let tries = 0
    const check = () => {
      if (frame.contentDocument?.querySelector('[data-section-id]') || ++tries > 60) setReady(src)
      else timer.current = window.setTimeout(check, 50)
    }
    check()
  }
  return (
    <>
      {/* a new frame per choice: changing only the address would add browser history */}
      <iframe key={src} src={src} title={t('gal.preview', { name })} onLoad={(e) => onLoad(e.currentTarget)}
        style={{ width, height, transform: scale === 1 ? undefined : `scale(${scale})` }} />
      {ready !== src && <div className="gal-loading" role="status">{t('gal.loading')}</div>}
    </>
  )
}
