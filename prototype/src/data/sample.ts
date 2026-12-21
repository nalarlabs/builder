// Starter content per category and store language, plus the store generator used by onboarding
// (PRD AC-ONB-2, AC-ONB-7: same answers give the same store). V1 rules (founder decisions 2, 3):
//  - NO sample products, ever: a new store has only the products the seller adds.
//  - NO claims in starter copy (no "homemade", delivery times, reply speed, guarantees) and NO reviews.
//  - Anything the seller must fill in is EMPTY text ('') plus a hint in the sibling prop `<field>Hint`
//    (props.text = '', props.textHint = 'Write a few lines...'). The editor shows the hint; preview and live show nothing.
import { themeById } from '../themes'
import type { Country, Locale, Product, Section, StoreDoc } from '../types'

export type Category = 'beauty' | 'fashion' | 'home' | 'food' | 'modest' | 'gadgets' | 'homewear' | 'other'

/** Categories with drawn sample art. The others get a plain placeholder picture (never another product's photo). */
export const ART_CATEGORIES: Category[] = ['beauty', 'fashion', 'home', 'food', 'modest']

export const CATEGORY_THEME: Record<Category, string> = {
  beauty: 'soft-glow-beauty',
  fashion: 'clean-minimal-fashion',
  home: 'calm-home-living',
  food: 'warm-kitchen-food',
  modest: 'modest-elegant',
  gadgets: 'clean-minimal-fashion',
  homewear: 'calm-home-living',
  other: 'clean-minimal-fashion',
}

type L3 = Record<Locale, string>
const l3 = (en: string, th: string, id: string): L3 => ({ en, th, id })

/** hint true = the answer is not written yet: the item ships with a = '' and aHint = the instruction. */
interface FaqDef { q: L3; a: L3; hint?: boolean }

interface CategoryContent {
  heroHeading: L3
  heroText: L3
  storyHeading: L3
  storyText: L3
  collections: L3[]
  reviews: { quote: L3; name: string }[] // always empty: no fake reviews (TRU-02)
  faq: FaqDef[]
}

// Shared neutral copy. Nothing here says how the goods are made, who made them, how fast they ship or how fast we reply.
const HERO_TEXT = l3('Browse the products and order in a few taps.', 'เลือกดูสินค้าและสั่งซื้อได้ในไม่กี่ขั้นตอน', 'Lihat produk dan pesan hanya dengan beberapa ketukan.')
const STORY_HEADING = l3('About our shop', 'เกี่ยวกับร้านของเรา', 'Tentang toko kami')
/** Instruction, not content: ships as a hint, never as the text itself. */
const STORY_HINT = l3('Write a few lines about your shop: what you sell and who it is for.', 'เขียนสั้น ๆ เกี่ยวกับร้านของคุณ: ขายอะไร และเหมาะกับใคร', 'Tulis beberapa kalimat tentang tokomu: apa yang kamu jual dan untuk siapa.')

const FAQ_ORDER: FaqDef = { q: l3('How do I order?', 'สั่งซื้ออย่างไร', 'Bagaimana cara memesan?'), a: l3('Choose a product and follow the steps to place your order.', 'เลือกสินค้าแล้วทำตามขั้นตอนเพื่อสั่งซื้อ', 'Pilih produk lalu ikuti langkah-langkah untuk memesan.') }
const FAQ_DELIVERY: FaqDef = { q: l3('How long does delivery take?', 'จัดส่งกี่วัน', 'Berapa lama pengirimannya?'), a: l3('Write how long delivery takes.', 'เขียนว่าจัดส่งกี่วัน', 'Tulis berapa lama pengiriman.'), hint: true }
const FAQ_RETURNS: FaqDef = { q: l3('Can I return or exchange an item?', 'คืนหรือเปลี่ยนสินค้าได้ไหม', 'Bisakah barang dikembalikan atau ditukar?'), a: l3('Write your return and exchange rules.', 'เขียนเงื่อนไขการคืนและเปลี่ยนสินค้าของคุณ', 'Tulis aturan pengembalian dan penukaran tokomu.'), hint: true }
const FAQ_SIZE: FaqDef = { q: l3('How do I choose my size?', 'เลือกไซซ์อย่างไร', 'Bagaimana memilih ukuran?'), a: l3('Write how buyers can find their size.', 'เขียนวิธีเลือกไซซ์สำหรับผู้ซื้อ', 'Tulis cara pembeli memilih ukuran.'), hint: true }
const FAQ_PAY: FaqDef = { q: l3('How can I pay?', 'ชำระเงินได้อย่างไร', 'Bagaimana cara membayar?'), a: l3('Write which payment methods you accept.', 'เขียนวิธีชำระเงินที่คุณรับ', 'Tulis metode pembayaran yang kamu terima.'), hint: true }
const FAQ_STD = [FAQ_ORDER, FAQ_DELIVERY, FAQ_RETURNS]
const FAQ_SIZED = [FAQ_SIZE, FAQ_DELIVERY, FAQ_RETURNS]
const FAQ_PAYING = [FAQ_ORDER, FAQ_PAY, FAQ_DELIVERY]

