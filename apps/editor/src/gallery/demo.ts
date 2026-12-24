// The store a template demo shows: the same planTemplate() that "Use this template" runs, so both look the same.
import { chatFor, currencyOf, publicDoc, type Country, type Product, type PublicStore, type StoreDoc } from '@store/schema'
import { demoProducts, planTemplate, withDemoPhotos, type Category } from '@store/templates'

export function demoStore(x: { doc: StoreDoc; products: Product[]; country: Country; chatHandle?: string; themeId: string; keepColours: boolean; examples: boolean; wide: boolean }): PublicStore {
  let doc = planTemplate(x.doc, x.themeId, x.keepColours)
  let products = x.products
  if (x.examples) {
    const category = (x.doc.category ?? 'other') as Category
    const shop = { category, themeId: x.themeId, country: x.country }
    products = demoProducts({ ...shop, language: x.doc.language })
    for (const s of doc.sections) if ('productId' in s.props) s.props.productId = products[0].id
    doc = withDemoPhotos(doc, { ...shop, wide: x.wide })
  }
  const chat = chatFor(x.country, x.chatHandle)
  return { v: 1, name: doc.name, country: x.country, currency: currencyOf(x.country), language: doc.language, ...(doc.extraLanguage ? { extraLanguage: doc.extraLanguage } : {}), ...(chat ? { chat } : {}), doc: publicDoc(doc), products }
}
