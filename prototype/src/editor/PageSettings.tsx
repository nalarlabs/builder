// Settings for the store pages (product, cart, checkout): a few toggles and at most one short text per page.
import { useState } from 'react'
import { ChevronDown, ChevronRight, CreditCard, Home, ShoppingBag, ShoppingCart } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { pageSettings } from '../lib/pages'
import { Toggle } from '../ui/kit'
import type { PageSettings as PageDoc } from '../types'
import { useUi } from './ui'
import { commitEdit, liveEdit } from './actions'
import { LayoutPicker, TextField } from './Inspector'
import { PRODUCT_LAYOUTS, productLayout } from '../storefront/layouts'
import { themeById } from '../themes'

export type StorePage = 'product' | 'cart' | 'checkout'
export const PAGE_ICON = { product: ShoppingBag, cart: ShoppingCart, checkout: CreditCard } as const

function setPage(page: StorePage, key: string, value: unknown) {
  useApp.getState().updateDraft((d) => {
    d.pages ??= {}
    const p = (d.pages[page] ??= {}) as Record<string, unknown>
    p[key] = value
  })
}

/** Plain explanation of a store page, with the ways to change it. Used in the left panel and the phone sheet. */
export function StorePageInfo({ phone }: { phone?: boolean }) {
  const t = useT()
  const ui = useUi()
  const page = ui.page as StorePage
  const I = PAGE_ICON[page]
  const groups: Record<StorePage, string[]> = {
    product: ['editor.pg.reviews', 'editor.pg.badges', 'editor.pg.buyNow', 'editor.pg.delivery', 'editor.pg.related'],
    cart: ['editor.pg.cartNote', 'editor.pg.freeBar'],
    checkout: ['editor.pg.badges', 'editor.pg.thanks'],
  }
  return (
    <div className="pad pginfo">
      <div className="row" style={{ gap: 8 }}><span className="insp-ico"><I size={18} /></span><h2 className="t-title" style={{ margin: 0 }}>{t('editor.page.' + page)}</h2></div>
      <p className="pginfo-text">{t('editor.pg.about.' + page)}</p>
      <button className="btn btn-secondary btn-block" onClick={() => (phone ? ui.set({ sheetPanel: 'style' }) : ui.set({ leftTab: 'style' }))}>{t('editor.pg.goStyle')}</button>
      <div className="lp-h" style={{ marginTop: 18 }}>{t('editor.pg.youCanChange')}</div>
      <ul className="pginfo-list">{groups[page].map((k) => <li key={k}>{t(k)}</li>)}</ul>
      <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} onClick={() => ui.set({ page: 'home', sheetPanel: undefined })}><Home size={16} />{t('editor.pg.goHome')}</button>
    </div>
  )
}

function Row({ label, help, checked, onChange }: { label: string; help?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="grp">
      <div className="row between"><span className="t-label">{label}</span><Toggle label={label} checked={checked} onChange={onChange} /></div>
      {help && <p className="t-helper" style={{ margin: 0 }}>{help}</p>}
    </div>
  )
}

/** Right-hand inspector while a store page is open. */
export function PageInspector() {
  const t = useT()
  const doc = useApp((s) => s.draft)
  const freeAbove = useApp((s) => s.delivery.freeAbove)
  const page = useUi((s) => s.page) as StorePage
  const [more, setMore] = useState(false)
  const cfg = pageSettings(doc)
  const I = PAGE_ICON[page]
  const custom = !!(doc.pages as PageDoc | undefined)?.[page]
  const reset = () => useApp.getState().updateDraft((d) => { if (d.pages) delete d.pages[page] })
  const pr = cfg.product, ca = cfg.cart, co = cfg.checkout

  return (
    <div className="insp">
      <div className="insp-head">
        <div className="row"><span className="insp-ico"><I size={18} /></span><h2 className="t-title">{t('editor.pg.title', { page: t('editor.page.' + page) })}</h2></div>
        <p className="t-helper" style={{ margin: '6px 0 0' }}>{t('editor.pg.about.' + page)}</p>
      </div>
      <div className="insp-body">
        {page === 'product' && <>
          <LayoutPicker label={t('editor.layout')} type="product-page" ids={PRODUCT_LAYOUTS} value={productLayout(doc, themeById(doc.themeId))} onPick={(v) => { commitEdit(); setPage('product', 'layout', v) }} />
          <Row label={t('editor.pg.reviews')} help={t('editor.pg.reviews.help')} checked={pr.reviews} onChange={(v) => setPage('product', 'reviews', v)} />
          <Row label={t('editor.pg.badges')} help={t('editor.pg.badges.help')} checked={pr.badges} onChange={(v) => setPage('product', 'badges', v)} />
          <Row label={t('editor.pg.buyNow')} checked={pr.buyNow} onChange={(v) => setPage('product', 'buyNow', v)} />
        </>}
        {page === 'cart' && (
          <div className="grp">
            <TextField label={t('editor.pg.cartNote')} value={ca.note} max={90} onChange={(v) => liveEdit((d) => { d.pages ??= {}; (d.pages.cart ??= {}).note = v })} />
            <p className="t-helper" style={{ margin: 0 }}>{t('editor.pg.cartNote.ph')}</p>
          </div>
        )}
        {page === 'checkout' && <>
          <Row label={t('editor.pg.badges')} help={t('editor.pg.badges.help')} checked={co.badges} onChange={(v) => setPage('checkout', 'badges', v)} />
          <div className="grp">
            <TextField label={t('editor.pg.thanks')} value={co.thanks} long max={140} onChange={(v) => liveEdit((d) => { d.pages ??= {}; (d.pages.checkout ??= {}).thanks = v })} />
            <p className="t-helper" style={{ margin: 0 }}>{co.thanks ? t('editor.pg.thanks.help') : t('editor.pg.thanks.ph') + '. ' + t('editor.pg.thanks.help')}</p>
          </div>
        </>}
        {page !== 'checkout' && (
          <div className="grp more">
            <button className="more-btn" aria-expanded={more} onClick={() => setMore(!more)}>{more ? <ChevronDown size={16} /> : <ChevronRight size={16} />}{t('editor.moreOptions')}</button>
            {more && <>
              {page === 'product' && <>
                <Row label={t('editor.pg.delivery')} checked={pr.delivery} onChange={(v) => setPage('product', 'delivery', v)} />
                <Row label={t('editor.pg.related')} checked={pr.related} onChange={(v) => setPage('product', 'related', v)} />
              </>}
              {page === 'cart' && <>
                <Row label={t('editor.pg.freeBar')} help={t('editor.pg.freeBar.help')} checked={ca.freeBar} onChange={(v) => setPage('cart', 'freeBar', v)} />
                {freeAbove == null && <button className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => navigate('/dashboard/settings')}>{t('editor.pg.freeBar.set')}</button>}
              </>}
            </>}
          </div>
        )}
      </div>
      <div className="insp-foot">
        <button className="btn btn-secondary btn-sm" disabled={!custom} onClick={() => { commitEdit(); reset() }}>{t('editor.pg.reset')}</button>
      </div>
    </div>
  )
}
