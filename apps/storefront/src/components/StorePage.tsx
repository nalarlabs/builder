// The one React tree of a page: drawn on the server, never sent as script.
import { HomePage, MessagePage, ProductPage, ProductsPage, StoreProvider, type StoreCtx } from '@store/sections'
import type { StorePageData } from '../lib/view'

export default function StorePage({ ctx, page }: { ctx: StoreCtx; page: StorePageData }) {
  return (
    <StoreProvider value={ctx}>
      {page.kind === 'home' ? <HomePage />
        : page.kind === 'products' ? <ProductsPage page={page.page} />
        : page.kind === 'own' ? <HomePage page={page.page} />
        : page.kind === 'product' ? <ProductPage product={page.product} />
        : <MessagePage title={page.title} text={page.text} home />}
    </StoreProvider>
  )
}
