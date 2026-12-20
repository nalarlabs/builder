// Products list (PRD 6.4). Add/edit form and spreadsheet import live in their own files.
import { useState } from 'react'
import { ChevronRight, Package, Plus, Upload } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { money } from '../lib/format'
import { Art } from '../data/art'
import { Empty, PageHead } from './lib'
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
          <Empty icon={<Package size={28} />} title={t('dash.prod.emptyTitle')} line={t('dash.prod.emptyLine')}>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/products/new')}>{t('dash.prod.add')}</button>
            <button className="btn btn-secondary" onClick={() => setImp(true)}>{t('dash.prod.import')}</button>
          </Empty>
        </div>
      ) : (
        <div className="d-card" style={{ overflow: 'hidden' }}>
          <div className="d-th d-prow" aria-hidden><span /><span>{t('dash.prod.name')}</span><span className="hide-sm">{t('dash.prod.price')}</span><span className="hide-sm">{t('dash.prod.stock')}</span><span /></div>
          <ul className="d-list">
            {s.products.map((p) => (
              <li key={p.id}>
                <button className="d-row d-prow" onClick={() => navigate('/dashboard/products/' + p.id)}>
                  <span className="d-thumb"><Art k={p.art} /></span>
                  <span style={{ minWidth: 0 }}>
                    <span className="ellipsis" style={{ display: 'block', fontWeight: 500 }}>{p.name}{p.sample && <span className="d-sample">{t('core.sample')}</span>}</span>
                    <span className="d-sub ellipsis" style={{ display: 'block' }}>
                      <span className="show-sm-only">{money(p.price, s.country)} · </span>{stockText(p)}
                    </span>
                  </span>
                  <span className="hide-sm">{money(p.price, s.country)}</span>
                  <span className="hide-sm d-sub">{stockText(p)}</span>
                  <ChevronRight size={16} className="d-muted" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="d-note" style={{ margin: 0 }}>{t('dash.prod.liveNote')}</p>
      {imp && <ImportDialog onClose={() => setImp(false)} />}
    </>
  )
}
