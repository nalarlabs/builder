// How the editor presents each section type. Which fields a type has is in SECTION_SPEC (packages/schema).
import type { LucideIcon } from 'lucide-react'
import { CircleHelp, Columns2, Image as ImageIcon, Images, LayoutGrid, Megaphone, MessageCircle, MessageSquareQuote, PanelBottom, PanelTop, Shapes, ShieldCheck, Star } from 'lucide-react'
import type { SectionType } from '@store/schema'

export type Group = 'banners' | 'products' | 'about' | 'trust' | 'questions' | 'chat' | 'photos'
export interface Entry { icon: LucideIcon; group?: Group; popular?: boolean; find: string }
export const CATALOG: Record<SectionType, Entry> = {
  'announcement-bar': { icon: Megaphone, find: '' },
  header: { icon: PanelTop, find: '' },
  hero: { icon: ImageIcon, group: 'banners', popular: true, find: 'banner hero big photo แบนเนอร์ รูปใหญ่ spanduk utama' },
  'trust-strip': { icon: ShieldCheck, group: 'trust', find: 'trust points why us จุดเด่น เหตุผล keunggulan alasan' },
  'product-grid': { icon: LayoutGrid, group: 'products', popular: true, find: 'products grid shop สินค้า ตาราง produk' },
  'featured-product': { icon: Star, group: 'products', find: 'featured one product สินค้าแนะนำ unggulan' },
  'collection-list': { icon: Shapes, group: 'products', find: 'categories collections หมวด kategori koleksi' },
  'image-with-text': { icon: Columns2, group: 'about', popular: true, find: 'about story photo text เรื่องของเรา รูปพร้อมข้อความ cerita tentang' },
  testimonials: { icon: MessageSquareQuote, group: 'trust', popular: true, find: 'reviews testimonials รีวิว ลูกค้า ulasan testimoni' },
  faq: { icon: CircleHelp, group: 'questions', popular: true, find: 'faq questions q&a คำถาม คำถามที่พบบ่อย tanya jawab pertanyaan' },
  'chat-order-banner': { icon: MessageCircle, group: 'chat', popular: true, find: 'chat line whatsapp order แชท สั่ง pesan' },
  gallery: { icon: Images, group: 'photos', find: 'gallery photos instagram รูป แกลเลอรี galeri foto' },
  footer: { icon: PanelBottom, find: '' },
}
export const GROUPS: Group[] = ['banners', 'products', 'about', 'trust', 'questions', 'chat', 'photos']
export const ADDABLE = (Object.keys(CATALOG) as SectionType[]).filter((t) => CATALOG[t].group)

export const isTop = (t: SectionType) => t === 'announcement-bar' || t === 'header'
export const isBottom = (t: SectionType) => t === 'footer'
/** Drawn on every page of the store: it has a fixed place. */
export const isShared = (t: SectionType) => isTop(t) || isBottom(t)
/** Every store keeps its header and footer. */
export const mayHide = (t: SectionType) => t !== 'header' && t !== 'footer'
