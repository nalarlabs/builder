# Synthetic study: findings

**Synthetic feedback — confirm with real sellers.**

**Method.** 12 role-played seller personas (6 Thailand, 6 Indonesia; cards in [personas/](personas/README.md)) each went through the six blocks of [guide.md](guide.md) in the clickable prototype (local build of `prototype/`, http://localhost:4173/). Persona and interviewer were separate Sonnet agents (medium effort). The persona saw only its card and the screen, never our docs or plans. Phone-first personas ran at 390px, laptop personas at 1440px, in Thai or Indonesian. **These are not real users.** Counts show how many role-played personas hit a thing, not how many sellers would. Treat every finding as a hypothesis to check in the 15 + 15 real interviews.

**Sessions.** All 12 sessions are complete (all six blocks marked done): [ploy](sessions/ploy.md), [ning](sessions/ning.md), [pete](sessions/pete.md), [jay](sessions/jay.md), [noi](sessions/noi.md), [nat](sessions/nat.md), [sekar](sessions/sekar.md), [rina](sessions/rina.md), [dewi](sessions/dewi.md), [fajar](sessions/fajar.md), [hendra](sessions/hendra.md), [nadia](sessions/nadia.md). Caveats that affect the data:
- **State carried between blocks.** The store was left in "Chat only" after block 4, so in block 5 several personas (dewi, fajar, hendra, nadia, noi, rina, sekar) had to switch ordering mode before the buyer checkout tasks. Counter values ("3 of 15") also differ from the guide's expected "1 of 15".
- **Test-rig quirks, not product bugs.** Text-based clicks timed out on repeated labels ("Publish" in title and button); "View store" opens a new tab the rig does not follow (9 personas saw "nothing happen"); text appended instead of replacing in some text fields may be a select-all key issue in the harness.
- **Hints.** Some tasks were done with a hint or after the interviewer typed a route (noted per task as "done-with-hint" in each session). One task ("change the price text in the first section") was badly worded: the first section has no price.
- **Prototype limits.** No photo upload (stock pictures only), demo data and demo buttons. Where a finding is mainly a demo limit, it says so.

**Personas at a glance.**

| Key | Country | Sells | Size | Tech | Device | Skeptic |
|---|---|---|---|---|---|---|
| ploy | TH | own-label skincare | medium | medium | laptop | |
| ning | TH | women's clothes | small | low | phone only | |
| pete | TH | phone accessories, gadgets | large | high | laptop | |
| jay | TH | snacks + cheap beauty (TikTok Live) | medium | high | phone | yes |
| noi | TH | homemade chili paste | micro | low | phone only | |
| nat | TH | own-label candles, ceramics | small | high | laptop | |
| sekar | ID | own-label modest fashion | medium | high | phone | |
| rina | ID | daster, kids' clothes | small | low | phone only | |
| dewi | ID | phone cases | micro | medium | phone only | yes |
| fajar | ID | frozen food pre-order | small | medium | phone | |
| hendra | ID | imported home and kitchen | large | high | laptop | |
| nadia | ID | local beauty + own scrub | medium | medium | laptop | |

**How to read a finding.** `ID · severity · TH n / ID n` then the personas. Severity: **blocker** (the persona could not finish or would stop using the product), **painful** (finished with real effort, or would not publish or pay as is), **minor** (noticed, worked around). A finding hit by 1–2 personas is weak and labelled so.

---

## Onboarding

### Design findings

**ONB-1 · painful · TH 6 / ID 4** — ploy, ning, pete, jay, noi, nat · dewi, fajar, hendra, rina
The store built at the end of onboarding looks like someone else's shop: sample products next to the seller's own (sometimes with the same name), photos that do not match (a mug for a USB cable, a shelf for a top), copy about tailors, family kitchens or artisans, and fake reviews ("Fah", "Budi"). Personas rated it 20–40% "like my shop" and most said they would not publish it until all of it is gone. Only sekar and nadia, whose category matched the sample (modest wear, beauty), were happy with the start. The publish dialog warns about sample products but gives no way to list or remove them (11 personas, see PUB-3).
> "If customers saw skincare or wrong prices on my page I'd be embarrassed, so I'd wait until it shows only my tops." — [ning](sessions/ning.md)

**ONB-2 · painful · TH 6 / ID 0** — ploy, ning, pete, jay, noi, nat
The sign-in code screen in the Thailand flow says the code was sent **by WhatsApp**. Thai personas use LINE and SMS. For noi (LINE only, low tech) this is a full stop: no code would ever arrive. SMS is offered only as a secondary link. Indonesian personas were fine with WhatsApp.
> "I do not use WhatsApp, only LINE, so no code would come to my phone and I would stop and call ลูก." — [noi](sessions/noi.md)

**ONB-3 · minor · TH 5 / ID 0** — ploy, ning, jay, noi, nat
The chat-contact step only fits one pattern (a LINE ID). Gaps: no Instagram DM option although Instagram is a sales channel (nat); no "my buyers don't chat with me" (jay, whose skipped LINE ID was then filled with a sample one); unclear whether to give a LINE OA or personal ID (ning); low-tech sellers don't know their LINE ID by heart (noi); no place for a Shopee or LINE OA link as proof (ploy).
> "I wanted a small note like 'the ID of the LINE customers add, the one with @', with a picture. I have two." — [ning](sessions/ning.md)

**ONB-4 · minor · TH 2 / ID 2** — pete, jay · dewi, rina
Product-type choices miss common categories: no phone accessories or electronics (pete, dewi picked Fashion), single choice only (jay sells snacks and beauty), daster has no obvious home (rina). The wrong category then drives the wrong sample content (ONB-1).

What worked: phone + code with no password was fast and familiar for 11 of 12; one question per screen; the line "you can keep selling on marketplaces" and "nothing gets connected" was reassuring (fajar, rina, hendra, ploy).

### Prototype bugs
- At 390px the name and WhatsApp/LINE inputs (Q1, Q4) sit half behind the sticky Next bar; ning's taps failed twice and she said she would give up (ning, noi, rina, fajar; sekar's Next button was below the fold). **Blocker for low-tech phone users** if it ships.
- Style previews in step 6 show another shop ("Rin Skin" / "Sekar Studio") with skincare or hijab products and a placeholder WhatsApp number instead of the seller's name and category (all 12).
- Checklist ticks "payments", "delivery" and "add LINE" before the seller did anything; editor says 2/6, dashboard 3/7; "Add 3 products" stays unticked after adding one (ploy, ning, pete, jay, nadia, hendra, rina, fajar).
- Progress bar shows 7 segments for "question N of 6" (pete, nat).

