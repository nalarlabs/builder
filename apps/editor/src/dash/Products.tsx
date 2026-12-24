'use client'
import Link from 'next/link'
import { memo, useState } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, ImageIcon, Package, Plus } from 'lucide-react'
import { currencyOf, fromPrice, money, singlePrice, soldOutState, MAX_PRODUCTS, type Currency, type OwnerProduct } from '@store/schema'
import { errorKey } from '@/lib/api'
import { pathTo } from '@/lib/nav'
import { pictureUrl } from '@/lib/pictures'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { Toggle } from '@/ui/kit'
import { atLimit, matches, move } from './logic'
import { PageHead, Shell } from './Shell'
import { useSorting } from './sort'
import { Waiting } from './Waiting'

const SEARCH_FROM = 8

export function ProductsScreen() {
  const t = useT()
  const { products, country, orderProducts, hideProduct, toast } = useApp()
  const [query, setQuery] = useState('')
  const searching = !!query.trim() && products.length > SEARCH_FROM
  const shown = searching ? products.filter((p) => matches(p, query)) : products
  const ids = products.map((p) => p.id)
  const fail = (e: unknown) => toast(t(errorKey(e)))
  const sorting = useSorting(ids, (id) => products.find((p) => p.id === id)?.name ?? '', (from, to) => { orderProducts(move(ids, from, to)).catch(fail) })
  const show = (id: string, on: boolean) => { hideProduct(id, !on).then(() => toast(t(on ? 'dash.prod.nowShown' : 'dash.prod.nowHidden'))).catch(fail) }
  const full = atLimit(products.length)
  const add = !full && <Link className="btn btn-primary" href={pathTo('products/new')}><Plus size={16} aria-hidden />{t('dash.prod.add')}</Link>

  return (
    <Shell at="products">
      <PageHead title={t('dash.nav.products')} actions={products.length > 0 && add} />
      <Waiting />
      {full && <div className="d-banner" role="status"><span className="body">{t('dash.prod.full', { n: MAX_PRODUCTS })}</span></div>}
      {products.length === 0 ? (
        <div className="d-card d-empty">
          <div className="d-empty-ic" aria-hidden><Package size={28} /></div>
          <h2 className="d-empty-t">{t('dash.prod.emptyTitle')}</h2>
          <p className="t-warm">{t('dash.prod.emptyLine')}</p>
          {add}
        </div>
      ) : (
        <>
          {products.length > SEARCH_FROM && <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('dash.prod.search')} aria-label={t('dash.prod.search')} />}
          {searching && <p className="d-sub d-p" role="status">{shown.length ? t('dash.prod.searchSort') : t('dash.prod.noMatch')}</p>}
          {shown.length > 0 && (
            <div className="d-card">
              <DndContext id="products" sensors={sorting.sensors} collisionDetection={closestCenter} accessibility={sorting.accessibility} onDragEnd={sorting.onDragEnd}>
                <SortableContext items={ids} strategy={verticalListSortingStrategy}>
                  <ul className="d-list">
                    {shown.map((p) => <Row key={p.id} p={p} currency={currencyOf(country)} sortable={!searching && products.length > 1} roleDescription={sorting.attributes.roleDescription} onShow={show} />)}
                  </ul>
                </SortableContext>
              </DndContext>
            </div>
          )}
        </>
      )}
    </Shell>
  )
}

function Row({ p, currency, sortable, roleDescription, onShow }: { p: OwnerProduct; currency: Currency; sortable: boolean; roleDescription: string; onShow: (id: string, on: boolean) => void }) {
  const t = useT()
  const s = useSortable({ id: p.id, disabled: !sortable, attributes: { roleDescription } })
  return (
    <li ref={s.setNodeRef} className={`d-prow ${s.isDragging ? 'dragging' : ''}`} style={{ transform: CSS.Translate.toString(s.transform), transition: s.transition }}>
      {sortable
        ? <button type="button" ref={s.setActivatorNodeRef} className="d-grip" {...s.attributes} {...s.listeners} aria-label={t('dash.sort.handle', { name: p.name })}><GripVertical size={18} aria-hidden /></button>
        : <span />}
      <RowBody p={p} currency={currency} />
      <Toggle checked={!p.hidden} onChange={(on) => onShow(p.id, on)} label={t('dash.prod.shownLabel', { name: p.name })} />
    </li>
  )
}

/** Apart from the row so that dragging does not redraw every photo and price. */
const RowBody = memo(function RowBody({ p, currency }: { p: OwnerProduct; currency: Currency }) {
  const t = useT()
  const mediaBase = useApp((s) => s.site.mediaBase), storeId = useApp((s) => s.store.id)
  const src = pictureUrl(mediaBase, storeId, p.photos[0], 320), from = fromPrice(p)
  return (
    <Link className="d-plink" href={pathTo(`products/${p.id}`)}>
      <span className="d-thumb">{src ? <img src={src} alt="" loading="lazy" decoding="async" /> : <ImageIcon size={20} aria-hidden />}</span>
      <span className="d-min">
        <span className="d-pname">{p.name}</span>
        <span className="d-pmeta">
          <span>{from === null ? money(singlePrice(p), currency) : t('dash.prod.from', { price: money(from, currency) })}</span>
          {soldOutState(p).soldOut && <span className="badge badge-warning">{t('dash.prod.soldOut')}</span>}
          {p.hidden && <span className="badge badge-neutral">{t('dash.prod.hiddenTag')}</span>}
        </span>
      </span>
    </Link>
  )
})
