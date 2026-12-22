# PRD: Onboarding (first store that looks like mine)

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) section 6.1 (Sign up, AC-ACC-2) and section 6.2 (Onboarding, AC-ONB-1…7), and Flow A in [flows.md](../../design/flows.md). It does not replace them: where this file and prd.md differ, this file is the proposed change, pending founder review.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 1, 2, 3 and 14. Open questions 1, 2 and 3 are closed.

**V1**
- **Thai sign-in code by SMS first**; WhatsApp first in Indonesia; screen names the channel. (5)
- **Chat-style questions** for onboarding, then **3 suggested templates** that fit the seller type, with **"See all"** opening the template gallery (founder decision 2026-12-22; replaces "gallery only under Change template").
- Picking a template saves a draft. Nothing goes live until Publish.
- **No sample products, ever.** The grid shows empty "Add your product" cards until the seller adds one. Replaces items 1 and 4's sample removal.
- No fake reviews; neutral copy with no claims. (2)
- No photo of another product type; "Add your photo" placeholder. (3)
- Chat step: LINE / WhatsApp or "I don't take orders by chat"; never fill a sample contact. (6)
- Category list adds phone accessories / gadgets and home / kids clothing; up to 2 choices. (7)
- Previews use the seller's name. (8)
- Checklist ticks only real actions. (9)
- 390px: inputs and Next always visible; segments match questions. (10)

**Later**
- Marketplace import in onboarding.
- LINE Login.

## Problem

Sign-in and the six questions are fast, but the store that comes out the other end does not look like the seller's shop. It mixes their products with sample ones, shows photos and copy for another business, and invents reviews. Most sellers said they would not publish it until all of that is gone, and they don't want to do that cleanup. In Thailand the sign-in code says it comes by WhatsApp, an app many Thai sellers don't use.

## Evidence