---

## Editor

### Design findings

**EDT-1 · painful · TH 3 / ID 4** — jay, ning, noi · dewi, fajar, rina, sekar (all 7 phone personas)
On the phone, tapping a button or text selects the whole section and opens a bottom sheet that covers about 60% of the page, including the thing being edited. The field to type in is often below the fold inside the sheet, so personas could not see their change while typing. A small unlabelled "Edit text" chip is the only way into in-place editing, and most did not understand it. Ning hit her give-up point on the very first task. On laptop the same pattern was milder but nat noted that clicking a button only selects the section, with no direct editing on the button (against the WYSIWYG principle).
> "I expected to type right on the text, like Instagram or Canva. Instead a big sheet covered half the screen and I had to find a tiny white 'Ubah teks'." — [dewi](sessions/dewi.md)

**EDT-2 · minor · TH 4 / ID 5** — ploy, ning, pete, noi · fajar, hendra, nadia, rina, sekar
The number on the Publish button ("Publish (5)") is never explained, and it goes up when only *trying* a template, while the banner says nothing is saved. Nadia read it correctly as "changes waiting"; the rest were unsure. Sekar could not tell whether edits were live.
> "I did not see any 'Publish' state or 'Saved' sign nearby, so I can't tell." — [sekar](sessions/sekar.md)

**EDT-3 · minor · TH 4 / ID 3** — ploy, ning, pete, nat · hendra, rina, sekar
Colour control is narrow and unclear: 4 unlabelled or English-named swatches; "Brand" recolours only the text card, not "the top part" (rina, sekar); the dark swatch also turned the button orange (ning); custom colours are disabled with no reason given (nat, pete, ploy, sekar). Hendra was fine with 4 presets. The Decisions log already says palettes first, custom second; the gap is the missing explanation and what each swatch changes.

**EDT-4 · minor · TH 3 / ID 1** — ploy, pete, nat · nadia (laptop personas who could add sections)
Adding a FAQ section when one exists creates a second copy with the same 3 sample questions at the bottom of the page, with no warning. The picker shows "already on this page" for the chat card but not for FAQ. Later two identical "FAQ" rows can't be told apart in the sections list.

**EDT-5 · minor · TH 2 / ID 2** — ning, noi · fajar, rina
The store's own "Menu" (logo and navigation) button at the top of the editor is read as the app menu, so personas looking for settings or language opened the header editor instead.

Weak (1–2 personas): cannot set what a button links to, only its text (ploy, hendra).

What worked: on laptop, click-to-select plus inspector worked first try for pete, hendra, nadia, nat and ploy; changes showed instantly.

### Prototype bugs
- Typing into a selected text field appended to the old text instead of replacing it (dewi, fajar, ning, rina). May be a harness select-all issue; confirm on a real phone.
- The "Edit text" chip renders as an unstyled white box at the left edge (dewi, rina, sekar, ploy).
- First-run tip "click any part to edit" stays over the hero; pencil and breadcrumb label overlap the hero buttons (ploy, hendra, nat, nadia).
- Colour swatches in the hero cut off behind the Duplicate/Hide/Delete bar at 390px, with the red Delete right next to them (rina).
- Footer shows a "Questions" link when no FAQ section exists (ning, sekar).

---

## Templates and themes

### Design findings

**TPL-1 · painful · TH 4 / ID 3** — ploy, ning, pete, nat · hendra, rina, sekar
"Try" a template does not show the template: the seller's own colour override wins, so the preview changes only fonts and corners while the card promises pink, navy or orange. For ploy, "Apply" then looked completely different from "Try". Personas could not judge templates and several kept the current one by default. Dewi was the exception: she liked that only the font changed.
> "The card promised pink, navy and orange, but the canvas only changed fonts and corner radius." — [nat](sessions/nat.md)

