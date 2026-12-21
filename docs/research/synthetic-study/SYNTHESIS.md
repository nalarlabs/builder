Synthetic feedback — confirm with real sellers.

# Synthesis: what to build first

2026-12-21. From [findings.md](findings.md), the 12 area PRDs and one /panel run. Counts are role-played personas (6 TH, 6 ID), not real sellers.

## 1. Top priorities

Ranked by impact on "store live" and "getting paid".

| # | Problem | Personas (TH / ID) | PRD |
|---|---|---|---|
| 1 | Can't get paid without opening a payment-company account | 8 (4 / 4) | [payments](../../product/prd/payments.md) |
| 2 | First store looks like someone else's shop (samples, wrong photos, fake reviews, false promises) | 10 (6 / 4) | [onboarding](../../product/prd/onboarding.md), [templates](../../product/prd/templates.md), [trust](../../product/prd/trust.md) |
| 3 | Low-tech blockers: Thai code sent by WhatsApp; English words left in UI | 6 (6 / 0); 10 (5 / 5) | [onboarding](../../product/prd/onboarding.md), [language](../../product/prd/language.md) |
| 4 | Phone editing: sheet covers what you edit; no word that sections are added on a computer | 7 phone (3 / 4); 12 (6 / 6) | [editor](../../product/prd/editor.md), [phone-editing](../../product/prd/phone-editing.md) |
| 5 | No way back from a bad publish on the phone | 7 of 7 phone (3 / 4) | [publishing](../../product/prd/publishing.md) |
| 6 | Chat order arrives without name, address, quantity, delivery; Chat only still shows cart and pay lines | 7 (3 / 4); 7 (4 / 3) | [checkout](../../product/prd/checkout.md) |
| 7 | "Checkout" and the over-limit rule not understood; counter reads as a fee per sale | 12 (6 / 6) | [pricing](../../product/prd/pricing.md) |
| 8 | Delivery by kg matches no one's practice; free-shipping banner lies | 10 (5 / 5) | [delivery](../../product/prd/delivery.md) |

Next in line: no Hide for products (12, 6 / 6) and no own photos (6, 3 / 3) → [products](../../product/prd/products.md).

## 2. Deep dives

### 2a. Editor (incl. templates, themes, styles)

**What sellers did and said**
1. Phone: tap selects the whole section, sheet covers ~60%, "Edit text" chip unclear — 7 phone (TH 3 / ID 4): jay, ning, noi · dewi, fajar, rina, sekar.
2. Laptop: click + inspector worked first try — 5 laptop (TH 3 / ID 2): pete, ploy, nat · hendra, nadia.
3. "Try" a template didn't show the template (own colours won) — 7 (TH 4 / ID 3): ploy, ning, pete, nat · hendra, rina, sekar.
4. Sample copy makes promises the seller doesn't keep; no template for gadgets, resellers, pre-order — 5 (TH 2 / ID 3): pete, jay · dewi, fajar, hendra.
5. "Publish (5)" never explained; went up while only trying — 9 (TH 4 / ID 5).

**Strongest quote for:** "I type … and the canvas updates instantly. Works and is easy." — [nat](sessions/nat.md)
**Strongest quote against:** "I expected to type right on the text, like Instagram or Canva. Instead a big sheet covered half the screen." — [dewi](sessions/dewi.md)

**What we change (ranked)**
1. Phone tap selects the item; second tap edits; typing replaces; sheet opens small and never covers the item.
2. "Add sections on a computer" line + hidden optional sections the phone can switch on; add items inside sections.
3. Try shows the template's real colours, "Keep my colours" switch; try never changes the Publish count.
4. Sample copy makes no promises; no sample reviews.
5. Plain save state next to Publish ("Saved, not live yet").
6. Named swatches, FAQ duplicate warning, "Store header" label.

**Still unclear (real interviews)**
- Single tap straight into typing, or second tap?
- Do phone-only sellers need to add sections, or is "switch on" enough?
- Do sellers judge templates by Home or by product pages?

### 2b. Payments

**What sellers did and said**
1. Would not open Omise / Stripe / Midtrans / DOKU and paste a key — 8 (TH 4 / ID 4): ploy, ning, noi, jay · dewi, fajar, nadia, rina.
2. Expected to type a PromptPay number / bank account, or upload their QRIS — same 8; fajar keeps his QRIS sticker.
3. Gateway page lacks where money goes, how fast, fees, documents — 7 (TH 4 / ID 3): ploy, nat, pete, jay · fajar, hendra, sekar.
4. Slip checking doesn't scale; no amount match; fake-slip fear — 7 (TH 5 / ID 2).
5. Loved: COD reconfirm and the "Paid, no need to send a slip" status page — 8 (TH 4 / ID 4).

**Strongest quote for:** "That is good, it's better than friends sending DANA screenshots." (auto-confirmed QR) — [dewi](sessions/dewi.md)
**Strongest quote against:** "I expected to just put my PromptPay number or K PLUS account, that's all. … Why a third company, and paste a test key?" — [ning](sessions/ning.md)

**What we change (ranked)**
1. "Get paid directly" first: PromptPay / bank (TH), static QRIS upload (ID).
2. Unique amount per order + buyer uploads slip + seller confirms with the amount shown.
3. "Paying to <shop name>" on every payment screen; new store has no payment set, no other shop's name.
4. Gateway (auto-confirm) optional, in plain words: where money goes, how fast, fees, documents.
5. COD: who does what, in 3 steps; count only after buyer reconfirms.

**Still unclear**
- After how many orders would a seller open a gateway account, if ever?
- Do buyers type the exact unique amount on a static QRIS?
- Do Thai bank apps keep satang (฿0.01–0.99)?
- How many slips a week, and how do they catch fakes today?

