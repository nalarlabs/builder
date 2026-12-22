import type { Locale } from '../types'
/** 0-3 product names, 4 store name, 5 heading, 6 text. LONG = the longest a seller may reasonably type. */
export const LAB_NAMES: Record<Locale, string[]> = {
  en: ['Chilli paste', 'Peanut jar', 'Rice crackers', 'Gift box'],
  th: ['น้ำพริกเผา', 'ถั่วอบกระปุก', 'ข้าวเกรียบกุ้ง', 'กล่องของขวัญ'],
  id: ['Sambal bawang', 'Kacang panggang', 'Keripik udang', 'Kotak hadiah'],
}
const T: Record<Locale, string> = {
  en: 'Browse the products and order in a few taps.',
  th: 'เลือกดูสินค้าและสั่งซื้อได้ในไม่กี่ขั้นตอน',
  id: 'Lihat produk dan pesan hanya dengan beberapa ketukan.',
}
for (const l of ['en', 'th', 'id'] as Locale[]) LAB_NAMES[l].push('', '', T[l])
export const LAB_LONG: Record<Locale, string[]> = {
  en: ['Extra crunchy roasted garlic and shallot chilli paste, family size jar 500 g', 'Mixed roasted peanuts with sea salt and kaffir lime leaves', 'Prawn crackers, large bag', 'Gift box with ribbon and a card, choose any four items', 'The Extraordinarily Long Shop Name', 'Snacks, pastes and pantry things for every kitchen and every table', 'We sell chilli pastes, roasted nuts, crackers and gift boxes. Choose what you like, pick a size and send your order. Ask us if you are not sure which one to choose.'],
  th: ['น้ำพริกเผากุ้งแห้งกระเทียมเจียวสูตรเข้มข้นกระปุกใหญ่ขนาด 500 กรัม', 'ถั่วลิสงอบเกลือทะเลผสมใบมะกรูดหอมกรอบ', 'ข้าวเกรียบกุ้งถุงใหญ่', 'กล่องของขวัญผูกโบว์พร้อมการ์ด เลือกสินค้าได้สี่ชิ้น', 'ร้านขนมและของกินบ้านคุณยายสุขใจ', 'น้ำพริก ขนม และของกินติดครัวสำหรับทุกบ้านและทุกมื้อของครอบครัว', 'เราขายน้ำพริก ถั่วอบ ข้าวเกรียบ และกล่องของขวัญ เลือกสินค้าที่ชอบ เลือกขนาด แล้วส่งออเดอร์มาได้เลย ถ้าไม่แน่ใจว่าจะเลือกแบบไหน สอบถามเราได้'],
  id: ['Sambal bawang goreng ekstra pedas dengan udang kering kemasan keluarga 500 gram', 'Kacang tanah panggang garam laut dan daun jeruk purut', 'Keripik udang bungkus besar', 'Kotak hadiah dengan pita dan kartu ucapan, pilih empat barang', 'Toko Camilan dan Makanan Keluarga Bahagia', 'Sambal, camilan, dan makanan pelengkap untuk setiap dapur dan meja makan', 'Kami menjual sambal, kacang panggang, keripik, dan kotak hadiah. Pilih yang kamu suka, tentukan ukuran, lalu kirim pesananmu. Tanyakan ke kami jika kamu masih bingung memilih.'],
}