**TPL-2 · painful · TH 2 / ID 3** — pete, jay · dewi, fajar, hendra
No template or its sample copy fits resellers, gadgets, phone cases or pre-order food. Worse, the copy makes promises the seller does not keep: same-day delivery on a weekly pre-order shop (fajar), "from our family kitchen" on a reseller's snack shop (jay), "handmade by artisans" on an importer (hendra), "replies within an hour" (fajar).
> "Same day would make buyers expect delivery today and message me on Thursday asking where it is." — [fajar](sessions/fajar.md)

**TPL-3 · minor · TH 2 / ID 2** — ploy, ning · nadia, sekar
Template cards show only a colour strip and "Aa", not the seller's own store, so choosing feels blind. On the phone the sheet also hides the preview until it is closed (all phone personas, see EDT-1).

What worked: the try mode itself ("You are trying X. Nothing is saved." + Stop trying) made 8 personas feel safe (dewi, fajar, hendra, nadia, noi, ning, rina, sekar).

### Prototype bugs
- Closing the style sheet during a try re-opened the previous item sheet instead of the preview (fajar).
- "Use this template" button clipped on the right while trying (hendra).
- Applying a template says "2 sections changed layout" without saying which (sekar, noi).

---

## Products

### Design findings

**PRD-1 · painful · TH 6 / ID 6** — all 12
There is no way to hide, pause or draft a product. The only options are a red Delete or turning on stock tracking and setting 0 (which shows "sold out", not hidden). Most found the stock-0 trick only by reading the switch's helper text or by the interviewer's wording; nat, hendra and sekar gave up and pete called it not possible. Jay and noi were happy with "sold out" (that is what TikTok and their buyers expect); hendra, nat, sekar, dewi and fajar want a real hide because they restock or rotate items.
> "I looked for a 'Sembunyikan' or 'Habis' switch on the product, and only found Hapus, which I won't touch because I'd re-add it next week." — [fajar](sessions/fajar.md)

**PRD-2 · blocker for brand sellers · TH 3 / ID 3 (as a stated condition)** — ploy, ning, nat · nadia, sekar, rina (others mentioned it)
No photo upload is a known prototype limit, but it matters: brand sellers said they would not publish with stock pictures, and the pre-picked default photo is often wrong (a headscarf for a tunic, a shelf for a top). Nat set a deadline: no upload on day one, no move.
> "Without upload on day one I would not move my real store." — [nat](sessions/nat.md)

**PRD-3 · minor · TH 3 / ID 4** — ploy, jay, noi · dewi, fajar, nadia, rina
Adding options is fiddly: values only add on Enter ("type then press Enter" is cut off at 390px), the only shortcut is Size S/M/L (fajar renamed it to flavour and deleted S/M/L), and the helper mentions only size or colour (nadia sells scents).

**PRD-4 · minor · TH 3 / ID 1** — ploy, noi, nat · hendra
Products with variant prices show one price on the list and the store card (the first or the highest), not "from ฿390". Variant prices default to the base price with no prompt. For hendra the 60 cm and 80 cm racks even went through checkout at the same price (see bug list).

**PRD-5 · painful for large sellers · TH 2 / ID 3** — pete, jay · dewi, hendra, sekar
The spreadsheet import was found quickly and liked (row check, inline price fix), but sellers with a marketplace catalogue expected to pull from Shopee/TikTok Shop/Lazada/Tokopedia, and large sellers need variants, SKU and weight per variant in the import. Low-tech personas (noi, rina, ning) did not understand the English word "spreadsheet" and would not touch it alone.
> "I expected 'import from Shopee', one tap, done. A spreadsheet means I need to make the sheet first, ngapain." — [dewi](sessions/dewi.md)

Weak (1–2): SKU, cost price, category fields (pete, hendra); weight per variant (hendra).

### Prototype bugs
- Turning on stock tracking sets every variant to 0, so a new product shows sold out if the owner forgets to fill it (fajar, pete).
- Picked photo not saved; a vase or mug shows instead (nat, pete).
- Duplicate products after saving (fajar, ploy, nadia, noi, rina); "Contoh" (sample) tag tiny or missing on some samples (noi, rina).
- Tapping the label of the stock switch does not toggle it (ning, noi, rina, fajar).
- "Stock not tracked" shown twice per row (nat).

---

## Phone editing

### Design findings

**PHN-1 · painful · TH 6 / ID 6** — all 12 (at 390px)
There is no way to add a section on the phone (by design: "edit only" at launch), and **nothing says so**. Every persona looked in Sections, Pages and the sheet, found only arrows and eye icons, and either gave up or assumed they were doing something wrong. Laptop personas (nadia, pete, ploy, nat, hendra) were fine using a computer for this if told. Phone-only personas were not: ning, noi, rina and dewi have no computer, so for them "add a section" means asking a relative.
> "It did not say 'cannot add on phone', so I thought maybe I was doing it wrong." — [ning](sessions/ning.md)

**PHN-2 · minor (task-wording caveat) · TH 2 / ID 1** — ploy, jay · fajar
Tapping a price in the hero selects the whole banner and the sheet has no price field; nothing says prices are edited under Products. Three gave up. The others edited the free-shipping amount in the announcement bar instead. Partly caused by the task wording.

