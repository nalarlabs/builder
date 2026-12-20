// What the editor knows about each section type: owner-facing fields, items, groups, starter content.
import type { LucideIcon } from 'lucide-react'
import { Megaphone, PanelTop, Image as ImageIcon, ShieldCheck, LayoutGrid, Star, Shapes, Columns2, MessageSquareQuote, CircleHelp, MessageCircle, Images, PanelBottom } from 'lucide-react'
import { CATEGORY_THEME, CONTENT, type Category } from '../data/sample'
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
  icon: LucideIcon
  group: 'banners' | 'products' | 'about' | 'trust' | 'questions' | 'chat' | 'photos' | 'shared'
  popular?: boolean
  fields: FieldDef[]
  item?: ItemDef
  extra?: ('height' | 'count' | 'columns' | 'menu' | 'name' | 'logo')[]
  synonyms: string
}

const f = (key: string, kind: FieldKind = 'text', max?: number): FieldDef => ({ key, label: 'editor.f.' + key, kind, max })
type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

export const SECTION_DEFS: Record<SectionType, SectionDef> = {
  'announcement-bar': {
    icon: Megaphone, group: 'shared', fields: [], synonyms: 'announcement news ประกาศ pengumuman',
    item: { type: 'message', fields: [f('text', 'text', 80)], summary: 'text', min: 1, max: 5, make: (L) => ({ text: l3('A new message', 'ข้อความใหม่', 'Pesan baru')[L] }) },
  },
  header: { icon: PanelTop, group: 'shared', fields: [], extra: ['name', 'logo', 'menu'], synonyms: 'header menu logo' },
  hero: {
    icon: ImageIcon, group: 'banners', popular: true,
    fields: [f('heading', 'text', 80), f('text', 'long'), f('buttonLabel', 'text', 30), f('button2Label', 'text', 30), f('image', 'image')],
    extra: ['height'], synonyms: 'banner hero big photo แบนเนอร์ รูปใหญ่ spanduk utama',
  },
  'trust-strip': {
    icon: ShieldCheck, group: 'trust', fields: [], synonyms: 'trust points why us จุดเด่น เหตุผล keunggulan alasan',
    item: { type: 'point', fields: [f('title', 'text', 40)], summary: 'title', min: 1, max: 5, make: (L) => ({ icon: 'chat', title: l3('Your good reason', 'จุดเด่นของร้าน', 'Keunggulan tokomu')[L] }) },
  },
  'product-grid': { icon: LayoutGrid, group: 'products', popular: true, fields: [f('heading', 'text', 60)], extra: ['count', 'columns'], synonyms: 'products grid shop สินค้า ตาราง produk' },
  'featured-product': { icon: Star, group: 'products', fields: [f('productId', 'product')], synonyms: 'featured one product สินค้าแนะนำ unggulan' },
  'collection-list': {
    icon: Shapes, group: 'products', fields: [f('heading', 'text', 60)], synonyms: 'categories collections หมวด kategori koleksi',
    item: { type: 'collection', fields: [f('name', 'text', 30), f('image', 'image')], summary: 'name', min: 1, max: 8, make: () => ({ name: '', image: 'beauty-1' }) },
  },
  'image-with-text': { icon: Columns2, group: 'about', popular: true, fields: [f('heading', 'text', 80), f('text', 'long'), f('buttonLabel', 'text', 30), f('image', 'image')], synonyms: 'about story photo text เรื่องของเรา รูปพร้อมข้อความ cerita tentang' },
  testimonials: {
    icon: MessageSquareQuote, group: 'trust', popular: true, fields: [f('heading', 'text', 60)], synonyms: 'reviews testimonials รีวิว ลูกค้า ulasan testimoni',
    item: { type: 'testimonial', fields: [f('quote', 'long'), f('name', 'text', 30)], summary: 'quote', min: 1, max: 8, make: (L) => ({ quote: l3('Great shop, fast reply.', 'ร้านดี ตอบไว', 'Tokonya bagus, balasnya cepat.')[L], name: l3('Customer', 'ลูกค้า', 'Pembeli')[L], rating: 5 }) },
  },
  faq: {
    icon: CircleHelp, group: 'questions', popular: true, fields: [f('heading', 'text', 60)], synonyms: 'faq accordion questions q&a คำถาม คำถามที่พบบ่อย tanya jawab pertanyaan',
    item: { type: 'question', fields: [f('q', 'text', 100), f('a', 'long')], summary: 'q', min: 1, max: 12, make: (L) => ({ q: l3('New question', 'คำถามใหม่', 'Pertanyaan baru')[L], a: l3('Your answer here.', 'คำตอบของคุณ', 'Jawabanmu di sini.')[L] }) },
  },
  'chat-order-banner': { icon: MessageCircle, group: 'chat', popular: true, fields: [f('heading', 'text', 60), f('text', 'long'), f('buttonLabel', 'text', 30)], synonyms: 'chat line whatsapp order แชท สั่ง pesan' },
  gallery: {
    icon: Images, group: 'photos', fields: [], synonyms: 'gallery photos instagram รูป แกลเลอรี galeri foto',
    item: { type: 'photo', fields: [f('image', 'image')], summary: 'image', min: 1, max: 12, make: () => ({ image: 'home-1' }) },
  },
  footer: { icon: PanelBottom, group: 'shared', fields: [f('about', 'long')], synonyms: 'footer bottom' },
}

