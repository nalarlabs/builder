// #/preview — the store with no editor chrome (editor-spec 10.6).
import { useState } from 'react'
import { Link2, Monitor, SquarePen, Send, Share2, Smartphone } from '../ui/icons'
import { useApp } from '../state/store'
import { useRoute, navigate } from '../lib/router'
import { useT } from '../i18n'
import { Modal } from '../ui/kit'
import { StoreHome } from '../storefront/StoreHome'
import type { Device } from '../types'
import type { StoreLink } from '../storefront/context'
import { copyText, FakeQr, slugify, storeLink, useLiveStatus, useWinWidth } from './lib'
import './editor.css'

export function Preview() {
  const t = useT()
  const s = useApp()
  const route = useRoute()
  const w = useWinWidth()
  const [device, setDevice] = useState<Device>(route.query.get('device') === 'phone' || w < 768 ? 'phone' : 'desktop')
  const [share, setShare] = useState(false)
  const slug = slugify(s.draft.name)
  const status = useLiveStatus()
  const go = (to: StoreLink) => {
    if (to.to === 'product' || to.to === 'add-to-cart') navigate(`/shop/product/${to.productId}?mode=preview`)
    else if (to.to === 'cart') navigate('/shop/cart?mode=preview')
    else if (to.to === 'chat' || to.to === 'chat-order') s.toast(t('editor.prev.chatNote'))
  }
  const narrow = w < 768
  const store = <StoreHome doc={s.draft} width={device === 'phone' ? (narrow ? undefined : 390) : undefined} ctx={{ mode: 'preview', device, go }} />
  return (
    <div className="prev ui" lang={s.uiLocale}>
      <div className="prev-banner">{t('editor.prev.banner.' + status)}</div>
      {device === 'phone' && !narrow ? (
        <div className="prev-phone"><div className="prev-screen">{store}</div></div>
      ) : (
        <div className="prev-desk">{store}</div>
      )}
      <div className="prev-bar" role="toolbar" aria-label={t('editor.toolbar')}>
        {!narrow && <div className="seg" role="group" aria-label={t('editor.device')}>
          <button aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}><Monitor size={14} /> <span>{t('core.desktop')}</span></button>
          <button aria-pressed={device === 'phone'} onClick={() => setDevice('phone')}><Smartphone size={14} /> <span>{t('core.phone')}</span></button>
        </div>}
        <button className="btn btn-secondary" onClick={() => navigate('/editor')}><SquarePen size={14} /><span>{t('editor.prev.back')}</span></button>
        <button className="btn btn-primary" onClick={() => setShare(true)}><Share2 size={14} /><span>{t('editor.prev.share')}</span></button>
      </div>
      {share && (
        <Modal title={t('editor.prev.share')} onClose={() => setShare(false)}>
          <div className="col" style={{ gap: 14 }}>
            <p className="t-helper" style={{ margin: 0 }}>{t('editor.prev.expires')}</p>
            <div className="linkbox"><Link2 size={14} /><span className="ellipsis">https://preview.proseller.shop/{slug}-k3x9</span></div>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <button className="btn btn-secondary" onClick={() => { copyText(`https://preview.proseller.shop/${slug}-k3x9`); s.toast(t('editor.toast.copied')) }}>{t('editor.share.copy')}</button>
              {status !== 'never' && <button className="btn btn-secondary" onClick={() => { copyText(storeLink(s.draft.name)); s.toast(t('editor.toast.copied')) }}>{t('editor.copyLink')}</button>}
              <button className="btn btn-secondary" onClick={() => s.toast(t('editor.share.sent', { app: s.country === 'TH' ? 'LINE' : 'WhatsApp' }))}><Send size={14} />{t(s.country === 'TH' ? 'editor.prev.line' : 'editor.prev.wa')}</button>
            </div>
            <div className="row" style={{ gap: 14, alignItems: 'flex-start' }}>
              <FakeQr seed={slug + 'prev'} size={112} />
              <div><b className="t-title">{t('editor.prev.qrTitle')}</b><p className="t-helper" style={{ margin: '4px 0 0' }}>{t('editor.prev.qrNote')}</p></div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
