// Sample content per category and store language, plus the store generator used by onboarding
// (PRD AC-ONB-2, AC-ONB-7: same answers give the same store). All names and brands are invented.
import { themeById } from '../themes'
import type { Country, Locale, Product, Section, StoreDoc } from '../types'

export type Category = 'beauty' | 'fashion' | 'home' | 'food' | 'modest'

export const CATEGORY_THEME: Record<Category, string> = {
  beauty: 'soft-glow-beauty',
  fashion: 'clean-minimal-fashion',
  home: 'calm-home-living',
  food: 'warm-kitchen-food',
  modest: 'modest-elegant',
}

type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

interface CategoryContent {
  products: { name: L3; desc: L3; th: number; id: number; compare?: [number, number]; options?: { name: L3; values: L3[] } }[]
  heroHeading: L3
  heroText: L3
  storyHeading: L3
  storyText: L3
  collections: L3[]
  reviews: { quote: L3; name: string }[]
  faq: { q: L3; a: L3 }[]
}

const SIZE = { name: l3('Size', 'ไซซ์', 'Ukuran'), values: [l3('S', 'S', 'S'), l3('M', 'M', 'M'), l3('L', 'L', 'L')] }

export const CONTENT: Record<Category, CategoryContent> = {
  beauty: {
    products: [
      { name: l3('Rose barrier cream 50 ml', 'ครีมกุหลาบบำรุงผิว 50 มล.', 'Krim mawar penguat kulit 50 ml'), desc: l3('A light cream for dry skin. Use morning and night.', 'ครีมเนื้อบางเบาสำหรับผิวแห้ง ใช้ได้ทั้งเช้าและเย็น', 'Krim ringan untuk kulit kering. Pakai pagi dan malam.'), th: 390, id: 129000, compare: [450, 149000] },
      { name: l3('Rice water toner 150 ml', 'โทนเนอร์น้ำซาวข้าว 150 มล.', 'Toner air beras 150 ml'), desc: l3('Calms and refreshes. For all skin types.', 'ช่วยให้ผิวสดชื่น เหมาะกับทุกสภาพผิว', 'Menyegarkan dan menenangkan. Untuk semua jenis kulit.'), th: 290, id: 89000 },
      { name: l3('Vitamin C serum 30 ml', 'เซรั่มวิตามินซี 30 มล.', 'Serum vitamin C 30 ml'), desc: l3('For a brighter look. Use at night.', 'ช่วยให้ผิวดูกระจ่างใส ใช้ก่อนนอน', 'Untuk kulit tampak cerah. Pakai malam hari.'), th: 590, id: 169000 },
      { name: l3('Daily sun gel SPF 50', 'เจลกันแดด SPF 50', 'Gel tabir surya SPF 50'), desc: l3('Light gel, no white cast.', 'เนื้อเจลบางเบา ไม่ทิ้งคราบขาว', 'Gel ringan, tidak meninggalkan putih.'), th: 350, id: 99000 },
    ],
    heroHeading: l3('Gentle care for every day', 'ดูแลผิวอย่างอ่อนโยนทุกวัน', 'Perawatan lembut setiap hari'),
    heroText: l3('Small batches, plain ingredients. Ask us which one suits your skin.', 'ผลิตทีละน้อย ส่วนผสมเรียบง่าย ทักมาถามได้ว่าตัวไหนเหมาะกับผิวคุณ', 'Dibuat sedikit demi sedikit, bahan sederhana. Tanya kami mana yang cocok untuk kulitmu.'),
    storyHeading: l3('Made by us, in small batches', 'ทำเองทุกขวด ผลิตทีละน้อย', 'Kami buat sendiri, sedikit demi sedikit'),
    storyText: l3('We started in our kitchen in 2021. Every bottle is checked by hand before it ships.', 'เราเริ่มจากครัวที่บ้านเมื่อปี 2564 ทุกขวดตรวจด้วยมือก่อนส่ง', 'Kami mulai dari dapur rumah tahun 2021. Setiap botol dicek manual sebelum dikirim.'),
    collections: [l3('Creams', 'ครีม', 'Krim'), l3('Serums', 'เซรั่ม', 'Serum'), l3('Sun care', 'กันแดด', 'Tabir surya')],
    reviews: [
      { quote: l3('My skin feels calm again. I order every month.', 'ผิวกลับมานุ่มสบาย สั่งทุกเดือนเลย', 'Kulitku tenang lagi. Aku pesan tiap bulan.'), name: 'Mint' },
      { quote: l3('Fast reply on chat, and the cream is lovely.', 'ตอบแชทไว ครีมดีมาก', 'Balas chat cepat, krimnya enak dipakai.'), name: 'Dewi' },
    ],
    faq: [
      { q: l3('Which cream is best for dry skin?', 'ผิวแห้งควรใช้ครีมตัวไหน', 'Krim mana yang cocok untuk kulit kering?'), a: l3('Start with the rose barrier cream. Chat with us if you are not sure.', 'แนะนำครีมกุหลาบ ถ้าไม่แน่ใจทักแชทมาได้เลย', 'Mulai dengan krim mawar. Chat kami kalau ragu.') },
      { q: l3('How long does delivery take?', 'ส่งกี่วันถึง', 'Berapa lama pengirimannya?'), a: l3('1–3 days in most areas.', 'ส่วนใหญ่ 1–3 วัน', 'Biasanya 1–3 hari.') },
      { q: l3('Can I pay on delivery?', 'เก็บเงินปลายทางได้ไหม', 'Bisa bayar di tempat (COD)?'), a: l3('Yes. We confirm COD orders by chat first.', 'ได้ เราจะทักยืนยันออเดอร์ทางแชทก่อน', 'Bisa. Kami konfirmasi pesanan COD lewat chat dulu.') },
    ],
  },
  fashion: {
    products: [
      { name: l3('Linen shirt, sand', 'เสื้อเชิ้ตลินิน สีทราย', 'Kemeja linen, warna pasir'), desc: l3('Loose fit, cool in hot weather.', 'ทรงหลวม ใส่สบายในวันร้อน', 'Potongan longgar, adem di cuaca panas.'), th: 590, id: 189000, options: SIZE },
      { name: l3('Wide trousers, black', 'กางเกงขากว้าง สีดำ', 'Celana kulot, hitam'), desc: l3('High waist, soft cotton.', 'เอวสูง ผ้าคอตตอนนุ่ม', 'Pinggang tinggi, katun lembut.'), th: 690, id: 219000, options: SIZE },
      { name: l3('Everyday tee, white', 'เสื้อยืดใส่ทุกวัน สีขาว', 'Kaos harian, putih'), desc: l3('Heavy cotton that keeps its shape.', 'ผ้าคอตตอนหนา ไม่ย้วย', 'Katun tebal, tidak melar.'), th: 290, id: 99000, compare: [350, 119000], options: SIZE },
      { name: l3('Canvas tote bag', 'กระเป๋าผ้าแคนวาส', 'Tas tote kanvas'), desc: l3('Fits a laptop and a water bottle.', 'ใส่โน้ตบุ๊กและขวดน้ำได้', 'Muat laptop dan botol minum.'), th: 390, id: 129000 },
    ],
    heroHeading: l3('Simple clothes you wear every day', 'เสื้อผ้าเรียบง่าย ใส่ได้ทุกวัน', 'Pakaian simpel untuk setiap hari'),
    heroText: l3('Cut and sewn in small runs. New pieces every month.', 'ตัดเย็บทีละน้อย มีแบบใหม่ทุกเดือน', 'Dijahit dalam jumlah kecil. Model baru setiap bulan.'),
    storyHeading: l3('Our workshop', 'ห้องเย็บผ้าของเรา', 'Bengkel jahit kami'),
    storyText: l3('Five tailors, one small room, and a lot of care for the details.', 'ช่างเย็บห้าคน ห้องเล็กหนึ่งห้อง และความใส่ใจในทุกรายละเอียด', 'Lima penjahit, satu ruangan kecil, dan perhatian pada detail.'),
    collections: [l3('Tops', 'เสื้อ', 'Atasan'), l3('Trousers', 'กางเกง', 'Celana'), l3('Bags', 'กระเป๋า', 'Tas')],
    reviews: [
      { quote: l3('The linen shirt is my favourite this year.', 'เสื้อลินินตัวโปรดของปีนี้เลย', 'Kemeja linennya favoritku tahun ini.'), name: 'Fah' },
      { quote: l3('True to size. I ordered two more.', 'ไซซ์ตรงมาก สั่งเพิ่มอีกสองตัว', 'Ukurannya pas. Aku pesan dua lagi.'), name: 'Rina' },
    ],
    faq: [
      { q: l3('How do I choose my size?', 'เลือกไซซ์อย่างไร', 'Bagaimana memilih ukuran?'), a: l3('Each product has a size chart. Send us your height and we will help.', 'ดูตารางไซซ์ในแต่ละสินค้า หรือส่งส่วนสูงมาให้เราช่วยเลือก', 'Lihat tabel ukuran di tiap produk, atau kirim tinggi badanmu, kami bantu.') },
      { q: l3('Can I exchange a size?', 'เปลี่ยนไซซ์ได้ไหม', 'Bisa tukar ukuran?'), a: l3('Yes, within 7 days if unworn.', 'ได้ ภายใน 7 วันหากยังไม่ใส่', 'Bisa, dalam 7 hari jika belum dipakai.') },
      { q: l3('Can I pay on delivery?', 'เก็บเงินปลายทางได้ไหม', 'Bisa bayar di tempat (COD)?'), a: l3('Yes. We confirm COD orders by chat first.', 'ได้ เราจะทักยืนยันออเดอร์ทางแชทก่อน', 'Bisa. Kami konfirmasi pesanan COD lewat chat dulu.') },
    ],
  },
  home: {
    products: [
      { name: l3('Stoneware mug', 'แก้วเซรามิก', 'Mug stoneware'), desc: l3('Glazed by hand. Holds 350 ml.', 'เคลือบด้วยมือ จุ 350 มล.', 'Glasir buatan tangan. Isi 350 ml.'), th: 320, id: 95000 },
      { name: l3('Rattan basket', 'ตะกร้าหวาย', 'Keranjang rotan'), desc: l3('Woven by a family workshop.', 'สานโดยกลุ่มช่างในครอบครัว', 'Dianyam oleh perajin keluarga.'), th: 650, id: 189000 },
      { name: l3('Cotton throw', 'ผ้าห่มคอตตอน', 'Selimut katun'), desc: l3('Soft, washable, 130 × 170 cm.', 'นุ่ม ซักได้ ขนาด 130 × 170 ซม.', 'Lembut, bisa dicuci, 130 × 170 cm.'), th: 890, id: 259000, compare: [990, 289000] },
      { name: l3('Soy candle, lemongrass', 'เทียนหอมตะไคร้', 'Lilin soya, serai'), desc: l3('Burns for about 30 hours.', 'จุดได้ประมาณ 30 ชั่วโมง', 'Menyala sekitar 30 jam.'), th: 290, id: 85000 },
    ],
    heroHeading: l3('Calm things for your home', 'ของใช้สงบใจสำหรับบ้านคุณ', 'Barang tenang untuk rumahmu'),
    heroText: l3('Handmade by small workshops we know by name.', 'ทำมือโดยช่างกลุ่มเล็กที่เรารู้จักทุกคน', 'Buatan tangan perajin kecil yang kami kenal.'),
    storyHeading: l3('Slow made, long kept', 'ทำช้า ใช้ได้นาน', 'Dibuat pelan, awet dipakai'),
    storyText: l3('We visit every workshop ourselves and pay fair prices.', 'เราไปเยี่ยมทุกโรงงานด้วยตัวเองและจ่ายราคาที่เป็นธรรม', 'Kami datangi sendiri setiap perajin dan membayar harga yang adil.'),
    collections: [l3('Kitchen', 'ครัว', 'Dapur'), l3('Living room', 'ห้องนั่งเล่น', 'Ruang tamu'), l3('Gifts', 'ของขวัญ', 'Hadiah')],
    reviews: [
      { quote: l3('Packed with care, nothing broke.', 'แพ็คมาดีมาก ไม่แตกเลย', 'Dikemas rapi, tidak ada yang pecah.'), name: 'Nok' },
      { quote: l3('The basket looks even better in real life.', 'ตะกร้าของจริงสวยกว่าในรูปอีก', 'Keranjangnya lebih bagus aslinya.'), name: 'Ayu' },
    ],
    faq: [
      { q: l3('Do you ship fragile items?', 'ส่งของแตกง่ายได้ไหม', 'Apakah barang pecah belah aman dikirim?'), a: l3('Yes, with bubble wrap and a double box.', 'ได้ ห่อบับเบิลและใส่กล่องสองชั้น', 'Ya, dengan bubble wrap dan kardus dobel.') },
      { q: l3('How long does delivery take?', 'ส่งกี่วันถึง', 'Berapa lama pengirimannya?'), a: l3('2–4 days in most areas.', 'ส่วนใหญ่ 2–4 วัน', 'Biasanya 2–4 hari.') },
      { q: l3('Can I pay on delivery?', 'เก็บเงินปลายทางได้ไหม', 'Bisa bayar di tempat (COD)?'), a: l3('Yes. We confirm COD orders by chat first.', 'ได้ เราจะทักยืนยันออเดอร์ทางแชทก่อน', 'Bisa. Kami konfirmasi pesanan COD lewat chat dulu.') },
    ],
  },
  food: {
    products: [
      { name: l3('Chilli paste, 200 g jar', 'น้ำพริกเผา กระปุก 200 กรัม', 'Sambal bawang, toples 200 g'), desc: l3("Grandma's recipe. Medium hot.", 'สูตรคุณยาย เผ็ดกลาง', 'Resep nenek. Pedas sedang.'), th: 120, id: 35000 },
      { name: l3('Crispy banana chips', 'กล้วยอบกรอบ', 'Keripik pisang renyah'), desc: l3('Thin, crispy, lightly salted.', 'บาง กรอบ เค็มนิด ๆ', 'Tipis, renyah, sedikit asin.'), th: 69, id: 18000 },
      { name: l3('Butter cookies, gift box', 'คุกกี้เนยสด กล่องของขวัญ', 'Kue kering mentega, kotak hadiah'), desc: l3('Baked fresh on order day.', 'อบสดใหม่วันที่สั่ง', 'Dipanggang segar di hari pemesanan.'), th: 250, id: 75000, compare: [290, 85000] },
      { name: l3('Thai tea mix, 500 g', 'ชาไทยผง 500 กรัม', 'Bubuk teh Thailand 500 g'), desc: l3('Makes about 25 glasses.', 'ชงได้ประมาณ 25 แก้ว', 'Untuk sekitar 25 gelas.'), th: 180, id: 55000 },
    ],
    heroHeading: l3('Homemade, made fresh', 'ทำเอง สดใหม่ทุกวัน', 'Buatan rumah, selalu segar'),
    heroText: l3('Order by noon, we cook and ship the same day.', 'สั่งก่อนเที่ยง ทำและส่งภายในวันเดียวกัน', 'Pesan sebelum jam 12, kami masak dan kirim hari itu juga.'),
    storyHeading: l3('From our family kitchen', 'จากครัวของครอบครัวเรา', 'Dari dapur keluarga kami'),
    storyText: l3('Three generations of recipes, no preservatives.', 'สูตรสามรุ่น ไม่ใส่สารกันบูด', 'Resep tiga generasi, tanpa pengawet.'),
    collections: [l3('Sauces', 'น้ำพริก', 'Sambal'), l3('Snacks', 'ขนม', 'Camilan'), l3('Drinks', 'เครื่องดื่ม', 'Minuman')],
    reviews: [
      { quote: l3('Tastes like home. Ordering again for the office.', 'รสชาติเหมือนที่บ้าน สั่งอีกให้ที่ทำงาน', 'Rasanya seperti masakan rumah. Pesan lagi buat kantor.'), name: 'Ploy' },
      { quote: l3('Arrived fast and still crispy.', 'ส่งไว ยังกรอบอยู่เลย', 'Cepat sampai dan masih renyah.'), name: 'Budi' },
    ],
    faq: [
      { q: l3('How long does it keep?', 'เก็บได้นานแค่ไหน', 'Tahan berapa lama?'), a: l3('2 months closed, 2 weeks after opening.', '2 เดือนถ้ายังไม่เปิด 2 สัปดาห์หลังเปิด', '2 bulan tertutup, 2 minggu setelah dibuka.') },
      { q: l3('Do you deliver same day?', 'ส่งวันเดียวกันไหม', 'Bisa kirim hari yang sama?'), a: l3('In the city, yes, for orders before noon.', 'ในเมืองได้ สำหรับออเดอร์ก่อนเที่ยง', 'Dalam kota bisa, untuk pesanan sebelum jam 12.') },
      { q: l3('Can I pay on delivery?', 'เก็บเงินปลายทางได้ไหม', 'Bisa bayar di tempat (COD)?'), a: l3('Yes. We confirm COD orders by chat first.', 'ได้ เราจะทักยืนยันออเดอร์ทางแชทก่อน', 'Bisa. Kami konfirmasi pesanan COD lewat chat dulu.') },
    ],
  },
  modest: {
    products: [
      { name: l3('Voile hijab, dusty rose', 'ผ้าคลุมผมวอยล์ สีชมพูหม่น', 'Hijab voal, dusty rose'), desc: l3('Light, easy to shape, no ironing.', 'เบา จัดทรงง่าย ไม่ต้องรีด', 'Ringan, mudah dibentuk, tanpa setrika.'), th: 290, id: 89000 },
      { name: l3('Long tunic, olive', 'เสื้อตัวยาว สีมะกอก', 'Tunik panjang, zaitun'), desc: l3('Loose fit, covered buttons.', 'ทรงหลวม กระดุมซ่อน', 'Potongan longgar, kancing tertutup.'), th: 890, id: 279000, options: SIZE },
      { name: l3('Pleated skirt, navy', 'กระโปรงพลีท สีกรม', 'Rok plisket, navy'), desc: l3('Full length, soft fall.', 'ยาวคลุมเท้า ทิ้งตัวสวย', 'Panjang penuh, jatuh lembut.'), th: 690, id: 199000, compare: [790, 229000], options: SIZE },
      { name: l3('Inner cap, set of 3', 'อินเนอร์ แพ็ก 3 ชิ้น', 'Ciput, isi 3'), desc: l3('Breathable jersey.', 'ผ้าเจอร์ซีย์ระบายอากาศ', 'Kaos jersey yang adem.'), th: 190, id: 59000 },
    ],
    heroHeading: l3('Modest pieces, made to last', 'แฟชั่นเรียบร้อย ใส่ได้นาน', 'Busana sopan, awet dipakai'),
    heroText: l3('New colours every Friday. Ask us for help with sizes.', 'มีสีใหม่ทุกวันศุกร์ ทักมาให้ช่วยเลือกไซซ์ได้', 'Warna baru setiap Jumat. Tanya kami soal ukuran.'),
    storyHeading: l3('Designed by women, for women', 'ออกแบบโดยผู้หญิง เพื่อผู้หญิง', 'Dirancang oleh perempuan, untuk perempuan'),
    storyText: l3('Every piece is tried on by our team before we sell it.', 'ทุกชิ้นทีมเราลองใส่ก่อนขาย', 'Setiap produk dicoba tim kami sebelum dijual.'),
    collections: [l3('Hijab', 'ผ้าคลุม', 'Hijab'), l3('Tunics', 'เสื้อยาว', 'Tunik'), l3('Skirts', 'กระโปรง', 'Rok')],
    reviews: [
      { quote: l3('The colour is exactly like the photo.', 'สีตรงปกมาก', 'Warnanya persis seperti di foto.'), name: 'Siti' },
      { quote: l3('Soft fabric, quick delivery.', 'ผ้านุ่ม ส่งไว', 'Bahannya lembut, pengiriman cepat.'), name: 'Aisyah' },
    ],
    faq: [
      { q: l3('Is the fabric see-through?', 'ผ้าบางไหม', 'Apakah bahannya menerawang?'), a: l3('No. All our pieces are tested in daylight.', 'ไม่บาง ทุกชิ้นทดสอบในแสงกลางวัน', 'Tidak. Semua produk kami dites di bawah cahaya siang.') },
      { q: l3('Can I exchange a size?', 'เปลี่ยนไซซ์ได้ไหม', 'Bisa tukar ukuran?'), a: l3('Yes, within 7 days if unworn.', 'ได้ ภายใน 7 วันหากยังไม่ใส่', 'Bisa, dalam 7 hari jika belum dipakai.') },
      { q: l3('Can I pay on delivery?', 'เก็บเงินปลายทางได้ไหม', 'Bisa bayar di tempat (COD)?'), a: l3('Yes. We confirm COD orders by chat first.', 'ได้ เราจะทักยืนยันออเดอร์ทางแชทก่อน', 'Bisa. Kami konfirmasi pesanan COD lewat chat dulu.') },
    ],
  },
}

