// What the editor knows about each section type: owner-facing fields, items, groups, starter content.
import type { IconType } from '../ui/icons'
import { Megaphone, PanelTop, Image as ImageIcon, ShieldCheck, LayoutGrid, Star, Shapes, Columns2, MessageSquareQuote, CircleHelp, MessageCircle, GalleryThumbnails, PanelBottom } from '../ui/icons'
import { ART_CATEGORIES, type Category } from '../data/sample'
import { themeById } from '../themes'
import { uid } from '../lib/format'
import type { Country, Locale, Product, Section, SectionType, StoreDoc } from '../types'

export type FieldKind = 'text' | 'long' | 'image' | 'product'
export interface FieldDef { key: string; label: string; kind: FieldKind; max?: number }
export interface ItemDef {
  type: string
  fields: FieldDef[]
  summary: string
  min: number
  max: number
  make: (L: Locale) => Record<string, any>
}
export interface SectionDef {
  icon: IconType
  group: 'banners' | 'products' | 'about' | 'trust' | 'questions' | 'chat' | 'photos' | 'shared'
  popular?: boolean
  fields: FieldDef[]
  item?: ItemDef
  extra?: ('height' | 'count' | 'columns' | 'menu' | 'name' | 'logo')[]
  synonyms: string
}

/** A new question: empty values, the instruction lives in the hints (never as real content). */
const faqItem = (L: Locale) => ({ q: '', qHint: l3('Write a question buyers ask', 'เขียนคำถามที่ลูกค้าถามบ่อย', 'Tulis pertanyaan yang sering ditanyakan pembeli')[L], a: '', aHint: l3('Write your answer', 'เขียนคำตอบของคุณ', 'Tulis jawabanmu')[L] })

const f = (key: string, kind: FieldKind = 'text', max?: number): FieldDef => ({ key, label: 'editor.f.' + key, kind, max })
type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

export const SECTION_DEFS: Record<SectionType, SectionDef> = {
  'announcement-bar': {
    icon: Megaphone, group: 'shared', fields: [], synonyms: 'announcement news ประกาศ pengumuman',
    item: { type: 'message', fields: [f('text', 'text', 80)], summary: 'text', min: 1, max: 5, make: (L) => ({ text: '', textHint: l3('Write a short message', 'เขียนข้อความสั้น ๆ', 'Tulis pesan singkat')[L] }) },
  },
  header: { icon: PanelTop, group: 'shared', fields: [], extra: ['name', 'logo', 'menu'], synonyms: 'header menu logo' },
  hero: {
    icon: ImageIcon, group: 'banners', popular: true,
    fields: [f('heading', 'text', 80), f('text', 'long'), f('buttonLabel', 'text', 30), f('button2Label', 'text', 30), f('image', 'image')],
    extra: ['height'], synonyms: 'banner hero big photo แบนเนอร์ รูปใหญ่ spanduk utama',
  },
  'trust-strip': {
    icon: ShieldCheck, group: 'trust', fields: [], synonyms: 'trust points why us จุดเด่น เหตุผล keunggulan alasan',
    item: { type: 'point', fields: [f('title', 'text', 40)], summary: 'title', min: 1, max: 5, make: (L) => ({ icon: 'chat', title: '', titleHint: l3('Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu')[L] }) },
  },
  'product-grid': { icon: LayoutGrid, group: 'products', popular: true, fields: [f('heading', 'text', 60)], extra: ['count', 'columns'], synonyms: 'products grid shop สินค้า ตาราง produk' },
  'featured-product': { icon: Star, group: 'products', fields: [f('productId', 'product')], synonyms: 'featured one product สินค้าแนะนำ unggulan' },
  'collection-list': {
    icon: Shapes, group: 'products', fields: [f('heading', 'text', 60)], synonyms: 'categories collections หมวด kategori koleksi',
    item: { type: 'collection', fields: [f('name', 'text', 30), f('image', 'image')], summary: 'name', min: 1, max: 8, make: (L) => ({ name: '', nameHint: l3('Category name', 'ชื่อหมวด', 'Nama kategori')[L], image: 'ph-1' }) },
  },
  'image-with-text': { icon: Columns2, group: 'about', popular: true, fields: [f('heading', 'text', 80), f('text', 'long'), f('buttonLabel', 'text', 30), f('image', 'image')], synonyms: 'about story photo text เรื่องของเรา รูปพร้อมข้อความ cerita tentang' },
  testimonials: {
    icon: MessageSquareQuote, group: 'trust', popular: true, fields: [f('heading', 'text', 60)], synonyms: 'reviews testimonials รีวิว ลูกค้า ulasan testimoni',
    item: { type: 'testimonial', fields: [f('quote', 'long'), f('name', 'text', 30)], summary: 'quote', min: 1, max: 8, make: (L) => ({ quote: '', quoteHint: l3('What a buyer said about you', 'สิ่งที่ลูกค้าพูดถึงร้านคุณ', 'Apa kata pembeli tentang tokomu')[L], name: '', nameHint: l3('Buyer name', 'ชื่อลูกค้า', 'Nama pembeli')[L], rating: 5 }) },
  },
  faq: {
    icon: CircleHelp, group: 'questions', popular: true, fields: [f('heading', 'text', 60)], synonyms: 'faq accordion questions q&a คำถาม คำถามที่พบบ่อย tanya jawab pertanyaan',
    item: { type: 'question', fields: [f('q', 'text', 100), f('a', 'long')], summary: 'q', min: 1, max: 12, make: (L) => faqItem(L) },
  },
  'chat-order-banner': { icon: MessageCircle, group: 'chat', popular: true, fields: [f('heading', 'text', 60), f('text', 'long'), f('buttonLabel', 'text', 30)], synonyms: 'chat line whatsapp order แชท สั่ง pesan' },
  gallery: {
    icon: GalleryThumbnails, group: 'photos', fields: [], synonyms: 'gallery photos instagram รูป แกลเลอรี galeri foto',
    item: { type: 'photo', fields: [f('image', 'image')], summary: 'image', min: 1, max: 12, make: () => ({ image: 'ph-2' }) },
  },
  footer: { icon: PanelBottom, group: 'shared', fields: [f('about', 'long')], synonyms: 'footer bottom' },
}