### Prototype bugs
- Floating preview bar (device switch / Back to editing / Share preview) covers page content and "Share preview" is cut off at 390px; icons have no labels (ning, noi, nat, fajar, hendra, nadia, sekar, rina, dewi).
- Phone editor reopens with a previous sheet open or scrolled to the footer (nadia, pete, ning, rina, sekar, noi).
- Sub-rows in the sections list (announcement lines, FAQ items) are not tappable (pete, nat, jay, fajar, noi).
- "Add to cart" wraps to two lines on 2-column cards (nat, sekar).

---

## Language

### Design findings

**LNG-1 · minor · TH 5 / ID 5** — ploy, pete, jay, noi, nat · dewi, hendra, nadia, rina, sekar
The store (buyer) language cannot be found from the editor. Personas tried the editor tabs, the store "Menu" and the back arrow, then found it in Settings > Store, and Settings opens on the Payments tab. Ning and fajar found it through onboarding Q5, which states it clearly.

**LNG-2 · painful for low tech · TH 5 / ID 5** — ploy, pete, jay, noi, nat · dewi, fajar, nadia, rina, sekar
English words are left in the Thai and Indonesian UI: swatch names (Base, Soft tint, Brand, Dark), template names, plan names (Starter, Pro, Growth), "checkout" (เช็กเอาต์), "spreadsheet", "Virtual account", photo names (beauty-1). Medium and high tech personas shrugged; noi and rina could not read them and stopped. Pete and hendra said the rest of the translation read naturally.
> "The Thai was mostly easy, but words like Omise and Stripe in Payments are scary." — [noi](sessions/noi.md)

**LNG-3 · minor · TH 3 / ID 3** — pete, jay, ning · hendra, nadia, sekar
Two controls both called "Language" (screen language and store languages) on the same page, plus an unlabelled switch in the dashboard top bar. The note "your store text does not change" helped (ning).

Weak / points of agreement: "kamu" felt right to dewi, fajar and nadia; hendra (42, large business) would prefer "Anda" but would not leave over it. Buddhist year (2569/2570) was read without trouble by noi and pete. Screen-language switching was instant and safe for everyone.

### Prototype bugs
- Thai word wraps mid-word on the Modest wear card; orphan word in the sign-in headline (nat).
- Screen-language list offers Thai in the Indonesia pack (hendra, sekar).
- Mixed number formats: "2,000 checkout" vs "Rp149.000" (hendra).

---

## Publishing

### Design findings

**PUB-1 · blocker on phone · TH 3 / ID 4** — jay, ning, noi · dewi, fajar, rina, sekar (all 7 phone personas)
"You published a mistake, go back to how it was": **no phone persona found version history**. They tried the back arrow, Settings, Pages, Preview and the grey undo arrow. All 5 laptop personas found the clock icon. Undo after publishing changed the draft but left Publish disabled, so the live store kept the mistake with no warning (fajar verified it in the shop). The Decisions log's answer to a bad publish ("restore any version and publish again") is not reachable on a phone.
> "I expected something like 'Riwayat' or 'Versi lama' near the Terbitkan button, or in Atur. ... I tried about 4 places, then gave up." — [dewi](sessions/dewi.md)

**PUB-2 · painful · TH 3 / ID 2** — ploy, pete, nat · hendra, nadia (the 5 who found it)
Restore is two steps (restore to draft, then publish again), which several said they would forget; the hint is only in a toast. Versions show only a timestamp, no note, author or thumbnail, so after a few publishes the right one can't be picked. Pete (4 staff) wants to know who published. With only one version, Restore gave no feedback (nat).
> "After 10 publishes I could not tell which one is the good one. I would want names or thumbnails." — [nat](sessions/nat.md)

**PUB-3 · minor · TH 5 / ID 6** — jay, nat, ning, noi, ploy · dewi, fajar, hendra, nadia, rina, sekar
The publish dialog's "still 3 sample products" warning neither names them nor links to a fix, so personas either worried (ning) or published sample products anyway. Ties to ONB-1.

**PUB-4 · minor · TH 2 / ID 2** — ning, ploy · nadia, rina
After the success popup closes, the store link is hard to find again; "Copy link" gives no confirmation.

What worked: one-tap publish with a clear success screen (link, Copy, LINE/WhatsApp, QR) for all 12; time to first publish was a few minutes.

### Prototype bugs
- Status contradictions: preview says "not published yet" right after publishing; editor says "Saved · Live" (fajar, hendra, ning, jay, ploy).
- Dashboard "Published in 9 minutes" reads as a future time (fajar, hendra).
- Publish button below the fold in the phone popup; swiping scrolls the phone mockup, not the popup (ning, fajar, rina).
- Escape and the X do not reliably close the success sheet (hendra, rina).

---

## Ordering modes and checkout

### Design findings

**CHK-1 · painful · TH 3 / ID 4** — ning, nat, pete · fajar, hendra, nadia, rina
The chat order message (LINE/WhatsApp) has only item, total and order number: no buyer name, phone, address, shipping fee or quantity (always 1). The seller still has to ask for everything by chat, which is the work the chat-order store is meant to remove. Ning, noi, rina and dewi otherwise loved Chat only because it matches how they sell today.
> "Message has no address, shipping or payment, so staff still have to ask." — [hendra](sessions/hendra.md)

