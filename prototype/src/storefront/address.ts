// Address data for the buyer's checkout: full province lists, a small postcode table and a way to
// reuse delivery.ts's quote() for provinces it does not list. Pure data, no store access.
import type { Country } from '../types'

type Area = 'BKK' | 'TH' | 'REMOTE' | 'JAVA' | 'OTHER'
export interface Province { name: string; area: Area }

const th = (area: Area, names: string) => names.split(',').map((name) => ({ name: name.trim(), area }))

/** All 77 Thai provinces. BKK = Bangkok and around, REMOTE = deep south and mountain border (delivery.ts areas). */
export const TH_PROVINCES: Province[] = [
  ...th('BKK', 'กรุงเทพมหานคร,นนทบุรี,ปทุมธานี,สมุทรปราการ,นครปฐม,สมุทรสาคร'),
  ...th('REMOTE', 'แม่ฮ่องสอน,นราธิวาส,ปัตตานี,ยะลา'),
  ...th('TH', 'กระบี่,กาญจนบุรี,กาฬสินธุ์,กำแพงเพชร,ขอนแก่น,จันทบุรี,ฉะเชิงเทรา,ชลบุรี,ชัยนาท,ชัยภูมิ,ชุมพร,เชียงราย,เชียงใหม่,ตรัง,ตราด,ตาก,นครนายก,นครพนม,นครราชสีมา,นครศรีธรรมราช,นครสวรรค์,น่าน,บึงกาฬ,บุรีรัมย์,ประจวบคีรีขันธ์,ปราจีนบุรี,พระนครศรีอยุธยา,พะเยา,พังงา,พัทลุง,พิจิตร,พิษณุโลก,เพชรบุรี,เพชรบูรณ์,แพร่,ภูเก็ต,มหาสารคาม,มุกดาหาร,ยโสธร,ร้อยเอ็ด,ระนอง,ระยอง,ราชบุรี,ลพบุรี,ลำปาง,ลำพูน,เลย,ศรีสะเกษ,สกลนคร,สงขลา,สตูล,สมุทรสงคราม,สระแก้ว,สระบุรี,สิงห์บุรี,สุโขทัย,สุพรรณบุรี,สุราษฎร์ธานี,สุรินทร์,หนองคาย,หนองบัวลำภู,อ่างทอง,อำนาจเจริญ,อุดรธานี,อุตรดิตถ์,อุทัยธานี,อุบลราชธานี'),
]

const id = (area: Area, names: string) => names.split(',').map((name) => ({ name: name.trim(), area }))
export const ID_PROVINCES: Province[] = [
  ...id('JAVA', 'DKI Jakarta,Jawa Barat,Jawa Tengah,DI Yogyakarta,Jawa Timur,Banten'),
  ...id('REMOTE', 'Papua,Papua Barat,Papua Barat Daya,Papua Selatan,Papua Tengah,Papua Pegunungan,Maluku,Maluku Utara,Nusa Tenggara Timur'),
  ...id('OTHER', 'Aceh,Sumatera Utara,Sumatera Barat,Riau,Kepulauan Riau,Jambi,Sumatera Selatan,Bangka Belitung,Bengkulu,Lampung,Bali,Nusa Tenggara Barat,Kalimantan Barat,Kalimantan Tengah,Kalimantan Selatan,Kalimantan Timur,Kalimantan Utara,Sulawesi Utara,Gorontalo,Sulawesi Tengah,Sulawesi Barat,Sulawesi Selatan,Sulawesi Tenggara'),
]
export const PROVINCE_LIST: Record<Country, Province[]> = { TH: TH_PROVINCES, ID: ID_PROVINCES }

