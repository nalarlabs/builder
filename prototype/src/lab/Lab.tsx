// #/lab — test bench for layouts and templates. Used by us and the checking agents, not part of the product.
// Its state is kept apart from the prototype's saved store (see state/store.ts), so opening it changes nothing.
//   #/lab?sec=hero&v=cover            one section in one layout
//   #/lab?theme=<id>                  a whole home page
//   options: theme, scheme, lang=th|id|en, cat, photo=food|beauty|clothes|gadgets|home|art|none, n=0..8, long=1, mode=live|edit
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../state/store'
import { useRoute } from '../lib/router'
import { StoreHome } from '../storefront/StoreHome'
import { generateStore, type Category } from '../data/sample'
import { starterSection } from '../editor/catalog'
import type { Locale, Product, SectionType } from '../types'
import { LAB_LONG, LAB_NAMES } from './labData'

const PHOTO: Record<string, string> = { food: 'food', beauty: 'beauty', fashion: 'clothes', modest: 'clothes', homewear: 'clothes', home: 'home', gadgets: 'gadgets', other: 'home' }

export function Lab() {
  const { query: q } = useRoute()
  const key = q.toString()
  const [ready, setReady] = useState('')
  const built = useMemo(() => {
    const lang = (q.get('lang') ?? 'th') as Locale
    const country = lang === 'id' ? 'ID' : 'TH'
    const cat = (q.get('cat') ?? 'food') as Category
    const n = Number(q.get('n') ?? 4), long = q.get('long') === '1'
    const names = (long ? LAB_LONG : LAB_NAMES)[lang]
    const photo = q.get('photo') ?? PHOTO[cat]
    const { doc, products } = generateStore({ storeName: long ? names[4] : { th: 'ร้านบ้านริน', id: 'Toko Rindu', en: 'Rin Store' }[lang], category: cat, country, language: lang, chatHandle: '@demo', themeId: q.get('theme') ?? undefined })
    const all: Product[] = Array.from({ length: n }, (_, i) => ({ id: `p${i + 1}`, name: names[i % 4], price: (country === 'TH' ? [120, 85, 240, 390] : [45000, 32000, 89000, 149000])[i % 4], description: '', art: photo === 'art' ? `${cat}-${(i % 4) + 1}` : '', weightG: 300, ...(photo === 'art' ? {} : photo === 'none' || i % 4 === 3 ? {} : { photos: [`photo:${photo}`] }) }))
    const image = photo === 'none' ? 'hero-ph' : photo === 'art' ? `hero-${cat}` : `photo:${photo}`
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
      if (s.type === 'image-with-text') s.props.text ||= names[6]
      for (const it of s.items ?? []) if ('image' in it.props && photo !== 'art') it.props.image = image
    }
    return { doc, all: products.length ? products : all, country, lang }
  }, [key])
  useEffect(() => {
    useApp.setState({ draft: built.doc, products: built.all, country: built.country as any, chatHandle: '@demo', uiLocale: built.lang })
    setReady(key)
  }, [built, key])
  if (ready !== key) return null
  return <StoreHome doc={built.doc} ctx={{ mode: (q.get('mode') as any) ?? 'live', device: window.innerWidth < 768 ? 'phone' : 'desktop', go: () => {} }} />
}
