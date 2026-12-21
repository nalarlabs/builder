# PRD: Trust on the buyer's store

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md): section 6.2 (sample content from onboarding, AC-ONB-2/3), 6.6 (publish checks), 7.2 (checkout), 7.4–7.7 (payment and status pages), 10.1 (plan page) and risk R10 (legal page templates). It adds no new payment method and changes no approved decision.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 3 and 15. Open question 1 is closed (buyer reviews later).

**V1**
- No sample reviews or sample promises on the live store. (7)
- "Paying to <shop name> (<account name>)" on QR, transfer and status pages. (4)
- No other shop's name anywhere. (AC-TRU-12)
- "View store" visibly opens the store. (9)
- "We never hold your money" on plan and payment screens. (8)
- Shop details + return promise on the store. (1–3 — Should)

**Later**
- Buyer-written reviews.
- Sold counts.
- Owner-typed marketplace rating.

## Problem

A buyer who has never heard of the shop has no reason to pay it. On a marketplace the platform supplies the proof (ratings, sold counts, buyer protection). On our store there is none of that: the sample reviews look fake, the shop's name, address and phone are missing, there is no return promise, and nothing links to where the seller already has a reputation. So cold buyers chat first or pick COD, and the "this order is paid" promise only works for repeat buyers.

Separately, "we never hold your money" is clear and liked, but sellers only find it in Settings > Payments, and buyers never see who receives their money.

## Evidence