**CHK-2 · painful · TH 4 / ID 3** — jay, nat, ploy, pete · fajar, nadia, sekar
In Chat only mode the store still shows the cart icon, "Buy now", and trust lines "Pay with PromptPay", "Cash on delivery", "Pay securely". Buyers would look for a pay button that is not there.
> "In Chat only that line should be hidden, because it promises something the store doesn't do." — [nat](sessions/nat.md)

**CHK-3 · painful · TH 2 / ID 3** — ning, noi · dewi, fajar, rina
The checkout form is long for a phone (about 9 fields: name, phone, email, postcode, province, district, address, landmark, note). Noi stopped after name and phone and would wait for her son; fajar says email and postcode are useless inside one city; rina was stopped by "Checkout" and "Virtual account".
> "Must-have: name, WhatsApp number, address with patokan (landmark), and notes. Everything else can go." — [fajar](sessions/fajar.md)

What worked: the buyer status page ("Waiting for payment" → green "Paid, the shop has your order", "no need to send a slip") was clear to everyone and directly hit the fake-slip fear (fajar, ning, noi, pete, ploy). Laptop personas found the checkout itself easy (ploy).

Weak (1–2): 3 buttons on each product card is a lot (nat); 15-minute QR expiry worries late-night payers (ning); no gift note (nat).

### Prototype bugs
- Province list has about 15 of 77 Thai provinces (pete); postcode fills the wrong district (nat); postcode does not fill province in Indonesia (sekar).
- Validation error shows far from the missing field, with no scroll to it (dewi, nat).
- Two thank-you boxes stacked; thank-you shown before payment (dewi, nadia, nat).
- Two delivery times on one checkout ("2–3 days" vs "1–2 days") (fajar).
- Cart keeps the item after ordering by WhatsApp (rina).
- Variant price not applied at checkout (hendra).

---

## Payments (QR, bank transfer, COD)

### Design findings

**PAY-1 · blocker for low tech and micro sellers · TH 4 / ID 4** — ploy, ning, noi, jay · dewi, fajar, nadia, rina
To get auto-confirmed QR payments, the seller must open their own account with Omise / Stripe / Pay Solutions (TH) or Midtrans / DOKU (ID) and paste a key. 8 of 12 balked: the brand names mean nothing, "paste your test key" is too technical, ID checks and days of waiting are a deal breaker for someone with no buyers yet. What they expected was to type a PromptPay number or bank account (TH) or upload their static QRIS (fajar). Ning gave up on the task; noi, rina and ning would "ask my nephew / son / daughter". Pete and hendra (high tech, large) had no problem with the concept but asked for fees and settlement time. This pushes directly against the approved payment model (see Conflicts).
> "I expected to just put my PromptPay number or K PLUS account, that's all. ... Why a third company, and paste a test key?" — [ning](sessions/ning.md)

**PAY-2 · painful · TH 4 / ID 3** — ploy, nat, pete, jay · fajar, hendra, sekar
Even when the "buyers pay straight into your account" idea landed, the page does not say which bank account the money reaches, how fast (T+1?), what the gateway charges, or what documents an individual needs (sekar: "do I need a PT?").
> "It does not say settlement time, T+1 or T+2, the QRIS fee, or which bank receives it." — [hendra](sessions/hendra.md)

**PAY-3 · painful · TH 5 / ID 2** — ploy, nat, pete, jay, ning · hendra, sekar
Bank-transfer confirmation is eyeballing: open the slip, check the bank app, press "Mark as paid" (no confirm step, no amount check). No unique transfer code to match the bank statement, no alert when a slip arrives, no help against fake slips. Fine for 3–4 orders a month (dewi), not for 180–600 (nat, jay, hendra with 20 resellers).

**PAY-4 · minor · TH 4 / ID 4 (positive with one gap)** — ning, noi, nat, pete · rina, dewi, fajar, sekar
The COD reconfirmation (ready-made chat message + "Buyer confirmed / No reply / Fake order") was one of the best-liked screens; rina said it matched her real routine. The gap: it was unclear whether "Ask again on LINE/WhatsApp" sends anything and who confirms, the buyer via link or the seller by button (ploy, hendra, jay, pete, sekar). Jay would not chat with each buyer at all.

### Prototype bugs
- Payments settings show the gateway as **Active / On** and a bank account in another shop's name ("Rin Skin", "Sekar Studio") on a brand-new store; the same wrong name appears on the buyer's transfer page and slip (all 12). Ning, fajar and hendra said a buyer would read it as a scam; nadia says buyers always check the account name first.
- "Ask again on LINE/WhatsApp" opens the buyer's side of the simulated chat, and Back lands on the buyer order page, not the seller's orders (ning, hendra, jay, pete, sekar).
- A COD order was counted as a checkout when the seller pressed Confirm, before any buyer reconfirmation (nadia) — the Decisions log says COD counts at chat reconfirmation.
- Disconnecting the gateway happens with no confirm and instantly switches off QR and card (pete).
- "Confirm order" disabled with no reason until a payment method is chosen (rina).

