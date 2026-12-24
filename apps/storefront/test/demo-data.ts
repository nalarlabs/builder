// One made-up Thai and one made-up Indonesian shop, built the same way the editor publishes.
import { randomUUID } from 'node:crypto'
import { buildPublicStore, toMinor, currencyOf, type Country, type OwnerProduct, type StoreDoc } from '@store/schema'
import { generateStore, type Category } from '@store/templates'

type Row = [code: string, name: string, description: string, major: number, photo: string, extra?: Partial<OwnerProduct>, en?: string]
export interface Demo { slug: string; country: Country; chatHandle: string; doc: StoreDoc; products: OwnerProduct[] }

function products(country: Country, rows: Row[]): OwnerProduct[] {
  return rows.map(([code, name, description, major, photo, extra, en]) => ({
    id: randomUUID(), code, name, description, price: toMinor(major, currencyOf(country)), photos: [photo],
    hidden: false, hideWhenSoldOut: false, trackStock: false, revision: 1,
    ...(en ? { i18n: { en: { name: en } } } : {}), ...extra,
  }))
}
function demo(x: { slug: string; country: Country; chatHandle: string; name: string; category: Category; rows: Row[] }): Demo {
  const doc = generateStore({ storeName: x.name, category: x.category, country: x.country, language: x.country === 'TH' ? 'th' : 'id', hasChat: true })
  return { slug: x.slug, country: x.country, chatHandle: x.chatHandle, doc, products: products(x.country, x.rows) }
}

export function demoStores(): Demo[] {
  const th = demo({
    slug: 'sf-demo-th', country: 'TH', chatHandle: '@sfdemo', name: 'ร้านใบบัวทดลอง', category: 'beauty',
    rows: [
      ['dmth0001', 'โทนเนอร์กุหลาบ', 'โทนเนอร์สำหรับใช้หลังล้างหน้า ขนาด 150 มล. เขย่าขวดก่อนใช้ เก็บในที่แห้งและไม่โดนแดด', 290, 'beauty-1', { compareAt: 35000 }, 'Rose toner'],
      ['dmth0002', 'เซรั่มชาเขียว', 'เซรั่มเนื้อบางเบา ขนาด 30 มล.', 390, 'beauty-2', { options: [{ name: 'ขนาด', values: ['30 มล.', '50 มล.'] }], variantPrices: { '30 มล.': 39000, '50 มล.': 59000 } }, 'Green tea serum'],
      ['dmth0003', 'ครีมกลางคืน', 'ครีมบำรุงสำหรับกลางคืน', 450, 'beauty-3', { trackStock: true, stock: 0 }, 'Night cream'],
      ['dmth0004', 'ลิปทินท์เบอร์รี่', 'สีเบอร์รี่', 190, 'beauty-4', undefined, 'Berry lip tint'],
    ],
  })
  th.doc.extraLanguage = 'en'
  for (const s of th.doc.sections) if (s.type === 'hero') s.i18n = { en: { heading: 'Skincare for every day', text: 'Browse the products and ask us in chat.' } }
  const id = demo({
    slug: 'sf-demo-id', country: 'ID', chatHandle: '+6281200000000', name: 'Toko Contoh Melati', category: 'fashion',
    rows: [
      ['dmid0001', 'Kaos indigo', 'Kaos warna indigo. Tersedia ukuran S sampai XL.', 95000, 'fashion-1', { options: [{ name: 'Ukuran', values: ['S', 'M', 'L', 'XL'] }] }],
      ['dmid0002', 'Kaos garis', 'Kaos motif garis.', 105000, 'fashion-2'],
      ['dmid0003', 'Setelan rajut, isi 2', 'Dua potong dalam satu setelan.', 189000, 'fashion-3'],
      ['dmid0004', 'Tas pouch lembut', 'Tas kain kecil untuk barang harian.', 79000, 'fashion-4'],
    ],
  })
  return [th, id]
}
export const publicCopy = (d: Demo) => buildPublicStore({ country: d.country, chatHandle: d.chatHandle, doc: d.doc, products: d.products })
