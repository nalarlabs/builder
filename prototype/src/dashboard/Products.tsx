// Products list (PRD 6.4). Add/edit form and spreadsheet import live in their own files.
import { useState } from 'react'
import { ChevronRight, Image as ImageIcon, Box, Plus, Upload } from '../ui/icons'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { Art } from '../data/art'
import { Empty, PageHead, Switch } from './lib'
import type { Product } from '../types'
import { ProductForm } from './ProductForm'
import { ImportDialog } from './ImportDialog'

export function ProductsRoute({ parts }: { parts: string[] }) {
  if (parts[0] === 'new') return <ProductForm />
  if (parts[0]) return <ProductForm id={parts[0]} />
  return <ProductList />
}

function ProductList() {
  const t = useT()
  const s = useApp()
  const [imp, setImp] = useState(false)
  const [filter, setFilter] = useState<'all' | 'hidden'>('all')
  const hiddenN = s.products.filter((p) => p.hidden).length
  const shown = filter === 'hidden' ? s.products.filter((p) => p.hidden) : s.products
  const priceText = (p: Product) => {
    const all = [p.price, ...Object.values(p.variantPrices ?? {})]
    const lo = Math.min(...all)
    return lo < Math.max(...all) ? t('dash.prod.from', { price: money(lo, s.country) }) : money(p.price, s.country)
  }
  const thumb = (p: Product) => (p.photos?.[0] ? <img src={p.photos[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : p.art ? <Art k={p.art} /> : <span className="d-thumb-ph"><ImageIcon size={20} /></span>)
  const stockText = (p: (typeof s.products)[number]) => (p.stock == null ? t('dash.prod.notTracked') : p.stock <= 0 ? t('dash.prod.soldOut') : t('dash.prod.inStock', { n: p.stock }))
  return (
    <>
      <PageHead
        title={t('dash.prod.title')}
        lead={t('dash.prod.lead')}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => setImp(true)}><Upload size={16} />{t('dash.prod.import')}</button>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/products/new')}><Plus size={16} />{t('dash.prod.add')}</button>
          </>
        }
      />
      {s.products.length === 0 ? (
        <div className="d-card">
          <Empty icon={<Box size={28} />} title={t('dash.prod.emptyTitle')} line={t('dash.prod.emptyLine')}>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/products/new')}>{t('dash.prod.add')}</button>
            <button className="btn btn-secondary" onClick={() => setImp(true)}>{t('dash.prod.import')}</button>
          </Empty>
        </div>
      ) : (
        <>
          {hiddenN > 0 && (
            <div className="row" role="group" aria-label={t('dash.prod.title')}>
              <button className="d-chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t('dash.prod.fAll')} ({s.products.length})</button>
              <button className="d-chip" aria-pressed={filter === 'hidden'} onClick={() => setFilter('hidden')}>{t('dash.prod.fHidden')} ({hiddenN})</button>
            </div>
          )}
          <div className="d-card" style={{ overflow: 'hidden' }}>
            <div className="d-th d-prow2" aria-hidden><span /><span>{t('dash.prod.name')}</span><span className="hide-sm">{t('dash.prod.price')}</span><span className="hide-sm">{t('dash.prod.stock')}</span><span>{t('dash.prod.onStore')}</span><span /></div>
            <ul className="d-list">
              {shown.map((p) => (
                <li key={p.id} className="d-row d-prow2" style={{ cursor: 'default' }}>
                  <span className="d-thumb">{thumb(p)}</span>
                  <button className="d-link-row" style={{ minWidth: 0 }} onClick={() => navigate('/dashboard/products/' + p.id)}>
                    <span className="ellipsis" style={{ display: 'block', fontWeight: 500 }}>{p.name}{p.hidden && <span className="d-sample">{t('dash.prod.hiddenTag')}</span>}{p.sample && <span className="d-sample">{t('core.sample')}</span>}</span>
                    <span className="d-sub ellipsis" style={{ display: 'block' }}>
                      <span className="show-sm-only">{priceText(p)} · </span>{stockText(p)}
                    </span>
                  </button>
                  <span className="hide-sm">{priceText(p)}</span>
                  <span className="hide-sm d-sub">{stockText(p)}</span>
                  <Switch on={!p.hidden} onChange={(on) => { s.setProductHidden(p.id, !on); s.toast(on ? t('dash.prod.nowShown') : t('dash.prod.nowHidden')) }} label={`${p.name}: ${t('dash.prod.onStore')}`} />
                  <button className="d-chev" aria-label={p.name} onClick={() => navigate('/dashboard/products/' + p.id)}><ChevronRight size={16} className="d-muted" /></button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
      <p className="d-note" style={{ margin: 0 }}>{t('dash.prod.liveNote')}</p>
      {imp && <ImportDialog onClose={() => setImp(false)} />}
    </>
  )
}