const COMMON = {
  announce: [
    l3('Free delivery over ฿1,000', 'ส่งฟรีเมื่อซื้อครบ ฿1,000', 'Gratis ongkir di atas Rp200.000'),
    l3('Order by chat any time', 'สั่งผ่านแชทได้ตลอด', 'Pesan lewat chat kapan saja'),
  ],
  menu: [l3('Shop', 'สินค้า', 'Belanja'), l3('About', 'เกี่ยวกับเรา', 'Tentang'), l3('FAQ', 'คำถาม', 'Tanya jawab')],
  shopNow: l3('Shop now', 'เลือกซื้อเลย', 'Belanja sekarang'),
  chatUs: l3('Chat with us', 'ทักแชท', 'Chat kami'),
  readStory: l3('Our story', 'เรื่องของเรา', 'Cerita kami'),
  products: l3('Best sellers', 'สินค้าขายดี', 'Paling laris'),
  shopBy: l3('Shop by type', 'เลือกตามหมวด', 'Belanja per kategori'),
  reviews: l3('What buyers say', 'เสียงจากลูกค้า', 'Kata pembeli'),
  faq: l3('Questions', 'คำถามที่พบบ่อย', 'Pertanyaan'),
  chatHeading: l3('Prefer to order by chat?', 'อยากสั่งผ่านแชทไหม', 'Lebih suka pesan lewat chat?'),
  chatTextTH: l3('Send us your order on LINE. We reply within the hour.', 'ส่งออเดอร์มาทาง LINE เราตอบภายในหนึ่งชั่วโมง', 'Kirim pesananmu lewat LINE. Kami balas dalam satu jam.'),
  chatTextID: l3('Send us your order on WhatsApp. We reply within the hour.', 'ส่งออเดอร์มาทาง WhatsApp เราตอบภายในหนึ่งชั่วโมง', 'Kirim pesananmu lewat WhatsApp. Kami balas dalam satu jam.'),
  chatBtnTH: l3('Order via LINE', 'สั่งผ่าน LINE', 'Pesan via LINE'),
  chatBtnID: l3('Order via WhatsApp', 'สั่งผ่าน WhatsApp', 'Pesan via WhatsApp'),
  trust: {
    TH: [
      { icon: 'qr', title: l3('Pay by PromptPay QR', 'จ่ายด้วยพร้อมเพย์', 'Bayar dengan PromptPay QR') },
      { icon: 'truck', title: l3('Ships in 1–2 days', 'ส่งภายใน 1–2 วัน', 'Dikirim dalam 1–2 hari') },
      { icon: 'chat', title: l3('Real people on LINE', 'คุยกับคนจริงทาง LINE', 'Dibalas orang sungguhan di LINE') },
    ],
    ID: [
      { icon: 'qr', title: l3('Pay by QRIS or VA', 'จ่ายด้วย QRIS หรือ VA', 'Bayar dengan QRIS atau VA') },
      { icon: 'cash', title: l3('COD available', 'มีเก็บเงินปลายทาง', 'Bisa COD') },
      { icon: 'chat', title: l3('Real people on WhatsApp', 'คุยกับคนจริงทาง WhatsApp', 'Dibalas orang sungguhan di WhatsApp') },
    ],
  },
  footerAbout: l3('A small shop that ships with care.', 'ร้านเล็ก ๆ ที่ใส่ใจทุกการจัดส่ง', 'Toko kecil yang mengirim dengan sepenuh hati.'),
}

