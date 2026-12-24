// Starter content per category and store language, plus the store generator used by onboarding
// (PRD AC-ONB-2, AC-ONB-7: same answers give the same store). V1 rules (founder decisions 2, 3):
//  - NO sample products, ever: a new store has only the products the seller adds.
//  - NO claims in starter copy (no "homemade", delivery times, reply speed, guarantees) and NO reviews.
//  - Part 1 stores have a chat button only: no words about paying, carts or checkout.
//  - Anything the seller must fill in is EMPTY text ('') plus a hint in the sibling prop `<field>Hint`
//    (props.text = '', props.textHint = 'Write a few lines...'). The editor shows the hint; preview and live show nothing.
import { allSections, ownPages, type Country, type I18n, type Locale, type Props, type Section, type SectionType, type StoreDoc } from '@store/schema'
import { PAGE_WORDS } from './page-words'
import { themeById, type SellerType } from './themes'

export type Category = 'beauty' | 'fashion' | 'home' | 'food' | 'modest' | 'gadgets' | 'homewear' | 'streetwear' | 'other'

/** Categories with drawn sample art. The others get a plain placeholder picture (never another product's photo). */
export const ART_CATEGORIES: Category[] = ['beauty', 'fashion', 'home', 'food', 'modest']

/** Which group of templates fits what the seller sells. */
export const CATEGORY_TYPE: Record<Category, SellerType> = {
  beauty: 'beauty', fashion: 'fashion', home: 'home', food: 'food', modest: 'modest', gadgets: 'gadgets', homewear: 'fashion', streetwear: 'streetwear', other: 'general',
}
/** The template a store starts with when the seller does not pick one. */
export const CATEGORY_THEME: Record<Category, string> = {
  beauty: 'soft-glow-beauty',
  fashion: 'clean-minimal-fashion',
  home: 'calm-home-living',
  food: 'warm-kitchen-food',
  modest: 'modest-elegant',
  gadgets: 'clear-desk',
  homewear: 'sunday-market',
  streetwear: 'concrete',
  other: 'tidy-shelf',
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
  faq: FaqDef[]
}

// Shared neutral copy. Nothing here says how the goods are made, who made them, how fast they ship or how fast we reply.
const HERO_TEXT = l3('Have a look at our products.', 'เลือกดูสินค้าของเราได้เลย', 'Yuk, lihat produk kami.')
const STORY_HEADING = l3('About our shop', 'เกี่ยวกับร้านของเรา', 'Tentang toko kami')
/** Instruction, not content: ships as a hint, never as the text itself. */
const STORY_HINT = l3('Write a few lines about your shop: what you sell and who it is for.', 'เขียนสั้น ๆ เกี่ยวกับร้านของคุณ: ขายอะไร และเหมาะกับใคร', 'Tulis beberapa kalimat tentang tokomu: apa yang kamu jual dan untuk siapa.')

const FAQ_ORDER: FaqDef = { q: l3('How do I order?', 'สั่งซื้ออย่างไร', 'Bagaimana cara memesan?'), a: l3('Open a product and tap the chat button. The product name is already in your message.', 'เปิดหน้าสินค้าแล้วแตะปุ่มแชท ชื่อสินค้าจะอยู่ในข้อความให้แล้ว', 'Buka produk lalu ketuk tombol chat. Nama produk sudah ada di pesanmu.') }
const FAQ_DELIVERY: FaqDef = { q: l3('How long does delivery take?', 'จัดส่งกี่วัน', 'Berapa lama pengirimannya?'), a: l3('Write how long delivery takes.', 'เขียนว่าจัดส่งกี่วัน', 'Tulis berapa lama pengiriman.'), hint: true }
const FAQ_RETURNS: FaqDef = { q: l3('Can I return or exchange an item?', 'คืนหรือเปลี่ยนสินค้าได้ไหม', 'Bisakah barang dikembalikan atau ditukar?'), a: l3('Write your return and exchange rules.', 'เขียนเงื่อนไขการคืนและเปลี่ยนสินค้าของคุณ', 'Tulis aturan pengembalian dan penukaran tokomu.'), hint: true }
const FAQ_SIZE: FaqDef = { q: l3('How do I choose my size?', 'เลือกไซซ์อย่างไร', 'Bagaimana memilih ukuran?'), a: l3('Write how buyers can find their size.', 'เขียนวิธีเลือกไซซ์สำหรับผู้ซื้อ', 'Tulis cara pembeli memilih ukuran.'), hint: true }
const FAQ_STD = [FAQ_ORDER, FAQ_DELIVERY, FAQ_RETURNS]
const FAQ_SIZED = [FAQ_SIZE, FAQ_DELIVERY, FAQ_RETURNS]

