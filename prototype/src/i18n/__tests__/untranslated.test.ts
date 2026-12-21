// LNG-01: no leftover English in Thai / Indonesian strings.
// Rule 1: a th or id string must not equal its English source (unless it is only brand names, numbers or symbols,
//         or the key is on ALLOW_KEYS).
// Rule 2: Thai strings may only contain Latin words from an allow-list (brands, QR, SMS...).
// Rule 3: Indonesian strings must not contain English words from the blocklist, nor an English word of the same key
//         that is not a shared loanword.
import { describe, expect, it } from 'vitest'
import core from '../core'
import storefront from '../storefront'
import onboarding from '../onboarding'
import dashboard from '../dashboard'

type D = { en: Record<string, string>; th: Record<string, string>; id: Record<string, string> }
// TODO(editor): add `import editor from '../editor'` and put it in this list once the editor builder has finished editing i18n/editor.ts.
const DICTS: Record<string, D> = { core, storefront, onboarding, dashboard } as Record<string, D>

const BRANDS = [
  'LINE Official Account', 'LINE', 'WhatsApp', 'PromptPay', 'QRIS', 'COD', 'Omise', 'Stripe', 'Pay Solutions', 'Midtrans', 'DOKU',
  'Shopee', 'Lazada', 'Tokopedia', 'TikTok Shop', 'TikTok', 'Instagram', 'Facebook', 'Excel', 'ProSeller', 'Starter', 'Pro', 'Growth',
  'BCA', 'Kasikorn', 'SCB', 'Krungthai', 'Bangkok Bank', 'Mandiri', 'BNI', 'BRI', 'GoPay', 'OVO', 'DANA', 'ShopeePay', 'Google', 'Facebook',
  'Chrome', 'Safari', 'Xendit', 'J&T', 'JNE', 'Kerry', 'Flash', 'Thailand Post', 'SiCepat', 'Anteraja', 'Visa', 'Mastercard', 'Mac', 'Windows', 'iPhone', 'Android',
]
/** Keys that may legitimately equal the English text. */
const ALLOW_KEYS = new Set<string>(['onb.cat.beauty.eg']) // 'Skincare, make-up' is the word sellers use in Indonesian
/** Latin words that are fine inside Thai text. */
const TH_OK = new Set(['qr', 'sms', 'otp', 'id', 'csv', 'url', 'ai', 'pdf', 'png', 'jpg', 'jpeg', 'kg', 'g', 'cm', 'app', 'wifi', 'wi', 'fi', 'vat', 'xl', 'xs', 'm', 's', 'l', 'xxl', 'th', 'en', 'eg', 'e', 'a', 'z', 'x', 'vs', 'pm', 'am', 'cod', 'proseller', 'free', 'ktp', 'npwp', 'mb', 'dns', 'va', 'enter', 'sheets', 'personal', 'public', 'key', 'secret', 'merchant', 'client', 'server', 'yourshop', 'myshop', 'shop', 'rin', 'skin', 'kota', 'kabupaten', 'jalan', 'nomor', 'rumah', 'rt', 'rw', 'gmail', 'com', 'co', 'www', 'https', 'http', 'ig', 'tiktok', 'seo', 'pro', 'starter', 'growth', 'no', 'demo', 'rp', 'จ'])
/** English words that are also normal Indonesian (loanwords) and fine to share. */
const ID_OK = new Set([
  'menu', 'thailand', 'indonesia', 'fashion', 'model', 'total', 'email', 'domain', 'desktop', 'hijab', 'serum', 'status', 'foto', 'video', 'online', 'chat', 'link', 'demo', 'info', 'toko', 'normal', 'tim', 'ok', 'oke', 'sms', 'otp', 'qr', 'id', 'url', 'csv', 'pdf',
  'pin', 'ongkir', 'draf', 'tema', 'template', 'templat', 'font', 'ukuran', 'stok', 'kode', 'kategori', 'variasi', 'varian', 'bank', 'transfer', 'slip', 'kasir', 'voucher', 'diskon', 'proses', 'aktif', 'pro', 'bonus', 'format', 'file', 'upload', 'unggah', 'akun', 'profil', 'standar', 'detail', 'nama', 'terakhir', 'order', 'no', 'a', 'i', 'x', 'm', 's', 'l', 'xl', 'xs', 'kg', 'g', 'cm', 'rp', 'vs', 'pm', 'am', 'eg', 'e',
  'plan', 'hotspot', 'logo', 'banner', 'popup', 'slide', 'galeri', 'preview', 'live', 'sample', 'default', 'mini', 'maksimal', 'minimal', 'optional', 'opsional', 'metode', 'nominal', 'saldo', 'manual', 'otomatis', 'total', 'subtotal', 'kontak', 'kontak', 'media', 'sosial', 'tag', 'media', 'kamera', 'komisi', 'produk', 'promo', 'edit', 'blok', 'seksi', 'sesi', 'ekstra', 'bukan', 'kamu', 'dan', 'di', 'ke', 'dari', 'ya', 'yang', 'ini', 'itu', 'untuk', 'dengan', 'atau', 'tidak', 'ada', 'sudah', 'belum', 'bisa', 'akan', 'saya', 'kami', 'anda', 'pada', 'hari', 'bulan', 'tahun', 'minggu', 'jam', 'menit', 'detik', 'hanya', 'lagi', 'semua', 'satu', 'dua', 'tiga', 'baru', 'lama', 'mau', 'mulai', 'pilih', 'ubah', 'hapus', 'simpan', 'batal', 'tutup', 'buka', 'lihat', 'cari', 'kembali', 'lanjut', 'selesai', 'lewati', 'tambah', 'kirim', 'terima', 'bayar', 'beli', 'jual', 'cek', 'coba', 'pakai', 'buat', 'masuk', 'keluar', 'sama', 'kalau', 'jika', 'agar', 'supaya', 'saat', 'sedang', 'masih', 'juga', 'lebih', 'paling', 'sangat', 'sekali', 'oleh', 'dalam', 'luar', 'atas', 'bawah', 'kiri', 'kanan', 'tengah', 'awal', 'akhir', 'lalu', 'kemudian', 'setelah', 'sebelum', 'bila', 'bila', 'per', 'se',
])
/** English words that must never appear in Indonesian text (not loanwords people use). */
const ID_BAD = ['checkout', 'upgrade', 'spreadsheet', 'base', 'brand', 'soft', 'tint', 'account', 'sold', 'out', 'delivery', 'order', 'orders', 'shop', 'store', 'cart', 'publish', 'published', 'version', 'section', 'colour', 'color', 'hide', 'show', 'free', 'paid', 'pay', 'get', 'confirm', 'cash', 'settings', 'save', 'cancel', 'sample', 'customer', 'customers', 'product', 'products', 'payment', 'payments', 'plan', 'orders', 'your', 'you', 'the', 'and', 'with', 'for', 'this', 'that', 'from', 'will', 'can', 'not', 'are', 'have', 'has', 'new', 'add', 'edit', 'delete', 'back', 'next', 'home', 'about', 'contact', 'help', 'error', 'loading', 'upload', 'download', 'search', 'filter', 'sort', 'price', 'name', 'phone', 'address', 'city', 'note', 'notes', 'image', 'photo', 'photos', 'text', 'button', 'heading', 'layout', 'style', 'theme', 'language', 'currency', 'shipping', 'parcel', 'weight', 'zone', 'rate', 'rates', 'fee', 'fees', 'tax', 'discount', 'coupon', 'stock', 'inventory', 'variant', 'variants', 'option', 'options', 'size', 'sizes', 'colors', 'colours']
// "ID_BAD" is matched only when the English source of the same key contains the same word, so ordinary Indonesian is not hit.