let n = 0
const id = (p: string) => `${p}${++n}`

export interface GenerateInput {
  storeName: string
  category: Category
  country: Country
  language: Locale
  chatHandle?: string
  themeId?: string // style choice, defaults to the category's theme
  products?: { name: string; price: number }[] // added during onboarding
}

export function generateStore(input: GenerateInput): { doc: StoreDoc; products: Product[] } {
  n = 0
  const L = input.language
  const C = CONTENT[input.category]
  const themeId = input.themeId ?? CATEGORY_THEME[input.category]
  const theme = themeById(themeId)
  const country = input.country

  const own: Product[] = (input.products ?? [])
    .filter((p) => p.name.trim())
    .map((p, i) => ({ id: `p${i + 1}`, name: p.name, price: p.price, description: '', art: `${input.category}-${(i % 4) + 1}`, weightG: 500 }))
  const samples: Product[] = C.products.map((p, i) => ({
    id: `s${i + 1}`,
    name: p.name[L],
    price: country === 'TH' ? p.th : p.id,
    compareAt: p.compare ? (country === 'TH' ? p.compare[0] : p.compare[1]) : undefined,
    description: p.desc[L],
    art: `${input.category}-${i + 1}`,
    options: p.options ? [{ name: p.options.name[L], values: p.options.values.map((v) => v[L]) }] : undefined,
    weightG: 500,
    sample: true,
  }))
  const products = own.length ? [...own, ...samples.slice(own.length)] : samples

  const chat = country === 'TH'
  const sections: Section[] = theme.homeSections.map((hs: any) => {
    const base = { id: id('sec'), type: hs.section, variant: hs.variant, scheme: hs.scheme } as Section
    switch (hs.section) {
      case 'announcement-bar':
        return { ...base, props: {}, items: COMMON.announce.map((m) => ({ id: id('it'), type: 'message', props: { text: country === 'TH' ? m[L] : m[L].replace('฿1,000', 'Rp200.000') } })) }
      case 'header':
        return { ...base, props: { menu: COMMON.menu.map((m) => m[L]) } }
      case 'hero':
        return { ...base, props: { heading: C.heroHeading[L], text: C.heroText[L], buttonLabel: COMMON.shopNow[L], button2Label: COMMON.chatUs[L], image: `hero-${input.category}`, productId: products[0]?.id } }
      case 'trust-strip':
        return { ...base, props: {}, items: COMMON.trust[country].map((p) => ({ id: id('it'), type: 'point', props: { icon: p.icon, title: p.title[L] } })) }
      case 'product-grid':
        return { ...base, props: { heading: COMMON.products[L], count: 4, columns: 4 } }
      case 'featured-product':
        return { ...base, props: { productId: products[0]?.id } }
      case 'collection-list':
        return { ...base, props: { heading: COMMON.shopBy[L] }, items: C.collections.map((c, i) => ({ id: id('it'), type: 'collection', props: { name: c[L], image: `${input.category}-${i + 1}` } })) }
      case 'image-with-text':
        return { ...base, props: { heading: C.storyHeading[L], text: C.storyText[L], buttonLabel: COMMON.readStory[L], image: `story-${input.category}` } }
      case 'testimonials':
        return { ...base, props: { heading: COMMON.reviews[L] }, items: C.reviews.map((r) => ({ id: id('it'), type: 'testimonial', props: { quote: r.quote[L], name: r.name, rating: 5 } })) }
      case 'faq':
        return { ...base, props: { heading: COMMON.faq[L] }, items: C.faq.map((f) => ({ id: id('it'), type: 'question', props: { q: f.q[L], a: f.a[L] } })) }
      case 'chat-order-banner':
        return { ...base, props: { heading: COMMON.chatHeading[L], text: (chat ? COMMON.chatTextTH : COMMON.chatTextID)[L], buttonLabel: (chat ? COMMON.chatBtnTH : COMMON.chatBtnID)[L] } }
      case 'gallery':
        return { ...base, props: {}, items: [1, 2, 3, 4, 5].map((i) => ({ id: id('it'), type: 'photo', props: { image: `${input.category}-${((i - 1) % 4) + 1}` } })) }
      case 'footer':
        return { ...base, props: { about: COMMON.footerAbout[L] } }
      default:
        return { ...base, props: {} }
    }
  })

  return {
    doc: { name: input.storeName, themeId, language: L, sections },
    products,
  }
}

