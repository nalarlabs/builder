// Settings layout: sub navigation (side on laptop, chips on phone) and the six sections.
import { useT } from '../i18n'
import { PageHead } from './lib'
import { SetOrdering } from './SetOrdering'
import { SetPayments } from './SetPayments'
import { SetDelivery } from './SetDelivery'
import { SetDomain } from './SetDomain'
import { SetStore, SetStaff } from './SetStore'

const TABS = ['store', 'ordering', 'payments', 'delivery', 'domain', 'staff'] as const

export function SettingsRoute({ parts }: { parts: string[] }) {
  const t = useT()
  const cur = (TABS as readonly string[]).includes(parts[0]) ? parts[0] : 'store'
  let body
  switch (cur) {
    case 'store': body = <SetStore />; break
    case 'ordering': body = <SetOrdering />; break
    case 'delivery': body = <SetDelivery />; break
    case 'domain': body = <SetDomain />; break
    case 'staff': body = <SetStaff />; break
    case 'payments': body = <SetPayments />; break
    default: body = <SetStore />
  }
  return (
    <>
      <PageHead title={t('dash.set.title')} />
      <div className="d-set">
        <nav className="d-subnav" aria-label={t('dash.set.title')}>
          {TABS.map((k) => (
            <a key={k} href={'#/dashboard/settings/' + k} aria-current={cur === k ? 'page' : undefined}>{t('dash.set.' + k)}</a>
          ))}
        </nav>
        <div className="d-stack" style={{ gap: 20, minWidth: 0 }}>{body}</div>
      </div>
    </>
  )
}
