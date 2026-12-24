import type { ComponentType } from 'react'
import { withLayout, type Section, type SectionType } from '@store/schema'
import type { SectionProps } from './context'
import { AnnouncementBar, Header } from './sections/header'
import { Hero } from './sections/hero'
import { FeaturedProduct, ProductGrid } from './sections/products'
import { ChatOrderBanner, CollectionList, Faq, Gallery, ImageWithText, Testimonials, TrustStrip } from './sections/content'
import { Footer } from './sections/footer'

export const SECTIONS: Record<SectionType, ComponentType<SectionProps>> = {
  'announcement-bar': AnnouncementBar, header: Header, hero: Hero, 'trust-strip': TrustStrip, 'product-grid': ProductGrid,
  'featured-product': FeaturedProduct, 'collection-list': CollectionList, 'image-with-text': ImageWithText,
  testimonials: Testimonials, faq: Faq, 'chat-order-banner': ChatOrderBanner, gallery: Gallery, footer: Footer,
}
export function SectionView({ section }: { section: Section }) {
  const View = SECTIONS[section.type]
  return View ? <View section={withLayout(section)} /> : null
}
