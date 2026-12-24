'use client'
// The draft with no editor around it, exactly as buyers would see it.
import { useState } from 'react'
import { Monitor, Pencil, Smartphone } from 'lucide-react'
import type { Locale } from '@store/schema'
import { go } from '@/lib/nav'
import { useT, useUiLocale } from '@/lib/words'
import { useApp } from '@/state/app'
import { useChanges } from '@/state/changes'
import { Segmented } from '@/ui/kit'
import { Frame, useNarrow } from './Frame'
import { StoreView, type StorePage } from './StoreView'

export const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', th: 'ไทย', id: 'Bahasa Indonesia' }
const wide = () => window.innerWidth >= 1280

export function Preview({ device: start }: { device: 'desktop' | 'phone' }) {
  const t = useT(), ui = useUiLocale(), narrow = useNarrow()
  const { never, lines, now } = useChanges()
  const toast = useApp((s) => s.toast)
  const [device, setDevice] = useState(start)
  const [page, setPage] = useState<StorePage>({ at: 'home' })
  const [chosen, setLocale] = useState<Locale>()
  const locale = chosen === now.extraLanguage && chosen ? chosen : now.language
  return (
    <div className="prev ui" lang={ui}>
      <div className="prev-banner" role="status">{t(`pub.prev.banner.${never ? 'never' : lines.length ? 'draft' : 'live'}`)}</div>
      <div className="prev-stage">
        {/* a wide window is already a laptop screen: no need to scale */}
        <Frame device={narrow ? 'screen' : device === 'phone' ? 'phone' : wide() ? 'screen' : 'desktop'} scrollKey={JSON.stringify(page)}>
          <StoreView store={now} locale={locale} page={page} onGo={setPage} onLocale={setLocale} onOutside={() => toast(t('pub.prev.chat'))} />
        </Frame>
      </div>
      <div className="prev-bar">
        {!narrow && (
          <div className="seg" role="group" aria-label={t('pub.prev.screen')}>
            <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}><Monitor size={14} /> {t('core.desktop')}</button>
            <button type="button" aria-pressed={device === 'phone'} onClick={() => setDevice('phone')}><Smartphone size={14} /> {t('core.phone')}</button>
          </div>
        )}
        {now.extraLanguage && (
          <Segmented label={t('pub.prev.language')} value={locale} onChange={setLocale}
            options={[now.language, now.extraLanguage].map((l) => ({ value: l, label: LANGUAGE_NAMES[l] }))} />
        )}
        <button type="button" className="btn btn-secondary" onClick={() => go('editor')}><Pencil size={14} />{t('pub.prev.back')}</button>
        <button type="button" className="btn btn-primary" onClick={() => go('editor?publish=1')}>{t('core.publish')}</button>
      </div>
    </div>
  )
}
