'use client'
import type { ReactNode, Ref } from 'react'
import { useT } from '@/lib/words'
import { UiLanguageSelect } from '@/ui/kit'
import './onboarding.css'

export function Shell({ children, signedIn, ref }: { children: ReactNode; signedIn?: boolean; ref?: Ref<HTMLDivElement> }) {
  const t = useT()
  return (
    <div className="onb" ref={ref}>
      <header className="onb-top"><span className="onb-brand"><span className="onb-mark" aria-hidden>P</span>{t('core.brand')}</span><span className="spacer" /><UiLanguageSelect signedIn={signedIn} /></header>
      <main className="onb-main">{children}</main>
    </div>
  )
}
export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`onb-card ${className}`}>{children}</div>