- [TRU-1](../../research/synthetic-study/findings.md#trust) · painful · TH 6 / ID 6: as cold buyers, almost no persona would pay by QR or transfer. Missing: real reviews, business name, address, phone, return policy, sold counts, marketplace or LINE OA proof. The look itself was praised.
  > "Only two reviews with first names, no sales count, no return policy, no real address ... so it looks like a template shop." — [sekar](../../research/synthetic-study/sessions/sekar.md)
- Sekar's single most wanted fix: a return and refund promise next to the pay button, "what replaces Shopee buyer protection" ([sekar](../../research/synthetic-study/sessions/sekar.md), 1 persona but specific).
- Proof sellers use today: Shopee rating and link ([ploy](../../research/synthetic-study/sessions/ploy.md), [dewi](../../research/synthetic-study/sessions/dewi.md)), LINE OA name ([ning](../../research/synthetic-study/sessions/ning.md), [nat](../../research/synthetic-study/sessions/nat.md)), a phone number to call ([noi](../../research/synthetic-study/sessions/noi.md)), BPOM / "ori" ([nadia](../../research/synthetic-study/sessions/nadia.md)).
- [TRU-2](../../research/synthetic-study/findings.md#trust) · minor · TH 3 / ID 5: "we never hold your money" is only in Settings > Payments; not on the plan page or the store. Rina never found it. Nadia: buyers ask "ini rekening siapa kak?" when only a platform or gateway name shows at payment ([nadia](../../research/synthetic-study/sessions/nadia.md)).
- Trust bugs ([findings, Trust > Prototype bugs](../../research/synthetic-study/findings.md#trust)): sample reviews and promises ("real person replies", "reply within an hour") go live with no placeholder warning (fajar, jay, dewi, noi); "View store" seemed to do nothing (9 personas; opens a new tab the test rig did not follow, but a silent new tab on a phone looks the same). Related: another shop's name on the transfer page and footer (see [Payments bugs](../../research/synthetic-study/findings.md#payments-qr-bank-transfer-cod)).

## What to build

1. **Shop details, entered once.** In Settings > Store: business name, owner or account-holder name, phone, city (full address optional), and links to where the shop already sells or chats (Shopee, Lazada, Tokopedia, TikTok Shop, Instagram, Facebook, LINE OA). Onboarding pre-fills what it already asked (name, chat number, "where you sell").
2. **Shop details shown on the store.** The footer and About section read from these details automatically: name, city, phone or chat button, and "Also on" marketplace and social links with their icons. No editing in two places.
3. **Return and refund promise.** A setting with 3 plain presets in the store language (for example "Wrong or damaged item: 7-day return, refund by transfer"; "Exchange only"; "No returns on food") plus a custom line. Shown in the footer, on product pages, and in one line next to the pay button at checkout. Uses the legal page templates from the country pack (prd.md R10) for the full policy page.
4. **"You pay the shop directly" on payment screens.** QR, transfer and order status pages show "Paying to: <business name> (<account-holder name>)" before the buyer pays. Our product name never appears as the payee.
5. **Sold count from real orders.** Optional per store: "X sold" on a product once it has at least 10 counted orders (prd.md 7.9) in our system. Off by default; never editable by hand.
6. **Buyer words the seller adds.** Rename the reviews section to a testimonial block the owner fills: buyer first name, text, optional photo (for example a screenshot of a chat or marketplace review). Labelled honestly as "From our buyers" with no star rating we cannot back.
7. **Sample trust content is a hint, never live content.** Sample reviews, sample promises ("reply within an hour", "real person replies") and sample shop details show in the editor as grey hints marked "Sample". They are not shown on the live store until the owner types their own. Publish warns (does not block) when a trust section is still empty.
8. **"We never hold your money" where sellers decide.** One line, with a link to "How payments work", on the plan page and the onboarding and Settings payment steps.
9. **"View store" visibly opens the store.** On phones it opens in the same tab with a "Back to dashboard" bar; on desktop it opens a new tab and shows a short "Opened in a new tab" note.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-TRU-1 | Shop details (business name, account-holder name, phone, city, optional address, marketplace and social links) are saved once and appear in the footer and About section without further edits | [e2e] |
| AC-TRU-2 | Onboarding answers (shop name, chat number, where you sell) pre-fill the shop details | [int] |
| AC-TRU-3 | Marketplace and social links accept only http(s) URLs or a LINE ID; each shows its platform icon; an empty link is not shown | [unit] |
| AC-TRU-4 | When a return promise is set, it appears in the footer, on every product page and as one line next to the checkout pay button, in the store language, at 390px without scrolling past the button | [e2e] 390px |
| AC-TRU-5 | With no return promise set, nothing about returns appears on the store, and the publish dialog shows a warning (never a block) | [e2e] |
| AC-TRU-6 | QR, bank transfer and order status pages show "Paying to: <business name> (<account-holder name>)" above the QR or account number; our product name never appears as payee | [e2e] |
| AC-TRU-7 | "X sold" appears only if the owner turned it on and the product has 10 or more orders that count as checkouts (prd.md 7.9); test, preview and manual record-only orders are excluded | [int] |
| AC-TRU-8 | A new store shows no sample review, sample promise or sample shop detail on the live store or share preview; in the editor each sample shows a "Sample" tag | [e2e] |
| AC-TRU-9 | Publishing with a trust section (testimonials, promises) still empty shows a plain-words warning and publishes the rest | [e2e] |
| AC-TRU-10 | The plan page and the payment setup screens show the "We never hold your money" line with a link to "How payments work" | [e2e] |
| AC-TRU-11 | Tapping "View store" at 390px shows the store within 2 s in the same tab with a way back; at 1440px a new tab opens and the dashboard shows "Opened in a new tab" | [e2e] 390px + 1440px |
| AC-TRU-12 | No store ever shows another shop's name: a new store's footer, payment pages and transfer details are empty or show only its own details | [e2e] |

## What we're not doing

- **Reviews written by buyers** on our store, star ratings or a review system (prd.md 5.3 keeps these out of the MVP). Testimonials are entered by the owner.
- **Live marketplace ratings or sold counts** pulled from Shopee, TikTok Shop or others. Links only; any sync belongs to product 2 (omnichannel).
- **Buyer protection or escrow.** We never hold buyer money (Decisions log, payments model). The seller's own return promise is the substitute.
- **A "verified shop" badge**, tax ID or company checks (asked for by 1 persona).
- **Removing the "Built with" badge from Free** (weak signal, 2 personas noticed it; badge stays as in prd.md 10.1).
- BPOM or licence number fields as a special feature: a seller can write them in shop details or product text.

## Open questions

1. **Buyer-written reviews.** Sellers asked for "real" reviews, and an owner-entered testimonial may still look fake. Should a simple post-delivery review link (buyer rates the order, owner can hide but not edit) move from out-of-scope to soon after launch? Founder decision; it reverses an MVP scope line in prd.md 5.3.
2. **Owner-typed marketplace rating** ("4.9 on Shopee") next to the link: helpful (ploy) but unverifiable. Allow it, or links only?
3. **Sold-count threshold** of 10: too high for micro sellers, too low to mean anything? Test in the real interviews.
4. **Default return preset per country and category** (food has no returns; fashion expects exchange). Needs local legal review with the country-pack templates (R10).
5. **Does trust content change payment choice at all?** The evidence says cold buyers chat first or pick COD regardless. Check in the 15 + 15 real interviews whether these additions move a cold buyer to QR, or whether chat-first is simply the norm.

## Rough effort

**M** — mostly store settings, three storefront blocks and copy on existing pages; the sold count reuses the checkout counter; no new integrations or payment work.