const base = (heroHeading: L3, collections: L3[], faq = FAQ_STD): CategoryContent => ({
  heroHeading, heroText: HERO_TEXT, storyHeading: STORY_HEADING, storyText: STORY_HINT, collections, faq,
})

export const CONTENT: Record<Category, CategoryContent> = {
  beauty: base(l3('Skincare for every day', 'สกินแคร์สำหรับทุกวัน', 'Skincare untuk setiap hari'), [l3('Creams', 'ครีม', 'Krim'), l3('Serums', 'เซรั่ม', 'Serum'), l3('Sun care', 'กันแดด', 'Tabir surya')]),
  fashion: base(l3('New arrivals', 'สินค้าใหม่', 'Koleksi terbaru'), [l3('Tops', 'เสื้อ', 'Atasan'), l3('Trousers', 'กางเกง', 'Celana'), l3('Bags', 'กระเป๋า', 'Tas')], FAQ_SIZED),
  home: base(l3('Things for your home', 'ของใช้สำหรับบ้านคุณ', 'Barang untuk rumahmu'), [l3('Kitchen', 'ครัว', 'Dapur'), l3('Living room', 'ห้องนั่งเล่น', 'Ruang tamu'), l3('Gifts', 'ของขวัญ', 'Hadiah')]),
  food: base(l3('Snacks and pantry', 'ขนมและของกิน', 'Camilan dan makanan'), [l3('Sauces', 'น้ำพริก', 'Sambal'), l3('Snacks', 'ขนม', 'Camilan'), l3('Drinks', 'เครื่องดื่ม', 'Minuman')]),
  modest: base(l3('Modest fashion', 'แฟชั่นมุสลิม', 'Busana muslim'), [l3('Hijab', 'ผ้าคลุม', 'Hijab'), l3('Tunics', 'เสื้อยาว', 'Tunik'), l3('Skirts', 'กระโปรง', 'Rok')], FAQ_SIZED),
  gadgets: base(l3('Phone accessories and gadgets', 'อุปกรณ์เสริมมือ⁠ถือและแกดเจ็ต', 'Aksesori HP dan gadget'), [l3('Cases', 'เคส', 'Casing'), l3('Chargers and cables', 'ที่ชาร์จและสายชาร์จ', 'Charger dan kabel'), l3('Accessories', 'อุปกรณ์เสริม', 'Aksesori')]),
  homewear: base(l3('Clothes for home and kids', 'เสื้อผ้าสำหรับใส่อยู่บ้านและเด็ก', 'Pakaian rumah dan anak'), [l3('Home dresses', 'ชุดอยู่บ้าน', 'Daster'), l3('Kids', 'เด็ก', 'Anak'), l3('Sets', 'ชุดเซ็ต', 'Setelan')], FAQ_SIZED),
  streetwear: base(l3('Wear it your way', 'ใส่ในแบบของคุณ', 'Pakai dengan gayamu'), [l3('Tees', 'เสื้อยืด', 'Kaos'), l3('Caps', 'หมวก', 'Topi'), l3('Accessories', 'เครื่องประดับ', 'Aksesori')], FAQ_SIZED),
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
  readStory: l3('See our products', 'ดูสินค้าของเรา', 'Lihat produk kami'),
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
    { icon: 'shop', title: l3('See every product in one place', 'ดูสินค้าทั้งหมดได้ในที่เดียว', 'Semua produk di satu tempat') },
    { icon: 'chat', title: l3('Ask us in chat', 'ทักแชทสอบถามได้', 'Tanya kami lewat chat') },
    { icon: 'heart', title: l3('Pick what you like', 'เลือกแบบที่คุณชอบ', 'Pilih yang kamu suka') },
  ],
  footerAbout: l3('Thank you for visiting our shop.', 'ขอบคุณที่แวะมาเยี่ยมร้านของเรา', 'Terima kasih sudah mampir ke toko kami.'),
}

