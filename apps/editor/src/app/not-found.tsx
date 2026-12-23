import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
export default async function NotFound() {
  const t = await getTranslations()
  return <main className="plain"><h1 className="t-heading">{t('gone_h')}</h1><p>{t('gone_lead')}</p><Link className="btn btn-primary btn-lg" href="/">{t('gone_home')}</Link></main>
}
