# V1 re-test: Jay (TH) and Dewi (ID)

**Synthetic feedback — confirm with real sellers.**

Role-play of two skeptic personas on Prototype V1 (http://localhost:4180/), phone 390x844, made-up data only. Old sessions: `sessions/jay.md`, `sessions/dewi.md`; finding IDs from `findings.md`. Screenshots: `/private/tmp/claude-501/s/811289977303/scratchpad/retest/` (jay-*.png, dewi-*.png). The quotes are the persona's imagined voice, not evidence.

---

## Jay (Thailand, TikTok Live skeptic)

### 1. Onboarding to first store
- Did: phone, then a 6-digit code (now says "by SMS"), name "Jay Snack Live", picked Beauty + Food (two allowed), Shopee + TikTok Shop, tapped "I don't take orders by chat" at the LINE step, language Thai, added one product (Lip tint ฿99), landed in the editor. No template step.
- Quote: "Okay the code came by SMS, not WhatsApp, fine. But the big picture is still skincare jars and 'skincare for everyday'. I sell snack and lip tint in lives, so it's half mine. At least no fake reviews."
- Before → after: ONB-1 (looks like someone else's shop) partly fixed: no fake products or reviews, my name and my ฿99 product show, but the hero photo and heading are still skincare. ONB-2 (WhatsApp code) fixed. ONB-3 ("buyers don't chat") fixed. ONB-4 (single category) fixed. Template step gone, so 8 taps became about 7 and shorter.
- Follow-up (interviewer): "Would you open this store link in your live?" Jay: "No. Buyers buy inside TikTok. Maybe I paste it in my bio, 555."

### 2. Phone edit (heading, Questions section)
- Did: tapped the big heading, the sheet gave "Edit text", typed a new heading ("Live deals"), Done. Sections tab: "Ready to switch on" list (Reviews, Questions, ...), tapped Switch on for Questions; a toast with Undo showed.
- Quote: "Edit text button is easy. The section list says what is hidden. But answers in Questions are blank, I'm not writing FAQ."
- Before → after: EDT-1 and PHN-1 (sheet covers the item, nothing says you can't add) improved: the sheet is small, the heading stays visible, a banner says what the phone can do, and hidden sections can be turned on.
- Follow-up: "Did you expect to be able to add a new section?" Jay: "I looked for plus, saw the banner, okay, I don't care."

### 3. Publish, then undo
- Did: Publish sheet listed 3 unwritten spots, published (Buddhist year 2569 shown), changed the heading, published again, opened More > Version history (thumbnails, time), pressed "Restore and publish", saw a preview and a confirm, store back to the first version.
- Quote: "Restore is one tap plus a picture of the old version. Fine. I'd never publish twice though, I don't do websites."
- Before → after: PUB-1 (no phone persona found version history) fixed: found under More after about 1 try. PUB-2 (two-step restore, no thumbnail) fixed: one step plus thumbnail and confirm. "Back to last version" was NOT seen in the phone Publish sheet, only a "Version history" link there (see bugs).
- Follow-up: "Anything scary before you pressed Publish?" Jay: "The yellow box said text is not shown until written. Good, no weird empty FAQ."

### 4. Get paid
- Did: Settings > Payments: "Get paid directly" already on with PromptPay (demo number), bank transfer toggle, COD toggle; opened "Get paid automatically (optional)": name / ID number / bank form, cost note "Free plan 1%, Starter 0%", Omise and Stripe cards. Did not type any ID.
- Quote: "I don't take transfers, TikTok pays me. One percent on top of PromptPay 1.65%, no. And ID number into a demo, no."
- Before → after: PAY-1 (8 of 12 won't open a gateway account) improved: default is direct PromptPay, and the cost and who-can-sign-up lines are there (PAY-2 gap fixed). Jay still would not use either option (no marketplace-free need).
- Follow-up: "If you only sold on your own store?" Jay: "Then direct PromptPay is okay. The 1% example with ฿10,000 is clear, but I'd still pick Starter once I pass 15 orders."

### 5. Chat order as a buyer
- Did: store hid the chat button until a LINE ID was added (correct); added "@jaysnack" in Settings > Store; buyer flow: Order via LINE, form for name, phone, address, then the LINE chat with a ready message.
- Quote: "The message has everything: item, price, delivery ฿60, my name, phone, address, order number. Nobody types again. Still, buyers in my live won't leave the app."
- Before → after: CHK-1, CHK-2 (chat orders arrive incomplete) fixed. "Chat only" is disabled until a LINE channel exists. Form says delivery "shop will confirm" yet the message has ฿60 (see bugs).
- Follow-up: "Would a buyer from your live do this?" Jay: "Maybe a repeat fan. 1 in 50."

### 6. Plan page
- Did: read Free / Starter ฿390 / Pro, the "What counts" box, the 1% line, the example for 180 orders, the usage meter "0 of 15 orders".
- Quote: "Orders are orders now, not checkouts, good. But I have 600 a month so I'd pay Pro ฿890? No. TikTok costs me nothing to list. Free forever, I'd stay on marketplaces."
- Explain-back: "Free is 15 confirmed orders a month, store keeps taking orders after that, only auto-confirm pauses. Starter ฿390 for 150. Over the limit is ฿3 each, never over the next plan's price. Chat orders count when I mark them paid. Orders in TikTok or Shopee don't count."
- Before → after: PRC-1 (12 of 12 did not understand "checkout") and PRC-2 (counter toasts) fixed: word is "orders", an example is shown, no pop-ups on order screens (the only signal was a small "1" badge on Orders). Would pay anything: no.
- Follow-up: "What price would make you try Starter?" Jay: "฿0 until the shop makes one sale."

### Jay verdict
Still a no for his live-selling model (not the target). Onboarding, undo, payment and chat message now pass his bar; the skincare hero and the blank-FAQ chore are the remaining "someone else's shop" signs.

---

## Dewi (Indonesia, part-time micro seller skeptic)

### 1. Onboarding to first store
- Did: phone, 6-digit code (WhatsApp, fine for ID), "Dewi Cases", picked "Aksesori HP dan gadget" (new category), Shopee + WhatsApp (selected ticks visible), WhatsApp number, language, skipped adding products. Editor opened with "Dewi Cases", heading "Aksesori HP dan gadget", empty "Tambahkan produkmu" cards, categories Casing / Charger dan kabel / Aksesori.
- Quote: "Akhirnya ada Aksesori HP. Gak ada baju hijab lagi, kosong tapi punyaku. Terus, tetap harus isi sendiri ya, mager."
- Before → after: ONB-1 and "Sekar Studio hijab shirts" fixed (no sample products, my name, my category). ONB-4 (no phone accessories) fixed. The Q3 "did Shopee stay selected" doubt fixed (ticks).
- Follow-up: "Does it look like your shop now?" Dewi: "Gambarnya masih abu-abu kosong, tapi namanya dan jenis produknya sudah aku."

### 2. Phone edit
- Did: tapped heading, "Ubah teks", replaced the heading, "Selesai"; Bagian tab, "Siap diaktifkan": switched on "Tanya jawab"; toast with Urungkan.
- Quote: "Gampang. Tapi aku cuma mau ganti judul, kenapa ada empat bagian hidden, terus apa?"
- Before → after: EDT-1 and PHN-1 improved: heading edit works in about 2 taps, banner explains edit-only, Sections has switch-on.
- Follow-up: "Which was clearer, the sheet or typing on the page?" Dewi: "Typing langsung di halaman, sheet-nya kecil jadi gak nutupin."

### 3. Publish, then undo
- Did: Publish sheet listed 3 empty parts (2 duplicates of "Tanya jawab"), published, changed heading to "Gratis", published, More > Riwayat versi, "Pulihkan dan terbitkan" with preview, back to "Case HP lucu".
- Quote: "Thumbnail-nya kelihatan, jadi aku tahu mana yang mau dipulihkan. Wkwk, aman kalau salah ketik."
- Before → after: PUB-1 (nobody found history) and PUB-2 fixed. Date shows "21 Des 2026", "Oleh Kamu". Same gap: no "Kembali ke versi terakhir" in the phone Publish sheet.
- Follow-up: "What would you do if you published a typo?" Dewi: "Buka Riwayat versi, pulihkan. Butuh 3 tap."

### 4. Get paid
- Did: Settings > Pembayaran: "Terima uang langsung" with a demo QRIS image already on, COD with WhatsApp reconfirmation; "Konfirmasi pembayaran otomatis (opsional)": KTP form (left empty), cost box "Gratis 1%, Starter 0%", Midtrans / DOKU cards with who can sign up.
- Quote: "QRIS-ku sendiri, Rp0, itu cukup. Yang otomatis itu 1% plus 0,7%, buat Rp25.000 cuma Rp250 tapi aku gak mau kasih KTP ke orang yang gak kukenal."
- Before → after: PAY-1 improved: direct QRIS default and clearly optional auto-confirm. Dewi would use direct, not auto.
- Follow-up: "What stops you from auto?" Dewi: "KTP, dan ribet nunggu cek. Mending cek mutasi sendiri, 40 order kok."

### 5. Chat order as a buyer
- Did: added one product (Case HP Kucing Rp25.000) in Dashboard > Produk, opened /shop, pressed "Pesan via WhatsApp", filled name, number, address, got the WhatsApp message.
- Quote: "Pesannya lengkap: nama, nomor, alamat, ongkir Rp15.000, total Rp40.000. Aku bisa langsung bales. Tapi ongkir segitu orang bakal balik ke Shopee gratis ongkir."
- Before → after: CHK-1 and CHK-3 (long form, incomplete message) fixed: only 3 fields, complete message in friendly "Aku mau pesan". The "ongkir Rp15.000" vs gratis ongkir is the new objection.
- Follow-up: "Would your WhatsApp friends order this way?" Dewi: "Iya, mereka udah chat aku gitu, jadi cuma lebih rapi."

### 6. Plan page
- Did: read Gratis, Starter Rp149.000, "Apa saja yang dihitung?", the 1% line, the example.
- Quote: "Gratis 15 pesanan, aku 40 sebulan. Starter Rp149.000 itu hampir semua untungku. Ngapain bayar kalau gratis aja ada? Mending tetap Gratis."
- Explain-back: "Pesanan dihitung kalau sudah dibayar atau COD dikonfirmasi, sekali di bulan itu. Pesanan Shopee gak dihitung. Lewat 15, toko tetap terima semua, cuma konfirmasi otomatis berhenti. Gratis 1% kalau QR otomatis, transfer dan COD 0%."
- Before → after: PRC-1 and PRC-2 fixed: she can say the rule back. Pay anything: no (stays on Gratis, where over-limit costs her nothing).
- Follow-up: "What would make you pay?" Dewi: "Kalau tokoku bawa pembeli baru yang gak ada di Shopee. Itu belum kelihatan."

### Dewi verdict
Skeptic holds: no payment, nothing flips her yet. The setup no longer fights her, and the Free plan is acceptable because it never blocks orders.

---

## Bugs and rough edges seen (both personas)
1. Phone Publish sheet and success sheet have no "Back to last version" / "Kembali ke versi terakhir"; only a Version history link. Restore works (More > Version history).
2. Chat form says delivery is "shop will confirm" (Jay: รอร้านยืนยัน; Dewi: Dikonfirmasi toko) but the generated message already contains a fee (฿60, Rp15.000).
3. Publish check lists the Questions/FAQ section twice (duplicate rows) when two answers are empty; the section is called "Tanya jawab" in Sections but "Pertanyaan" in the footer.
4. Pressing Backspace once after "Edit text" clears the whole heading (select-all on entering edit), which can surprise an owner.
5. Jay: after "I don't take orders by chat", the editor canvas still shows "Order via LINE" buttons on product cards (live store hides them, hint explains).
6. Jay: Beauty + Food gives a skincare hero image and "skincare for everyday" heading (not his shop); Dewi's hero is an empty grey picture.
7. Payments: buyer name shows "Jay Snack Live (Jay Snack Live)" when the account name equals the shop name.
8. Interviewer: the Start screen does not reset the persona's country button state predictably, and the elements index shifts mid-onboarding (tooling, not product).
