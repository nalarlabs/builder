# PRD: Ordering modes and checkout

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) section 7.1 (ordering modes), 7.2 (cart and guest checkout) and 7.3 (chat orders), and Flow H in [flows.md](../../design/flows.md) section 9. It changes no approved decision. Where it adds to an existing criterion, the criterion ID is named.

## V1 scope (founder decisions, 2026-12-21)

Decided: decision 11.

**V1**
- Chat orders arrive complete: product, option, quantity, name, phone, address, delivery fee. (1)
- "Who is this for?" step before the chat opens, on by default, owner can turn it off. (open q. 1)
- **Chat only**: no cart, no "Buy now", no pay promises; one honest chat line. (2)
- Cart empty after a chat order; variant price used. (4)
- Phone checkout to 4 boxes. (3 — Should)
- Other prototype bugs. (4)

**Later**
- Saved buyer addresses.

## Problem

1. **A chat order arrives half-empty.** The LINE / WhatsApp message carries the item, a total and an order number. No buyer name, phone, address, delivery fee, and the quantity is always 1. The seller still asks for everything in chat, which is the work the chat-order store is meant to remove.
2. **Chat only mode still looks like a checkout store.** The cart icon, "Buy now" and the lines "Pay with PromptPay", "Cash on delivery", "Pay securely" stay on screen. Buyers look for a pay button that is not there.
3. **The checkout form is too long for a phone.** About 9 fields (name, phone, email, postcode, province, district, address, landmark, note). Low-tech sellers and their buyers stop or wait for a relative.

What works and must stay: the buyer status page ("Waiting for payment", then green "Paid, the shop has your order, no need to send a slip") was clear to every persona who saw it. Chat only matches how ning, noi, rina and dewi sell today.

## Evidence

