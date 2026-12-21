# Prototype V1 re-test notes: Ning (TH) and Rina (ID)

**Synthetic feedback — confirm with real sellers.**

Run 2026-12-21 on http://localhost:4180/ at 390x844, one session per persona. Role-play by the interviewer; personas only know their own cards. Screenshots were not captured (the session server's `shot` option wrote no files), so findings are from the page text and element lists.

## Ning (Thailand, Thai UI)

**1. Onboarding + first store**
- Did: phone, SMS code, 6 questions (name, what you sell, where you sell, LINE ID, language, 1 product "เสื้อลินิน" ฿180), then editor. Style question is gone; no sample products.
- Quote: "ช่องพิมพ์ชื่อร้านเห็นแล้วค่ะ. หน้าร้านมีชื่อฉัน ไม่มีกางเกง ฿690 แล้ว, เหมือนร้านฉันมากขึ้น แต่ยังมี 'เสื้อ กางเกง กระเป๋า' ที่ฉันไม่ได้ขาย" (name box visible now; my name, no ฿690 pants; but the categories still say pants and bags.)
- Before to after: hidden shop-name box, WhatsApp code, no LINE ID hint, Rin Skin previews, fake products (old session, finding on sample content and sign-in) to: box visible, code "by SMS", LINE ID hint "starts with @", empty/own product only. Better. Her old "about 40 percent mine" is now about 70 percent; the category names and the stock "sewn..." style copy are what remain.
- Interviewer follow-up "what did you expect?" Ning: "I expected my one top. I got it, with price. Pictures are still grey, so I'd still ask my nephew for photos."

**2. Phone edit (heading, Questions section)**
- Did: tapped the big heading, a small sheet with "แก้ข้อความ" opened, typed a new heading, Done. Then Sections tab, "Ready to switch on" list, tapped เปิดใช้ on "คำถามที่พบบ่อย", tapped a question, got question + answer boxes (Duplicate / Delete), wrote one Q and one A.
- Quote: "แตะสองที... ก็ไม่เลวค่ะ ที่เปิดคำถามได้เลย ไม่ต้องหาปุ่มเพิ่ม" (two taps, OK; the question section just turns on, no hunting for an Add button.)
- Before to after: Rina-old "no Add, no FAQ on phone, gave up" (phone FAQ/hidden-section finding) to: section is in a "ready to switch on" list and works. Done with one hint (second tap to edit text).
- Follow-up "why second tap?" Ning: "First tap I just wanted to see what I touched. Then the little bar said edit text, so I pressed it."

**3. Publish, then undo a mistake**
- Did: published (warning "3 spots empty, hidden from buyers until you write", with Check buttons), changed the heading to a mistake, published, then Publish sheet > Version history > Restore and publish > confirm. Toast "restored and published".
- Quote: "กู้คืนและเผยแพร่... ใช่ค่ะ อันนี้เข้าใจ มีรูปให้ดูด้วย" (Restore and publish, yes I understand, there is a picture to look at.)
- Before to after: gave-up (old session task 2; one-step restore finding) to done in 4 taps. Caveat: with nothing pending the top Publish button is disabled; she only found history by making a change first (the "Back to last version" shortcut was not seen). The History button is inside the Publish sheet.
- Follow-up: "Where did you look first?" Ning: "The arrow at the top. It undid a word, not the shop. I'd not have found the Publish sheet if nobody told me."

**4. Get paid (Settings > Payments)**
- Did: "Get paid directly" already on, PromptPay number pre-filled with the sign-in phone; edited number and account name, Save. Opened "Automatic confirmation (optional)": form (name, ID number "demo only", bank), cost box: Free 1% of auto-confirmed payments, Starter/Pro/Growth 0%, plus partner fee about 1.65%, example ฿10,000 gives ฿100. Transfer, slip and COD: no %.
- Quote: "แค่ใส่เบอร์ PromptPay ก็เสร็จ ดีค่ะ. ส่วนอัตโนมัติ... ไม่เอา ต้องใช้บัตรประชาชนกับรอตรวจ"
- Before to after: gave-up on Omise/Stripe words (old payments task 4; "Get paid directly" decision) to done in one screen. The 1% note is clear with the example, but she said no to auto for now.
- Follow-up "what did you expect?" Ning: "Just my number. That is what I got. The 1% I read twice; if I need an ID card I stay with slips."

**5. Chat order as a buyer**
- Did: #/shop, "สั่งผ่าน LINE", small form (name, LINE/phone, address), button. Mock LINE message has the item, quantity, product price, delivery "Bangkok and nearby" ฿40, total ฿220, name, phone, address, order #1001 and link.
- Quote: "ครบค่ะ ไม่ต้องพิมพ์ซ้ำ ที่อยู่อยู่ในข้อความเลย"
- Before to after: message "no name, address, phone" (old task 5; "chat orders arrive complete") to complete. Mismatch: before sending, the form says delivery "ร้านยืนยัน" / "not included", but the message then shows ฿40.
- Follow-up: "Would a buyer fill this?" Ning: "Regulars yes, it is only 3 boxes. New buyers maybe type less in LINE."

**6. Plan page**
- Did: read Free / Starter / Pro / Growth, "What counts" sheet.
- In her words: "Free is ฿0 and up to 15 orders. When an order is confirmed (paid or COD checked) it counts; Shopee orders and chats do not. If I turn on auto-confirm on Free, they take 1%. On Starter ฿390 for 150 orders and 0%. I'd stay Free and use slips."
- Before to after: all 12 did not understand "checkout" (billing word finding) to "orders" (ออเดอร์), counted when confirmed; understood. The example line "180 orders = ฿390 + 30 x ฿3" helped.
- Follow-up "why Free?" Ning: "I have 100 orders a month but not all here; the 15 will run out in a week. Then I'd stay on LINE slips; ฿390 is 2 tops."