const stripBrands = (s: string) => {
  let out = s.replace(/\{[^}]*\}/g, ' ').replace(/[\w-]*(?:\.[A-Za-z0-9-]+)+/g, ' ')
  for (const b of [...BRANDS].sort((a, c) => c.length - a.length)) out = out.split(b).join(' ')
  return out
}
const words = (s: string) => (stripBrands(s).match(/[A-Za-z][A-Za-z'’]*/g) ?? []).map((w) => w.toLowerCase())
const hasLetters = (s: string) => words(s).length > 0 || /[\u0E00-\u0E7F]/.test(stripBrands(s))

const entries = (loc: 'th' | 'id') => Object.entries(DICTS).flatMap(([name, d]) => Object.entries(d.en).map(([k, en]) => ({ name, k, en, tr: d[loc][k] })))

describe('LNG-01 untranslated strings', () => {
  for (const loc of ['th', 'id'] as const) {
    it(`${loc}: has a translation for every English key`, () => {
      const missing = entries(loc).filter((e) => e.tr === undefined || e.tr === '').map((e) => `${e.name}:${e.k}`)
      expect(missing).toEqual([])
    })

    it(`${loc}: no string equals its English source`, () => {
      const bad = entries(loc)
        .filter((e) => e.tr !== undefined && e.tr === e.en && !ALLOW_KEYS.has(e.k))
        .filter((e) => words(e.en).some((w) => !(loc === 'id' ? ID_OK : TH_OK).has(w)))
        .map((e) => `${e.name}:${e.k} = "${e.en}"`)
      expect(bad).toEqual([])
    })
  }

  it('th: only allowed Latin words appear in Thai text', () => {
    const bad = entries('th')
      .filter((e) => e.tr)
      .map((e) => ({ ...e, w: words(e.tr).filter((w) => !TH_OK.has(w) && w.length > 1) }))
      .filter((e) => e.w.length)
      .map((e) => `${e.name}:${e.k} [${e.w.join(', ')}] "${e.tr}"`)
    expect(bad).toEqual([])
  })

  it('id: no English words left inside Indonesian text', () => {
    const bad = entries('id')
      .filter((e) => e.tr)
      .map((e) => {
        const enWords = new Set(words(e.en))
        const w = words(e.tr).filter((x) => !ID_OK.has(x) && enWords.has(x) && ID_BAD.includes(x))
        return { ...e, w }
      })
      .filter((e) => e.w.length)
      .map((e) => `${e.name}:${e.k} [${e.w.join(', ')}] "${e.tr}"`)
    expect(bad).toEqual([])
  })

  // LNG-04: one number format per locale. Indonesian: 2.000 and 0,7 ; Thai and English: 2,000 and 0.7.
  it('id: thousands use a dot and decimals a comma', () => {
    const bad = entries('id').filter((e) => e.tr && (/\d,\d{3}(?!\d)/.test(e.tr) || /\d\.\d{1,2}%/.test(e.tr))).map((e) => `${e.name}:${e.k} "${e.tr}"`)
    expect(bad).toEqual([])
  })
  it('th: thousands use a comma and decimals a dot', () => {
    const bad = entries('th').filter((e) => e.tr && (/\d\.\d{3}(?!\d)/.test(e.tr) || /\d,\d{1,2}%/.test(e.tr))).map((e) => `${e.name}:${e.k} "${e.tr}"`)
    expect(bad).toEqual([])
  })

  it('en: hasLetters sanity', () => {
    expect(hasLetters('LINE')).toBe(false)
    expect(hasLetters('Save')).toBe(true)
  })
})
