// #/lab — test bench for layouts and templates. Used by us and the checking agents, not part of the product.
// Its state is kept apart from the prototype's saved store (see state/store.ts), so opening it changes nothing.
//   #/lab?sec=hero&v=cover            one section in one layout
//   #/lab?theme=<id>                  a whole home page
//   options: theme, scheme, lang=th|id|en, cat, photo=demo|home|art|none, n=0..8, long=1, gap=1, page=product, mode=live|edit
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute } from '../lib/router'
import { ProductPage } from '../storefront/Shop'
import { StoreContext } from '../storefront/context'
import { StoreHome } from '../storefront/StoreHome'
import { generateStore, type Category } from '../data/sample'
import { starterSection } from '../editor/catalog'
import type { Locale, Product, SectionType } from '../types'
import { LAB_LONG } from './labData'
import { demoPhoto, demoProducts, withDemoPhotos } from '../data/demo'

export function Lab() {
  const { query: q } = useRoute()
  const key = q.toString()
  const [ready, setReady] = useState('')
  const built = useMemo(() => {
    const lang = (q.get('lang') ?? 'th') as Locale
    const country = lang === 'id' ? 'ID' : 'TH'
    const cat = (q.get('cat') ?? 'food') as Category
    const n = Number(q.get('n') ?? 4), long = q.get('long') === '1'
    const names = LAB_LONG[lang]
    const photo = q.get('photo') ?? 'demo'
    const demo = demoProducts(cat, lang, country as any, n)
    const { doc, products } = generateStore({ storeName: long ? names[4] : { th: 'ร้านบ้านริน', id: 'Toko Rindu', en: 'Rin Store' }[lang], category: cat, country, language: lang, chatHandle: '@demo', themeId: q.get('theme') ?? undefined })
    // photo=demo: our stand-in photos. art: drawings. none: nothing. Any other word: that picture everywhere (e.g. home).
    const gap = q.get('gap') === '1' // every 4th product has no photo yet
    const all: Product[] = demo.map((p, i) => ({ ...p, name: long ? names[i % 4] : p.name, art: photo === 'art' ? `${cat}-${(i % 4) + 1}` : '', photos: photo === 'none' || photo === 'art' || (gap && i % 4 === 3) ? undefined : photo === 'demo' ? p.photos : [`photo:${photo}`] }))
    const image = photo === 'none' ? 'hero-ph' : photo === 'art' ? `hero-${cat}` : photo === 'demo' ? demoPhoto(cat) : `photo:${photo}`
    const sec = q.get('sec') as SectionType | null
    if (sec) {
      const found = doc.sections.find((s) => s.type === sec) ?? starterSection(sec, doc, country, all)
      doc.sections = [{ ...found, hidden: false }]
    }
    for (const s of doc.sections) {
      if (q.get('v') && s.type === sec) s.variant = q.get('v')!
      if (q.get('scheme') && s.type === sec) s.scheme = q.get('scheme')!
      if ('image' in s.props && photo !== 'art') s.props.image = image
      if (s.type === 'hero' || s.type === 'featured-product') s.props.productId = all[0]?.id
      if (s.type === 'hero' && long) s.props = { ...s.props, heading: names[5], text: names[6] }
      if (s.type === 'image-with-text') { if (long) s.props.text ||= names[6] }
      for (const it of s.items ?? []) if ('image' in it.props && photo !== 'art' && photo !== 'demo') it.props.image = image
    }
    return { doc: photo === 'demo' ? withDemoPhotos(doc, cat) : doc, all: products.length ? products : all, country, lang }
  }, [key])
  useEffect(() => {
    useApp.setState({ draft: built.doc, products: built.all, country: built.country as any, chatHandle: '@demo', uiLocale: built.lang })
    setReady(key)
  }, [built, key])
  if (ready !== key) return null
  if (q.get('page') === 'product' && built.all[0]) return <StoreContext.Provider value={{ mode: 'live', device: 'desktop', go: () => {}, doc: built.doc }}><ProductPage id={built.all[0].id} /></StoreContext.Provider>
  return <StoreHome doc={built.doc} ctx={{ mode: (q.get('mode') as any) ?? 'live', device: window.innerWidth < 768 ? 'phone' : 'desktop', go: () => {} }} />
}
