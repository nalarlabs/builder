// Small blocks the owner can switch on or off on the store pages (see lib/pages.ts).
import { useStoreT } from '../i18n'
import { Icon, Stars } from './sections/common'

export function TrustBadges() {
  const t = useStoreT()
  return (
    <ul className="sf-badges" aria-label={t('sf.badge.secure')}>
      <li><Icon name="shield" size={18} />{t('sf.badge.secure')}</li>
      <li><Icon name="truck" size={18} />{t('sf.badge.ship')}</li>
      <li><Icon name="chat" size={18} />{t('sf.badge.chat')}</li>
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