All from 12 role-played personas (6 TH, 6 ID). See [findings.md, Onboarding](../../research/synthetic-study/findings.md#onboarding).

- **ONB-1 · painful · TH 6 / ID 4.** The first store looks like someone else's: sample products next to the seller's own, wrong photos (a mug for a USB cable), copy about family kitchens or artisans, fake reviews ("Fah", "Budi"). Rated 20–40% "like my shop". Only the two whose category matched the sample (sekar, nadia) were happy. Jay: "'homemade fresh every day' is a claim about my shop that isn't true" ([jay](../../research/synthetic-study/sessions/jay.md)); ning would wait "until it shows only my tops" ([ning](../../research/synthetic-study/sessions/ning.md)); dewi: "if not, I'd quit fast" ([dewi](../../research/synthetic-study/sessions/dewi.md)).
- **ONB-2 · painful · TH 6 / ID 0.** Thai code screen says "sent by WhatsApp". For noi (LINE only, low tech) no code would ever arrive ([noi](../../research/synthetic-study/sessions/noi.md)). Indonesians were fine.
- **ONB-3 · minor · TH 5.** Chat step fits only "type your LINE ID": no "my buyers don't chat with me" (jay, whose skipped ID was then filled with a sample one), unclear LINE OA vs personal ID (ning), low-tech sellers don't know their ID by heart (noi).
- **ONB-4 · minor · TH 2 / ID 2.** Category list misses phone accessories and gadgets (pete, dewi), allows one choice only (jay sells snacks and beauty), no home for daster (rina). The wrong category drives the wrong sample content.
- **Related: PUB-3 · minor · TH 5 / ID 6.** The publish dialog says "3 sample products" but does not name them or offer a fix.
- **Prototype bugs** (same section): at 390px the Q1 and Q4 inputs sit behind the sticky Next bar (ning's taps failed twice, she would give up); style previews show another shop ("Rin Skin", "Sekar Studio") for all 12; the setup checklist ticks payment, delivery and LINE before the seller did anything, and the counts disagree (2/6 vs 3/7).
- **What worked, keep it:** phone + code with no password (11 of 12); one question per screen; "you can keep selling on marketplaces, nothing gets connected" was reassuring.

## What to build

1. **No sample products once the seller adds one.** If the seller adds at least 1 product in onboarding, the store shows only their products. Sample products appear only when they add none, and then each is tagged "Sample" (as AC-ONB-3 already says).
2. **Neutral starter copy, no claims.** Category copy describes the shop in general terms ("New arrivals", "Ask us anything on LINE") and never claims how the goods are made, where they come from or who made them. No reviews or testimonials in the generated store; the reviews/testimonial section is off until the seller adds real ones.
3. **Images that fit or no image.** Sample images only where they match the chosen category; otherwise a plain, on-theme placeholder that says "Add your photo". Never a photo of another product type.
4. **"Remove all sample content" in one tap**, from the editor and from the publish dialog. The publish dialog lists each sample item by name with a link to it (closes the PUB-3 gap from onboarding's side).
5. **Thailand sign-in code by SMS first.** Code screen copy names the channel actually used ("We sent a code by SMS"). WhatsApp stays first in Indonesia. This is prd.md open question 1; see Open questions.
6. **Chat step that fits more sellers.** Options: "LINE" (TH) / "WhatsApp" (ID), plus "I don't take orders by chat". A short hint with a picture: "The LINE ID your customers add, the one that starts with @". Skipped or "no chat" stays empty: never fill a sample contact, and chat buttons stay hidden (as AC-ED-4).
7. **Better category question.** Add "Phone accessories and gadgets" and "Clothing for home and kids" (covers daster) with local names; allow up to 2 choices; "Other" with a short text box that falls back to neutral content.
8. **Style previews use the seller's answers.** Each style thumbnail shows the seller's store name, category sample (or their products) and no placeholder phone number.
9. **Checklist ticks only on real actions.** Payment, delivery and LINE/WhatsApp stay unticked until the seller sets them. "Add 3 products" shows progress (1 of 3). Editor and dashboard show the same count from the same list.
10. **Phone layout fix.** At 390px, the focused input scrolls above the sticky Next bar and the keyboard; Next is always visible. The progress bar has as many segments as questions.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| ONB-AC-1 | A seller who adds ≥1 product in onboarding lands in a store with 0 sample products on any page | [e2e] |
| ONB-AC-2 | A seller who adds 0 products sees sample products, each tagged "Sample" in the editor and on preview | [e2e] |
| ONB-AC-3 | For every category × language, the generated store contains no review/testimonial blocks and none of a banned-claims list (e.g. homemade, family kitchen, handmade, artisan, original/BPOM claims) | [unit] |
| ONB-AC-4 | No sample image is shown for a category it was not tagged for; unmatched slots show the "Add your photo" placeholder | [unit] |
| ONB-AC-5 | "Remove all sample content" removes every item tagged sample in one action, and is undoable | [e2e] |
| ONB-AC-6 | The publish dialog lists each remaining sample item by name, each linking to it in the editor | [e2e] |
| ONB-AC-7 | With a TH country pack the first code is sent by SMS and the screen says SMS; with ID it is WhatsApp and says WhatsApp; "Send another way" works in both (replaces AC-ACC-2 if approved) | [int] |
| ONB-AC-8 | Choosing "I don't take orders by chat" or Skip leaves the contact empty; no LINE/WhatsApp button appears on the live site | [e2e] |
| ONB-AC-9 | Category question offers phone accessories/gadgets and home/kids clothing, accepts up to 2 choices and "Other" | [e2e] |
| ONB-AC-10 | Style previews show the store name typed in Q1 and no other shop's name or phone number | [e2e] |
| ONB-AC-11 | A new store's checklist shows 0 items ticked except those the seller completed in onboarding; editor and dashboard show the same count | [e2e] |
| ONB-AC-12 | At 390px with the keyboard open, every onboarding input and the Next button are fully visible and tappable | [e2e] 390px + [manual] mid-range Android |
| ONB-AC-13 | A low-tech tester rates the first store "looks like my shop" at least 7/10 when they added products (prototype test with real sellers) | [manual] |

AC-ONB-1, -2, -4, -5, -7 in prd.md stay as written. AC-ONB-3 and AC-ONB-6 are tightened by ONB-AC-1/2 and ONB-AC-11.

## What we're not doing

- **No import from Shopee, Lazada or TikTok Shop** in onboarding (jay, pete, dewi asked). Omnichannel is product 2.
- **No AI-written store copy from a description.** Neutral copy fixes the false claims without new risk.
- **No Instagram DM as the chat hand-off.** One persona (nat); the decision is LINE (TH) / WhatsApp (ID).
- **No LINE Login or codes by LINE** at launch. SMS covers the LINE-only seller.
- **No change to the 6-question limit** or to sign-in by phone code; both worked.
- **Own photo upload** is covered by the Products PRD (PRD-2), not here.

## Open questions

1. **Founder decision: SMS first in Thailand?** Already prd.md open question 1; the synthetic study adds 6 of 6 Thai personas against WhatsApp, one of whom (noi) would be fully blocked. Cost: Thai SMS at about $0.0305 a message (`summary.md` 6). No Decisions log entry is contradicted (the log sets LINE for chat hand-off, not the code channel).
2. **Closed 2026-12-22: both. Chat-style questions first, then 3 suggested templates and "See all".** Was: **chat-style onboarding vs template gallery (H10, prd.md open question 6).** These findings don't settle it, but they show that whichever wins, the result must use the seller's own name, products and category.
3. Should sample products be shown at all when the seller adds none, or should the grid show empty "Add your product" cards? Test both with real sellers.
4. Which extra categories matter most per country? Check the 15 + 15 interviews before adding more than the two above.
5. Should "no chat orders" also switch the ordering mode to Checkout only automatically, or just leave it for the seller?

## Rough effort

**M.** Most items are small UI and copy fixes, but neutral copy and matched images per category × 2 languages, plus SMS-first sign-in per country, add content and integration work across a few days each.
