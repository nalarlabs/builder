# Backlog: Prototype V1

2026-12-21. From [SYNTHESIS.md](../research/synthetic-study/SYNTHESIS.md) and the founder decisions in `CLAUDE.md`. Effort is for the front-end prototype.

| ID | Area | What (one line) | MVP | Status | Effort |
|---|---|---|---|---|---|
| PAY-01 | Payments | "Get paid directly" setup first: PromptPay number or bank (TH), QRIS upload (ID) | Must | Ready | M |
| PAY-02 | Payments | Per-order PromptPay QR from the seller's number (TH); QRIS + exact amount + copy (ID) | Must | Ready | M |
| PAY-03 | Payments | Unique amount per transfer order | Must | Ready | S |
| PAY-04 | Payments | Buyer uploads slip; seller confirms with amount shown + confirm step | Must | Ready | M |
| PAY-05 | Payments | Gateway optional, plain words: where money goes, speed, fees, documents | Must | Ready | S |
| PAY-06 | Payments | New store: no payment set, no other shop's name anywhere | Must | Ready | S |
| PAY-07 | Payments | COD: 3-step block, reminder opens owner chat, who confirmed and when | Must | Ready | S |
| PAY-08 | Payments | COD counts only after buyer reconfirms (bug) | Must | Ready | S |
| PAY-09 | Payments | Disconnect gateway asks first; Place order says why disabled | Must | Ready | S |
| PAY-11 | Payments | Demo "Get paid automatically" sign-up (fake partner sub-account, one form) | Must | Ready | M |
| PRC-07 | Pricing | Free plan shows "No monthly fee + 1% on auto-confirmed payments"; paid plans 0%; example | Must | Ready | S |
| PAY-10 | Payments | "Slips to check (n)" list; same slip twice warning | Should | Ready | S |
| TRU-01 | Trust | "Paying to <shop> (<account name>)" on QR, transfer, status pages | Must | Ready | S |
| TRU-02 | Trust | No sample reviews or promises on the live store | Must | Ready | S |
| TRU-03 | Trust | "We never hold your money" on plan and payment screens | Must | Ready | S |
| TRU-04 | Trust | "View store" visibly opens the store | Must | Ready | S |
| TRU-05 | Trust | Shop details + return promise shown on the store | Should | Ready | M |
| ONB-01 | Onboarding | Thai sign-in code by SMS first; screen names the channel | Must | Ready | S |
| ONB-02 | Onboarding | Chat-style questions; template gallery only under "Change template" | Must | Ready | S |
| ONB-03 | Onboarding | No sample products: empty "Add your product" cards | Must | Ready | M |
| ONB-04 | Onboarding | Neutral copy, no claims; no photo of another product type | Must | Ready | M |
| ONB-05 | Onboarding | Chat step: "I don't take orders by chat"; never fill a sample contact | Must | Ready | S |
| ONB-06 | Onboarding | Category list: gadgets, home/kids clothing; up to 2 | Must | Ready | S |
| ONB-07 | Onboarding | Checklist ticks only real actions; same count everywhere | Must | Ready | S |
| ONB-08 | Onboarding | 390px: inputs and Next always visible; segment count fixed | Must | Ready | S |
| ONB-09 | Onboarding | "Next to your marketplace, not instead" line in onboarding | Should | Waiting on decision (D8) | S |
| PRD-01 | Products | Show / Hide switch; save as hidden; Delete offers Hide | Must | Ready | S |
| PRD-02 | Products | Up to 9 photos from phone or computer; reorder | Must | Ready | M |
| PRD-03 | Products | "Hide when sold out" option, off by default | Must | Ready | S |
| PRD-04 | Products | Owner products get a placeholder, never a stock photo | Must | Ready | S |
| PRD-05 | Products | Stock switch: no silent 0; whole row toggles; no duplicates on save | Must | Ready | S |
| PRD-06 | Products | "From ฿" price; option "Add" button; category shortcuts | Should | Ready | S |
| EDT-01 | Editor | Phone: tap selects item; second tap edits; typing replaces | Must | Ready | M |
| EDT-02 | Editor | Phone sheet opens small; never covers the edited item | Must | Ready | M |
| EDT-03 | Editor | Save state next to Publish; count explained | Must | Ready | S |
| EDT-04 | Editor | Named swatches + hint; FAQ duplicate warning; "Store header" label | Should | Ready | S |
| PHN-01 | Phone | "Add new sections on a computer" line + first-time tip | Must | Ready | S |
| PHN-02 | Phone | Templates ship hidden optional sections; phone can switch them on | Must | Waiting on decision (D5) | M |
| PHN-03 | Phone | Add, edit, delete items inside a section on the phone | Must | Ready | M |
| PHN-04 | Phone | Price tap points to Products | Must | Ready | S |
| PHN-05 | Phone | Preview bar never covers content; labels; editor reopens clean; 44px rows | Must | Ready | S |
| TPL-01 | Templates | Try shows real colours + "Keep my colours"; Try = Apply | Must | Ready | M |
| TPL-02 | Templates | Try never changes draft or Publish count | Must | Ready | S |
| TPL-03 | Templates | Sample text makes no promises | Must | Ready | S |
| TPL-04 | Templates | Cards show seller's name; phone try full screen; changed sections named | Must | Ready | M |
| PUB-01 | Publishing | Versions on phone, 2 taps from Publish sheet and ⋯ menu | Must | Ready | M |
| PUB-02 | Publishing | One-step "Restore and publish" with preview + confirm | Must | Ready | M |
| PUB-03 | Publishing | "Back to last version" on the phone Publish sheet | Must | Ready | S |
| PUB-04 | Publishing | Version cards: when, who, what changed, thumbnail (last 10) | Must | Ready | M |
| PUB-05 | Publishing | Undo after publish re-enables Publish; one live/draft state | Must | Ready | S |
| PUB-06 | Publishing | Sample warning names items; past-tense times; Publish pinned; sheets close | Must | Ready | S |
| PUB-07 | Publishing | Copy store link + "Link copied" | Should | Ready | S |
| CHK-01 | Checkout | Chat order: option, quantity, name, phone, address, delivery fee in message and order | Must | Ready | M |
| CHK-02 | Checkout | "Who is this for?" step before chat (on by default, owner switch) | Must | Waiting on decision (D1) | S |
| CHK-03 | Checkout | Chat only: no cart, no Buy now, no pay lines | Must | Ready | S |
| CHK-04 | Checkout | Cart empties after chat order; variant price used; one thank-you | Must | Ready | S |
| CHK-05 | Checkout | Province list, postcode fill, error next to field | Must | Ready | S |
| CHK-06 | Checkout | Phone checkout to 4 boxes | Should | Ready | S |
| DLV-01 | Delivery | Flat price per parcel default; per kg behind a link | Must | Ready | M |
| DLV-02 | Delivery | Free above an amount, suggested from store prices | Must | Ready | S |
| DLV-03 | Delivery | Store free-shipping text reads the saved rule only | Must | Ready | S |
| DLV-04 | Delivery | Money fields with ฿ / Rp and separators; no pre-picked city; Save visible | Must | Ready | S |
| PRC-01 | Pricing | Unit word "orders" everywhere; counted when confirmed | Must | Ready | S |
| PRC-02 | Pricing | "What counts" box; Free never charged; one over-limit rule + example | Must | Ready | S |
| PRC-03 | Pricing | No counter pop-ups; one counter line on Orders | Must | Ready | S |
| PRC-04 | Pricing | Plan names with local subtitle; staff and templates as plain lines | Must | Ready | S |
| PRC-05 | Pricing | "Which plan fits me?" helper | Should | Ready | S |
| PRC-06 | Pricing | Upgrade confirm shows today's amount | Should | Ready | S |
| LNG-01 | Language | No leftover English in th / id; untranslated-string check | Must | Ready | M |
| LNG-02 | Language | Glossary file (~40 words) ready for native read | Must | Ready | S |
| LNG-03 | Language | Two named language settings; store language 2 taps from editor | Should | Ready | S |
| LNG-04 | Language | Screen-language list follows pack; one number format | Must | Ready | S |
| INT-01 | Interview mode | "Start an interview" works with V1; demo data fits new flows | Must | Ready | S |
| LTR-01 | Later | Marketplace import | Later | — | L |
| LTR-02 | Later | Buyer-written reviews | Later | — | M |
| LTR-03 | Later | Courier integration; named options; city / district zones | Later | — | L |
| LTR-04 | Later | Slip-check service | Later | — | M |
| LTR-05 | Later | Real partner sub-accounts + 1% platform fee (after partner answers) | Later | — | L |
| LTR-06 | Later | Staff roles; sold counts; electronics template | Later | — | M |
| LTR-07 | Later | Add new sections and custom colours on phone | Later | — | M |
