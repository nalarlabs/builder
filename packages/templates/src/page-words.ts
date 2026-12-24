// Ready-made pages a seller can add. Same rules as every starter text: no promises, and what only the seller knows
// (sizes, ingredients, rules) is empty with a hint. A page with nothing written yet never reaches buyers.
import type { Locale } from '@store/schema'
import type { Category } from './generate'

type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

export type PageKind = 'size-guide' | 'new-collection' | 'how-to-use' | 'ingredients' | 'pre-order' | 'storage' | 'care' | 'materials' | 'which-fits' | 'warranty' | 'about' | 'how-to-order' | 'questions' | 'returns' | 'contact' | 'blank'
interface Ask { q: L3; hint: L3 }
export interface PageWords {
  title: L3
  /** One block of words. `chat` = its text when the store has a chat button, per country. */
  text?: { heading: L3; hint: L3; chat?: Record<'TH' | 'ID', L3> }
  asks?: Ask[]
  products?: L3 // a product grid with this heading
  chat?: boolean // ends with the chat card
}
const ask = (q: L3, hint: L3): Ask => ({ q, hint })
const ANSWER = l3('Write your answer', 'เขียนคำตอบของคุณ', 'Tulis jawabanmu')
const SIZES: PageKind[] = ['size-guide', 'new-collection']

/** What fits each kind of shop, shown first. */
export const PAGES_FOR: Record<Category, PageKind[]> = {
  fashion: SIZES, streetwear: SIZES, modest: SIZES, homewear: SIZES,
  beauty: ['how-to-use', 'ingredients'], food: ['pre-order', 'storage'], home: ['care', 'materials'], gadgets: ['which-fits', 'warranty'], other: ['new-collection'],
}
export const PAGES_ALL: PageKind[] = ['about', 'how-to-order', 'questions', 'returns', 'contact', 'blank']

