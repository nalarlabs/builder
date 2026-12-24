'use client'
import { useT } from '@/lib/words'
export default function Crash({ reset }: { reset: () => void }) {
  const t = useT()
  return <main className="plain"><h1 className="t-heading">{t('crash.h')}</h1><p>{t('crash.lead')}</p><button className="btn btn-primary btn-lg" onClick={() => { reset(); location.reload() }}>{t('core.retry')}</button></main>
}