/** Thai postcode: first two digits → province (Thai Post areas). */
const TH_PREFIX: Record<string, string> = {
  '10': 'กรุงเทพมหานคร', '11': 'นนทบุรี', '12': 'ปทุมธานี', '13': 'พระนครศรีอยุธยา', '14': 'อ่างทอง', '15': 'ลพบุรี', '16': 'สิงห์บุรี', '17': 'ชัยนาท', '18': 'สระบุรี',
  '20': 'ชลบุรี', '21': 'ระยอง', '22': 'จันทบุรี', '23': 'ตราด', '24': 'ฉะเชิงเทรา', '25': 'ปราจีนบุรี', '26': 'นครนายก', '27': 'สระแก้ว',
  '30': 'นครราชสีมา', '31': 'บุรีรัมย์', '32': 'สุรินทร์', '33': 'ศรีสะเกษ', '34': 'อุบลราชธานี', '35': 'ยโสธร', '36': 'ชัยภูมิ', '37': 'อำนาจเจริญ', '38': 'บึงกาฬ', '39': 'หนองบัวลำภู',
  '40': 'ขอนแก่น', '41': 'อุดรธานี', '42': 'เลย', '43': 'หนองคาย', '44': 'มหาสารคาม', '45': 'ร้อยเอ็ด', '46': 'กาฬสินธุ์', '47': 'สกลนคร', '48': 'นครพนม', '49': 'มุกดาหาร',
  '50': 'เชียงใหม่', '51': 'ลำพูน', '52': 'ลำปาง', '53': 'อุตรดิตถ์', '54': 'แพร่', '55': 'น่าน', '56': 'พะเยา', '57': 'เชียงราย', '58': 'แม่ฮ่องสอน',
  '60': 'นครสวรรค์', '61': 'อุทัยธานี', '62': 'กำแพงเพชร', '63': 'ตาก', '64': 'สุโขทัย', '65': 'พิษณุโลก', '66': 'พิจิตร', '67': 'เพชรบูรณ์',
  '70': 'ราชบุรี', '71': 'กาญจนบุรี', '72': 'สุพรรณบุรี', '73': 'นครปฐม', '74': 'สมุทรสาคร', '75': 'สมุทรสงคราม', '76': 'เพชรบุรี', '77': 'ประจวบคีรีขันธ์',
  '80': 'นครศรีธรรมราช', '81': 'กระบี่', '82': 'พังงา', '83': 'ภูเก็ต', '84': 'สุราษฎร์ธานี', '85': 'ระนอง', '86': 'ชุมพร',
  '90': 'สงขลา', '91': 'สตูล', '92': 'ตรัง', '93': 'พัทลุง', '94': 'ปัตตานี', '95': 'ยะลา', '96': 'นราธิวาส',
}
/** Exact Thai postcodes whose district we are sure of (demo table). Others fill only the province. */
const TH_EXACT: Record<string, { province: string; city: string }> = {
  '10330': { province: 'กรุงเทพมหานคร', city: 'เขตปทุมวัน' }, '10500': { province: 'กรุงเทพมหานคร', city: 'เขตบางรัก' }, '10400': { province: 'กรุงเทพมหานคร', city: 'เขตพญาไท' },
  '10900': { province: 'กรุงเทพมหานคร', city: 'เขตจตุจักร' }, '10310': { province: 'กรุงเทพมหานคร', city: 'เขตห้วยขวาง' }, '10120': { province: 'กรุงเทพมหานคร', city: 'เขตสาทร' },
  '10260': { province: 'กรุงเทพมหานคร', city: 'เขตบางนา' }, '10270': { province: 'สมุทรปราการ', city: 'เมืองสมุทรปราการ' }, '10280': { province: 'สมุทรปราการ', city: 'เมืองสมุทรปราการ' },
  '10540': { province: 'สมุทรปราการ', city: 'บางพลี' }, '11000': { province: 'นนทบุรี', city: 'เมืองนนทบุรี' }, '12000': { province: 'ปทุมธานี', city: 'เมืองปทุมธานี' },
  '12130': { province: 'ปทุมธานี', city: 'ธัญบุรี' }, '20000': { province: 'ชลบุรี', city: 'เมืองชลบุรี' }, '40000': { province: 'ขอนแก่น', city: 'เมืองขอนแก่น' },
  '50200': { province: 'เชียงใหม่', city: 'เมืองเชียงใหม่' }, '83000': { province: 'ภูเก็ต', city: 'เมืองภูเก็ต' }, '90110': { province: 'สงขลา', city: 'หาดใหญ่' },
}
const ID_PREFIX: Record<string, { province: string; city?: string }> = {
  '10': { province: 'DKI Jakarta', city: 'Jakarta Pusat' }, '11': { province: 'DKI Jakarta', city: 'Jakarta Barat' }, '12': { province: 'DKI Jakarta', city: 'Jakarta Selatan' },
  '13': { province: 'DKI Jakarta', city: 'Jakarta Timur' }, '14': { province: 'DKI Jakarta', city: 'Jakarta Utara' },
  '15': { province: 'Banten', city: 'Tangerang' }, '16': { province: 'Jawa Barat', city: 'Bogor' }, '17': { province: 'Jawa Barat', city: 'Bekasi' }, '40': { province: 'Jawa Barat', city: 'Bandung' },
  '42': { province: 'Banten', city: 'Serang' }, '50': { province: 'Jawa Tengah', city: 'Semarang' }, '55': { province: 'DI Yogyakarta', city: 'Yogyakarta' }, '57': { province: 'Jawa Tengah', city: 'Surakarta' },
  '60': { province: 'Jawa Timur', city: 'Surabaya' }, '65': { province: 'Jawa Timur', city: 'Malang' }, '80': { province: 'Bali', city: 'Denpasar' }, '20': { province: 'Sumatera Utara', city: 'Medan' },
  '25': { province: 'Sumatera Barat', city: 'Padang' }, '30': { province: 'Sumatera Selatan', city: 'Palembang' }, '90': { province: 'Sulawesi Selatan', city: 'Makassar' }, '75': { province: 'Kalimantan Timur', city: 'Samarinda' },
  '76': { province: 'Kalimantan Timur', city: 'Balikpapan' }, '85': { province: 'Nusa Tenggara Timur', city: 'Kupang' }, '97': { province: 'Maluku', city: 'Ambon' }, '99': { province: 'Papua', city: 'Jayapura' },
}