/** FAQ item props: an unwritten answer is '' + aHint. */
const faqProps = (f: FaqDef, L: Locale) => (f.hint ? { q: f.q[L], a: '', aHint: f.a[L] } : { q: f.q[L], a: f.a[L] })

export interface GenerateInput {
  storeName: string
  category: Category
  category2?: Category // optional second choice (ONB-06): adds one collection and its art
  country: Country
  language: Locale
  hasChat?: boolean // a LINE ID or WhatsApp number was given
  themeId?: string // defaults to the category's theme
}

/** Section types that ship hidden + optional; the phone editor can switch them on (PHN-02, decision 6, D5). */
export const OPTIONAL_TYPES = ['faq', 'testimonials', 'chat-order-banner'] as const

/** Sections that come and go with a template: see switch.ts. */
const SWITCHABLE: SectionType[] = ['featured-product', 'collection-list', 'trust-strip', 'image-with-text']

export function generateStore(input: GenerateInput): StoreDoc {
  let n = 0
  const id = (p: string) => `${p}${++n}`
  const L = input.language
  const C = CONTENT[input.category]
  const C2 = input.category2 && input.category2 !== input.category ? CONTENT[input.category2] : undefined
  const themeId = input.themeId ?? CATEGORY_THEME[input.category]
  const theme = themeById(themeId)
  const hasArt = ART_CATEGORIES.includes(input.category)
  const art = (prefix: string, i: number) => (hasArt ? `${prefix}${input.category}-${i}` : `ph-${i}`)
  const country = input.country

  const collections = C2 ? [C.collections[0], C.collections[1], C2.collections[0]] : C.collections
  const chat = country === 'TH'

  // Starter content for every section type. Text the seller must write is '' + a hint, so buyers never see it.
  const content: Partial<Record<SectionType, () => { props: Props; items?: Section['items'] }>> = {
    'announcement-bar': () => ({ props: {}, items: COMMON.announce.map((m) => ({ id: id('it'), type: 'message', props: { text: m[L] } })) }),
    header: () => ({ props: { menu: COMMON.menu.map((m) => m[L]) } }),
    hero: () => ({ props: { heading: C.heroHeading[L], text: C.heroText[L], buttonLabel: COMMON.shopNow[L], ...(input.hasChat ? { button2Label: COMMON.chatUs[L] } : {}), image: hasArt ? `hero-${input.category}` : 'hero-ph' } }),
    'trust-strip': () => ({ props: {}, items: COMMON.trust.map((p) => ({ id: id('it'), type: 'point', props: { icon: p.icon, title: p.title[L] } })) }),
    'product-grid': () => ({ props: { heading: COMMON.products[L], count: 8, columns: 4 } }),
    'featured-product': () => ({ props: {} }),
    'collection-list': () => ({ props: { heading: COMMON.shopBy[L] }, items: collections.map((c, i) => ({ id: id('it'), type: 'collection', props: { name: c[L], image: art('', i + 1) } })) }),
    'image-with-text': () => ({ props: { heading: C.storyHeading[L], text: '', textHint: C.storyText[L], buttonLabel: COMMON.readStory[L], image: hasArt ? `story-${input.category}` : 'story-ph' } }),
    testimonials: () => ({ props: { heading: COMMON.reviews[L] }, items: [] }), // no invented reviews
    faq: () => ({ props: { heading: COMMON.faq[L] }, items: C.faq.filter((f) => input.hasChat || f !== FAQ_ORDER).map((f) => ({ id: id('it'), type: 'question', props: faqProps(f, L) })) }),
    'chat-order-banner': () => ({ props: { heading: COMMON.chatHeading[L], text: (chat ? COMMON.chatTextTH : COMMON.chatTextID)[L], buttonLabel: (chat ? COMMON.chatBtnTH : COMMON.chatBtnID)[L] } }),
    footer: () => ({ props: { about: COMMON.footerAbout[L] } }),
  }
  const mk = (type: SectionType, scheme: string, hidden: boolean, c = content[type]!()): Section =>
    ({ id: id('sec'), type, variant: theme.layouts[type], scheme, ...(hidden ? { hidden: true, optional: true } : {}), ...c })

  // The template's sections in its order. The rest ship hidden and optional, so the phone can switch them on
  // and another template can use them later without losing or inventing anything.
  const home = theme.home.filter((h) => !(OPTIONAL_TYPES as readonly string[]).includes(h.section))
  const sections = home.map((h) => mk(h.section, h.scheme, false))
  // a section a template turned on, not the seller: the next template may turn it off again
  for (const s of sections) if (SWITCHABLE.includes(s.type)) s.auto = JSON.stringify([s.props, s.items ?? []])
  const off = (Object.keys(content) as SectionType[]).filter((k) => !home.some((h) => h.section === k))
  const extra = off.map((k) => mk(k, k === 'chat-order-banner' ? 'scheme-3' : 'scheme-1', true))
  extra.push(mk('image-with-text', 'scheme-1', true, { props: { heading: COMMON.returnsHeading[L], text: '', textHint: COMMON.returnsHint[L], buttonLabel: '', image: '' } }))
  const footerAt = sections.findIndex((s) => s.type === 'footer')
  sections.splice(footerAt < 0 ? sections.length : footerAt, 0, ...extra)
  sections.sort((a, b) => Number(b.type === 'announcement-bar') - Number(a.type === 'announcement-bar')) // the promo bar is always on top

  return { name: input.storeName, themeId, category: input.category, language: L, sections }
}


