// #/demo?theme=<id>&keep=1&with=own|examples — one template as a working shop, inside the gallery's frame.
// It reads the seller's draft and changes nothing: the same planTemplate() that "Use this template" runs,
// so what the seller sees here is exactly what they get.
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute } from '../lib/router'
import { planTemplate } from '../editor/templates'
import { demoProducts, withDemoPhotos } from '../data/demo'
import type { Category } from '../data/sample'
import { StoreContext, type StoreCtx } from '../storefront/context'
import { StoreHome } from '../storefront/StoreHome'
import { ProductPage } from '../storefront/Shop'
import { isVisibleProduct } from '../lib/payments'

export function Demo() {
  const { query: q } = useRoute()
  const theme = q.get('theme') ?? '', keep = q.get('keep') === '1', examples = q.get('with') === 'examples'
  const draft = useApp((s) => s.draft), own = useApp((s) => s.products), country = useApp((s) => s.country)
  const [productId, setProductId] = useState<string>()
  const cat = (draft.category ?? 'other') as Category
  const products = useMemo(() => (examples ? demoProducts(cat, draft.language, country) : own.filter(isVisibleProduct)), [examples, own, cat, country, draft.language])
  const doc = useMemo(() => {
    const d = planTemplate(draft, theme, keep).doc
    if (!examples) return d
    for (const s of d.sections) if ('productId' in s.props) s.props.productId = products[0]?.id
    return withDemoPhotos(d, cat)
  }, [draft, theme, keep, examples, cat, products])
  // The gallery sits in another frame of the same page: follow its edits.
  useEffect(() => {
    const on = (e: StorageEvent) => { if (e.key?.startsWith('proseller-prototype')) useApp.persist.rehydrate() }
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [productId, theme])
  const ctx: StoreCtx = {
    mode: 'live', device: window.innerWidth < 768 ? 'phone' : 'desktop', doc, products,
    go: (to) => {
      if (to.to === 'product') setProductId(to.productId)
      else if (to.to === 'home') setProductId(undefined)
      else if (to.to === 'anchor') { setProductId(undefined); setTimeout(() => document.querySelector(`[data-section-type="${to.id}"]`)?.scrollIntoView({ behavior: 'smooth' }), 60) }
    },
  }
  return <StoreContext.Provider value={ctx}>{productId ? <ProductPage id={productId} /> : <StoreHome doc={doc} ctx={ctx} />}</StoreContext.Provider>
}
