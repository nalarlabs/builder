# Glossary V1: the words that matter

**Status:** AI draft, ready for **one native read per language** before launch (founder decision 14, `docs/product/prd/language.md`). Not yet reviewed by a native speaker.
**Source of truth for the prototype:** the strings in `prototype/src/i18n/*.ts`. This table lists the word each screen uses today. Extends `docs/design/localization.md` 12.3.
**Rules:** Thai is neutral polite. Indonesian is friendly-professional **"kamu"**. Prefer the word sellers already see in Shopee, LINE, WhatsApp and their bank app. English left inside a Thai or Indonesian string is a bug (`npm test`, `src/i18n/__tests__/untranslated.test.ts`); brand and payment names are the only exceptions: LINE, WhatsApp, PromptPay, QRIS, COD, Omise, Stripe, Pay Solutions, Midtrans, DOKU, Shopee, Lazada, Tokopedia, TikTok Shop, Instagram, Facebook, Excel, ProSeller.
**Numbers:** Thai `2,000` and `฿390`; Indonesian `2.000` and `Rp149.000`; decimals `0.7%` (th) and `0,7%` (id).

| # | English | Thai used in UI | Indonesian used in UI | Note for the native reader |
|---|---|---|---|---|
| 1 | Store | ร้าน / ร้านค้า | Toko | |
| 2 | Order | ออเดอร์ | Pesanan | Thai sellers say "ออเดอร์". Is "คำสั่งซื้อ" clearer for older sellers? |
| 3 | Orders counted (this month) | ออเดอร์ที่นับ / ออเดอร์เดือนนี้ | Pesanan yang dihitung / Pesanan bulan ini | Replaces "checkout", which we no longer show to sellers |
| 4 | Checkout (buyer pays in the store) | ชำระเงิน (ชำระเงินในร้าน) | Bayar di toko | "Checkout" left only on the buyer page title in Indonesian (editor builder to confirm) |
| 5 | Publish | เผยแพร่ | Terbitkan | One short word on a button |
| 6 | Published / Live now | เผยแพร่แล้ว / เผยแพร่อยู่ตอนนี้ | Sudah terbit / Tayang sekarang | |
| 7 | Draft | ฉบับร่าง | Draf | |
| 8 | Version history | ประวัติเวอร์ชัน | Riwayat versi | "Restore and publish" = กู้คืนและเผยแพร่ / Pulihkan dan terbitkan |
| 9 | Preview | ดูตัวอย่าง | Pratinjau | |
| 10 | Template | เทมเพลต | Template (alt: Templat) | Owners know the loan word. Pick one spelling for id |
| 11 | Section | ส่วน | Bagian | Test with owners: "เซกชัน" / "Seksi" |
| 12 | Colour | สี | Warna | Colour names themselves must be translated, never left as English ("Soft tint", "Base", "Brand") |
| 13 | Product | สินค้า | Produk | |
| 14 | Add product | เพิ่มสินค้า | Tambah produk | |
| 15 | Hide / Show (a product or section) | ซ่อน / แสดง | Sembunyikan / Tampilkan | Hidden = buyers never see it |
| 16 | Sold out | สินค้าหมด (buyer) / หมด (seller) | Stok habis (buyer) / Habis (seller) | |
| 17 | Add to cart | ใส่ตะกร้า | Tambah ke keranjang | Short form matters on buttons |
| 18 | Cart | ตะกร้า | Keranjang | |
| 19 | Delivery (what the buyer pays) | ค่าจัดส่ง | Ongkir | "การจัดส่ง" / "Pengiriman" for the section title |
| 20 | Per parcel (one price whatever the weight) | ต่อพัสดุ | Per paket | |
| 21 | Free delivery above | ส่งฟรีเมื่อซื้อครบ | Gratis ongkir di atas | Off by default |
| 22 | Get paid directly | รับเงินโดยตรง | Terima uang langsung | Buyer pays to the seller's own PromptPay / QRIS / bank |
| 23 | Get paid automatically | รับเงินแบบอัตโนมัติ | Terima uang otomatis | Through a payment partner (demo) |
| 24 | Paying to {shop} ({name}) | ชำระให้ {shop} ({name}) | Bayar ke {shop} ({name}) | Shows the seller's own store name |
| 25 | Transfer slip | สลิป / สลิปการโอน | Bukti transfer | Thai: "สลิป" is the everyday word. Indonesian: "slip" is not used |
| 26 | Confirm payment / Mark as paid | ระบุว่าชำระแล้ว | Tandai sudah dibayar | Seller checks the bank app first |
| 27 | Confirmed automatically | ยืนยันอัตโนมัติ | Dikonfirmasi otomatis | |
| 28 | Confirmed by the shop | ร้านเป็นผู้ยืนยัน | Dikonfirmasi oleh toko | What the buyer sees on direct payments |
| 29 | Paid | ชำระแล้ว | Dibayar / Lunas | Indonesian: "Lunas" on the buyer page, "Dibayar" in lists. Pick one |
| 30 | Waiting for payment | รอชำระเงิน | Menunggu pembayaran | |
| 31 | Cash on delivery | เก็บเงินปลายทาง | Bayar di tempat (COD) | Keep "COD" in Indonesian: that is what buyers read |
| 32 | Bank transfer | โอนเงินผ่านธนาคาร | Transfer bank | |
| 33 | Virtual account | เลขบัญชีเสมือน (VA) | Rekening virtual (VA) | Indonesia only. "VA" is what sellers see at the bank |
| 34 | Chat to order | สั่งผ่านแชท | Pesan lewat chat | LINE in Thailand, WhatsApp in Indonesia |
| 35 | Plan | แพ็กเกจ | Paket | |
| 36 | Free (plan) | ฟรี | Gratis | |
| 37 | Starter | Starter · เริ่มต้น | Starter · Pemula | Plan name stays English plus a local subtitle (decision 14) |
| 38 | Pro | Pro · มืออาชีพ | Pro · Profesional | |
| 39 | Growth | Growth · เติบโต | Growth · Berkembang | |
| 40 | Upgrade (plan) | อัปเกรด | Naik paket | |
| 41 | Return promise | คำมั่นเรื่องการคืนสินค้า | Janji pengembalian barang | Wording the seller picks; shown in footer, product page and checkout |
| 42 | Also on (marketplace links) | ติดตามเราได้ที่ | Juga ada di | Footer: Shopee, Lazada, Tokopedia, TikTok Shop, Instagram, Facebook, LINE |
| 43 | Store language (buyers read it) | ภาษาของร้าน | Bahasa toko | Never "Language" alone |
| 44 | Screen language (only you see it) | ภาษาหน้าจอ | Bahasa layar | Thai list: ไทย, English. Indonesian list: Bahasa Indonesia, English |
| 45 | Settings | ตั้งค่า | Pengaturan | |

## How to use this file

1. Send the table to one native reader per language. They mark each row **ok / change to X / unsure**, and say which row sounds odd to a seller, not to a linguist.
2. Apply the changes in `prototype/src/i18n/*.ts` and re-run `npm test` (the untranslated-strings test stays green).
3. Later: turn this into `glossary.csv` (term, language, approved term, do-not-use terms, note, reviewer, date) as in `localization.md` 12.3, and give it to the machine-translation step.
