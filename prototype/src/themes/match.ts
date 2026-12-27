// Which template fits this shop best. Used by onboarding: the first one is recommended, the rest are listed in this order.
// Points, strongest first: what they sell, words they used about their shop, the feel they picked.
import { CATEGORY_THEME, CATEGORY_TYPE, type Category } from '../data/sample'
import { THEMES, type Mood, type SellerType, type Theme } from '.'

export type Feel = 'calm' | 'bold' | 'warm'
export const FEELS: Feel[] = ['calm', 'bold', 'warm']
/** Three feels for the seller; "playful" templates count as warm. */
export const hasFeel = (m: Mood, f: Feel) => m === f || (f === 'warm' && m === 'playful')

export interface MatchInput {
  category: Category
  category2?: Category
  feel?: Feel | null
  /** Everything the seller wrote: about the shop, "something else", product names. */
  words?: string
}
export interface Match { theme: Theme; score: number; type: boolean; feel: boolean; word?: string }

/** Shops that are close enough to like each other's templates. */
const NEAR: Partial<Record<SellerType, SellerType[]>> = {
  fashion: ['streetwear', 'modest'], streetwear: ['fashion', 'gadgets'], modest: ['fashion', 'beauty'], beauty: ['modest', 'fashion'],
  food: ['home'], home: ['food'], gadgets: ['streetwear'],
}

/** Words that point to one template, in the three languages. Latin words match whole words, Thai ones anywhere (Thai has no spaces). */
const WORDS: Record<string, string> = {
  'bake-list': 'cake, bakery, bread, cookie, brownie, pastry, preorder, pre-order, kue, roti, bolu, เค้ก, ขนมปัง, เบเกอรี่, คุกกี้, บราวนี่, พรีออเดอร์',
  'chilli-jar': 'chilli, chili, sauce, spicy, sambal, saus, keripik, kerupuk, pedas, น้ำพริก, ซอส, เผ็ด',
  'warm-kitchen-food': 'meal, lunch, catering, frozen food, lauk, katering, nasi, rendang, ข้าวกล่อง, กับข้าว, อาหารแช่แข็ง',
  'soft-glow-beauty': 'skincare, serum, toner, moisturiser, moisturizer, sunscreen, tabir surya, สกินแคร์, เซรั่ม, กันแดด',
  'lip-tint': 'make-up, makeup, lipstick, lip tint, mascara, eyeshadow, lipstik, kosmetik, เครื่องสำอาง, ลิปสติก, มาสคาร่า, แต่งหน้า',
  jelly: 'soap, perfume, body wash, sabun, parfum, lulur, สบู่, น้ำหอม',
  'clean-minimal-fashion': 'basics, minimal, office wear, plain, polos, kemeja, เบสิก, มินิมอล, เสื้อเชิ้ต',
  'front-row': 'party, dress, gown, gaun, pesta, kebaya, เดรส, ชุดราตรี, ออกงาน',
  'sunday-market': 'second-hand, secondhand, vintage, thrift, preloved, kids, baby, daster, anak, bekas, มือสอง, วินเทจ, เสื้อผ้าเด็ก, ชุดอยู่บ้าน',
  concrete: 'bag, backpack, streetwear, tas, ransel, กระเป๋า, สตรีท',
  'loud-tee': 'tee, t-shirt, tshirt, cap, hoodie, kaos, topi, sablon, เสื้อยืด, หมวก, ฮู้ด',
  'sticker-pack': 'sticker, pin, keychain, jewellery, jewelry, earring, bracelet, necklace, stiker, gantungan kunci, gelang, anting, kalung, สติกเกอร์, พวงกุญแจ, ต่างหู, สร้อย, กำไล',
  'modest-elegant': 'abaya, gamis, tunic, tunik, อาบายา',
  'jewel-box': 'festive, eid, wedding, lebaran, satin, kondangan, ฮารีรายอ, ผ้าไหม',
  pasir: 'hijab, scarf, pashmina, voal, jilbab, kerudung, khimar, ฮิญาบ, ผ้าคลุมผม',
  'calm-home-living': 'furniture, tableware, ceramic, plate, mug, bed linen, chair, furnitur, mebel, keramik, piring, sprei, kursi, เฟอร์นิเจอร์, เซรามิก, จานชาม, ผ้าปูที่นอน, เก้าอี้',
  'primary-room': 'poster, lamp, rug, decor, karpet, lampu, dekorasi, hiasan, โปสเตอร์, โคมไฟ, ของตกแต่ง',
  'garden-corner': 'plant, garden, flower, candle, tanaman, bunga, lilin, kebun, ต้นไม้, กระถาง, ดอกไม้, เทียนหอม',
  'clear-desk': 'charger, cable, desk, laptop, keyboard, powerbank, power bank, kabel, ที่ชาร์จ, สายชาร์จ, คีย์บอร์ด',
  'power-up': 'gaming, game, audio, speaker, headphone, headset, earbud, เกมมิ่ง, ลำโพง, หูฟัง',
  'phone-charm': 'phone case, phone strap, casing, softcase, เคสมือถือ, สายคล้อง',
  'tidy-shelf': 'stationery, household, alat tulis, เครื่องเขียน, ของใช้ทั่วไป',
  'corner-shop': 'grocery, groceries, refill, warung, sembako, kelontong, ของชำ, โชห่วย',
  'big-deal': 'discount, wholesale, cheap, grosir, murah, diskon, ขายส่ง, ลดราคา, ราคาถูก',
}
const list = Object.fromEntries(Object.entries(WORDS).map(([id, w]) => [id, w.split(', ')]))

function found(id: string, text: string): string[] {
  return (list[id] ?? []).filter((w) => (/^[a-z]/.test(w) ? new RegExp(`(^|[^a-z])${w}(e?s|nya)?($|[^a-z])`).test(text) : text.includes(w)))
}

export function rankTemplates(input: MatchInput): Match[] {
  const text = (input.words ?? '').toLowerCase()
  const type = CATEGORY_TYPE[input.category], type2 = input.category2 && CATEGORY_TYPE[input.category2]
  const other = input.category === 'other' // "something else": their own words count for more than the group
  return THEMES.map((theme, i) => {
    const own = theme.type === type
    const feel = !!input.feel && hasFeel(theme.mood, input.feel)
    const base = own ? (other ? 35 : 100) : theme.type === type2 ? 50 : NEAR[type]?.includes(theme.type) ? 30 : theme.type === 'general' ? 20 : other ? 25 : 0
    // a word only counts near what they sell: "cakes for a party" is not a party-dress shop
    const words = base ? found(theme.id, text) : []
    const score = base + (words.length ? 30 + Math.min(2, words.length - 1) * 5 : 0) + (feel ? 15 : 0) + (theme.id === CATEGORY_THEME[input.category] ? 5 : 0)
    return { i, theme, score, type: own || theme.type === type2, feel, word: words[0] }
  })
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map(({ i: _, ...m }) => m)
}