const STARTERS: L3[] = []
const collect = (x: unknown): void => {
  if (!x || typeof x !== 'object') return
  if ('en' in x && 'th' in x && 'id' in x) STARTERS.push(x as L3); else Object.values(x).forEach(collect)
}
collect(CONTENT); collect(COMMON); collect(PAGE_WORDS)

/** Our own starter words are known in every language: the extra one gets them. What the seller wrote is left alone. */
export function fillExtra(doc: StoreDoc): void {
  const from = doc.language, to = doc.extraLanguage
  if (!to || to === from) return
  // two of our words can be the same in one language (Thai "About" and "About us"): the first one listed wins
  const known = new Map([...STARTERS].reverse().map((x) => [x[from], x[to]]))
  const fill = (h: { props: Props; i18n?: I18n }) => {
    for (const [k, v] of Object.entries(h.props)) {
      if (k.endsWith('Hint') || h.i18n?.[to]?.[k]?.length) continue
      const out = typeof v === 'string' ? known.get(v) : Array.isArray(v) && v.length && v.every((x) => known.has(x)) ? v.map((x) => known.get(x)!) : undefined
      if (out) ((h.i18n ??= {})[to] ??= {})[k] = out
    }
  }
  for (const s of allSections(doc)) { fill(s); s.items?.forEach(fill) }
  for (const p of ownPages(doc)) { const title = known.get(p.title); if (title && !p.i18n?.[to]?.title) (p.i18n ??= {})[to] = { title } }
}
