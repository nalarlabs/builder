'use client'
// Draws any store exactly as buyers see it: preview, gallery demo, version pictures, publish check.
// The canvas (editor/Canvas.tsx) uses the same section components with mode="edit".
import { createContext, memo, useContext, useEffect, useMemo, useRef } from 'react'
import { localizeStore, ownPages, type Locale, type PublicStore } from '@store/schema'
import { fontSlug, fontTheme, themeFonts } from '@store/templates'
import { HomePage, ProductPage, ProductsPage, StoreProvider, type StoreCtx } from '@store/sections'
import { enhance } from '@store/sections/enhance'
import '@store/sections/store.css'
import { pictureUrl } from '@/lib/pictures'
import { useApp } from '@/state/app'

/** Photos that are only in this browser yet (sign-up): key → address. */
export const LocalPictures = createContext<Record<string, string>>({})
export type StorePage = { at: 'home' } | { at: 'products'; page?: number } | { at: 'product'; code: string } | { at: 'own'; path: string }

/** Loads the store fonts a design needs, once each. */
export function useStoreFonts(doc: PublicStore['doc']) {
  const names = themeFonts(fontTheme(doc)).join()
  useEffect(() => {
    for (const n of names.split(',')) {
      const href = `/_s/fonts/${fontSlug(n)}.css`
      if (document.querySelector(`link[href="${href}"]`)) continue
      document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href }))
    }
  }, [names])
}

/** Links inside a drawn store carry the page they lead to, so nothing here ever leaves the editor by accident. */
export const linkTo: StoreCtx['href'] = (to) => (to.to === 'home' ? '#/' : to.to === 'products' ? `#/products/${to.page ?? 1}` : to.to === 'product' ? `#/p/${to.product.code}` : to.to === 'page' ? `#/pages/${to.page.path}` : `#${to.id}`)
function pageOf(href: string): StorePage | null {
  const own = /^#\/pages\/([a-z0-9-]+)$/.exec(href)
  if (own) return { at: 'own', path: own[1] }
  const m = /^#\/(?:(products)\/(\d+)|p\/([a-z0-9]+))?$/.exec(href)
  return m ? (m[1] ? { at: 'products', page: Number(m[2]) } : m[3] ? { at: 'product', code: m[3] } : { at: 'home' }) : null
}

interface Props {
  store: PublicStore
  locale?: Locale
  page?: StorePage
  /** Without it the store is a still picture: nothing in it can be clicked or focused. */
  onGo?: (p: StorePage) => void
  onLocale?: (l: Locale) => void
  /** A chat button or an outside link was pressed. */
  onOutside?: (href: string) => void
}
export const StoreView = memo(function StoreView({ store, locale = store.language, page = { at: 'home' }, onGo, onLocale, onOutside }: Props) {
  const storeId = useApp((s) => s.store?.id ?? ''), slug = useApp((s) => s.store?.slug ?? ''), site = useApp((s) => s.site), local = useContext(LocalPictures)
  const root = useRef<HTMLDivElement>(null)
  useStoreFonts(store.doc)
  const ctx = useMemo((): StoreCtx => {
    const s = localizeStore(store, locale)
    return {
      mode: 'preview', doc: s.doc, products: s.products, country: s.country, currency: s.currency, locale, chat: s.chat ?? null, href: linkTo,
      languages: s.extraLanguage ? [s.language, s.extraLanguage].map((l) => ({ locale: l, href: `#lang-${l}` })) : undefined,
      shareUrl: (p) => `${site.storeUrl.replace('{slug}', slug)}/p/${p.code}`, img: (k, w) => local[k] ?? pictureUrl(site.mediaBase, storeId, k, w),
    }
  }, [store, locale, site, storeId, slug, local])
  const product = page.at === 'product' ? ctx.products.find((p) => p.code === page.code) : undefined
  const own = page.at === 'own' ? ownPages(ctx.doc).find((p) => p.path === page.path) : undefined
  const key = `${page.at}:${page.at === 'product' ? page.code : page.at === 'products' ? page.page : page.at === 'own' ? page.path : ''}:${locale}:${store.doc.themeId}`
  const live = !!onGo
  useEffect(() => { if (!live || !root.current) return; const stop: unknown = enhance(root.current); return typeof stop === 'function' ? (stop as () => void) : undefined }, [key, live])
  const click = (e: React.MouseEvent) => {
    const href = (e.target as Element).closest('a')?.getAttribute('href')
    if (!href) return
    const lang = /^#lang-(en|th|id)$/.exec(href)
    const to = pageOf(href)
    if (lang) { e.preventDefault(); onLocale?.(lang[1] as Locale) } else if (to) { e.preventDefault(); onGo?.(to) } else if (href.startsWith('#')) { e.preventDefault(); root.current?.querySelector(`[id="${CSS.escape(href.slice(1))}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }) } else { e.preventDefault(); onOutside?.(href) }
  }
  return (
    <div ref={root} key={key} onClick={live ? click : undefined} inert={!live} data-store-view>
      <StoreProvider value={ctx}>{page.at === 'products' ? <ProductsPage page={page.page} /> : product ? <ProductPage product={product} /> : <HomePage page={own} />}</StoreProvider>
    </div>
  )
})