## Rina (Indonesia, Indonesian UI)

**1. Onboarding + first store**
- Did: phone, code (sent by WhatsApp), 6 questions; picked "Pakaian rumah dan anak (daster...)", Shopee + WhatsApp, WhatsApp number, skipped the product. Editor shows "Daster Bu Rina", categories Daster / Anak / Setelan, empty "Tambahkan produkmu" cards.
- Quote: "Lho, kok ada daster, anak, setelan. Ya ampun, kayak tokoku. Tapi fotonya kosong ya."
- Before to after: generic store with fake products ("not hers", Sekar Studio names) to own name, her category, empty product cards. Better; she has to add photos herself.
- Follow-up "what did you expect?" Rina: "Fotoku, tapi kosong gak apa. Yang penting tidak ada barang orang lain."

**2. Phone edit**
- Did: tapped heading, "Ubah teks", typed "Daster adem murah". Sections tab > "Siap diaktifkan" > Aktifkan on "Tanya jawab"; tapped a question, filled "Bisa COD?" and an answer.
- Quote: "Ini lebih gampang dari kemarin. Tapi aku harus pencet dua kali, nanti tanya Nisa kalau macet."
- Before to after: gave-up, no FAQ section (old task 3) to done. Needed "Bagian" tab pressed twice to see the item list (sheet toggles), so one hint.
- Follow-up: "Why twice?" Rina: "Pertama gak kelihatan apa-apa, jadi kupencet lagi."

**3. Publish, undo a mistake**
- Did: published, changed heading to "DISKON 90 PERSEN SEMUA", published, Lainnya menu > Riwayat versi > Pulihkan dan terbitkan > confirm. Toast "Dipulihkan dan diterbitkan".
- Quote: "Oh ada Pulihkan. Oke, ini yang kucari kemarin."
- Before to after: gave-up (found only Urungkan) to done; history is in the "Lainnya" menu (and in the Publish sheet when there are changes). "Back to last version" itself was not seen.
- Follow-up: "Would you find it alone?" Rina: "Lainnya itu 'lain-lain'. Aku baru ketemu karena kamu bilang cari versi."

**4. Get paid**
- Did: Atur > Pembayaran. "Terima uang langsung" is on with a QRIS picture already there (demo), name edited; "Ubah detail" shows bank-transfer toggle. Opened "Konfirmasi pembayaran otomatis": form with "Nomor KTP (demo only)", bank, costs: Free 1%, others 0%, plus about 0.7% QRIS, example Rp1,000,000 gives Rp10,000.
- Quote: "QRIS-ku tinggal pakai, aman. Yang otomatis minta KTP. Nggak mau, ribet. Nanti tanya Nisa."
- Before to after: "Midtrans, akun, belum punya akun" scared her (old task 4) to simple "Terima uang langsung" first; auto is clearly optional. The KTP field still trips her fear.
- Follow-up: "What did you expect?" Rina: "Cuma upload QRIS-ku. Sudah. 1% itu kecil kalau toko ramai, tapi aku bayar kalau ada pesanan saja."

**5. Chat order as buyer**
- Did: added "Daster Rayon Batik" Rp85,000 in Produk (2 fields, Simpan); on #/shop tapped "Pesan via WhatsApp", filled name, phone, address; mock WhatsApp message: item, subtotal, ongkir "Satu pulau" Rp15.000, total Rp100.000, name, phone, address, order #1001.
- Quote: "Nah ini lengkap. Tinggal kukirim ke J&T."
- Before to after: message "no address or ongkir" (old task 4/5) to complete. Same mismatch as Ning: the cart says "Ongkir belum dihitung" but the message has Rp15.000.
- Follow-up: "Anything missing?" Rina: "Ukuran daster. Aku belum isi pilihan ukuran, jadi pembeli nggak bisa pilih."

**6. Plan page**
- In her words: "Gratis: 15 pesanan sebulan. Pesanan dihitung kalau sudah dikonfirmasi: COD dikonfirmasi lewat WA, atau sudah bayar. Shopee tidak dihitung. Kalau bayar otomatis pas Gratis, kena 1%. Starter Rp149.000, 150 pesanan, tanpa potongan. Aku di Gratis dulu."
- Before to after: "Checkout" English worry (billing word finding) to "pesanan"; clear. Follow-up "Starter worth it?" Rina: "Rp149.000 hampir dua daster. Kalau pesanan WA-ku sudah 100 sebulan, baru kupikir."

## Bugs seen
- Dashboard (TH, fresh store): checklist shows 6/6 including "Set up payment", before the owner has done anything (payment is on with demo values). Same for Rina's "QRIS picture already uploaded".
- Editor, FAQ item: "Duplicate / Gandakan" adds a blank copy that does not appear in the Sections list; the publish warning then lists "FAQ" twice ("3 empty spots"), which is confusing. Items list did not visibly grow.
- Editor: the Sections tab toggles (first press can close the list); "Bagian" needed two presses for Rina.
- Editor: after publishing with nothing pending, the top Publish button is disabled and version history is only in the Lainnya / More menu or the Publish sheet; "Back to last version" was not found on the success or publish sheets.
- Cart (shop): says delivery "not calculated / shop confirms", but the sent chat message includes the delivery fee. Wording mismatch.
- Onboarding Q1 (TH): the example placeholder is still "Rin Skin" (skincare) for a clothing seller.
- Plan page text lists "Current plan" twice (Free and Starter heading area); unverified whether Starter shows a badge.
- Hidden-section text (FAQ answers etc.) appears in the editor canvas text list while hidden; not confirmed as visual.
- Test tool: `shot` did not write any screenshot files.