export const GROUPS: SectionDef['group'][] = ['banners', 'products', 'about', 'trust', 'questions', 'chat', 'photos']
export const ADDABLE: SectionType[] = ['hero', 'trust-strip', 'product-grid', 'featured-product', 'collection-list', 'image-with-text', 'testimonials', 'faq', 'chat-order-banner', 'gallery']

export const isTopShared = (t: SectionType) => t === 'announcement-bar' || t === 'header'
export const isBottomShared = (t: SectionType) => t === 'footer'
export const isShared = (t: SectionType) => isTopShared(t) || isBottomShared(t)

export function categoryOf(themeId: string): Category {
  return (Object.keys(CATEGORY_THEME) as Category[]).find((c) => CATEGORY_THEME[c] === themeId) ?? 'beauty'
}

export function starterSection(type: SectionType, doc: StoreDoc, country: Country, products: Product[]): Section {
  const L = doc.language
  const cat = categoryOf(doc.themeId)
  const C = CONTENT[cat]
  const th = themeById(doc.themeId)
  const variant = (th.sectionVariants as any)[type]?.default ?? 'default'
  const base = { id: uid('sec'), type, variant, scheme: 'scheme-1' } as Section
  const it = (t: string, props: Record<string, any>) => ({ id: uid('it'), type: t, props })
  const chat = country === 'TH' ? 'LINE' : 'WhatsApp'
  switch (type) {
    case 'hero': return { ...base, scheme: 'scheme-2', props: { heading: C.heroHeading[L], text: C.heroText[L], buttonLabel: l3('Shop now', 'เลือกซื้อเลย', 'Belanja sekarang')[L], image: `hero-${cat}`, height: 'm', productId: products[0]?.id } }
    case 'trust-strip': return { ...base, props: {}, items: [
      it('point', { icon: 'truck', title: l3('Ships in 1–2 days', 'ส่งภายใน 1–2 วัน', 'Dikirim dalam 1–2 hari')[L] }),
      it('point', { icon: 'chat', title: l3(`Real people on ${chat}`, `คุยกับคนจริงทาง ${chat}`, `Dibalas orang sungguhan di ${chat}`)[L] }),
      it('point', { icon: 'qr', title: l3('Easy payment', 'จ่ายง่าย', 'Bayar mudah')[L] }),
    ] }
    case 'product-grid': return { ...base, props: { heading: l3('Best sellers', 'สินค้าขายดี', 'Paling laris')[L], count: 4, columns: 4 } }
    case 'featured-product': return { ...base, scheme: 'scheme-2', props: { productId: products[0]?.id } }
    case 'collection-list': return { ...base, props: { heading: l3('Shop by type', 'เลือกตามหมวด', 'Belanja per kategori')[L] }, items: C.collections.map((c, i) => it('collection', { name: c[L], image: `${cat}-${i + 1}` })) }
    case 'image-with-text': return { ...base, props: { heading: C.storyHeading[L], text: C.storyText[L], buttonLabel: l3('Our story', 'เรื่องของเรา', 'Cerita kami')[L], image: `story-${cat}` } }
    case 'testimonials': return { ...base, scheme: 'scheme-2', props: { heading: l3('What buyers say', 'เสียงจากลูกค้า', 'Kata pembeli')[L] }, items: C.reviews.map((r) => it('testimonial', { quote: r.quote[L], name: r.name, rating: 5 })) }
    case 'faq': return { ...base, props: { heading: l3('Questions', 'คำถามที่พบบ่อย', 'Pertanyaan')[L] }, items: C.faq.map((q) => it('question', { q: q.q[L], a: q.a[L] })) }
    case 'chat-order-banner': return { ...base, scheme: 'scheme-3', props: {
      heading: l3('Prefer to order by chat?', 'อยากสั่งผ่านแชทไหม', 'Lebih suka pesan lewat chat?')[L],
      text: l3(`Send us your order on ${chat}. We reply within the hour.`, `ส่งออเดอร์มาทาง ${chat} เราตอบภายในหนึ่งชั่วโมง`, `Kirim pesananmu lewat ${chat}. Kami balas dalam satu jam.`)[L],
      buttonLabel: l3(`Order via ${chat}`, `สั่งผ่าน ${chat}`, `Pesan via ${chat}`)[L] } }
    case 'gallery': return { ...base, props: {}, items: [1, 2, 3, 4, 5].map((i) => it('photo', { image: `${cat}-${((i - 1) % 4) + 1}` })) }
    default: return { ...base, props: {} }
  }
}