export const GROUPS: SectionDef['group'][] = ['banners', 'products', 'about', 'trust', 'questions', 'chat', 'photos']
export const ADDABLE: SectionType[] = ['hero', 'trust-strip', 'product-grid', 'featured-product', 'collection-list', 'image-with-text', 'testimonials', 'faq', 'chat-order-banner', 'gallery']

export const isTopShared = (t: SectionType) => t === 'announcement-bar' || t === 'header'
export const isBottomShared = (t: SectionType) => t === 'footer'
export const isShared = (t: SectionType) => isTopShared(t) || isBottomShared(t)

/** What the seller sells, when we have drawn pictures for it; otherwise null and the copy stays neutral. */
export const categoryOf = (doc: StoreDoc): Category | null => (ART_CATEGORIES.includes(doc.category as Category) ? (doc.category as Category) : null)

/** Sample text that is a placeholder, in all three languages. The publish check looks for these. */
export const PLACEHOLDER_TEXT: string[] = [
  ...['A new message', 'ข้อความใหม่', 'Pesan baru'],
  ...['Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu'],
  ...['Write what a buyer said about you.', 'เขียนสิ่งที่ลูกค้าพูดถึงร้านคุณ', 'Tulis apa kata pembeli tentang tokomu.'],
  ...['New question', 'คำถามใหม่', 'Pertanyaan baru'],
  ...['Write a question buyers ask', 'เขียนคำถามที่ลูกค้าถามบ่อย', 'Tulis pertanyaan yang sering ditanyakan pembeli'],
  ...['Your answer here.', 'คำตอบของคุณ', 'Jawabanmu di sini.'],
  ...['Write your answer here.', 'เขียนคำตอบของคุณที่นี่', 'Tulis jawabanmu di sini.'],
  ...['Tell buyers what you sell, in one sentence.', 'บอกลูกค้าสั้น ๆ ว่าคุณขายอะไร', 'Ceritakan dalam satu kalimat apa yang kamu jual.'],
  ...['Tell your story here.', 'เล่าเรื่องของร้านคุณที่นี่', 'Ceritakan tokomu di sini.'],
]

/**
 * Starter content for a section the owner adds. Sample text makes no promises (no delivery times,
 * reply speed or guarantees) and does not assume a product category (decision 8).
 */