const base = (heroHeading: L3, collections: L3[], faq = FAQ_STD): CategoryContent => ({
  heroHeading, heroText: HERO_TEXT, storyHeading: STORY_HEADING, storyText: STORY_HINT, collections, reviews: [], faq,
})

export const CONTENT: Record<Category, CategoryContent> = {
  beauty: base(l3('Skincare for every day', 'สกินแคร์สำหรับทุกวัน', 'Skincare untuk setiap hari'), [l3('Creams', 'ครีม', 'Krim'), l3('Serums', 'เซรั่ม', 'Serum'), l3('Sun care', 'กันแดด', 'Tabir surya')], FAQ_PAYING),
  fashion: base(l3('New arrivals', 'สินค้าใหม่', 'Koleksi terbaru'), [l3('Tops', 'เสื้อ', 'Atasan'), l3('Trousers', 'กางเกง', 'Celana'), l3('Bags', 'กระเป๋า', 'Tas')], FAQ_SIZED),
  home: base(l3('Things for your home', 'ของใช้สำหรับบ้านคุณ', 'Barang untuk rumahmu'), [l3('Kitchen', 'ครัว', 'Dapur'), l3('Living room', 'ห้องนั่งเล่น', 'Ruang tamu'), l3('Gifts', 'ของขวัญ', 'Hadiah')]),
  food: base(l3('Snacks and pantry', 'ขนมและของกิน', 'Camilan dan makanan'), [l3('Sauces', 'น้ำพริก', 'Sambal'), l3('Snacks', 'ขนม', 'Camilan'), l3('Drinks', 'เครื่องดื่ม', 'Minuman')]),
  modest: base(l3('Modest fashion', 'แฟชั่นมุสลิม', 'Busana muslim'), [l3('Hijab', 'ผ้าคลุม', 'Hijab'), l3('Tunics', 'เสื้อยาว', 'Tunik'), l3('Skirts', 'กระโปรง', 'Rok')], FAQ_SIZED),
  gadgets: base(l3('Phone accessories and gadgets', 'อุปกรณ์เสริมมือถือและแกดเจ็ต', 'Aksesori HP dan gadget'), [l3('Cases', 'เคส', 'Casing'), l3('Chargers and cables', 'ที่ชาร์จและสายชาร์จ', 'Charger dan kabel'), l3('Accessories', 'อุปกรณ์เสริม', 'Aksesori')], FAQ_PAYING),
  homewear: base(l3('Clothes for home and kids', 'เสื้อผ้าสำหรับใส่อยู่บ้านและเด็ก', 'Pakaian rumah dan anak'), [l3('Home dresses', 'ชุดอยู่บ้าน', 'Daster'), l3('Kids', 'เด็ก', 'Anak'), l3('Sets', 'ชุดเซ็ต', 'Setelan')], FAQ_SIZED),
  other: base(l3('Welcome to our shop', 'ยินดีต้อนรับสู่ร้านของเรา', 'Selamat datang di toko kami'), [l3('New', 'ใหม่', 'Baru'), l3('All products', 'สินค้าทั้งหมด', 'Semua produk'), l3('Gifts', 'ของขวัญ', 'Hadiah')]),
}

