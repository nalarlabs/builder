// "Screen language (only for you)": the list follows the country pack (TH: ไทย, English; ID: Bahasa Indonesia, English).
import { useApp } from '../state/store'
import { useT } from '../i18n'
import type { Locale } from '../types'

const NAME: Record<Locale, string> = { th: 'ไทย', id: 'Bahasa Indonesia', en: 'English' }

export function ScreenLang({ compact, withLabel }: { compact?: boolean; withLabel?: boolean }) {
  const t = useT()
  const country = useApp((s) => s.country)
  const cur = useApp((s) => s.uiLocale)
  const set = useApp((s) => s.setUiLocale)
  const list: Locale[] = [country === 'TH' ? 'th' : 'id', 'en']
  if (!list.includes(cur)) list.push(cur)
  const select = (
    <select className="select ui-lang-select" style={{ width: compact ? 150 : 220 }} aria-label={t('dash.lang.screen')} value={cur} onChange={(e) => set(e.target.value as Locale)}>
      {list.map((l) => <option key={l} value={l}>{NAME[l]}</option>)}
    </select>
  )
  if (!withLabel) return select
  return <span className="d-screenlang"><span className="d-sub">{t('dash.lang.screenShort')}</span>{select}</span>
}
