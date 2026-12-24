// A ready-made page as it is added to a store.
import { ownPages, pageSlug, uid, type Country, type OwnPage, type Section, type StoreDoc } from '@store/schema'
import { fillExtra } from './generate'
import { PAGE_WORDS, type PageKind } from './page-words'
import { starterSection } from './starter'

export function starterPage(kind: PageKind, doc: StoreDoc, country: Country, hasChat: boolean): OwnPage {
  const w = PAGE_WORDS[kind], L = doc.language, make = (type: Section['type'], props: Section['props'], items?: Section['items']): Section => ({ ...starterSection(type, doc, country), scheme: 'scheme-1', props, ...(items ? { items } : {}) })
  const sections: Section[] = []
  if (w.text) {
    const said = hasChat ? w.text.chat?.[country][L] : undefined
    sections.push(make('image-with-text', { heading: w.text.heading[L], text: said ?? '', ...(said ? {} : { textHint: w.text.hint[L] }), buttonLabel: '', image: 'story-ph' }))
  }
  if (w.products) sections.push(make('product-grid', { heading: w.products[L], count: 8, columns: 4 }))
  if (w.asks) sections.push(make('faq', { heading: PAGE_WORDS.questions.title[L] }, w.asks.map((a) => ({ id: uid('it'), type: 'question', props: { q: a.q[L], a: '', aHint: a.hint[L] } }))))
  if (kind === 'questions') sections[0].props.heading = '' // the page is called that already
  if (w.chat) sections.push({ ...starterSection('chat-order-banner', doc, country), variant: 'card' })
  const page: OwnPage = { id: uid('pg'), path: pageSlug(w.title[L], ownPages(doc).map((p) => p.path), kind === 'blank' ? 'page' : kind), title: w.title[L], sections }
  fillExtra({ ...doc, sections: [], pages: { own: [page] } })
  return page
}
