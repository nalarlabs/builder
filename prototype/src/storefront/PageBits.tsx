// Small blocks the owner can switch on or off on the store pages (see lib/pages.ts).
import { useStoreT } from '../i18n'
import { useApp } from '../state/store'
import { usePayMethods } from './payMethods'
import { Icon, useChat } from './sections/common'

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