---

## Delivery rates

### Design findings

**DLV-1 · painful · TH 5 / ID 5** — ploy, ning, noi, nat, pete · dewi, fajar, hendra, nadia, sekar
Owner-set rates are zones × "first kg + each extra kg". That is not how any of these sellers charge today. Thai small sellers quote a flat price per parcel by Flash size ("Bangkok 40, upcountry 60"); fajar charges by area for same-day GoSend; Indonesian sellers want Java vs Sulawesi and J&T vs JNE; pete, nat, hendra, nadia and sekar asked for courier choice. Jay (light snacks) and rina found per-kg understandable. Everyone could type numbers into the boxes; few could say the result matched what they charge.
> "Today I just tell the customer in LINE, 'กรุงเทพ ฿40, ต่างจังหวัด ฿60', after I look at the Flash drop-off price." — [ning](sessions/ning.md)

**DLV-2 · painful (weak count) · TH 1 / ID 1** — jay · dewi
On cheap items the shipping fee is a large share of the price (฿60 on ฿120; Rp15,000 on Rp25,000) and nothing at checkout nudges toward free shipping. Both skeptics compared it to marketplace free-shipping vouchers and said buyers would go back to Shopee/TikTok.
> "Rp15,000 ongkir on a Rp25,000 case, nobody pays that." — [dewi](sessions/dewi.md)

**DLV-3 · minor · TH 0 / ID 5** — fajar, hendra, nadia, rina, sekar
Price fields show raw digits (15000) with no Rp or thousand separators; the page shifted while typing (nadia, fajar).

Weak (1–2): suggested free-shipping threshold (฿1,000) does not fit cheap items (jay, ning); packaging fee for fragile goods (nat); weight per variant (hendra).

What worked: the free-delivery switch and threshold were found and set by all 12.

### Prototype bugs
- Store banner advertises free shipping (฿1,000 / ฿500 / Rp250,000) before the setting is on, or a different threshold from the real rule; hendra was charged shipping on an order the banner said was free (ploy, noi, nat, pete, sekar, hendra).
- Shop city defaults to Bandung or Bangkok, and changing it does not change zones as the help text says (dewi, hendra, nadia, rina, noi, jay).
- A Bekasi buyer got the Jakarta Timur rate: zones matched by province, not city (fajar).
- Helper text "off by default" stays after switching on (dewi, fajar, pete); Save only at the very bottom (ning, ploy).

---

## Plans and pricing

### Design findings

**PRC-1 · painful · TH 6 / ID 6** — all 12
"Checkout" is not a seller word (they say order / ออเดอร์ / pesanan), and nobody could say for sure what counts: chat orders? Shopee orders? test orders? Why is a chat order "not counted" yet? The only explanation is the "Counted / Not counted" badge on orders. Personas found the number (15 free, 3 used) within seconds; the problem is the unit, not the meter.
> "Short, with the word orders, not checkouts, and a number I can see." — [jay](sessions/jay.md)

**PRC-2 · painful · TH 6 / ID 6** — all 12
What happens over the limit was not understood. The free-plan line ("QR will no longer be auto-matched") is jargon, and the overage rule (฿3 / Rp1,000 each, capped at the next plan, ฿0.90 above Growth) is one dense grey sentence that mixes two rules and does not say whether Free is charged. Several read it as a per-sale fee or a looming bill; rina worried about 135 extra orders costing money.

**PRC-3 · minor · TH 5 / ID 5** — ploy, ning, noi, nat, jay · dewi, fajar, nadia, rina, sekar
"Counted: 2 of 15 checkouts this month" toasts and badges appear on order screens (even on the delivery page for noi) and read to small sellers as a fee meter.

**PRC-4 · price reactions (not M3, synthetic) · TH 6 / ID 6**
- Stay on Free: ning, noi, jay (TH); rina, dewi (ID). Starter (฿390 / Rp149,000) felt "expensive" against margins ("a whole week of selling", dewi; "15–20 tops of profit", ning).
- Would pay: ploy Pro, pete Starter then Pro, nat Starter (maybe Pro), fajar Starter then Pro, sekar Starter, nadia Pro, hendra Pro/Growth.
- Free 15 is "one flash sale" for anyone above micro (ploy, jay, nat, fajar, hendra).
- Hendra's math: Growth + overage ≈ Rp1.05M/month ≈ Rp350 per order, about 2× his stock-sync tool.

**PRC-5 · minor · TH 2 / ID 2** — pete, ploy · hendra, nadia
Staff seats, not checkouts, drove plan choice for teams: pete has 4 staff and Starter allows 1; hendra wants roles (packers see orders only, no delete).

**PRC-6 · minor · TH 2 / ID 1** — nat, pete · fajar
No calculator or recommendation: nat had to work out that Starter + overage (~฿480) beats Pro for 180 orders.

Weak (1–2): fear that "Upgrade" charges at once with no confirm (ning, noi); prefers a % only when selling, like LINE MyShop (ning only); unclear which templates come with which plan (sekar, nat).