const COMMON = {
  announce: [
    l3('Welcome to our store', 'ยินดีต้อนรับสู่ร้านของเรา', 'Selamat datang di toko kami'),
    l3('Browse the latest products', 'เลือกดูสินค้าล่าสุด', 'Lihat produk terbaru'),
  ],
  menu: [l3('Shop', 'สินค้า', 'Belanja'), l3('About', 'เกี่ยวกับเรา', 'Tentang'), l3('FAQ', 'คำถาม', 'Tanya jawab')],
  shopNow: l3('Shop now', 'เลือกซื้อเลย', 'Belanja sekarang'),
  chatUs: l3('Chat with us', 'ทักแชท', 'Chat kami'),
  readStory: l3('Our story', 'เรื่องของเรา', 'Cerita kami'),
  products: l3('Our products', 'สินค้าของเรา', 'Produk kami'),
  shopBy: l3('Shop by type', 'เลือกตามหมวด', 'Belanja per kategori'),
  reviews: l3('From our buyers', 'จากผู้ซื้อของเรา', 'Dari pembeli kami'),
  faq: l3('Questions', 'คำถามที่พบบ่อย', 'Pertanyaan'),
  returnsHeading: l3('Returns and exchanges', 'การคืนและเปลี่ยนสินค้า', 'Pengembalian dan penukaran'),
  returnsHint: l3('Write your return and exchange rules here.', 'เขียนเงื่อนไขการคืนและเปลี่ยนสินค้าของคุณที่นี่', 'Tulis aturan pengembalian dan penukaran tokomu di sini.'),
  chatHeading: l3('Prefer to order by chat?', 'อยากสั่งผ่านแชทไหม', 'Lebih suka pesan lewat chat?'),
  chatTextTH: l3('Send us your order on LINE.', 'ส่งออเดอร์มาทาง LINE ได้เลย', 'Kirim pesananmu lewat LINE.'),
  chatTextID: l3('Send us your order on WhatsApp.', 'ส่งออเดอร์มาทาง WhatsApp ได้เลย', 'Kirim pesananmu lewat WhatsApp.'),
  chatBtnTH: l3('Order via LINE', 'สั่งผ่าน LINE', 'Pesan via LINE'),
  chatBtnID: l3('Order via WhatsApp', 'สั่งผ่าน WhatsApp', 'Pesan via WhatsApp'),
  // Neutral points that describe what the store does, never a promise about speed or people.
  trust: [
    { icon: 'check', title: l3('Order online in a few taps', 'สั่งซื้อออนไลน์ได้ในไม่กี่ขั้นตอน', 'Pesan online dengan beberapa ketukan') },
    { icon: 'qr', title: l3('Choose how to pay', 'เลือกวิธีชำระเงิน', 'Pilih cara bayar') },
    { icon: 'truck', title: l3('Choose how to receive', 'เลือกวิธีรับสินค้า', 'Pilih cara menerima barang') },
  ],
  footerAbout: l3('Thank you for visiting our shop.', 'ขอบคุณที่แวะมาเยี่ยมร้านของเรา', 'Terima kasih sudah mampir ke toko kami.'),
}

/** FAQ item props: an unwritten answer is '' + aHint. */
const faqProps = (f: FaqDef, L: Locale) => (f.hint ? { q: f.q[L], a: '', aHint: f.a[L] } : { q: f.q[L], a: f.a[L] })

let n = 0
const id = (p: string) => `${p}${++n}`

export interface GenerateInput {
  storeName: string
  category: Category
  category2?: Category // optional second choice (ONB-06): adds one collection and its art
  country: Country
  language: Locale
  chatHandle?: string
  themeId?: string // defaults to the category's theme
  products?: { name: string; price: number }[] // the seller's own products: the only products a store ever starts with
}

/** Section types that ship hidden + optional; the phone editor can switch them on (PHN-02, decision 6, D5). */
export const OPTIONAL_TYPES = ['faq', 'testimonials', 'chat-order-banner'] as const

