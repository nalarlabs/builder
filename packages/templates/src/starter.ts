// What a section or an item starts with when the seller adds one.
import { uid, type Country, type Locale, type Props, type Section, type SectionType, type StoreDoc } from '@store/schema'
import { ART_CATEGORIES, type Category } from './generate'
import { themeById } from './themes'

type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

/** What the seller sells, when we have drawn pictures for it; otherwise null and the copy stays neutral. */
export const categoryOf = (doc: StoreDoc): Category | null => (ART_CATEGORIES.includes(doc.category as Category) ? (doc.category as Category) : null)

/** A new item: empty values, the instruction lives in the hints (never as real content). */
const NEW: Partial<Record<SectionType, (L: Locale) => Props>> = {
  'announcement-bar': (L) => ({ text: '', textHint: l3('Write a short message', 'เขียนข้อความสั้น ๆ', 'Tulis pesan singkat')[L] }),
  'trust-strip': (L) => ({ icon: 'chat', title: '', titleHint: l3('Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu')[L] }),
  'collection-list': (L) => ({ name: '', nameHint: l3('Category name', 'ชื่อหมวด', 'Nama kategori')[L], image: 'ph-1' }),
  testimonials: (L) => ({ quote: '', quoteHint: l3('What a buyer said about you', 'สิ่งที่ลูกค้าพูดถึงร้านคุณ', 'Apa kata pembeli tentang tokomu')[L], name: '', nameHint: l3('Buyer name', 'ชื่อลูกค้า', 'Nama pembeli')[L], rating: 5 }),
  faq: (L) => ({ q: '', qHint: l3('Write a question buyers ask', 'เขียนคำถามที่ลูกค้าถามบ่อย', 'Tulis pertanyaan yang sering ditanyakan pembeli')[L], a: '', aHint: l3('Write your answer', 'เขียนคำตอบของคุณ', 'Tulis jawabanmu')[L] }),
  gallery: () => ({ image: 'ph-2' }),
}
export const newItem = (type: SectionType, L: Locale): Props => NEW[type]?.(L) ?? {}

/**
 * Starter content for a section the owner adds. Sample text makes no promises (no delivery times,
 * reply speed or guarantees) and does not assume a product category (decision 8).
 */
export function starterSection(type: SectionType, doc: StoreDoc, country: Country): Section {
  const L = doc.language
  const cat = categoryOf(doc)
  const th = themeById(doc.themeId)
  const variant = th.layouts[type]
  const base = { id: uid('sec'), type, variant, scheme: 'scheme-1' } as Section
  const it = (t: string, props: Props) => ({ id: uid('it'), type: t, props })
  const chat = country === 'TH' ? 'LINE' : 'WhatsApp'
  const art = (i: number) => (cat ? `${cat}-${((i - 1) % 4) + 1}` : `ph-${((i - 1) % 4) + 1}`)
  switch (type) {
    case 'hero': return { ...base, scheme: 'scheme-2', props: { heading: doc.name, text: '', textHint: l3('Tell buyers what you sell, in one sentence', 'บอกลูกค้าสั้น ๆ ว่าคุณขายอะไร', 'Ceritakan dalam satu kalimat apa yang kamu jual')[L], buttonLabel: l3('Shop now', 'เลือกซื้อเลย', 'Belanja sekarang')[L], image: cat ? `hero-${cat}` : 'hero-ph', height: 'm' } }
    case 'trust-strip': return { ...base, props: {}, items: [
      it('point', { icon: 'shop', title: l3('See every product in one place', 'ดูสินค้าทั้งหมดได้ในที่เดียว', 'Semua produk di satu tempat')[L] }),
      it('point', { icon: 'chat', title: l3(`Ask us on ${chat}`, `ทักถามได้ทาง ${chat}`, `Tanya lewat ${chat}`)[L] }),
      it('point', { icon: 'truck', title: '', titleHint: l3('Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu')[L] }),
    ] }
    case 'product-grid': return { ...base, props: { heading: l3('Our products', 'สินค้าของเรา', 'Produk kami')[L], count: 8, columns: 4 } }
    case 'featured-product': return { ...base, scheme: 'scheme-2', props: {} }
    case 'collection-list': return { ...base, props: { heading: l3('Shop by type', 'เลือกตามหมวด', 'Belanja per kategori')[L] }, items: [1, 2, 3].map((i) => it('collection', { name: `${l3('Category', 'หมวด', 'Kategori')[L]} ${i}`, image: art(i) })) }
    case 'image-with-text': return { ...base, props: { heading: l3('About us', 'เกี่ยวกับเรา', 'Tentang kami')[L], text: '', textHint: l3('Tell your story', 'เล่าเรื่องของร้านคุณ', 'Ceritakan tokomu')[L], buttonLabel: '', image: cat ? `story-${cat}` : 'story-ph' } }
    case 'testimonials': return { ...base, scheme: 'scheme-2', props: { heading: l3('From our buyers', 'จากลูกค้าของเรา', 'Dari pembeli kami')[L] }, items: [it('testimonial', newItem('testimonials', L))] }
    case 'faq': return { ...base, props: { heading: l3('Questions', 'คำถามที่พบบ่อย', 'Pertanyaan')[L] }, items: [1, 2].map(() => it('question', newItem('faq', L))) }
    case 'chat-order-banner': return { ...base, scheme: 'scheme-3', props: {
      heading: l3('Prefer to order by chat?', 'อยากสั่งผ่านแชทไหม', 'Lebih suka pesan lewat chat?')[L],
      text: l3(`Send us your order on ${chat}.`, `ส่งออเดอร์มาทาง ${chat}`, `Kirim pesananmu lewat ${chat}.`)[L],
      buttonLabel: l3(`Order via ${chat}`, `สั่งผ่าน ${chat}`, `Pesan via ${chat}`)[L] } }
    case 'gallery': return { ...base, props: {}, items: [1, 2, 3, 4, 5].map((i) => it('photo', { image: art(i) })) }
    default: return { ...base, props: {} }
  }
}