export function starterSection(type: SectionType, doc: StoreDoc, country: Country, products: Product[]): Section {
  const L = doc.language
  const cat = categoryOf(doc)
  const th = themeById(doc.themeId)
  const variant = th.layouts[type]
  const base = { id: uid('sec'), type, variant, scheme: 'scheme-1' } as Section
  const it = (t: string, props: Record<string, any>) => ({ id: uid('it'), type: t, props })
  const chat = country === 'TH' ? 'LINE' : 'WhatsApp'
  const art = (i: number) => (cat ? `${cat}-${((i - 1) % 4) + 1}` : `ph-${((i - 1) % 4) + 1}`)
  switch (type) {
    case 'hero': return { ...base, scheme: 'scheme-2', props: { heading: doc.name, text: '', textHint: l3('Tell buyers what you sell, in one sentence', 'บอกลูกค้าสั้น ๆ ว่าคุณขายอะไร', 'Ceritakan dalam satu kalimat apa yang kamu jual')[L], buttonLabel: l3('Shop now', 'เลือกซื้อเลย', 'Belanja sekarang')[L], image: cat ? `hero-${cat}` : 'hero-ph', height: 'm', productId: products[0]?.id } }
    case 'trust-strip': return { ...base, props: {}, items: [
      it('point', { icon: 'qr', title: l3('Easy payment', 'จ่ายง่าย', 'Bayar mudah')[L] }),
      it('point', { icon: 'chat', title: l3(`Ask us on ${chat}`, `ทักถามได้ทาง ${chat}`, `Tanya lewat ${chat}`)[L] }),
      it('point', { icon: 'truck', title: '', titleHint: l3('Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu')[L] }),
    ] }
    case 'product-grid': return { ...base, props: { heading: l3('Our products', 'สินค้าของเรา', 'Produk kami')[L], count: 8, columns: 4 } }
    case 'featured-product': return { ...base, scheme: 'scheme-2', props: { productId: products[0]?.id } }
    case 'collection-list': return { ...base, props: { heading: l3('Shop by type', 'เลือกตามหมวด', 'Belanja per kategori')[L] }, items: [1, 2, 3].map((i) => it('collection', { name: `${l3('Category', 'หมวด', 'Kategori')[L]} ${i}`, image: art(i) })) }
    case 'image-with-text': return { ...base, props: { heading: l3('About us', 'เกี่ยวกับเรา', 'Tentang kami')[L], text: '', textHint: l3('Tell your story', 'เล่าเรื่องของร้านคุณ', 'Ceritakan tokomu')[L], buttonLabel: '', image: cat ? `story-${cat}` : 'story-ph' } }
    case 'testimonials': return { ...base, scheme: 'scheme-2', props: { heading: l3('From our buyers', 'จากลูกค้าของเรา', 'Dari pembeli kami')[L] }, items: [it('testimonial', { quote: '', quoteHint: l3('What a buyer said about you', 'สิ่งที่ลูกค้าพูดถึงร้านคุณ', 'Apa kata pembeli tentang tokomu')[L], name: '', nameHint: l3('Buyer name', 'ชื่อลูกค้า', 'Nama pembeli')[L], rating: 5 })] }
    case 'faq': return { ...base, props: { heading: l3('Questions', 'คำถามที่พบบ่อย', 'Pertanyaan')[L] }, items: [1, 2].map(() => it('question', faqItem(L))) }
    case 'chat-order-banner': return { ...base, scheme: 'scheme-3', props: {
      heading: l3('Prefer to order by chat?', 'อยากสั่งผ่านแชทไหม', 'Lebih suka pesan lewat chat?')[L],
      text: l3(`Send us your order on ${chat}.`, `ส่งออเดอร์มาทาง ${chat}`, `Kirim pesananmu lewat ${chat}.`)[L],
      buttonLabel: l3(`Order via ${chat}`, `สั่งผ่าน ${chat}`, `Pesan via ${chat}`)[L] } }
    case 'gallery': return { ...base, props: {}, items: [1, 2, 3, 4, 5].map((i) => it('photo', { image: art(i) })) }
    default: return { ...base, props: {} }
  }
}

export const ART_KEYS: string[] = (['beauty', 'fashion', 'home', 'food', 'modest'] as Category[]).flatMap((c) => [`hero-${c}`, `story-${c}`, `${c}-1`, `${c}-2`, `${c}-3`, `${c}-4`])