export function generateStore(input: GenerateInput): { doc: StoreDoc; products: Product[] } {
  n = 0
  const L = input.language
  const C = CONTENT[input.category]
  const C2 = input.category2 && input.category2 !== input.category ? CONTENT[input.category2] : undefined
  const themeId = input.themeId ?? CATEGORY_THEME[input.category]
  const theme = themeById(themeId)
  const hasArt = ART_CATEGORIES.includes(input.category)
  const art = (prefix: string, i: number) => (hasArt ? `${prefix}${input.category}-${i}` : `ph-${i}`)
  const country = input.country
  const hasChat = !!input.chatHandle?.trim()

  // No sample products, ever. Own products get a plain placeholder picture until the seller adds a photo.
  const products: Product[] = (input.products ?? [])
    .filter((p) => p.name.trim())
    .map((p, i) => ({ id: `p${i + 1}`, name: p.name, price: p.price, description: '', art: `ph-${(i % 4) + 1}`, weightG: 500 }))

  const collections = C2 ? [C.collections[0], C.collections[1], C2.collections[0]] : C.collections
  const chat = country === 'TH'
  const optional = (s: Section): Section => ({ ...s, hidden: true, optional: true })
  const variantOf = (type: string) => (theme.sectionVariants as any)[type]?.default ?? 'default'

  const sections: Section[] = theme.homeSections.map((hs: any) => {
    const base = { id: id('sec'), type: hs.section, variant: hs.variant, scheme: hs.scheme } as Section
    switch (hs.section) {
      case 'announcement-bar':
        return { ...base, props: {}, items: COMMON.announce.map((m) => ({ id: id('it'), type: 'message', props: { text: m[L] } })) }
      case 'header':
        return { ...base, props: { menu: COMMON.menu.map((m) => m[L]) } }
      case 'hero':
        return { ...base, props: { heading: C.heroHeading[L], text: C.heroText[L], buttonLabel: COMMON.shopNow[L], ...(hasChat ? { button2Label: COMMON.chatUs[L] } : {}), image: hasArt ? `hero-${input.category}` : 'hero-ph', productId: products[0]?.id } }
      case 'trust-strip':
        return { ...base, props: {}, items: COMMON.trust.map((p) => ({ id: id('it'), type: 'point', props: { icon: p.icon, title: p.title[L] } })) }
      case 'product-grid':
        return { ...base, props: { heading: COMMON.products[L], count: 4, columns: 4 } }
      case 'featured-product':
        return { ...base, props: { productId: products[0]?.id } }
      case 'collection-list':
        return { ...base, props: { heading: COMMON.shopBy[L] }, items: collections.map((c, i) => ({ id: id('it'), type: 'collection', props: { name: c[L], image: art('', i + 1) } })) }
      case 'image-with-text':
        return { ...base, props: { heading: C.storyHeading[L], text: '', textHint: C.storyText[L], buttonLabel: COMMON.readStory[L], image: hasArt ? `story-${input.category}` : 'story-ph' } }
      case 'testimonials': // ships hidden and empty: no invented reviews
        return optional({ ...base, props: { heading: COMMON.reviews[L] }, items: [] })
      case 'faq':
        return optional({ ...base, props: { heading: COMMON.faq[L] }, items: C.faq.map((f) => ({ id: id('it'), type: 'question', props: faqProps(f, L) })) })
      case 'chat-order-banner':
        return optional({ ...base, props: { heading: COMMON.chatHeading[L], text: (chat ? COMMON.chatTextTH : COMMON.chatTextID)[L], buttonLabel: (chat ? COMMON.chatBtnTH : COMMON.chatBtnID)[L] } })
      case 'gallery':
        return { ...base, props: {}, items: [1, 2, 3, 4, 5].map((i) => ({ id: id('it'), type: 'photo', props: { image: art('', ((i - 1) % 4) + 1) } })) }
      case 'footer':
        return { ...base, props: { about: COMMON.footerAbout[L] } }
      default:
        return { ...base, props: {} }
    }
  })

  // Make sure the optional sections exist whatever the theme lists, then the Returns text section, all before the footer.
  const extra: Section[] = []
  const mk = (type: Section['type'], props: Record<string, any>, items?: any[], scheme = 'scheme-1') =>
    optional({ id: id('sec'), type, variant: variantOf(type), scheme, props, ...(items ? { items } : {}) } as Section)
  if (!sections.some((s) => s.type === 'faq')) extra.push(mk('faq', { heading: COMMON.faq[L] }, C.faq.map((f) => ({ id: id('it'), type: 'question', props: faqProps(f, L) }))))
  if (!sections.some((s) => s.type === 'testimonials')) extra.push(mk('testimonials', { heading: COMMON.reviews[L] }, []))
  if (!sections.some((s) => s.type === 'chat-order-banner')) extra.push(mk('chat-order-banner', { heading: COMMON.chatHeading[L], text: (chat ? COMMON.chatTextTH : COMMON.chatTextID)[L], buttonLabel: (chat ? COMMON.chatBtnTH : COMMON.chatBtnID)[L] }, undefined, 'scheme-3'))
  extra.push(mk('image-with-text', { heading: COMMON.returnsHeading[L], text: '', textHint: COMMON.returnsHint[L], buttonLabel: '', image: '' }))
  const footerAt = sections.findIndex((s) => s.type === 'footer')
  if (footerAt >= 0) sections.splice(footerAt, 0, ...extra)
  else sections.push(...extra)

  return {
    doc: { name: input.storeName, themeId, language: L, sections },
    products,
  }
}