export const PAGE_WORDS: Record<PageKind, PageWords> = {
  'size-guide': {
    title: l3('Size guide', 'ตารางไซซ์', 'Panduan ukuran'),
    text: { heading: l3('Find your size', 'หาไซซ์ของคุณ', 'Temukan ukuranmu'), hint: l3('Write your sizes, one per line. For example: S: chest 86 cm, length 64 cm. You can also add a photo of your size chart.', 'เขียนไซซ์ของคุณบรรทัดละไซซ์ เช่น S: อก 86 ซม. ยาว 64 ซม. หรือใส่รูปตารางไซซ์ก็ได้', 'Tulis ukuranmu, satu per baris. Contoh: S: dada 86 cm, panjang 64 cm. Kamu juga bisa menambahkan foto tabel ukuran.') },
    asks: [
      ask(l3('How do I measure myself?', 'วัดตัวอย่างไร', 'Bagaimana cara mengukur badan?'), l3('Write where to put the measuring tape', 'เขียนว่าต้องวัดตรงไหน', 'Tulis bagian mana yang diukur')),
      ask(l3('What if I am between two sizes?', 'ถ้าอยู่ระหว่างสองไซซ์ ควรเลือกอย่างไร', 'Bagaimana kalau ukuranku di antara dua ukuran?'), l3('Write which size you suggest', 'เขียนว่าคุณแนะนำไซซ์ไหน', 'Tulis ukuran yang kamu sarankan')),
    ],
  },
  'new-collection': {
    title: l3('New collection', 'คอลเลกชันใหม่', 'Koleksi baru'),
    text: { heading: l3('What is new', 'มีอะไรใหม่', 'Yang baru'), hint: l3('Write a few words about your new products', 'เขียนสั้น ๆ เกี่ยวกับสินค้าใหม่ของคุณ', 'Tulis sedikit tentang produk barumu') },
    products: l3('Newest products', 'สินค้ามาใหม่', 'Produk terbaru'),
  },
  'how-to-use': {
    title: l3('How to use', 'วิธีใช้', 'Cara pakai'),
    text: { heading: l3('Step by step', 'ทีละขั้นตอน', 'Langkah demi langkah'), hint: l3('Write the steps, one per line. For example: 1. Wash your face.', 'เขียนขั้นตอนบรรทัดละข้อ เช่น 1. ล้างหน้า', 'Tulis langkahnya, satu per baris. Contoh: 1. Cuci muka.') },
    asks: [
      ask(l3('How often can I use it?', 'ใช้ได้บ่อยแค่ไหน', 'Seberapa sering bisa dipakai?'), ANSWER),
      ask(l3('Can I use it with other products?', 'ใช้ร่วมกับผลิตภัณฑ์อื่นได้ไหม', 'Bisakah dipakai bersama produk lain?'), ANSWER),
    ],
  },
  ingredients: {
    title: l3('Ingredients', 'ส่วนผสม', 'Kandungan'),
    text: { heading: l3('What is inside', 'มีอะไรอยู่ข้างใน', 'Apa saja isinya'), hint: l3('Write the ingredients the way they are on your label', 'เขียนส่วนผสมตามที่อยู่บนฉลากสินค้า', 'Tulis kandungan sesuai label produkmu') },
    asks: [
      ask(l3('Is there anything I should be careful with?', 'มีอะไรที่ควรระวังไหม', 'Adakah yang perlu diperhatikan?'), l3('Write who should not use it, or what to test first', 'เขียนว่าใครไม่ควรใช้ หรือควรทดสอบอะไรก่อน', 'Tulis siapa yang sebaiknya tidak memakai, atau apa yang perlu dites dulu')),
    ],
  },
  'pre-order': {
    title: l3('Pre-order and delivery', 'พรีออเดอร์และการจัดส่ง', 'Pre-order dan pengiriman'),
    text: { heading: l3('How pre-order works', 'พรีออเดอร์อย่างไร', 'Cara pre-order'), hint: l3('Write on which days you take orders and on which days you send them', 'เขียนว่าคุณรับออเดอร์วันไหน และจัดส่งวันไหน', 'Tulis hari kamu menerima pesanan dan hari kamu mengirimnya') },
    asks: [
      ask(l3('Where do you deliver?', 'จัดส่งที่ไหนบ้าง', 'Kirim ke mana saja?'), l3('Write the areas you deliver to', 'เขียนพื้นที่ที่คุณจัดส่ง', 'Tulis daerah yang kamu layani')),
      ask(l3('Until when can I change my order?', 'แก้ออเดอร์ได้ถึงเมื่อไหร่', 'Sampai kapan pesanan bisa diubah?'), ANSWER),
    ],
  },
  storage: {
    title: l3('Storage and allergies', 'การเก็บรักษาและสารก่อภูมิแพ้', 'Penyimpanan dan alergi'),
    text: { heading: l3('How to keep it', 'เก็บรักษาอย่างไร', 'Cara menyimpan'), hint: l3('Write where to keep it, and how long it stays good', 'เขียนว่าควรเก็บไว้ที่ไหน และเก็บได้นานเท่าไหร่', 'Tulis di mana menyimpannya dan berapa lama tahannya') },
    asks: [
      ask(l3('Which allergens does it have?', 'มีสารก่อภูมิแพ้อะไรบ้าง', 'Apa saja alergennya?'), l3('Write them all, for example nuts, milk, egg, shrimp', 'เขียนให้ครบ เช่น ถั่ว นม ไข่ กุ้ง', 'Tulis semuanya, misalnya kacang, susu, telur, udang')),
    ],
  },
  care: {
    title: l3('Care guide', 'วิธีดูแลรักษา', 'Panduan perawatan'),
    text: { heading: l3('How to look after it', 'ดูแลอย่างไร', 'Cara merawatnya'), hint: l3('Write how to clean it and what to avoid', 'เขียนวิธีทำความสะอาดและสิ่งที่ควรเลี่ยง', 'Tulis cara membersihkannya dan apa yang perlu dihindari') },
    asks: [ask(l3('Can I wash it?', 'ล้างหรือซักได้ไหม', 'Bisakah dicuci?'), ANSWER)],
  },
  materials: {
    title: l3('Sizes and materials', 'ขนาดและวัสดุ', 'Ukuran dan bahan'),
    text: { heading: l3('Sizes and materials', 'ขนาดและวัสดุ', 'Ukuran dan bahan'), hint: l3('Write the size and material of each product. For example: Bowl: 15 cm wide, ceramic.', 'เขียนขนาดและวัสดุของสินค้าแต่ละชิ้น เช่น ชาม: กว้าง 15 ซม. เซรามิก', 'Tulis ukuran dan bahan setiap produk. Contoh: Mangkuk: lebar 15 cm, keramik.') },
    asks: [ask(l3('Will it look exactly like the photo?', 'สินค้าจริงเหมือนในรูปไหม', 'Apakah sama persis dengan foto?'), l3('Write what can be a little different, like colour', 'เขียนว่าอะไรอาจต่างไปบ้าง เช่น สี', 'Tulis apa yang bisa sedikit berbeda, misalnya warna'))],
  },
  'which-fits': {
    title: l3('Which model fits', 'รุ่นไหนใช้ได้', 'Cocok untuk tipe apa'),
    text: { heading: l3('Find your model', 'หารุ่นของคุณ', 'Cari tipe HP kamu'), hint: l3('Write which phones or devices each product fits, one per line', 'เขียนว่าสินค้าแต่ละชิ้นใช้กับมือถือหรืออุปกรณ์รุ่นไหน บรรทัดละรุ่น', 'Tulis tiap produk cocok untuk HP atau perangkat apa, satu per baris') },
    asks: [ask(l3('How do I find out my model?', 'ดูรุ่นเครื่องได้ที่ไหน', 'Bagaimana cara melihat tipe HP?'), l3('Write where buyers can see their model', 'เขียนว่าลูกค้าดูรุ่นเครื่องได้ที่ไหน', 'Tulis di mana pembeli bisa melihat tipenya'))],
  },
  warranty: {
    title: l3('Warranty', 'การรับประกัน', 'Garansi'),
    text: { heading: l3('Warranty', 'การรับประกัน', 'Garansi'), hint: l3('Write what your warranty covers and for how long. No warranty? Say so here.', 'เขียนว่ารับประกันอะไรบ้างและนานเท่าไหร่ ถ้าไม่มีประกันก็บอกไว้ตรงนี้', 'Tulis apa yang dijamin dan berapa lama. Tidak ada garansi? Tulis juga di sini.') },
    asks: [ask(l3('What do I do if something is wrong?', 'ถ้าสินค้ามีปัญหาต้องทำอย่างไร', 'Apa yang harus dilakukan kalau ada masalah?'), ANSWER)],
  },
  about: {
    title: l3('About us', 'เกี่ยวกับเรา', 'Tentang kami'),
    text: { heading: l3('Our story', 'เรื่องราวของเรา', 'Cerita kami'), hint: l3('Write how your shop started and who it is for', 'เขียนว่าร้านเริ่มต้นอย่างไร และเหมาะกับใคร', 'Tulis bagaimana tokomu dimulai dan untuk siapa') },
  },
  'how-to-order': {
    title: l3('How to order', 'วิธีสั่งซื้อ', 'Cara pesan'),
    text: {
      heading: l3('Order in three steps', 'สั่งซื้อใน 3 ขั้นตอน', 'Pesan dalam tiga langkah'), hint: l3('Write how buyers can order from you', 'เขียนว่าลูกค้าสั่งซื้อได้อย่างไร', 'Tulis cara pembeli memesan'),
      chat: {
        TH: l3('1. Open the product you like.\n2. Tap the chat button. The product name is already in your message.\n3. Send it to us on LINE.', '1. เปิดหน้าสินค้าที่ชอบ\n2. แตะปุ่มแชท ชื่อสินค้าจะอยู่ในข้อความให้แล้ว\n3. ส่งข้อความหาเราทาง LINE', '1. Buka produk yang kamu suka.\n2. Ketuk tombol chat. Nama produk sudah ada di pesanmu.\n3. Kirim ke kami lewat LINE.'),
        ID: l3('1. Open the product you like.\n2. Tap the chat button. The product name is already in your message.\n3. Send it to us on WhatsApp.', '1. เปิดหน้าสินค้าที่ชอบ\n2. แตะปุ่มแชท ชื่อสินค้าจะอยู่ในข้อความให้แล้ว\n3. ส่งข้อความหาเราทาง WhatsApp', '1. Buka produk yang kamu suka.\n2. Ketuk tombol chat. Nama produk sudah ada di pesanmu.\n3. Kirim ke kami lewat WhatsApp.'),
      },
    },
    asks: [
      ask(l3('How long does delivery take?', 'จัดส่งกี่วัน', 'Berapa lama pengirimannya?'), l3('Write how long delivery takes.', 'เขียนว่าจัดส่งกี่วัน', 'Tulis berapa lama pengiriman.')),
      ask(l3('How much is delivery?', 'ค่าส่งเท่าไหร่', 'Berapa ongkirnya?'), l3('Write your delivery price', 'เขียนค่าส่งของคุณ', 'Tulis ongkirmu')),
    ],
    chat: true,
  },
  questions: {
    title: l3('Questions', 'คำถามที่พบบ่อย', 'Tanya jawab'),
    asks: [
      ask(l3('How long does delivery take?', 'จัดส่งกี่วัน', 'Berapa lama pengirimannya?'), l3('Write how long delivery takes.', 'เขียนว่าจัดส่งกี่วัน', 'Tulis berapa lama pengiriman.')),
      ask(l3('Can I return or exchange an item?', 'คืนหรือเปลี่ยนสินค้าได้ไหม', 'Bisakah barang dikembalikan atau ditukar?'), l3('Write your return and exchange rules.', 'เขียนเงื่อนไขการคืนและเปลี่ยนสินค้าของคุณ', 'Tulis aturan pengembalian dan penukaran tokomu.')),
      ask(l3('Do you have a shop I can visit?', 'มีหน้าร้านให้ไปดูไหม', 'Apakah ada toko yang bisa dikunjungi?'), ANSWER),
    ],
    chat: true,
  },
  returns: {
    title: l3('Returns', 'การคืนสินค้า', 'Pengembalian'),
    text: { heading: l3('Returns and exchanges', 'การคืนและเปลี่ยนสินค้า', 'Pengembalian dan penukaran'), hint: l3('Write your return and exchange rules here.', 'เขียนเงื่อนไขการคืนและเปลี่ยนสินค้าของคุณที่นี่', 'Tulis aturan pengembalian dan penukaran tokomu di sini.') },
    asks: [ask(l3('My item arrived damaged. What now?', 'ได้รับสินค้าเสียหาย ต้องทำอย่างไร', 'Barang sampai dalam keadaan rusak. Bagaimana?'), l3('Write what the buyer should send you, like a photo', 'เขียนว่าลูกค้าต้องส่งอะไรให้คุณ เช่น รูปถ่าย', 'Tulis apa yang perlu dikirim pembeli, misalnya foto'))],
    chat: true,
  },
  contact: {
    title: l3('Contact', 'ติดต่อเรา', 'Kontak'),
    text: {
      heading: l3('Talk to us', 'คุยกับเรา', 'Hubungi kami'), hint: l3('Write how to reach you, your address and your opening hours', 'เขียนช่องทางติดต่อ ที่อยู่ และเวลาเปิดร้าน', 'Tulis cara menghubungimu, alamat, dan jam buka'),
      chat: { TH: l3('Do you have a question? Write to us on LINE.', 'มีคำถามไหม ทักเราได้ทาง LINE', 'Ada pertanyaan? Tulis ke kami lewat LINE.'), ID: l3('Do you have a question? Write to us on WhatsApp.', 'มีคำถามไหม ทักเราได้ทาง WhatsApp', 'Ada pertanyaan? Tulis ke kami lewat WhatsApp.') },
    },
    chat: true,
  },
  blank: { title: l3('New page', 'หน้าใหม่', 'Halaman baru') },
}
