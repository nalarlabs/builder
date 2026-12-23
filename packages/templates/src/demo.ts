// Stand-in products and pictures for the template gallery and the test bench. Never put into a seller's shop:
// the gallery uses them only while the seller has no products of their own, and says so.
// The pictures are made by us (spikes/layout-study/phone-photos.cjs): no real shop, brand or person.
import { currencyOf, toMinor, type Country, type Locale, type Product, type StoreDoc } from '@store/schema'
import type { Category } from './generate'
import { themeById } from './themes'

type P = [en: string, th: string, id: string, thb: number, idr: number]
const SETS: Record<string, P[]> = {
  beauty: [['Rose toner', 'โทนเนอร์กุหลาบ', 'Toner mawar', 290, 89000], ['Green tea serum', 'เซรั่มชาเขียว', 'Serum teh hijau', 390, 119000], ['Night cream', 'ครีมกลางคืน', 'Krim malam', 450, 135000], ['Berry lip tint', 'ลิปทินท์เบอร์รี่', 'Pewarna bibir berry', 190, 59000]],
  clothes: [['Indigo tee', 'เสื้อยืดสีคราม', 'Kaos indigo', 290, 95000], ['Striped tee', 'เสื้อยืดลายทาง', 'Kaos garis', 320, 105000], ['Knit set, 2 pieces', 'เสื้อไหมพรม เซ็ต 2 ตัว', 'Setelan rajut, isi 2', 590, 189000], ['Soft pouch bag', 'กระเป๋าผ้านิ่ม', 'Tas pouch lembut', 250, 79000]],
  modest: [['Navy tunic', 'เสื้อทูนิคสีกรม', 'Tunik navy', 490, 159000], ['Striped blouse', 'เสื้อเบลาส์ลายทาง', 'Blus garis', 450, 145000], ['Voal hijab, 2 pieces', 'ผ้าคลุมผมวอล 2 ผืน', 'Hijab voal, isi 2', 290, 89000], ['Mustard scarf', 'ผ้าพันคอสีมัสตาร์ด', 'Pashmina mustard', 220, 69000]],
  food: [['Chilli paste', 'น้ำพริกเผา', 'Sambal bawang', 120, 45000], ['Peanut jar', 'ถั่วอบกระปุก', 'Kacang panggang', 85, 32000], ['Drip coffee bag', 'กาแฟดริปถุง', 'Kopi bubuk', 240, 89000], ['Rice crackers', 'ข้าวเกรียบ', 'Keripik beras', 60, 25000]],
  gadgets: [['Sky phone case', 'เคสมือถือสีฟ้า', 'Casing HP biru', 190, 65000], ['Peach phone case', 'เคสมือถือสีพีช', 'Casing HP peach', 190, 65000], ['Wireless earbuds', 'หูฟังไร้สาย', 'Earbuds nirkabel', 890, 279000], ['Charging cable 1.5 m', 'สายชาร์จ 1.5 ม.', 'Kabel charger 1,5 m', 150, 49000]],
  home: [['Two-tone mug', 'แก้วมักสองสี', 'Mug dua warna', 260, 85000], ['Plate set, 4 pieces', 'ชุดจาน 4 ใบ', 'Set piring, isi 4', 690, 219000], ['Rice bowl', 'ชามข้าว', 'Mangkuk nasi', 150, 49000], ['Striped tea towel', 'ผ้าเช็ดจานลายทาง', 'Lap dapur garis', 120, 39000]],
}
const SET_OF: Record<Category, string> = { food: 'food', beauty: 'beauty', fashion: 'clothes', streetwear: 'clothes', homewear: 'clothes', modest: 'modest', home: 'home', gadgets: 'gadgets', other: 'home' }
const PHOTO_OF = (set: string) => (set === 'modest' ? 'clothes' : set)

export const demoPhoto = (cat: Category, i = 0) => `photo:${PHOTO_OF(SET_OF[cat])}${i ? `-${i}` : ''}`

export function demoProducts(cat: Category, lang: Locale, country: Country, n = 8): Product[] {
  const set = SET_OF[cat], l = { en: 0, th: 1, id: 2 }[lang]
  return Array.from({ length: n }, (_, k) => {
    const i = k % 4, d = SETS[set][i]
    return { id: `demo-${k + 1}`, code: `demo000${k + 1}`, name: d[l] as string, price: toMinor(country === 'TH' ? d[3] : d[4], currencyOf(country)), description: '', photos: [`photo:${PHOTO_OF(set)}-${i + 1}`, `photo:${PHOTO_OF(set)}`] }
  })
}

const STORY: Record<Locale, string> = {
  en: 'Your own story goes here: what you sell, who it is for, and how the shop began.',
  th: 'เรื่องราวของร้านคุณจะอยู่ตรงนี้: ขายอะไร เหมาะกับใคร และร้านเริ่มต้นอย่างไร',
  id: 'Cerita tokomu ada di sini: apa yang kamu jual, untuk siapa, dan bagaimana toko ini dimulai.',
}

/** Fills the empty picture places and the unwritten story with stand-ins. What the seller added stays. */
export function withDemoPhotos(doc: StoreDoc, cat: Category): StoreDoc {
  const d: StoreDoc = structuredClone(doc)
  const empty = (k?: unknown) => !/^(photo|own):/.test(typeof k === 'string' ? k : '')
  let story = false
  for (const s of d.sections) {
    // only the first story gets a stand-in text; later ones (returns, the seller's own) stay as they are
    const first = s.type === 'image-with-text' && !story
    if (first) story = true
    else if (s.type === 'image-with-text' && s.hidden) continue
    if ('image' in s.props && empty(s.props.image)) s.props.image = demoPhoto(cat)
    if (first) { s.props.text ||= STORY[doc.language]; if (s.hidden && themeById(doc.themeId).home.some((h) => h.section === s.type)) s.hidden = false }
    s.items?.forEach((it, i) => { if ('image' in it.props && empty(it.props.image)) it.props.image = demoPhoto(cat, (i % 4) + 1) })
  }
  return d
}