export const ART_KEYS: string[] = (['beauty', 'fashion', 'home', 'food', 'modest'] as Category[]).flatMap((c) => [`hero-${c}`, `story-${c}`, `${c}-1`, `${c}-2`, `${c}-3`, `${c}-4`])

// ---------- tiny layout pictures (56x40) ----------
type R = [number, number, number, number, 0 | 1 | 2] // x y w h tone: 0 text line, 1 photo, 2 button
const T: Record<string, R[]> = {
  static: [[8, 17, 40, 5, 0]],
  rotating: [[12, 17, 32, 5, 0], [3, 18, 4, 3, 1], [49, 18, 4, 3, 1]],
  'logo-left': [[4, 17, 12, 6, 2], [28, 19, 6, 2, 0], [38, 19, 6, 2, 0], [48, 19, 5, 2, 0]],
  'logo-center': [[22, 16, 12, 6, 2], [4, 19, 6, 2, 0], [46, 19, 6, 2, 0]],
  'header:stacked': [[22, 10, 12, 6, 2], [14, 24, 6, 2, 0], [25, 24, 6, 2, 0], [36, 24, 6, 2, 0]],
  split: [[4, 8, 22, 4, 0], [4, 15, 16, 2, 0], [4, 24, 12, 5, 2], [32, 4, 20, 32, 1]],
  'centered-text': [[12, 10, 32, 5, 0], [16, 19, 24, 2, 0], [22, 27, 12, 5, 2]],
  'full-image': [[3, 3, 50, 34, 1], [10, 15, 26, 4, 0], [10, 25, 12, 5, 2]],
  'product-spotlight': [[3, 3, 24, 34, 1], [32, 12, 20, 4, 0], [32, 20, 14, 2, 0], [32, 28, 12, 5, 2]],
  grid: [[4, 6, 14, 18, 1], [21, 6, 14, 18, 1], [38, 6, 14, 18, 1], [4, 28, 14, 2, 0], [21, 28, 14, 2, 0], [38, 28, 14, 2, 0]],
  'grid-large': [[4, 6, 22, 24, 1], [30, 6, 22, 24, 1], [4, 33, 22, 2, 0], [30, 33, 22, 2, 0]],
  carousel: [[2, 8, 14, 20, 1], [20, 8, 16, 20, 1], [40, 8, 14, 20, 1], [20, 32, 16, 2, 0]],
  list: [[4, 6, 10, 8, 1], [18, 8, 30, 3, 0], [4, 18, 10, 8, 1], [18, 20, 30, 3, 0], [4, 30, 10, 6, 1], [18, 31, 30, 3, 0]],
  'side-by-side': [[3, 4, 24, 32, 1], [32, 10, 20, 4, 0], [32, 18, 14, 2, 0], [32, 27, 14, 5, 2]],
  'featured-product:stacked': [[12, 3, 32, 20, 1], [18, 27, 20, 3, 0], [22, 33, 12, 4, 2]],
  tiles: [[3, 6, 24, 20, 1], [29, 6, 24, 20, 1], [3, 30, 24, 3, 0], [29, 30, 24, 3, 0]],
  circles: [[4, 8, 14, 14, 1], [21, 8, 14, 14, 1], [38, 8, 14, 14, 1], [4, 28, 14, 2, 0], [21, 28, 14, 2, 0], [38, 28, 14, 2, 0]],
  'collection-list:list': [[6, 8, 18, 6, 2], [28, 8, 20, 6, 2], [6, 20, 24, 6, 2], [34, 20, 14, 6, 2]],
  'image-left': [[3, 5, 24, 30, 1], [32, 10, 20, 4, 0], [32, 18, 18, 2, 0], [32, 23, 18, 2, 0]],
  'image-right': [[29, 5, 24, 30, 1], [4, 10, 20, 4, 0], [4, 18, 18, 2, 0], [4, 23, 18, 2, 0]],
  overlay: [[3, 3, 50, 34, 1], [10, 14, 24, 4, 0], [10, 22, 14, 2, 0]],
  'image-top': [[4, 3, 48, 20, 1], [14, 27, 28, 4, 0], [18, 34, 20, 2, 0]],
  'two-images': [[3, 4, 24, 20, 1], [29, 8, 24, 20, 1], [10, 31, 36, 3, 0]],
  'quote-single': [[10, 8, 36, 4, 0], [14, 16, 28, 4, 0], [20, 26, 16, 2, 0]],
  cards: [[3, 8, 15, 24, 1], [20, 8, 15, 24, 1], [37, 8, 15, 24, 1]],
  screenshots: [[6, 4, 14, 32, 1], [21, 4, 14, 32, 1], [36, 4, 14, 32, 1]],
  'icons-row': [[8, 10, 8, 8, 1], [24, 10, 8, 8, 1], [40, 10, 8, 8, 1], [6, 24, 12, 2, 0], [22, 24, 12, 2, 0], [38, 24, 12, 2, 0]],
  'compact-bar': [[4, 18, 14, 4, 0], [21, 18, 14, 4, 0], [38, 18, 14, 4, 0]],
  accordion: [[6, 6, 44, 6, 1], [6, 15, 44, 6, 1], [6, 24, 44, 6, 1], [8, 8, 20, 2, 0], [8, 17, 24, 2, 0], [8, 26, 16, 2, 0]],
  'two-column': [[4, 6, 22, 6, 1], [4, 15, 22, 6, 1], [30, 6, 22, 6, 1], [30, 15, 22, 6, 1]],
  'with-contact': [[4, 6, 28, 6, 1], [4, 15, 28, 6, 1], [4, 24, 28, 6, 1], [37, 6, 15, 26, 1], [39, 24, 11, 5, 2]],
  bar: [[3, 14, 50, 12, 1], [8, 19, 22, 3, 0], [40, 18, 10, 5, 2]],
  card: [[10, 6, 36, 28, 1], [16, 12, 24, 4, 0], [16, 20, 18, 2, 0], [16, 26, 14, 5, 2]],
  'floating-button': [[3, 4, 50, 32, 1], [38, 28, 12, 8, 2]],
  strip: [[2, 12, 10, 16, 1], [14, 12, 10, 16, 1], [26, 12, 10, 16, 1], [38, 12, 10, 16, 1]],
  mosaic: [[3, 4, 22, 32, 1], [28, 4, 25, 15, 1], [28, 21, 25, 15, 1]],
  columns: [[4, 8, 12, 3, 0], [4, 15, 10, 2, 0], [22, 8, 12, 3, 0], [22, 15, 10, 2, 0], [40, 8, 12, 3, 0], [40, 15, 10, 2, 0]],
  simple: [[6, 14, 44, 3, 0], [6, 22, 28, 2, 0]],
  centered: [[18, 10, 20, 4, 0], [10, 20, 36, 2, 0], [14, 27, 28, 2, 0]],
  default: [[6, 6, 44, 28, 1]],
}
export function thumbRects(type: string, variant: string): R[] {
  return T[type + ':' + variant] ?? T[variant] ?? (type === 'gallery' && variant === 'grid' ? [[3, 4, 15, 15, 1], [20, 4, 15, 15, 1], [37, 4, 15, 15, 1], [3, 21, 15, 15, 1], [20, 21, 15, 15, 1], [37, 21, 15, 15, 1]] : T.default)
}
