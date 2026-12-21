// Delivery cost from the owner's own rates (PRD section 8). Pure functions.
import type { Country, DeliverySettings, DeliveryZone } from '../types'

export const PROVINCES: Record<Country, { name: string; area: string }[]> = {
  TH: [
    ['กรุงเทพมหานคร', 'BKK'], ['นนทบุรี', 'BKK'], ['ปทุมธานี', 'BKK'], ['สมุทรปราการ', 'BKK'], ['นครปฐม', 'BKK'], ['สมุทรสาคร', 'BKK'],
    ['เชียงใหม่', 'TH'], ['ชลบุรี', 'TH'], ['ขอนแก่น', 'TH'], ['ภูเก็ต', 'TH'], ['สงขลา', 'TH'], ['นครราชสีมา', 'TH'],
    ['แม่ฮ่องสอน', 'REMOTE'], ['นราธิวาส', 'REMOTE'], ['ปัตตานี', 'REMOTE'], ['ยะลา', 'REMOTE'],
  ].map(([name, area]) => ({ name, area })),
  ID: [
    ['DKI Jakarta', 'JAVA'], ['Jawa Barat', 'JAVA'], ['Jawa Tengah', 'JAVA'], ['DI Yogyakarta', 'JAVA'], ['Jawa Timur', 'JAVA'], ['Banten', 'JAVA'],
    ['Sumatera Utara', 'OTHER'], ['Bali', 'OTHER'], ['Sulawesi Selatan', 'OTHER'], ['Kalimantan Timur', 'OTHER'],
    ['Papua', 'REMOTE'], ['Maluku', 'REMOTE'], ['Nusa Tenggara Timur', 'REMOTE'],
  ].map(([name, area]) => ({ name, area })),
}

/** Tiny postcode → place table so the demo can "autofill" (localization.md 8: postcode first). */
const POST: Record<Country, Record<string, { province: string; city: string }>> = {
  TH: {
    '10': { province: 'กรุงเทพมหานคร', city: 'เขตวัฒนา' }, '11': { province: 'นนทบุรี', city: 'เมืองนนทบุรี' }, '12': { province: 'ปทุมธานี', city: 'ธัญบุรี' },
    '50': { province: 'เชียงใหม่', city: 'เมืองเชียงใหม่' }, '83': { province: 'ภูเก็ต', city: 'เมืองภูเก็ต' }, '20': { province: 'ชลบุรี', city: 'เมืองชลบุรี' }, '40': { province: 'ขอนแก่น', city: 'เมืองขอนแก่น' },
  },
  ID: {
    '40': { province: 'Jawa Barat', city: 'Bandung' }, '10': { province: 'DKI Jakarta', city: 'Jakarta Pusat' }, '60': { province: 'Jawa Timur', city: 'Surabaya' },
    '80': { province: 'Bali', city: 'Denpasar' }, '55': { province: 'DI Yogyakarta', city: 'Yogyakarta' }, '20': { province: 'Sumatera Utara', city: 'Medan' }, '90': { province: 'Sulawesi Selatan', city: 'Makassar' },
  },
}
export const lookupPostcode = (c: Country, code: string) => (code.length === 5 ? POST[c][code.slice(0, 2)] : undefined)

const norm = (x: string) => x.trim().toLowerCase().replace(/^(kota|kab\.?|kabupaten)\s+/, '')
/** Same city when equal, or when one is a district of the other ("Jakarta Timur" is in "Jakarta"). Bekasi is not Jakarta. */
export function sameCity(a: string, b: string): boolean {
  const x = norm(a), y = norm(b)
  if (!x || !y) return false
  return x === y || x.startsWith(y + ' ') || y.startsWith(x + ' ')
}

function areaFor(country: Country, province: string, city: string, origin: string): string[] {
  const p = PROVINCES[country].find((x) => x.name === province)
  if (!p) return []
  if (country === 'TH') return p.area === 'BKK' ? ['BKK', 'TH'] : p.area === 'TH' ? ['TH'] : ['REMOTE']
  if (p.area === 'REMOTE') return ['REMOTE']
  // City first, province second (Bekasi is not Jakarta Timur even though both are near each other).
  if (sameCity(city, origin)) return ['CITY', 'ISLAND', 'OTHER']
  if (p.area === 'JAVA') return ['ISLAND', 'OTHER']
  return ['OTHER']
}

export interface Quote { zone: DeliveryZone; fee: number }
/** Parcel mode (default): one flat price per parcel for the zone. Weight mode: first kg + extra kg. Free above the threshold in both. */
export function quote(country: Country, d: DeliverySettings, province: string, city: string, weightG: number, subtotal: number): Quote | null {
  const wanted = areaFor(country, province, city, d.originCity)
  for (const a of wanted) {
    const zone = d.zones.find((z) => z.on && z.covers === a)
    if (zone) {
      let fee: number
      if (d.mode === 'weight') {
        const kg = Math.max(1, Math.ceil(weightG / 1000))
        fee = zone.firstKg + Math.max(0, kg - 1) * (zone.extraKg ?? 0)
      } else fee = zone.price ?? zone.firstKg
      if (d.freeAbove != null && subtotal >= d.freeAbove) fee = 0
      return { zone, fee }
    }
  }
  return null
}

/** "Free delivery above" suggestion: 3 x the median visible product price, rounded up to 50 baht / 10.000 rupiah. */
export function suggestFreeAbove(country: Country, products: { price: number; hidden?: boolean }[]): number {
  const prices = products.filter((p) => !p.hidden && p.price > 0).map((p) => p.price).sort((a, b) => a - b)
  if (!prices.length) return country === 'TH' ? 500 : 150000
  const m = prices.length % 2 ? prices[(prices.length - 1) / 2] : (prices[prices.length / 2 - 1] + prices[prices.length / 2]) / 2
  const step = country === 'TH' ? 50 : 10000
  return Math.ceil((m * 3) / step) * step
}

/** Thousand separators for money fields: th "1,000", id "15.000". */
export function groupDigits(n: number, country: Country): string {
  return n.toLocaleString(country === 'TH' ? 'en-US' : 'id-ID', { maximumFractionDigits: 0 })
}