### 2c. Pricing

**What sellers did and said**
1. "Checkout" not a seller word; unsure what counts (chat? Shopee? test?) — 12 (TH 6 / ID 6).
2. Over-limit rule not understood; unclear if Free is charged — 12 (TH 6 / ID 6).
3. "Counted 2 of 15" toasts read as a fee per sale — 10 (TH 5 / ID 5).
4. Micro and small stay Free, call Starter expensive — 5 (TH 3 / ID 2): ning, noi, jay · rina, dewi. 7 would pay Starter or Pro.
5. Teams choose by staff seats, not orders — 4 (TH 2 / ID 2): pete, ploy · hendra, nadia.

**Strongest quote for:** "Mayar's 3% on 300 × Rp175k is about Rp1.5 million, so flat is lumayan better." — [nadia](sessions/nadia.md)
**Strongest quote against:** "My honest reaction: that is a tax on being successful." — [jay](sessions/jay.md)

**What we change (ranked)**
1. Unit word "orders" (ออเดอร์ / pesanan), counted when confirmed.
2. "Free never costs money" said in words.
3. One over-limit rule per plan, with a worked example.
4. No counter pop-ups on order screens; one calm counter line.
5. "Which plan fits me?" helper; staff seats on each card.

**Still unclear**
- Can sellers explain "what counts" back in their own words?
- Is ฿390 / Rp149,000 too high for small sellers? Would a lower anchor move them?
- Should Starter have 2 staff seats?

## 3. Gap: "Why my own store instead of Shopee / TikTok Shop / LINE MyShop?"

/panel, 7 personas (ploy, ning, pete, sekar, rina, skeptics jay and dewi). Result: **0 yes, 5 maybe, 2 no.** Not too agreeable. Every "maybe" was "some sales, not all".

**Reasons to switch**
- Repeat buyers: stop paying 19–26% marketplace fees on buyers they found themselves (ploy, ning, sekar, pete, rina).
- One clean chat order instead of 20 photos and back-and-forth (ning, rina, pete).
- Keep the buyer's contact; not stuck when a platform changes rules (ploy, sekar).
- One link that looks like their brand for TikTok / IG bio (ploy, sekar).

**Reasons to stay**
- New buyers, traffic and trust live on the marketplace (all 7).
- Vouchers and free shipping (sekar, rina, dewi, jay).
- LINE MyShop is free + 3% only when you sell (ning, ploy, pete, jay).
- No time for another tool (dewi, pete).
- Large seller: no stock sync = out (pete).

**What we must promise**
1. "Next to your marketplace, not instead of it." Your marketplace shop stays untouched.
2. Free to start; no cut of sales; no surprise bill.
3. Chat orders arrive complete (name, address, total) in your LINE / WhatsApp.
4. "This order is paid" without checking slips by hand (or with a clear, fast check).
5. Fully Thai / Bahasa, set up on your phone in one evening, no company papers.
6. Looks premium with your own products and photos.

**Skeptics.** Jay (TikTok Live) and Dewi (micro Shopee) said no on fit: buyers live in the app; a monthly fee eats their margin. Not our first users.
**Conflict, resolved.** Ning prefers % per sale like LINE MyShop (1 of 7). Founder decision 2026-12-21: Free + 1% on auto-confirmed payments, paid plans 0%.

## 4. MVP list

**Must**
- Get paid directly: PromptPay / bank (TH), QRIS upload (ID); unique amount; slip upload; seller confirms.
- Gateway optional, explained in plain words; demo "Get paid automatically" sign-up; never hold money.
- "Paying to <shop>" on payment screens; no other shop's data anywhere.
- Chat-style onboarding; Thai sign-in code by SMS.
- No sample products: empty "Add your product" cards; no fake reviews; no promise copy.
- Product Show / Hide; up to 9 photos from the phone; "Hide when sold out" (off).
- Phone text editing: second tap edits; small sheet that never covers the item.
- Phone: "add sections on a computer" message; hidden optional sections to switch on; add items inside sections.
- Versions on phone; one-step "Restore and publish" with preview + confirm; "Back to last version"; thumbnails for last 10.
- Template try shows real colours + "Keep my colours"; try never changes Publish count.
- Chat orders complete (product, option, quantity, name, phone, address, delivery fee).
- Chat only: no cart, no pay promises.
- Delivery: flat price per parcel default; per kg optional; free above an amount; banner reads the real rule.
- Plans: "orders", counted when confirmed; Free has no monthly fee + 1% on auto-confirmed payments (paid plans 0%); one over-limit rule + example; no counter pop-ups.
- Language: no leftover English; plan names with local subtitle; glossary ready for native read.
- COD counts only after buyer reconfirms.
- All prototype bugs in findings.md.

**Should**
- Phone checkout down to 4 boxes.
- "Which plan fits me?" helper.
- Shop details + return promise on the store.
- Upgrade confirm with today's amount.
- Slip list "Slips to check (n)"; same slip used twice warning.
- Named colour swatches; FAQ duplicate warning; "Store header" label.
- Option "Add" button + category shortcuts; "From ฿" price.
- Store language 2 taps from editor; two clearly named language settings.
- Copy store link + "Link copied".

**Later**
- Marketplace import.
- Buyer-written reviews.
- Courier integration (live prices, labels).
- Slip-check service (SlipOK / EasySlip).
- Partner sub-accounts.
- Named courier options and city / district zones.
- Staff roles; sold counts.
- Electronics template.
- Custom colours on phone; add new sections on phone.
- Stock sync with marketplaces (product 2).