All from [findings.md, Ordering modes and checkout](../../research/synthetic-study/findings.md#ordering-modes-and-checkout). Counts are role-played personas, not sellers.

- **CHK-1** · painful · TH 3 / ID 4 (ning, nat, pete · fajar, hendra, nadia, rina). Chat message has no name, address, delivery fee; quantity fixed at 1. [hendra](../../research/synthetic-study/sessions/hendra.md): "Message has no address, shipping or payment, so staff still have to ask." [nat](../../research/synthetic-study/sessions/nat.md) expected item, quantity, delivery fee, address and total. [fajar](../../research/synthetic-study/sessions/fajar.md) still fixes the quantity and adds delivery by hand.
- **CHK-2** · painful · TH 4 / ID 3 (jay, nat, ploy, pete · fajar, nadia, sekar). Chat only still shows cart, "Buy now" and pay lines. [nat](../../research/synthetic-study/sessions/nat.md) looked for a Buy button after reading "Pay with PromptPay".
- **CHK-3** · painful · TH 2 / ID 3 (ning, noi · dewi, fajar, rina). [noi](../../research/synthetic-study/sessions/noi.md) stopped after name and phone and wants "one address box like in LINE"; [fajar](../../research/synthetic-study/sessions/fajar.md): name, WhatsApp, address with landmark, note; [rina](../../research/synthetic-study/sessions/rina.md) was stopped by the words "Checkout" and "Virtual account" (also LNG-2).
- **Positive:** status page clear to fajar, ning, noi, pete, ploy; laptop personas found checkout easy (ploy).
- **Prototype bugs** (same section): about 15 of 77 Thai provinces; wrong district from postcode (nat); no province from postcode in Indonesia (sekar); validation error far from the field; two thank-you boxes, shown before payment; two delivery times on one checkout; cart keeps the item after a WhatsApp order; variant price not applied at checkout (hendra).
- **Weak (1–2 personas), not acted on here:** 3 buttons per product card (nat); 15-minute QR expiry (ning); gift note (nat); long chat link looks like a scam (noi).

## What to build

### 1. A complete chat order (CHK-1)

- The buyer picks **variant and quantity** before tapping "Order via LINE" / "Pesan via WhatsApp", on the product page and in the cart (Checkout + chat). This is what AC-CHAT-1 already asks for; the prototype does not do it.
- Before the chat opens, a **short "Who is this for?" step** asks for name, phone and one address box (or "Pick up at the shop"). The owner can turn this step off in the Chat to order settings (see Open question 1).
- The prefilled message lists, in the store language: each item with variant × quantity and line price, subtotal, delivery (the owner's rate if delivery is set, else "Delivery: to be confirmed", as proposed in flows.md section 9), total, buyer name, phone, address, note, order number and order link.
- The order in the order list carries the same buyer details, so the owner does not retype them.

### 2. Chat only looks like Chat only (CHK-2)

- In Chat only mode, remove from the storefront: the cart icon, "Add to cart", "Buy now", and any line promising on-site payment ("Pay with PromptPay", "Bayar dengan QRIS atau VA", "Pay securely", "Cash on delivery").
- Replace the pay line with one honest line, e.g. "Order in LINE. The shop confirms price and delivery." / "Pesan lewat WhatsApp. Toko konfirmasi harga dan ongkir."
- This follows the existing rule "Chat only mode: no cart and no checkout page" (flows.md section 9) and extends it to trust lines, badges and template blocks.
- When the owner switches mode, the editor canvas updates at once (AC-ED-3), so the owner sees the change.

### 3. A shorter checkout on the phone (CHK-3)

Keep one page (AC-CHK-1) and the required set name, phone, address (AC-CHK-2). Show fewer boxes:

- **Visible by default:** name, phone (labelled "LINE / phone" in TH, "WhatsApp" in ID), postcode, one address box with the hint "House no., street, landmark" ("No. rumah, jalan, patokan").
- **Province and district** fill from the postcode and show as one line of text with "Change"; they are not separate boxes unless the postcode is unknown (manual fallback, AC-CHK-3).
- **Email** hidden unless the owner makes it required.
- **Note** behind a "+ Add a note to the shop" link.
- Plain words on the buyer side: "Order now" / "Pesan sekarang" instead of "Checkout"; "Bank transfer (ATM / m-banking)" next to "Virtual account" in Indonesia (wording owned by the Language PRD).
- A validation error scrolls to the field and shows under it.

### 4. Fix the prototype bugs before the real interviews

Full Thai province list (77); correct postcode-to-district data in TH and province fill in ID; one thank-you message, only after payment or order placed; one delivery time per option; empty the cart after a chat order; apply variant price in cart and checkout.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-CHK-S1 | In every mode with chat buttons, the buyer can set variant and quantity before tapping the chat button; the prefilled message shows each item as variant × quantity with line price | [e2e] 390px |
| AC-CHK-S2 | With the "Who is this for?" step on, the chat does not open until name, phone and address (or pick-up) are filled; the message and the order record both contain them | [e2e] |
| AC-CHK-S3 | The message shows delivery as the owner's rate when delivery is set, else "Delivery: to be confirmed" / "Ongkir: dikonfirmasi toko"; the total line says which | [unit] |
| AC-CHK-S4 | With the step off, the chat opens straight away and the message still has items, quantities, subtotal, order number and link (AC-CHAT-1) | [e2e] |
| AC-CHK-S5 | In Chat only mode, a scan of every published page at 390px and 1440px finds no cart icon, "Add to cart", "Buy now", or on-site payment line, in every template | [e2e] |
| AC-CHK-S6 | In Chat only mode, the store shows the chat-order line in place of the payment line | [e2e] |
| AC-CHK-S7 | On a 390px phone, a Thai and an Indonesian checkout show at most 4 input boxes before the delivery option (name, phone, postcode, address) when email is not required | [e2e] 390px |
| AC-CHK-S8 | A known postcode fills province and district correctly for 100% of a test set of 50 TH and 50 ID postcodes; an unknown one opens the manual fields | [unit] |
| AC-CHK-S9 | Submitting with a missing field scrolls to it and shows the error directly under it | [e2e] |
| AC-CHK-S10 | The buyer sees one thank-you message per order, never before the order is placed or paid | [e2e] |
| AC-CHK-S11 | Cart and checkout use the selected variant's price; the cart is empty after a chat order is sent | [e2e] |
| AC-CHK-S12 | A first-time low-tech tester (real interview) completes the phone checkout alone; record time and stops | [manual] |

## What we're not doing

- No change to the three ordering modes, their defaults or rules (AC-ORD-1 to 3).
- No change to payments, COD reconfirmation or checkout counting (prd.md 7.4–7.9). Gateway sign-up drop-out is the Payments PRD.
- No buyer accounts or saved addresses (hendra asked; prd.md 5.3 keeps guest checkout only).
- No wholesale prices, PO dates, gift notes or Instagram DM hand-off (1 persona each).
- No WhatsApp Business API or LINE Messaging API: the message is still a click-to-chat link (AC-COD-6).
- No delivery rate shape changes; that is the Delivery PRD (DLV-1).
- No change to the status page; it works.

## Open questions

1. **"Who is this for?" before chat: on or off by default?** On gives the seller a complete order (CHK-1); off keeps the one-tap habit that ning, noi, rina and dewi liked. Suggest on by default, with an owner switch. Founder decision; test both in real interviews.
2. **Postcode in Indonesia.** fajar and noi want no postcode, but delivery zones match on it (flows.md Flow H). Can a seller with "one city" delivery skip the postcode box? Depends on the Delivery PRD.
3. **Should the owner be able to rename "Buy now" / the checkout title?** rina wants "Pesan sekarang". Suggest fixed plain words first, no custom label.
4. **Does a Chat only order count toward the plan before the owner confirms it?** No change intended: it counts only when confirmed or paid (AC-CNT-4). Confirm the store copy says so, since PRC-1 shows "checkout" is not understood.

## Rough effort

**M.** Storefront and chat-message changes plus address data; no new backend system, but the TH and ID postcode data and a template-wide Chat only audit take real time.