### Prototype bugs
- "Current plan" label read on the Starter card in the accessibility tree (jay, nat, noi); Starter's Upgrade styled as primary, implying a recommendation (ploy).
- Demo box (late payment, add checkouts) visible on the plan page looks like product (ning).
- No "x of 15" counter on the Orders page (pete).

---

## Trust

### Design findings

**TRU-1 · painful · TH 6 / ID 6** — all 12 (rina could only judge the link)
As a buyer who has never heard of the shop, almost no persona would pay by QR or transfer on the store. They would chat first or choose COD; sekar and nat would pay only as a repeat buyer or arriving from Instagram. What they missed: real reviews (sample ones look fake), business name, address and phone, return policy, sold counts, and proof from where they already sell (Shopee link or badge, LINE OA friends, TikTok followers; ploy, jay, nadia's BPOM numbers). The clean look itself was praised ("not cheap", ploy, sekar).
> "Only two reviews with first names, no sales count, no return policy, no real address ... so it looks like a template shop." — [sekar](sessions/sekar.md)

Sekar's single most wanted fix was a visible return and refund promise at checkout, "what replaces Shopee buyer protection" (1 persona, but specific).

**TRU-2 · minor · TH 3 / ID 5** — ploy, nat, pete · dewi, fajar, nadia, rina, sekar
"We never hold your money" is clear and liked, but it lives only in Settings > Payments. It is not on the plan page or the buyer's store, and rina never found it (she read "Xendit" as maybe holding the money). Nadia wants the seller's name shown on the payment screen, like a QRIS merchant name.

Weak (1–2): "Built with ProSeller" badge (dewi doesn't mind; pete and sekar notice it); tax ID / company details (pete).

### Prototype bugs
- "View store" on the dashboard did nothing visible (opens a new tab the rig doesn't follow; 9 personas). On a real phone a silent new tab can look the same; worth checking.
- The "Settings" tab in the bottom nav did not navigate once (dewi).
- Sample reviews and promises ("real person replies", "reply within an hour") shown with no placeholder warning (fajar, jay, dewi, noi).

---

## Where personas disagree

**By country**
- *Delivery shape:* Thai small sellers want a flat price per parcel (ning, noi, ploy); Indonesian sellers want island and courier granularity (nadia, hendra, sekar) or by-area same-day (fajar).
- *Sign-in code by WhatsApp:* a stop for Thai personas (LINE/SMS), normal for Indonesians.
- *Number format complaints* came only from Indonesia (raw "15000").
- *Tone:* Indonesian "kamu" fine for 3, hendra prefers "Anda". Thai personas raised no tone issue.

**By tech comfort**
- Low tech (ning, noi, rina) stopped at things others shrugged at: hidden inputs, the bottom sheet, English words, the 9-field checkout, gateway sign-up. Each of them named a relative they would wait for. High tech (pete, hendra, nat) wanted more power instead: SKU, roles, version labels with author, custom colour, courier choice, import with variants.

**By size**
- Micro and small (noi, dewi, ning, rina) stay on Free and see ฿390 / Rp149,000 as too much; medium and large pick Starter or Pro. For large sellers (pete, hendra) the deciding factors are import, stock sync and staff seats, not design.
- Hide vs sold out: jay and noi want "sold out" (it is what buyers expect); hendra, nat, sekar, dewi and fajar want a real hide.
- Phone vs laptop for adding sections: laptop personas accept "do it on a computer"; phone-only personas (ning, noi, rina, dewi) have no computer.

**Chat only vs checkout**
- Ning, noi, rina and dewi preferred Chat only (it is their habit); fajar wants checkout for auto-confirmed QRIS but with a short form; jay wants neither.

**Skeptics vs the rest**
- Jay and dewi said no, and **their no is about fit, not design.** Jay's buyers buy inside TikTok Live, with TikTok's buyer protection, vouchers and payouts; dewi's buyers come for Shopee's free-shipping vouchers, and she has 3–4 direct orders a month. Both would only stay on Free, would not open a payment gateway with no buyers, and would need proof of new buyers first (jay: 100 extra repeat orders a month; dewi: 5–10 strangers in month one). Their design complaints (bottom sheet, sample content, "checkout" wording) match the non-skeptics and should not be counted twice as rejection.
> "So I'd need to see that for two or three months first, in my own numbers, before I paid anything. Until then it's Free or nothing." — [jay](sessions/jay.md)
- Hendra is a partial fit skeptic: without marketplace stock sync the store covers only his ~300 reseller orders a month, not the 3,000 marketplace ones.

---

## Conflicts with the Decisions log

Feedback that pushes against an approved decision in `CLAUDE.md`. Nothing here changes the log; these are inputs for the real interviews and the next checkpoint.

| Decision (date, topic) | What the synthetic feedback says | Strength |
|---|---|---|
| 2026-12-19, **Payments model (a)**: seller brings own gateway (Omise / Stripe TH / Pay Solutions; Midtrans / DOKU), transfer and COD as labelled fallbacks; and **Checkpoint 1b**: partner sub-accounts only at about 1,000 stores | 8 of 12 (both countries; including every low-tech and micro persona and both skeptics) would not open a gateway account; they expected to type a PromptPay number or bank account, or upload a static QRIS (PAY-1). If that holds, the "fallback" (manual transfer, COD) becomes the default for small sellers, and the core promise "this order is paid" reaches only medium and large sellers. Pushes toward a no-gateway QR path at launch or earlier sub-accounts. | Strong (8/12, both countries) |
| 2026-12-19, **Revenue is a monthly plan priced by checkouts** | The unit "checkout" was not understood by any of the 12, the counting rules were unclear, and the counters read as a per-sale fee (PRC-1, PRC-2, PRC-3). The pricing model may be fine; the word and explanation are not. One persona (ning) prefers paying a % only when selling, like LINE MyShop, which goes against "no cut of sales". | Strong on wording (12/12); weak on the model (1/12) |
| 2026-12-19, **Tiers** (Free 15, Starter ฿390 / Rp149,000…), "prices to be tested" | Micro and small personas (5) stay Free and call Starter expensive; medium and large accept Starter/Pro. Teams choose by seats (Starter = 1) more than by checkouts (PRC-5). Synthetic, not M3. | Medium; must be tested with real sellers |
| 2026-12-19 (Phase 2 specs), **Phone editing is edit only** at launch | All 12 hit the missing add-section with no explanation (PHN-1). For the 4 phone-only personas it means they can never add a section themselves. A message is an easy fix; the decision itself is challenged only by phone-only sellers. | Medium (4 phone-only, all low or micro) |
| 2026-12-19 (Phase 2 specs), **No time-limited "Undo publish": restore any version and publish again** | Restore was not found by any of the 7 phone personas (PUB-1), and the 5 who found it on laptop found the two-step restore easy to forget (PUB-2). The decision may stand, but on the phone it currently leaves no way back. | Strong for phone (7/7) |
| 2026-12-19 (Phase 2 specs), **Delivery at launch is owner-set rates** (courier aggregator later) | Owner-set is accepted, but the zone × per-kg shape matches no one's practice (DLV-1). 5 asked for courier choice (pete, nat, hendra, nadia, sekar), which leans toward bringing the aggregator forward. | Medium–strong (10/12 on shape; 5 on courier) |
| 2026-12-19 (Phase 2 specs), **UI translations are AI-first with no native review** | Untranslated English strings and loan words ("เช็กเอาต์", "spreadsheet", swatch and plan names) blocked the two lowest-tech personas (LNG-2). This is about missing translation more than bad translation, but it argues for at least a glossary check by a native speaker. | Medium |
| 2026-12-19 (Phase 2 specs), **Indonesian voice "kamu"** | Fine for 3; hendra (older business owner) prefers "Anda". | Weak (1) |
| 2026-12-19 (Phase 2 specs), **Colours: ready-made palettes first, custom second** | Consistent, but custom is shown disabled with no reason; 4 wanted custom (ploy, pete, nat, sekar). | Weak |
| 2026-12-19 (approved), **COD counts at chat reconfirmation** | The prototype counted a COD order when the seller pressed Confirm, before reconfirmation (nadia). A prototype deviation, not pushback. | Prototype bug |
| 2026-12-19, **MVP is a chat-order store "next to the marketplace"**; omnichannel later | Large and marketplace-first personas (pete, hendra, dewi, jay) asked for marketplace import or stock sync; the skeptics' no is about this fit. Not a reason to build omnichannel now, but a reason to expect low uptake from marketplace-first sellers. | Medium (fit, not design) |
| 2026-12-19, **Chat hand-off LINE (TH) / WhatsApp (ID)** | Prototype sends the Thai sign-in code by WhatsApp (ONB-2). Nat's buyers chat by Instagram DM, not LINE (1 persona). | Prototype bug; weak on the decision |
| 2026-12-19 (Phase 2 specs), **No tax features at MVP** | Only pete asked for a tax ID / invoice cue. | Weak (1) |

No conflict found with: Thai Buddhist year by default (read fine), one main store language plus one extra, ordering modes (all three understood), "we never hold funds" (liked by everyone who found it).

---

## Area summary

| Area | Real findings? | Impact | Strongest finding |
|---|---|---|---|
| Onboarding | Yes | High | ONB-1 first store looks like someone else's shop (10/12) |
| Editor | Yes | Med | EDT-1 phone bottom sheet hides what you edit (7/7 phone) |
| Templates | Yes | Med | TPL-1 "Try" does not show the template (7/12) |
| Products | Yes | High | PRD-1 no hide (12/12); PRD-2 no own photos is a deal breaker for brands |
| Phone editing | Yes | High | PHN-1 no add-section and no explanation (12/12) |
| Language | Yes | Med | LNG-2 English words left in UI block low-tech sellers (10/12) |
| Publishing | Yes | High | PUB-1 no way back from a bad publish on the phone (7/7 phone) |
| Checkout | Yes | High | CHK-1 chat order arrives without address or quantity (7/12) |
| Payments | Yes | High | PAY-1 gateway sign-up loses low-tech and micro sellers (8/12) |
| Delivery | Yes | Med | DLV-1 per-kg zones match no one's practice (10/12) |
| Pricing | Yes | High | PRC-1/2 "checkout" and the over-limit rule not understood (12/12) |
| Trust | Yes | Med | TRU-1 cold buyers would not pay; want proof (12/12) |
