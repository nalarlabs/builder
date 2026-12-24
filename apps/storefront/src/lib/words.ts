// The few words the app says by itself. Everything inside a store comes from @store/language.
import type { Locale } from '@store/schema'

export const WORDS: Record<Locale, { notFoundTitle: string; notFoundText: string; soonTitle: string; soonText: string; noStore: string; downTitle: string; downText: string; products: string; page: string }> = {
  en: { notFoundTitle: 'Page not found', notFoundText: 'We could not find that page.', soonTitle: 'Coming soon', soonText: 'This shop is not open yet.', noStore: 'There is no shop at this address.', downTitle: 'Please try again soon', downText: 'This page cannot be shown right now.', products: 'Products', page: 'Page' },
  th: { notFoundTitle: 'ไม่พบหน้านี้', notFoundText: 'เราไม่พบหน้าที่คุณต้องการ', soonTitle: 'เร็ว ๆ นี้', soonText: 'ร้านนี้ยังไม่เปิด', noStore: 'ไม่มีร้านค้าที่ที่อยู่นี้', downTitle: 'กรุณาลองใหม่อีกครั้ง', downText: 'ยังแสดงหน้านี้ไม่ได้ในขณะนี้', products: 'สินค้า', page: 'หน้า' },
  id: { notFoundTitle: 'Halaman tidak ditemukan', notFoundText: 'Kami tidak menemukan halaman itu.', soonTitle: 'Segera hadir', soonText: 'Toko ini belum buka.', noStore: 'Tidak ada toko di alamat ini.', downTitle: 'Coba lagi sebentar lagi', downText: 'Halaman ini belum bisa ditampilkan.', products: 'Produk', page: 'Halaman' },
}