/** Default delivery zones per country (PRD AC-DLV-1, shipping.md 7). V1 default is one flat price per parcel (founder decision 12). */
export function defaultZones(country: Country, L: Locale) {
  // No delivery-time promise in starter data: the seller writes it (DLV copy, no invented claims).
  const eta = l3('Ask the shop for the delivery time', 'สอบถามระยะเวลาจัดส่งกับร้าน', 'Tanyakan lama pengiriman ke toko')[L]
  if (country === 'TH')
    return [
      { id: 'z-a', name: l3('Bangkok and vicinity', 'กรุงเทพฯ และปริมณฑล', 'Bangkok dan sekitarnya')[L], covers: 'BKK', price: 40, firstKg: 40, extraKg: 10, eta, on: true },
      { id: 'z-b', name: l3('Rest of Thailand', 'ต่างจังหวัด', 'Wilayah Thailand lainnya')[L], covers: 'TH', price: 60, firstKg: 60, extraKg: 15, eta, on: true },
      { id: 'z-c', name: l3('Islands and remote', 'เกาะและพื้นที่ห่างไกล', 'Pulau dan daerah terpencil')[L], covers: 'REMOTE', price: 80, firstKg: 90, extraKg: 20, eta, on: false },
    ]
  return [
    { id: 'z-a', name: l3('Same city', 'ในเมืองเดียวกัน', 'Dalam kota')[L], covers: 'CITY', price: 10000, firstKg: 10000, extraKg: 5000, eta, on: true },
    { id: 'z-b', name: l3('Same island', 'ในเกาะเดียวกัน', 'Satu pulau')[L], covers: 'ISLAND', price: 15000, firstKg: 15000, extraKg: 7000, eta, on: true },
    { id: 'z-c', name: l3('Other islands', 'ต่างเกาะ', 'Pulau lain')[L], covers: 'OTHER', price: 30000, firstKg: 30000, extraKg: 15000, eta, on: true },
    { id: 'z-d', name: l3('Remote (Papua, Maluku, NTT)', 'พื้นที่ห่างไกล (ปาปัว มาลูกู NTT)', 'Terpencil (Papua, Maluku, NTT)')[L], covers: 'REMOTE', price: 50000, firstKg: 50000, extraKg: 25000, eta, on: false },
  ]
}

export const PLAN_PRICES = {
  TH: { free: 0, starter: 390, pro: 890, growth: 1890, overage: 3, above: 0.9 },
  ID: { free: 0, starter: 149000, pro: 349000, growth: 749000, overage: 1000, above: 300 },
}
export const PLAN_LIMITS = { free: 15, starter: 150, pro: 600, growth: 2000 }
