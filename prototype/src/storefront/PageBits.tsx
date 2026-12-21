// Small blocks the owner can switch on or off on the store pages (see lib/pages.ts).
import { useStoreT } from '../i18n'
import { useApp } from '../state/store'
import { usePayMethods } from './payMethods'
import { Icon, Stars, useChat } from './sections/common'

/** noShip: the page already shows a delivery time, so don't say a second one. Chat only: no pay promise. */
export function TrustBadges({ noShip }: { noShip?: boolean }) {
  const t = useStoreT()
  const methods = usePayMethods()
  const delivery = useApp((s) => s.delivery)
  const chat = useChat()
  const showShip = !noShip && (delivery.set || delivery.pickup)
  if (!methods.length && !showShip && !chat.ok) return null
  return (
    <ul className="sf-badges">
      {methods.length > 0 && <li><Icon name="shield" size={18} />{t('sf.badge.secure')}</li>}
      {showShip && <li><Icon name="truck" size={18} />{t('sf.badge.ship')}</li>}
      {chat.ok && <li><Icon name="chat" size={18} />{t('sf.badge.chat')}</li>}
    </ul>
  )
}

export function Reviews() {
  const t = useStoreT()
  return (
    <section className="sf-rev" aria-label={t('sf.rev.title')}>
      <h2 className="sf-h sf-h3">{t('sf.rev.title')}</h2>
      <div className="sf-rev-list">
        {[1, 2].map((n) => (
          <figure key={n} className="sf-rev-item">
            <Stars n={5} />
            <blockquote>{t('sf.rev.' + n)}</blockquote>
            <figcaption>{t('sf.rev.' + n + 'n')}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