/** Default delivery zones per country (PRD AC-DLV-1, shipping.md 7). */
export function defaultZones(country: Country, L: Locale) {
  if (country === 'TH')
    return [
      { id: 'z-a', name: l3('Bangkok and vicinity', 'กรุงเทพฯ และปริมณฑล', 'Bangkok dan sekitarnya')[L], covers: 'BKK', firstKg: 40, extraKg: 10, eta: l3('1–2 days', '1–2 วัน', '1–2 hari')[L], on: true },
      { id: 'z-b', name: l3('Rest of Thailand', 'ต่างจังหวัด', 'Wilayah Thailand lainnya')[L], covers: 'TH', firstKg: 60, extraKg: 15, eta: l3('2–3 days', '2–3 วัน', '2–3 hari')[L], on: true },
      { id: 'z-c', name: l3('Islands and remote', 'เกาะและพื้นที่ห่างไกล', 'Pulau dan daerah terpencil')[L], covers: 'REMOTE', firstKg: 90, extraKg: 20, eta: l3('3–5 days', '3–5 วัน', '3–5 hari')[L], on: false },
    ]
  return [
    { id: 'z-a', name: l3('Same city', 'ในเมืองเดียวกัน', 'Dalam kota')[L], covers: 'CITY', firstKg: 10000, extraKg: 5000, eta: l3('1 day', '1 วัน', '1 hari')[L], on: true },
    { id: 'z-b', name: l3('Same island', 'ในเกาะเดียวกัน', 'Satu pulau')[L], covers: 'ISLAND', firstKg: 15000, extraKg: 7000, eta: l3('2–3 days', '2–3 วัน', '2–3 hari')[L], on: true },
    { id: 'z-c', name: l3('Other islands', 'ต่างเกาะ', 'Pulau lain')[L], covers: 'OTHER', firstKg: 30000, extraKg: 15000, eta: l3('3–6 days', '3–6 วัน', '3–6 hari')[L], on: true },
    { id: 'z-d', name: l3('Remote (Papua, Maluku, NTT)', 'พื้นที่ห่างไกล (ปาปัว มาลูกู NTT)', 'Terpencil (Papua, Maluku, NTT)')[L], covers: 'REMOTE', firstKg: 50000, extraKg: 25000, eta: l3('5–10 days', '5–10 วัน', '5–10 hari')[L], on: false },
  ]
}

export const PLAN_PRICES = {
  TH: { free: 0, starter: 390, pro: 890, growth: 1890, overage: 3, above: 0.9 },
  ID: { free: 0, starter: 149000, pro: 349000, growth: 749000, overage: 1000, above: 300 },
}
export const PLAN_LIMITS = { free: 15, starter: 150, pro: 600, growth: 2000 }