/** Fill province (and the district when sure) from a 5-digit postcode. `city` is '' when it must be typed. */
export function lookupPostcode(country: Country, code: string): { province: string; city: string } | undefined {
  if (code.length !== 5) return undefined
  if (country === 'TH') {
    if (TH_EXACT[code]) return TH_EXACT[code]
    const province = TH_PREFIX[code.slice(0, 2)]
    return province ? { province, city: '' } : undefined
  }
  const hit = ID_PREFIX[code.slice(0, 2)]
  return hit ? { province: hit.province, city: hit.city ?? '' } : undefined
}

/** Guess province and district from one free-text address (a 5-digit postcode or a province name). */
export function guessPlace(country: Country, text: string): { province: string; city: string } | undefined {
  const m = text.match(/(?<!\d)\d{5}(?!\d)/)
  if (m) { const hit = lookupPostcode(country, m[0]); if (hit) return hit }
  const low = text.toLowerCase()
  const p = PROVINCE_LIST[country].find((x) => low.includes(x.name.toLowerCase()))
  if (p) return { province: p.name, city: '' }
  if (country === 'TH' && /กรุงเทพ|กทม|bangkok/i.test(text)) return { province: 'กรุงเทพมหานคร', city: '' }
  if (country === 'ID' && /jakarta/i.test(text)) return { province: 'DKI Jakarta', city: '' }
  return undefined
}

/** delivery.ts only knows a short province list. Give it a listed province from the same area. */
const REP: Record<Country, Record<Area, string>> = {
  TH: { BKK: 'กรุงเทพมหานคร', TH: 'เชียงใหม่', REMOTE: 'ยะลา', JAVA: '', OTHER: '' },
  ID: { JAVA: 'Jawa Barat', OTHER: 'Bali', REMOTE: 'Papua', BKK: '', TH: '' },
}
const KNOWN: Record<Country, string[]> = {
  TH: ['กรุงเทพมหานคร', 'นนทบุรี', 'ปทุมธานี', 'สมุทรปราการ', 'นครปฐม', 'สมุทรสาคร', 'เชียงใหม่', 'ชลบุรี', 'ขอนแก่น', 'ภูเก็ต', 'สงขลา', 'นครราชสีมา', 'แม่ฮ่องสอน', 'นราธิวาส', 'ปัตตานี', 'ยะลา'],
  ID: ['DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Banten', 'Sumatera Utara', 'Bali', 'Sulawesi Selatan', 'Kalimantan Timur', 'Papua', 'Maluku', 'Nusa Tenggara Timur'],
}
export function quoteProvince(country: Country, province: string): string {
  if (KNOWN[country].includes(province)) return province
  const p = PROVINCE_LIST[country].find((x) => x.name === province)
  return p ? REP[country][p.area] || province : province
}
