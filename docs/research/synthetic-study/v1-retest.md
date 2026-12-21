# V1 re-test: before vs after

**Synthetic feedback — confirm with real sellers.** 4 role-played personas (Sonnet, low effort), phone 390px, Prototype V1 local build, 2026-12-21. Changed flows only. Full notes: [ning + rina](v1-retest-notes-ning-rina.md), [jay + dewi](v1-retest-notes-jay-dewi.md).

| Persona | Who |
|---|---|
| ning | TH, LINE clothing seller, phone only, low tech |
| rina | ID, WhatsApp + COD reseller, phone only, low tech |
| jay | TH skeptic, TikTok Live |
| dewi | ID skeptic, micro Shopee seller |

## Before → after, one line per finding

| Flow | Finding | Before | After |
|---|---|---|---|
| Onboarding | ONB-1 first store looks like someone else's | 10 of 12 said "not mine" | 4 of 4 see own name and products; ning "about 70% mine"; photos still stock |
| Onboarding | ONB-2 sign-in code by WhatsApp in TH | LINE-only seller blocked | SMS code in TH; WhatsApp in ID; no one blocked |
| Onboarding | ONB-3 no "I don't take chat orders" | skeptic stuck | option works (jay) |
| Phone edit | EDT-1 / PHN-1 can't edit text in place | ning, rina gave up | 4 of 4 changed the heading; ning needed one hint (second tap) |
| Phone edit | PHN-2 can't add Questions on phone | gave up | 4 of 4 switched on Questions from "Ready to switch on" |
| Publish | PUB-1 no phone seller found version history | 0 of 7 | 4 of 4 restored a version; 2 needed the More menu |
| Publish | PUB-2 two-step restore | confusing | one step with preview + confirm |
| Get paid | PAY-1 needs a payment-company account | 8 of 12 would stop | 4 of 4 set up "Get paid directly" in one screen |
| Get paid | PAY-11 Free 1% auto-confirm | not shown | understood by 4 of 4; 0 of 4 would use it (ID card form, 1% on top) |
| Chat order | CHK-1 chat order missing address, phone, fee | 4 of 4 incomplete | 4 of 4 complete (item, qty, fee, name, phone, address) |
| Plan | PRC-1 "checkout" not understood | 12 of 12 | 4 of 4 explain "orders" back correctly |
| Plan | PRC-2 would pay | skeptics no | still 0 of 4 would pay; all stay Free |

## Bugs found, status

| Bug | Status |
|---|---|
| No "Back to last version" after publishing | Fixed: on the success screen and in the More menu |
| Editor showed chat buttons after "no chat orders" | Fixed |
| Cart says the shop confirms delivery while the message has the fee | Fixed |
| Payee name repeated ("X (X)") | Fixed |
| Publish check lists Questions twice | Fixed: one line per section |
| TH shop-name example was a skincare brand | Fixed: neutral example |
| Interview demo kit pre-fills payment, so the checklist shows done | Open: by design for buyer steps; interviewer should say so |
| "More" / "Lainnya" is a vague place for versions | Open: test in interviews |
| Duplicate FAQ item adds a blank copy | Open, minor |
| Sections tab press can close the list | Open, minor |
| No size option on a new product by default | Open, minor |

## What still blocks paying

- 0 of 4 would pay. Skeptics stay on Free by design; ning and rina also stay on Free.
- Automatic confirm: the ID card field puts off all 4.
- Dewi: Rp15.000 delivery loses to marketplace free delivery.
