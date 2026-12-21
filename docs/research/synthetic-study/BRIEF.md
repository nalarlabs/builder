Synthetic feedback — confirm with real sellers.

# Synthetic study: brief

12 role-played sellers (6 Thailand, 6 Indonesia) used the prototype. They are not real people. Counts show how many of the 12 hit a problem.

## Top 5 findings

1. **Payments:** 8 of 12, in both countries, would not open their own Omise / Stripe / Midtrans / DOKU account and paste a key. This includes every low-tech and micro seller. They expected to type a PromptPay number or bank account, or upload a static QRIS. This pushes against the approved payments decision (PAY-1).
2. **Pricing:** none of the 12 understood "checkout" or the over-limit rule, and the "counted N of 15" badges read as a fee per sale (PRC-1, PRC-2, PRC-3).
3. **Phone:** none of the 7 phone sellers could undo a bad publish, because they never found version history. All 12 got stuck on "no add section on phone" because nothing explains it. Phone-only sellers have no computer to fall back on (PUB-1, PHN-1).
4. **First store looks like someone else's shop:** sample products, wrong photos, promises the seller doesn't keep, fake reviews. 10 of 12 would not publish it as is. Brand sellers won't publish without their own photos (ONB-1, PRD-2, TPL-2).
5. **Chat orders are incomplete:** the LINE / WhatsApp order message has no name, address, delivery fee or quantity (7 of 12), and Chat only mode still shows a cart and pay lines (7 of 12) (CHK-1, CHK-2).

## PRDs

| Area | One-line summary | Impact | Effort | Suggested priority |
|---|---|---|---|---|
| [Payments](../../product/prd/payments.md) | Make "type your PromptPay number / bank account / upload your QRIS" the first setup; explain gateways honestly (where money goes, how fast, fees, documents); faster, safer slip checks; clear COD confirm; fix the fake-account and early-COD-count bugs. | High | M | P1 |
| [Pricing](../../product/prd/pricing.md) | Explain plans in seller words: "paid orders", a "what counts" box, the over-limit rule per plan with an example, no counter pop-ups, a "which plan fits me" helper. Prices and rules unchanged. | High | S | P1 |
| [Publishing](../../product/prd/publishing.md) | Make a bad publish fixable on the phone: version history on the phone, Publish works again after Undo, a restore bar that stays, versions labelled with when, who, what and a picture. Plus Copy link and wording fixes. | High | M | P1 |
| [Phone editing](../../product/prd/phone-editing.md) | Keep edit only, but say "add sections on a computer", let owners add items inside existing sections, send price taps to Products, fix the covered preview bar and stuck sheets. | Med | S | P1 |
| [Onboarding](../../product/prd/onboarding.md) | First store looks like the seller's own: no samples once they add a product, neutral copy, no fake reviews, one-tap sample removal, SMS code first in Thailand, better chat step and category list, checklist and 390px fixes. | High | M | P1 |
| [Products](../../product/prd/products.md) | Show / Hide switch so owners stop deleting; photo upload from the phone; easier options; "From" prices; import that handles variant rows and plain words. | High | M | P1 |
| [Checkout](../../product/prd/checkout.md) | Chat orders arrive complete (variant, quantity, name, phone, address, delivery); Chat only drops cart and pay promises; phone checkout from about 9 boxes to 4. | High | M | P1 |
| [Delivery](../../product/prd/delivery.md) | Flat price per parcel by default (per kg optional); zones by city or district; up to 3 named delivery options per zone; free-delivery threshold from the store's own prices; money fields with ฿ / Rp. | High | M | P1 |
| [Editor](../../product/prd/editor.md) | On the phone, tap text to edit it in place; the settings sheet opens small and never covers the item; explain the Publish count, name the colour swatches, warn about duplicate sections. | Med | M | P2 (phone text editing first) |
| [Templates](../../product/prd/templates.md) | "Try" shows exactly what "Use this template" applies, with a "Keep my colours" switch; preview with the seller's own store; no promises in sample copy; add an electronics template and pre-order copy. | Med | M | P2 |
| [Language](../../product/prd/language.md) | Remove leftover English, add a build check for untranslated words, give the two language settings different names, store language 2 taps from the editor. | Med | S | P2 |
| [Trust](../../product/prd/trust.md) | Proof for cold buyers: shop details and marketplace links entered once, a return promise next to Pay, "Paying to <shop>", real sold counts, no sample reviews or promises on the live store. | Med | M | P2 (removing sample reviews and fixing "View store" are P1) |

## Decisions I need to make

1. **Payments for small sellers.** If real sellers also refuse a gateway, most small stores run on transfer + slip and never get "paid by itself". Keep the approved model, bring partner sub-accounts forward from about 1,000 stores, or add a paid slip check in Thailand? Also: is a per-order PromptPay QR from the seller's own number OK as the no-gateway QR? ([payments](../../product/prd/payments.md))
2. **The word we bill by.** "Paid orders", "confirmed orders" or just "orders" instead of "checkout"? And confirm the Free plan is never charged. ([pricing](../../product/prd/pricing.md))
3. **Undo on the phone.** Allow a one-step "Restore and publish" and a "Go back to last published version" shortcut on the phone? Neither has a time limit, but the second looks like the "Undo publish" you ruled out. ([publishing](../../product/prd/publishing.md))
4. **Phone-only sellers and new sections.** Keep edit only and explain it, ship templates with optional sections already in place but hidden (switch on from the phone), or allow adding sections on the phone (reverses the decision)? ([phone editing](../../product/prd/phone-editing.md))
5. **Thai sign-in code by SMS first** (WhatsApp stays first in Indonesia)? All 6 Thai sellers pushed back, and the LINE-only one would be fully blocked. ([onboarding](../../product/prd/onboarding.md))

Each PRD lists more open questions, for example delivery by flat price per parcel, Starter seats and price, and whether to ask the buyer's name and address before the chat opens.

## What to check in the real interviews

1. **Payments:** would they open a payment-company account for auto-confirmed QR? How do they confirm payment today (PromptPay number, QRIS sticker, slips), and how many slips a day?
2. **Pricing:** can they explain back what counts and what happens after the limit, in their own words? Which word fits: paid orders, confirmed orders, orders? Is ฿390 / Rp149,000 too much for small sellers?
3. **Phone only:** how many edit their shop only on a phone (H11)? Can they undo a published mistake on the phone without help?
4. **Delivery and chat orders:** how do they charge delivery today (flat per parcel, per kg, by area, by courier)? What do they ask every buyer in chat, and would buyers fill name and address before the chat opens?
5. **Trust and fit:** would a buyer who doesn't know the shop pay by QR on it, or always chat first or pick COD? For marketplace-first sellers (like the two skeptics), what proof of new buyers would make them try it?

More detail: [findings.md](findings.md) · [guide.md](guide.md) · [personas/](personas/README.md) · [sessions/](sessions/) · [README.md](README.md)
