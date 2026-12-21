// Seller's shop details on the store (TRU-05): the footer block, the return promise line, and the
// "Back to dashboard" bar. Reads only what the owner typed (useShopDetails); nothing is ever invented.
import { useShopDetails, type LinkKey } from '../dashboard/shopDetails'
import { useStoreT } from '../i18n'
import { Icon } from './sections/common'

const BRAND: Record<LinkKey, { label: string; icon: string }> = {
  shopee: { label: 'Shopee', icon: 'shop' },
  lazada: { label: 'Lazada', icon: 'shop' },
  tokopedia: { label: 'Tokopedia', icon: 'shop' },
  tiktok: { label: 'TikTok Shop', icon: 'video' },
  instagram: { label: 'Instagram', icon: 'instagram' },
  facebook: { label: 'Facebook', icon: 'facebook' },
  line: { label: 'LINE', icon: 'chat' },
}
const ORDER: LinkKey[] = ['shopee', 'lazada', 'tokopedia', 'tiktok', 'instagram', 'facebook', 'line']

/** The seller's own return promise in the store language, '' when they chose none. */
export function useReturnPromise(): string {
  const d = useShopDetails((s) => s.details)
  const t = useStoreT()
  switch (d.returnPreset) {
    case 'days7': return t('sf.ret.days7')
    case 'exchange': return t('sf.ret.exchange')
    case 'noReturn': return t('sf.ret.noReturn')
    case 'custom': return d.returnCustom.trim()
    default: return ''
  }
}

/** One calm line, e.g. next to the Order button. Nothing at all when the seller has not set a promise. */
export function ReturnLine({ className = '' }: { className?: string }) {
  const text = useReturnPromise()
  if (!text) return null
  return <p className={`sf-ret ${className}`}><Icon name="shield" size={16} /><span>{text}</span></p>
}

const href = (v: string) => (/^https?:\/\//i.test(v) ? v : /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(v) ? 'https://' + v : null)

/** Footer block: business name, city, phone, "Also on" links. Hidden entirely when empty. */
export function FooterDetails({ editing }: { editing?: boolean }) {
  const d = useShopDetails((s) => s.details)
  const t = useStoreT()
  const links = ORDER.filter((k) => d.links[k]?.trim())
  const lines = [d.businessName.trim(), d.city.trim()].filter(Boolean)
  const phone = d.phone.trim()
  const ret = useReturnPromise()
  if (!lines.length && !phone && !links.length && !ret) return null
  return (
    <div className="sf-fdet">
      {(lines.length > 0 || phone) && (
        <p className="sf-fdet-lines">
          {lines.length > 0 && <span><Icon name="pin" size={15} />{lines.join(' · ')}</span>}
          {phone && <span><Icon name="phone" size={15} />{phone}</span>}
        </p>
      )}
      {links.length > 0 && (
        <div className="sf-also">
          <span className="sf-muted">{t('sf.alsoOn')}</span>
          {links.map((k) => {
            const v = d.links[k]!.trim()
            const url = href(v)
            const inner = <><Icon name={BRAND[k].icon} size={15} />{BRAND[k].label}</>
            return url ? (
              <a key={k} className="sf-chip sf-chip-link" href={url} target="_blank" rel="noopener noreferrer" onClick={editing ? (e) => e.preventDefault() : undefined}>{inner}</a>
            ) : (
              <span key={k} className="sf-chip sf-chip-link" title={v}>{inner}</span>
            )
          })}
        </div>
      )}
      {ret && <ReturnLine />}
    </div>
  )
}

/** Small bar shown when the store was opened from the phone dashboard ("View store"). */
export function BackToDashboard() {
  const t = useStoreT()
  return (
    <div className="shop-back-dash" role="navigation">
      <a href="#/dashboard">{t('sf.backDash')}</a>
    </div>
  )
}
