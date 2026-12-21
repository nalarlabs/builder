# Product requirements: the web builder MVP

Phase 2, step 1. Written 2026-12-19. Status: **draft for Checkpoint 2.**

This document says what the MVP must do, for whom, how we will know it works, and what it leaves out. Every acceptance criterion has an ID and a test type so it can become a test in Phase 3.

**Inputs:** `CLAUDE.md` (Decisions log, all entries of 2026-12-19), `docs/strategy/roadmap.md`, `business-model.md`, `payments-partnership.md`, `gtm.md`, `docs/research/summary.md`, `personas.md`, `payments.md`, `shipping.md`, and the Phase 2 design specs `docs/design/editor-spec.md`, `localization.md`, `ui-system.md`, `store-themes.md`.

**Owned elsewhere (this PRD points to them, it does not repeat them):** editor behaviour (`editor-spec.md`), languages, formats and fonts (`localization.md`), component looks (`ui-system.md`), theme tokens and templates (`store-themes.md`), step-by-step screens (`docs/design/flows.md`).

---

## Bottom line

1. **What we build:** a design-led store for SEA sellers who already sell on marketplaces and chat, sold as "your own store next to the marketplace", not as a way to leave it. One product, two country packs: **Thailand** (Thai, THB, LINE, PromptPay) and **Indonesia** (Bahasa Indonesia, IDR, WhatsApp, QRIS, COD).
2. **The core promise:** a good-looking store, published in under 15 minutes, that turns chat and repeat buyers into orders that are **paid and confirmed by themselves** in the seller's own payment account.
3. **How buying works:** three ordering modes (Checkout + chat / Checkout only / Chat only). Buyers pay the seller directly by an order-linked QR that confirms itself, with card or virtual account where the gateway offers it, and bank transfer and COD as labelled fallbacks. COD is reconfirmed over LINE or WhatsApp. **We never hold buyer money.**
4. **How we earn:** a monthly plan priced by checkouts (Free 15, Starter 150, Pro 600, Growth 2,000). We never block a checkout, never auto-upgrade, and a late bill never takes the store offline.
5. **What we leave out:** courier booking, tax, marketplace sync, shopper accounts, adding sections on a phone, and anything that holds funds.
6. **The riskiest assumption** is demand: that sellers move enough orders to their own store to pay for it. The Phase 2 interviews (15 per country) test it before the Phase 3 build.

---

## 1. Problem

Small and medium sellers in Thailand and Indonesia depend on marketplaces for buyers, and marketplace fees keep rising. Estimates (`personas.md` section 1): on a ฿300 Thai order, mandatory fees are about 15% during the 2026–27 rollback and about 19–21% at the August 2026 peak; an Indonesian fashion seller on Shopee gives up about 21% before ads. A PromptPay or QRIS payment through a gateway costs about 0.7–1.65%.

The saving only exists for buyers the seller already has. Those buyers already message the seller on LINE or WhatsApp, and today that path is manual:

- **Orders are typed by hand** from chat into notes or spreadsheets (personas Ning, Bu Rina).
- **"Did this order get paid?"** means checking bank apps and slip photos, and fake slips are a known problem (`payments.md` 4.2; Page365 sells fake-slip detection).
- **COD orders come back.** Indonesian sellers report prank and non-serious COD buyers (vendor claim, `personas.md` 5b), and a failed COD costs about Rp5,000 each way.
- **A marketplace listing is not a brand.** Brand owners (Ploy, Sekar) want one link that looks like their brand.
- **Existing builders feel risky.** Owners fear breaking the store, technical words and buyer distrust (`personas.md` section 1, point 4).

No seller we found is leaving the marketplace. The job is to **add a channel they own next to it** (`summary.md` Decision 4).

## 2. Goals and non-goals

**Goals (MVP)**

| # | Goal | Why |
|---|---|---|
| G1 | An owner with no design or tech skill publishes a store that looks professional, in under 15 minutes | Fear of "too technical" and "looks cheap"; the editor must be finishable |
| G2 | Every order, from checkout or chat, lands in one order list with a clear paid / to confirm / shipped status | "Did this order get paid" is the real pain |
| G3 | QR payments confirm themselves, with no slip check | Removes the manual step and the fake-slip risk |
| G4 | COD is reconfirmed in chat before shipping | Cuts refused COD in Indonesia |
| G5 | The editor is hard to break: guardrails, autosave, undo, restore any version | "I'll break it" is the top fear |
| G6 | One product serves both countries through country packs, with no code fork | Beachhead is Thailand and Indonesia together |
| G7 | Plan billing that is fair and never hurts the seller's sales | Revenue model by checkouts; no cut of sales |
| G8 | Published stores load fast on a mid-range Android phone on 4G | Buyers arrive from chat links on phones |

**Non-goals (MVP):** being a marketplace or bringing traffic; holding or paying out buyer money; courier booking; tax; syncing stock or orders with marketplaces (that is product 2, omnichannel); a sales CRM (product 3). The data model keeps **products, orders and customers** as shared data so those products can plug in later.

## 3. Success metrics

The four weekly numbers from `docs/strategy/roadmap.md` section 2, plus the onboarding speed target.

| # | Metric | Definition | Target (base case) | Where measured |
|---|---|---|---|---|
| M1 | **Stores published** | Share of sign-ups (weekly cohort) that publish at least once | 40% of sign-ups publish | Product analytics: `signup_completed` → `store_published` |
| M2 | **Stores with a first checkout within 30 days** | Share of stores published in a week that record at least one counted checkout (section 7.9) within 30 days of first publish | 50% of published stores | Checkout counter |
| M3 | **Paying sellers** (and monthly plan revenue) | Sellers on Starter, Pro or Growth with a paid invoice for the month | 100 per country by Mar 2028 | Billing |
| M4 | **Monthly churn of paying sellers** | Paying sellers last month who are not paying this month (downgrade to Free or cancel) ÷ paying sellers last month | 4% or less a month | Billing |
| M5 | **Time to first published store** | Median minutes from `signup_completed` to first `store_published`, for owners who publish in the first session | Under 15 minutes (median); the 15 minutes is a kickoff target, not a researched figure | Product analytics; also timed in the Phase 2 prototype test |

**Guardrail metrics (watch, no target yet):** storefront first load on a mid-range Android on 4G (budget in `editor-spec.md` section 13 and `localization.md` A11); share of QR orders that confirm automatically; share of COD orders reconfirmed; checkout drop-off by step; support tickets per 100 stores.

**Beta gates** (`roadmap.md` section 1): 60% of beta stores take a checkout; 30 founders per country commit to pay.

## 4. Personas

All five are composites from desk research; none has been interviewed yet (`personas.md`). A, B, D and E are primary.

| | Persona | Country | Orders a month | Channel today | Pays by | Likely plan | Main job for us |
|---|---|---|---|---|---|---|---|
| A | **Ploy**, repeat-purchase brand owner (skincare, supplements, fashion basics) | TH | A few hundred | Shopee, TikTok Shop, LINE OA, Instagram | PromptPay | Pro | Repeat buyers order from her own branded store and pay by PromptPay from a LINE link |
| B | **Ning**, chat-first LINE seller (clothes, accessories) | TH | 30–150 | Marketplace + LINE chats, transfer + slip photo | Transfer, PromptPay | Starter | Orders stop being copy-paste; payment confirms itself |
| C | **Khun Pete**, growing operator above the fee-relief cap (secondary) | TH | Hundreds to thousands | Shopee, Lazada, TikTok Shop, maybe LnwShop or Shopify | Mixed | Growth | A channel with no per-order fee; staff accounts |
| D | **Sekar**, own-label brand owner (fashion, beauty) | ID | A few hundred (unverified) | TikTok Shop, Tokopedia, Shopee, Instagram | QRIS, VA | Pro | One link that looks like her brand; QRIS that confirms itself |
| E | **Bu Rina**, WhatsApp and COD seller (reseller or small maker) | ID | Tens to low hundreds (unverified) | Marketplace + WhatsApp groups | COD, transfer | Free → Starter | Catalog link, clean WhatsApp orders, COD reconfirmed before shipping |

**Shared fears** the product must answer: "I'll break it", "it's too technical" ("ribet"), "buyers won't trust a store they don't know", "another monthly bill".

**Devices:** unverified for every persona. We design phone-first for buyers and for owners' daily tasks, and laptop-first for building the store (`editor-spec.md` section 3).

## 5. MVP scope

### 5.1 In scope (must-have)

| Area | Scope | Spec |
|---|---|---|
| Account | Sign-up and sign-in by phone OTP (WhatsApp first, SMS fallback) or email; country pack picked from phone country and browser language | `tech-options.md` (Better Auth); `localization.md` 8.4 |
| Onboarding | A few questions → a ready-made store with template, palette, fonts, category sample content, store language(s) and the owner's first products | Section 6.2; `flows.md` |
| Editor | Sections and blocks, click to select, inspector Simple / More options, guardrails, autosave, undo, version history, preview, share preview, publish, template switch; phone editing is **edit only** | `editor-spec.md` |
| Templates | 5 starter themes; premium templates | `store-themes.md` |
| Catalog | Products with variants, prices, stock (simple count), weight, photos; manual add and CSV/Excel import | Section 6.4 |
| Ordering | Three ordering modes; cart; guest checkout; chat orders | Section 7 |
| Payments | Seller's own payment account: Omise, Stripe TH or Pay Solutions (TH); Midtrans or DOKU (ID). Order-linked QR (PromptPay / QRIS) with automatic confirmation; card and virtual account where the gateway offers them; bank transfer + slip; COD with chat reconfirmation | Section 7.4–7.7 |
| Delivery | Owner-set rates by zone, free above an amount, pick-up, optional COD fee | Section 8 |
| Orders | One order list with statuses; customer records; order notifications to the owner by LINE / WhatsApp and email | Section 9 |
| Domains | Free subdomain; custom domain with managed TLS on Starter and above | Section 6.7 |
| Plans and billing | Checkout counter, four tiers, overage, usage notices, our fee collection, late-payment states | Section 10 |
| Localization | Editor UI in th, id, en; one main store language plus at most one extra; THB and IDR; Thai Buddhist year by default; machine translation of owner text on every plan (fair use) | `localization.md` |
| Staff | Staff who can edit, by plan (Starter +1, Pro +3, Growth +10), one editor at a time | `editor-spec.md` 10.8, 17.6 |

### 5.2 Should-have (if time allows, else first after launch)

- Courier booking and labels through an aggregator (SHIPPOP in TH; Biteship in ID, KiriminAja as backup) (`shipping.md` 7).
- One-tap Shopee catalog import, once partner access is approved; then Lazada and TikTok Shop.
- Chat-style onboarding with three generated designs (test H10 against a template gallery).
- "Fee check": paste last month's marketplace statement, see the real take rate.
- Layers panel, hidden by default (test H12).
- AI "describe it" to add a section.
- TrueMoney and Indonesian e-wallets through the seller's gateway.

### 5.3 Out of scope (MVP)

| Item | Why / when |
|---|---|
| Holding buyer funds, payouts, platform sub-accounts | Model (a) at launch; sub-accounts at about 1,000 stores (Decisions log, Checkpoint 1b) |
| Tax calculation, "VAT included" lines, tax invoices | Founder decision: no tax features at MVP |
| Courier booking, live courier rates, tracking sync | Should-have after interviews; owner-set rates at launch |
| Shopper accounts, wishlists, reviews written by shoppers | Guest checkout only |
| Adding sections on a phone | Phone is edit only at launch (test H11) |
| Marketplace stock and order sync | Product 2 (omnichannel) |
| Blog, membership, multi-store, real-time co-editing, custom CSS, free positioning | `editor-spec.md` 1.3 |
| More than two store languages; Vietnamese, Malay, other packs | Architected for, not built |
| Discount engines beyond simple codes; gift cards; subscriptions for buyers | Later |
| Time-limited "Undo publish" | Founder decision: restore any version and publish again |
| Hero "Slides" layout | After MVP (`editor-spec.md` 18) |

---

## 6. User stories: building the store

**How to read the criteria.** Each criterion has an ID (`AC-<area>-<n>`) and a test type:
- **[unit]** pure logic, tested in isolation.
- **[int]** integration: our code with the database, a gateway sandbox or a webhook.
- **[e2e]** a browser test (Playwright) at 1440px and 390px unless stated.
- **[manual]** needs a person or a real device (for example a mid-range Android phone, a real LINE app). Keep these few.

Criteria already written in `editor-spec.md` section 16 and `localization.md` section 15.1 are part of this PRD by reference (IDs `ED-AC-1…9` and `L10N-A1…A15`).

### 6.1 Sign up

**US-ACC-1.** As a new owner, I want to sign up with my phone number, so I don't need a password.

| ID | Criterion | Test |
|---|---|---|
| AC-ACC-1 | A Thai number typed as `08x…`, `+66…` or `66…`, and an Indonesian number as `08…`, `+62…` or `62…`, all save as the same E.164 number | [unit] |
| AC-ACC-2 | The code is sent by WhatsApp first; if not delivered within 30 s, or the owner taps "Send by SMS", it is sent by SMS | [int] |
| AC-ACC-3 | A code is 6 digits, valid 5 minutes, and usable once; 5 wrong tries lock that number for 15 minutes | [unit] |
| AC-ACC-4 | Per-number and per-IP send limits apply (at most 3 sends per number per 10 minutes) | [int] |
| AC-ACC-5 | Email sign-in by magic link works as the alternative | [int] |
| AC-ACC-6 | The country pack (TH or ID) defaults from the phone's country code, and the editor language from the browser; both can be changed on the first screen | [e2e] |
| AC-ACC-7 | A signed-in session lasts 30 days on the same device, so owners rarely need a new code | [int] |

### 6.2 Onboarding: answers → ready-made store

**US-ONB-1.** As a new owner, I want to answer a few questions and get a store that already looks finished, so I start from something good, not a blank page.

| ID | Criterion | Test |
|---|---|---|
| AC-ONB-1 | Onboarding asks at most 6 questions: store name, what you sell (category), where you sell now, your LINE ID or WhatsApp number (skippable), store language(s), and a style choice. Every question except the store name has Skip | [e2e] |
| AC-ONB-2 | On finish, a store exists with: a template, palette and font pair matching the style choice; sample content for the category in the store language; header, hero, product grid, about, FAQ and footer on Home; a free subdomain reserved from the store name | [int] |
| AC-ONB-3 | The owner can add first products during onboarding (photo + name + price, up to 3) or skip; skipped stores show sample products tagged "Sample" | [e2e] |
| AC-ONB-4 | The owner lands in the editor with the store rendered and the 3 first-visit tips (`editor-spec.md` 11) | [e2e] |
| AC-ONB-5 | Time from sign-up to the store showing in the editor is under 3 minutes for a tester who skips nothing (timed in the prototype test) | [manual] |
| AC-ONB-6 | A setup checklist (logo, hero photo, 3 products, LINE/WhatsApp, payment, publish) shows on the dashboard and ticks itself | [e2e] |
| AC-ONB-7 | Store generation is deterministic for the same answers (same template, palette and sections), so it can be tested | [unit] |

### 6.3 Edit the store

**US-ED-1.** As an owner, I want to click on anything I see and change it, without breaking the design.
**US-ED-2.** As an owner on my phone, I want to fix a price, a photo or a sentence, then publish.

| ID | Criterion | Test |
|---|---|---|
| AC-ED-1 | All `editor-spec.md` section 16 criteria pass (ED-AC-1…9) | (as listed there) |
| AC-ED-2 | On a 390px screen the owner can edit text, photos, layout and colour choice, reorder, hide, preview, publish and undo; there is no "Add section" control | [e2e] 390px |
| AC-ED-3 | Changing the ordering mode (section 7.1) updates every buy button on the canvas without a reload | [e2e] |
| AC-ED-4 | A "Chat to order" section and the floating chat button stay hidden on the live site until a LINE ID or WhatsApp number is set; the floating button is off by default | [e2e] |

### 6.4 Add and edit products

**US-PRD-1.** As an owner, I want to add a product with photos, price and options, so buyers can order it.
**US-PRD-2.** As an owner with many products, I want to import them from a spreadsheet.

| ID | Criterion | Test |
|---|---|---|
| AC-PRD-1 | A product needs only a name and a price to save; photos, description, options, stock and weight are optional | [e2e] |
| AC-PRD-2 | Options (for example size, colour) create variants, each with its own price, stock and optional photo; at most 3 options and 100 variants | [unit] |
| AC-PRD-3 | Prices are stored as integers in the minor unit with the currency code (THB satang, IDR rupiah); display follows `localization.md` 6 | [unit] |
| AC-PRD-4 | Photos are resized once at upload into fixed sizes; an upload over 15 MB or in an unsupported format shows a plain error | [int] |
| AC-PRD-5 | Products without a weight use the store's default weight (500 g unless changed) for delivery rates | [unit] |
| AC-PRD-6 | CSV/Excel import: a downloadable template in the store language; a preview of the first rows; per-row errors in plain words; nothing is saved until the owner confirms; up to 1,000 rows | [e2e] |
| AC-PRD-7 | Stock, when tracked, drops when an order is confirmed (section 7.9) and rises when it is cancelled; a product at 0 shows "Sold out" and cannot be added to a cart | [int] |
| AC-PRD-8 | Product changes reach the live store without Publish, and the product screen says so ("Changes to products go live at once") | [e2e] |
| AC-PRD-9 | Product names and descriptions are translatable fields when the store has an extra language (`localization.md` 4) | [e2e] |

### 6.5 Preview on desktop and phone

| ID | Criterion | Test |
|---|---|---|
| AC-PRV-1 | Preview hides all editor chrome; the device switch shows desktop (1440) and phone (390) | [e2e] |
| AC-PRV-2 | Share preview makes a link that expires after 7 days, can be revoked, shows a "Preview – not live yet" banner and carries `noindex` | [int] |
| AC-PRV-3 | The share sheet offers Copy link, Send to LINE (TH) or WhatsApp (ID) and a QR code | [e2e] |
| AC-PRV-4 | Orders placed from Preview are tagged test orders and never count as checkouts | [int] |

### 6.6 Publish

| ID | Criterion | Test |
|---|---|---|
| AC-PUB-1 | The publish dialog lists changes in plain words grouped by page, a phone preview, and the checks in `editor-spec.md` 10.7 | [e2e] |
| AC-PUB-2 | Only "missing store contact" blocks, and only for the Chat to order section; all other checks warn | [e2e] |
| AC-PUB-3 | After Publish, the live site shows the new version within 10 s | [int] |
| AC-PUB-4 | Any earlier published version can be restored from Version history and published again; there is no time limit | [e2e] |
| AC-PUB-5 | The success screen shows the live link and share options (LINE / WhatsApp / copy / QR) | [e2e] |

### 6.7 Connect a domain

**US-DOM-1.** As a Starter (or higher) owner, I want my own domain, so my store looks like my brand.

| ID | Criterion | Test |
|---|---|---|
| AC-DOM-1 | Every store gets a free subdomain; on Free, the custom-domain screen shows a short plan comparison, not a blocking screen | [e2e] |
| AC-DOM-2 | The owner enters a domain; we show the exact DNS records (CNAME for `www`, A/ALIAS for the root) with copy buttons and step-by-step help for common registrars in the country | [e2e] |
| AC-DOM-3 | We check DNS automatically every few minutes for 72 hours and show plain states: "Waiting for your domain settings", "Almost ready (securing your site)", "Connected" | [int] |
| AC-DOM-4 | TLS is issued and renewed automatically; the subdomain keeps working and redirects to the custom domain once connected | [int] |
| AC-DOM-5 | If DNS is still wrong after 72 hours, the owner sees what is wrong in plain words ("Your domain points to another website") and a retry | [unit] |

### 6.8 Staff

| ID | Criterion | Test |
|---|---|---|
| AC-STF-1 | Staff invites are limited by plan (Free 0, Starter 1, Pro 3, Growth 10); an invite beyond the limit shows the plan comparison | [int] |
| AC-STF-2 | Only one person edits at a time; a second editor opens read-only with "Take over" (`editor-spec.md` 10.8) | [e2e] |

---

## 7. User stories: ordering, payments and checkout

### 7.1 Ordering modes

**US-ORD-1.** As an owner, I want to choose how buyers order: checkout, chat, or both.

| Mode | Buy buttons | Default |
|---|---|---|
| **Checkout + chat** | "Add to cart" / "Buy now" (primary); "Order via LINE" (TH) or "Pesan via WhatsApp" (ID) (secondary) | Default once any payment method is on |
| **Checkout only** | "Add to cart" / "Buy now" | – |
| **Chat only** | "Order via LINE / WhatsApp" | Default until any payment method is on |

| ID | Criterion | Test |
|---|---|---|
| AC-ORD-1 | A new store starts in Chat only; when the owner turns on the first payment method the store switches to Checkout + chat and tells the owner, unless the owner already chose a mode by hand | [int] |
| AC-ORD-2 | Checkout only and Checkout + chat cannot be chosen while no payment method is on; the option shows "Set up payments first" with a link | [e2e] |
| AC-ORD-3 | Chat buttons need a LINE ID or WhatsApp number; Chat only and Checkout + chat cannot be chosen without one | [e2e] |
| AC-ORD-4 | Every mode creates a real order in our system before the buyer leaves the store | [int] |

### 7.2 Cart and guest checkout

**US-CHK-1.** As a buyer on my phone, I want to order and pay in one short page without an account.

| ID | Criterion | Test |
|---|---|---|
| AC-CHK-1 | Checkout is one page with, in order: contact, delivery, delivery option, payment method, discount code (Pro+ stores with codes only), summary, one primary button (`editor-spec.md` 17.2) | [e2e] 390px |
| AC-CHK-2 | Required fields: name, phone, address (or pick-up). Email is optional unless the owner made it required | [e2e] |
| AC-CHK-3 | The address form is postcode first for TH and ID with a manual fallback (`localization.md` 8) | [e2e] |
| AC-CHK-4 | Only payment methods the owner switched on are shown, in the country-pack order (section 7.4) | [int] |
| AC-CHK-5 | Totals = items + delivery (section 8) + COD fee (if COD and the fee is on) − discount; no tax line | [unit] |
| AC-CHK-6 | Prices and stock are re-checked when the buyer places the order; a change shows a plain message and the new total before the buyer continues | [int] |
| AC-CHK-7 | The primary button reads "Place order" for COD and transfer, and "Pay ฿880" / "Bayar Rp88.000" for QR, VA and card | [e2e] |
| AC-CHK-8 | The checkout page meets the storefront speed budget on a mid-range Android on 4G | [manual] |

### 7.3 Chat orders

**US-CHAT-1.** As a buyer who prefers to talk to the shop, I want to send my order in LINE or WhatsApp in one tap.
**US-CHAT-2.** As an owner, I want chat orders to arrive complete and to send the buyer a payment link from the order list.

| ID | Criterion | Test |
|---|---|---|
| AC-CHAT-1 | "Order via LINE / WhatsApp" creates an order with status **Waiting for the shop**, then opens the chat app with a prefilled message in the store language: items, quantities, total, order number and order link | [e2e] |
| AC-CHAT-2 | WhatsApp links use `wa.me/<E.164 without +>?text=…`; LINE links open the shop's LINE account; Thai and Indonesian text is UTF-8 URL-encoded | [unit] |
| AC-CHAT-3 | The prefilled message works on iOS and Android in the real LINE and WhatsApp apps | [manual] |
| AC-CHAT-4 | The owner can edit the message template in the Chat to order section; placeholders for items, total and link are fixed and cannot be deleted | [e2e] |
| AC-CHAT-5 | From the order, the owner taps **Confirm** and picks how the buyer pays (QR link / transfer / COD); the buyer gets the order link with the right payment step, ready to paste or share into the chat | [e2e] |
| AC-CHAT-6 | The owner can create a manual order (record only) from the order list; it never counts as a checkout | [int] |

### 7.4 Payment methods by country

| Thailand (seller's Omise, Stripe TH or Pay Solutions) | Indonesia (seller's Midtrans or DOKU) |
|---|---|
| **PromptPay QR**, order-linked, confirmed automatically | **QRIS**, order-linked, confirmed automatically |
| Card, if the seller's gateway offers it | **Virtual account** (bank list from the gateway) |
| Bank transfer + slip upload, labelled "Confirmed by the shop" | Bank transfer + slip upload, labelled "Confirmed by the shop" |
| **COD**, reconfirmed over LINE | **COD**, reconfirmed over WhatsApp ("The shop will confirm by WhatsApp") |

We never handle card data (hosted or redirect flows only) and never hold buyer money.

### 7.5 Connect a payment account

**US-PAY-1.** As an owner, I want to connect my own payment account, so buyers' money goes straight to me.

| ID | Criterion | Test |
|---|---|---|
| AC-PAY-1 | Dashboard › Settings › Payments lists only the country pack's gateways: TH = Omise, Stripe TH, Pay Solutions; ID = Midtrans, DOKU | [int] |
| AC-PAY-2 | Each gateway connects by OAuth where the gateway offers it, otherwise by pasting API keys into a form with a live "Test connection" check; keys are stored encrypted and never shown again in full | [int] |
| AC-PAY-3 | After connecting, we register our webhook URL with the gateway (or show the owner exactly what to paste) and verify it with a test event before QR is switched on | [int] |
| AC-PAY-4 | An owner without a gateway account sees a short guide per gateway (what documents, how long) and can still switch on bank transfer and COD | [e2e] |
| AC-PAY-5 | Bank transfer needs a bank name, account name and account number (or PromptPay ID in TH) and is always labelled "Confirmed by the shop" to buyers | [e2e] |
| AC-PAY-6 | COD has an on/off switch, an optional COD fee (off by default), and an optional maximum order value | [e2e] |
| AC-PAY-7 | If a gateway disconnects (keys revoked, webhook failing for 1 hour), QR is hidden from checkout, the owner is told by LINE/WhatsApp and email, and the other methods keep working | [int] |
| AC-PAY-8 | Gateway credentials and webhook secrets never appear in logs, client code or exports | [int] |

### 7.6 Order-linked QR with automatic confirmation

**US-QR-1.** As a buyer, I want to scan or save a QR and see "Paid" without sending a slip.
**US-QR-2.** As an owner, I want QR orders marked paid by themselves.

| ID | Criterion | Test |
|---|---|---|
| AC-QR-1 | Each QR is created through the seller's gateway for **one order and the exact amount**, and is single-use | [int] sandbox |
| AC-QR-2 | The QR shows a 15-minute timer; an expired QR is never shown again and "Get a new QR" creates a new one for the same order | [e2e] |
| AC-QR-3 | The order status page offers **Save QR** (image download) and "Pay with another app" | [e2e] 390px |
| AC-QR-4 | When the gateway's webhook confirms payment, the order moves to **Paid** within 5 s and the buyer's open status page updates without a reload | [int] |
| AC-QR-5 | Webhooks are verified (signature or a fetch-back to the gateway), idempotent (a repeated event changes nothing) and matched by gateway reference, never by amount alone | [unit] + [int] |
| AC-QR-6 | If no webhook arrives, we poll the gateway for open QR orders every minute for 30 minutes, then every 10 minutes until the QR expires | [int] |
| AC-QR-7 | A payment that arrives after the order was cancelled or expired is flagged to the owner as "Paid after cancel – check and refund", never silently ignored | [int] |
| AC-QR-7b | Unpaid QR, VA and card orders expire 24 hours after creation; transfer orders with no slip expire after 72 hours; stock held by an expired order is released (proposal, from `flows.md`) | [unit] |
| AC-QR-8 | The editor preview shows a grey placeholder QR, never a scannable code | [e2e] |
| AC-QR-9 | A real PromptPay payment from a Thai bank app and a real QRIS payment from an Indonesian wallet confirm the order end to end | [manual] |

### 7.7 Bank transfer and COD

**US-TRF-1.** As a buyer who pays by transfer, I want to upload my slip and know the shop will check it.
**US-COD-1.** As a COD buyer, I want the shop to confirm my order in chat.
**US-COD-2.** As an owner, I want to reconfirm every COD order in chat before I ship, so fake orders don't cost me.

| ID | Criterion | Test |
|---|---|---|
| AC-TRF-1 | Transfer orders show the seller's account details with copy buttons, the exact amount and a slip upload; status becomes **Slip received – the shop will check it** | [e2e] |
| AC-TRF-2 | The owner sees the slip next to the order and taps **Mark as paid** or **Not received**; a transfer order without a slip after 24 hours moves to "Waiting for payment" with a reminder to the owner | [e2e] |
| AC-TRF-3 | A transfer order counts as a checkout only when the owner marks it paid | [unit] |
| AC-COD-1 | A COD order starts as **To confirm** and the buyer sees "The shop will confirm your order on LINE / WhatsApp" | [e2e] |
| AC-COD-2 | In the order list, **Reconfirm on LINE / WhatsApp** opens the chat with the buyer, prefilled with the order summary, total and a confirm link | [e2e] |
| AC-COD-3 | The buyer confirms by tapping the link (one tap, no login) **or** the owner taps **Buyer confirmed** after a chat reply; either moves the order to **Confirmed** and counts it as a checkout | [int] |
| AC-COD-3b | The buyer's confirm link is single-use and stops working once the order is confirmed or cancelled | [int] |
| AC-COD-4 | The owner can mark **Buyer didn't reply** (order cancelled after a reminder at 24 h; never counted) or **Fake order** (cancelled, phone number flagged for this store) | [e2e] |
| AC-COD-5 | A COD order marked **Returned** after shipping is credited back, capped at 20% of the month's COD checkouts | [unit] |
| AC-COD-6 | WhatsApp reconfirmation is sent by the owner from their own app at MVP (click-to-chat link), so no WhatsApp Business API is needed | [manual] |

### 7.8 Order status page

| ID | Criterion | Test |
|---|---|---|
| AC-OSP-1 | The status page (also the page chat links open) shows plain-word status, order number, summary, the owner's thank-you text and a chat button | [e2e] |
| AC-OSP-2 | Statuses shown to buyers: Waiting for the shop · Waiting for payment · Paid · Slip received · To confirm (COD) · Confirmed · Shipped · Cancelled | [unit] |
| AC-OSP-2b | Owner-only statuses Done, Returned and Expired show to buyers as Shipped, Shipped and Cancelled | [unit] |
| AC-OSP-3 | The status link is unguessable (random token) and shows no buyer address to anyone without the link | [int] |

### 7.9 What counts as a checkout

From `business-model.md` section 2 (approved). The counter is the basis of billing, so its rules are tested as a table.

| ID | Case | Counted? | When | Test |
|---|---|---|---|---|
| AC-CNT-1 | Paid by QR, VA or card | Yes | Gateway confirms | [unit] |
| AC-CNT-2 | Bank transfer | Yes | Owner marks paid | [unit] |
| AC-CNT-3 | COD | Yes | Reconfirmed in chat (not on delivery) | [unit] |
| AC-CNT-4 | Chat order later paid through our payment link | Yes | When paid / confirmed | [unit] |
| AC-CNT-5 | Cancelled within 7 days of confirmation | Credited back | On cancel | [unit] |
| AC-CNT-6 | COD returned | Credited back, capped at 20% of the month's COD checkouts | On "Returned" | [unit] |
| AC-CNT-7 | Unpaid and expired, abandoned cart, test order from preview, manual record-only order | Never | – | [unit] |
| AC-CNT-8 | Refund after payment | Still counted | – | [unit] |
| AC-CNT-9 | Each order counts at most once, in the calendar month (store time zone) it was confirmed; a credit in a later month reduces that later month | – | [unit] |
| AC-CNT-10 | The order list marks each order "Counted" or "Free record" | – | [e2e] |

---

## 8. User stories: delivery rates

**US-DLV-1.** As an owner, I want to set my own delivery prices once, so buyers see the right price and I stop typing shipping cost by hand.

| ID | Criterion | Test |
|---|---|---|
| AC-DLV-1 | Set-up asks for the shop's city first, then offers ready-made zones the owner can edit: TH = A Bangkok and vicinity (฿40), B Rest of Thailand (฿60), C Islands and remote (optional); ID = A Same city (Rp10.000), B Same island (Rp15.000), C Other islands (Rp30.000), D Remote (optional, owner sets price) | [e2e] |
| AC-DLV-2 | Each zone has a price for the first kg, an optional price per extra kg, and a delivery estimate written by the owner (shown as text, not a promise) | [unit] |
| AC-DLV-3 | The rate = first-kg price + ceil(total weight − 1 kg) × extra-kg price; total weight uses each product's weight or the store default | [unit] |
| AC-DLV-4 | "Free delivery above" (suggested ฿1,000 / Rp200.000, off by default) applies per store; when on, the checkout shows "Free delivery" once reached and "Add ฿120 more for free delivery" before | [unit] + [e2e] |
| AC-DLV-5 | Pick-up at the shop (with address and note) is an option; COD fee is a separate optional field | [e2e] |
| AC-DLV-6 | The buyer's zone comes from the postcode / province (TH) or city / province (ID) in the address; an address that matches no active zone shows "The shop doesn't deliver here yet – chat with the shop" with the chat button | [unit] + [e2e] |
| AC-DLV-7 | A store that has not set delivery yet cannot turn on checkout; Chat only works without delivery rates | [int] |

---

## 9. User stories: order management

**US-OM-1.** As an owner, I want one list of every order with a clear next step, so nothing is forgotten.

| ID | Criterion | Test |
|---|---|---|
| AC-OM-1 | One order list for all sources (checkout, chat, manual), filterable by status: Needs action (to confirm, slip to check, waiting for the shop) · Paid · Shipped · Done · Cancelled | [e2e] |
| AC-OM-2 | Each order shows source, payment method, payment status, delivery zone and price, buyer contact with a chat button, and "Counted" / "Free record" | [e2e] |
| AC-OM-3 | The owner can mark **Shipped** (optional tracking number and courier name as text), **Done**, **Cancelled** (with reason) and **Returned** (COD) | [e2e] |
| AC-OM-4 | Owner notification on every new order and every automatic payment confirmation: by LINE (TH) or WhatsApp (ID) and email; each can be turned off | [int] |
| AC-OM-5 | Every order is linked to a customer record (name, phone, addresses, order history); the same phone number in the same store links to the same customer | [int] |
| AC-OM-6 | Order and customer data live in shared tables designed for the later omnichannel and sales products (`docs/product/architecture.md`, Phase 3) | review |
| AC-OM-7 | The order list works on a 390px phone with one thumb; Confirm, Mark as paid, Reconfirm and Shipped are reachable in at most 2 taps from the list | [e2e] 390px |
| AC-OM-8 | Orders export to CSV | [int] |
| AC-OM-9 | Refunds happen in the seller's own gateway or bank app, never through us; the order has a **Mark as refunded** action with a note, and "Paid after cancel" orders link to the gateway's dashboard | [e2e] |
| AC-OM-10 | Pro and Growth owners can create discount codes (fixed amount or percent, optional minimum order, optional end date, on/off); the checkout field shows only when at least one code is on | [e2e] |

---

## 10. User stories: plans, usage, billing and late payment

### 10.1 Plans

| Plan | Checkouts a month | Thailand | Indonesia | Adds |
|---|---|---|---|---|
| **Free** | 15 | ฿0 | Rp0 | Subdomain, "made with" badge, QR and COD checkout, chat-order link |
| **Starter** | 150 | ฿390 | Rp149,000 | Custom domain, no badge, automatic payment matching, 1 staff |
| **Pro** | 600 | ฿890 | Rp349,000 | Premium templates included, 3 staff, discount codes |
| **Growth** | 2,000 | ฿1,890 | Rp749,000 | 10 staff, priority support |
| Above Growth | each | ฿0.90 | Rp300 | – |

Overage below Growth: ฿3 / Rp1,000 per checkout, with the month's bill capped at the next plan's price. Annual prepay: pay 10 months, get 12. Premium templates on Free and Starter: one-off ฿990 / Rp349,000. All prices are to be tested in the Phase 2 interviews.

**US-PLAN-1.** As an owner, I want to see how many checkouts I have used and what my bill will be, with no surprises.

| ID | Criterion | Test |
|---|---|---|
| AC-PLAN-1 | The dashboard home shows a usage bar ("112 of 150 checkouts this month") with the reset date and the bill so far | [e2e] |
| AC-PLAN-2 | Overage bill = plan price + max(0, checkouts − limit) × overage price, capped at the next plan's price; above Growth, ฿0.90 / Rp300 each with no cap | [unit] |
| AC-PLAN-3 | At 80% and 100% of the limit, the owner gets a LINE/WhatsApp message and a dismissible notice in the editor top bar ("You've used 120 of 150 checkouts this month. Extra ones cost ฿3 each, never more than ฿890") | [int] + [e2e] |
| AC-PLAN-4 | **No checkout is ever blocked** by plan limits or a late bill | [int] |
| AC-PLAN-5 | **No automatic upgrade**: after 2 months in a row over the limit, the owner sees a one-tap suggestion of the next plan; nothing changes without their tap | [int] |
| AC-PLAN-6 | Free plan over 15: the store keeps taking orders; checkouts 16+ do not use automatic payment matching (QR falls back to transfer + slip, labelled for the buyer) and the owner sees "Upgrade to keep payment matching" | [int] |
| AC-PLAN-7 | A monthly statement lists every counted checkout and every credit | [int] |
| AC-PLAN-8 | Upgrade applies at once with a pro-rated charge for the rest of the month; downgrade applies at the next billing date; the owner sees which features change before confirming | [unit] + [e2e] |
| AC-PLAN-9 | Plan-locked items show a small plan tag and open a short comparison; no pop-ups, countdowns or blocking screens | [e2e] |

### 10.2 How we collect our fee

**US-BILL-1.** As an owner, I want to pay my plan the way I pay everything else: PromptPay in Thailand, QRIS or auto-debit in Indonesia.

| ID | Criterion | Test |
|---|---|---|
| AC-BILL-1 | Thailand: on the billing date we send a PromptPay invoice by LINE (and email) with a one-tap pay page; card auto-pay (Stripe Billing or Omise) is an option in Billing settings | [int] |
| AC-BILL-2 | Indonesia: Xendit Recurring (card, e-wallet or direct debit) is the default once set up; if no method is set up or a charge fails, a QRIS invoice is sent by WhatsApp (and email) | [int] |
| AC-BILL-3 | Annual prepay (10 months for 12) is offered at upgrade and on every invoice | [e2e] |
| AC-BILL-4 | Our billing account is separate from all seller payment accounts; plan fees never mix with buyer money | review |
| AC-BILL-5 | Every invoice shows plan, overage, credits and total in THB or IDR; a receipt is sent after payment | [int] |

### 10.3 Late payment

From `business-model.md` 6c (approved). **The store always stays online and keeps taking orders.**

| Days after due date | Store | Editor and dashboard | Messages |
|---|---|---|---|
| 0 | Normal | Normal | Invoice by LINE/WhatsApp and email |
| 1–14 | Normal | Calm banner: "Your plan payment is due. Pay with PromptPay / QRIS →" | Reminders on day 3 and day 7 |
| 15–30 | Online, takes orders | **Editor read-only** (view, preview, share; no edit or publish). Orders and products still work. Paid features pause | Reminder on day 15 |
| 31+ | Moves to **Free plan limits** (badge back, custom domain paused, 15 checkouts with matching) | Editor works again under Free | Notice on day 31 |
| 90 | Same | Data kept; paying restores everything | – |

| ID | Criterion | Test |
|---|---|---|
| AC-LATE-1 | Each state starts on the right day in the store's time zone, given a due date (table-driven test for days 0, 1, 14, 15, 30, 31, 90) | [unit] |
| AC-LATE-2 | During days 15–30 the editor opens read-only with a banner and a pay button; paying unlocks it at once (within 1 minute of the payment webhook) | [e2e] |
| AC-LATE-3 | In every late state, the live store loads and checkout works | [e2e] |
| AC-LATE-4 | On day 31 the store moves to Free limits; paying later restores the previous plan and features (custom domain reconnects without new DNS work) | [int] |
| AC-LATE-5 | No message is sent outside 08:00–20:00 store time | [unit] |

---

## 11. Non-functional requirements

| ID | Requirement | Test |
|---|---|---|
| AC-NFR-1 | Storefront JS within the budget (about 75 KiB, ceiling 100 KiB) per page | [int] build check |
| AC-NFR-2 | Storefront first load on a mid-range Android on 4G within the target in `editor-spec.md` 13 | [manual] |
| AC-NFR-3 | Editor speed targets in `editor-spec.md` 13 | [int] |
| AC-NFR-4 | WCAG 2.1 AA for storefront pages and checkout; contrast guardrails in the editor | [int] axe + [manual] |
| AC-NFR-5 | Data in Singapore (Supabase Postgres); backups daily | review |
| AC-NFR-6 | All user-facing strings in th, id, en; CI fails on missing keys (`localization.md` A14) | [int] |
| AC-NFR-7 | Tenant isolation: one store's owner can never read another store's orders, customers or settings | [int] |
| AC-NFR-8 | Payment webhooks and billing events are logged with an audit trail (no secrets) | [int] |

## 12. Risks

| # | Risk | Likelihood / impact | Mitigation in the MVP |
|---|---|---|---|
| R1 | **Demand:** sellers don't move enough orders to their own store | High / fatal | 30 interviews before build; target brands and repeat sellers; Chat only mode makes the store useful even with no payment set-up; M2 tracks it from beta |
| R2 | **Willingness to pay** below our prices | Medium-high / high | Free tier; prices tested in interviews; plan priced by checkouts ties price to value |
| R3 | **Gateway sign-up drop-out:** individual sellers can't or won't open Omise / Stripe / Pay Solutions / Midtrans / DOKU accounts | High / high | Transfer and COD work with no gateway; per-gateway guides; sub-accounts at about 1,000 stores (Checkpoint 1b) |
| R4 | **Automatic confirmation fails** (webhooks missing, gateway down) | Medium / high | Polling fallback (AC-QR-6), alerts (AC-PAY-7), "paid after cancel" flag (AC-QR-7) |
| R5 | **COD abuse** and our credit cap feels unfair | Medium / medium | Chat reconfirmation, fake-order flag, 20% cap reviewed after beta |
| R6 | **Free plan "over 15" fallback** (no payment matching) confuses buyers or angers sellers | Medium / medium | Test the wording in beta; clear owner notice; never block the order |
| R7 | **WhatsApp / LINE dependency:** chat links and OTP depend on Meta and LINE terms and prices | Medium / medium | Click-to-chat links need no API; SMS fallback for OTP; email for notifications |
| R8 | **Regulators ease marketplace fees** (rollback extended, caps) | Medium / high | Position on owning repeat buyers, not only fees |
| R9 | **Path C build takes longer** or the storefront misses the JS budget | Medium / high | 3-day spike in Phase 2; Puck fallback on our schema |
| R10 | **Compliance:** Indonesian PSE registration, Thai legal opinion, consumer law for COD | Certain / medium | Legal work in `legal-setup.md`; country pack holds legal page templates; lawyer review of templates per country |
| R11 | **Late-payment rules let sellers stay unpaid** for 30 days with features | Medium / low | Modelled at 5% unpaid; review after beta |
| R12 | **Delivery prices wrong** for real sellers (suggested defaults are interpretation) | Medium / medium | Defaults always editable; asked in interviews (`shipping.md`) |

## 13. Open questions

1. **OTP channel in Thailand.** Tech research picked WhatsApp OTP first because Indonesian SMS is expensive, but Thai owners live in LINE and Thai SMS is cheap ($0.0305 a message, `summary.md` 6). Proposal: SMS first in Thailand, WhatsApp first in Indonesia. Needs a founder yes.
2. **Free plan beyond 15 checkouts.** `business-model.md` 3a says checkouts 16+ lose "payment matching". This PRD reads that as: QR falls back to transfer + slip for that store until next month (AC-PLAN-6). Confirm, or keep QR working and only nag.
3. **Paid features during days 15–30.** `business-model.md` 6c leaves open whether a custom domain falls back to our subdomain when TLS is ours. This PRD keeps the domain working until day 31 (simplest for the seller). Confirm.
4. **Card in Thailand** is shown only "if the seller's gateway offers it". Do we want card at launch at all, given its higher fee and chargeback risk for small sellers?
5. **Chat only and delivery.** A Chat only store may have no delivery rates; the prefilled message then says "Delivery: to be confirmed" (`flows.md` proposal). Confirm.
6. **Onboarding style:** chat-style questions with three generated designs (R12) vs a template gallery (H10). The PRD's onboarding works with either; the prototype test decides.

## 14. Traceability

| Decision (CLAUDE.md log, 2026-12-19) | Where in this PRD |
|---|---|
| Beachhead TH + ID with country packs | 5.1, 7.4, AC-PAY-1, AC-DLV-1 |
| Payments model (a), seller's own gateway; QR auto-confirm; transfer and COD fallbacks | 7.4–7.7 |
| Payment model by stage (sub-accounts at about 1,000 stores) | 5.3, R3 |
| Plan priced by checkouts; checkout definition | 7.9 |
| Tiers, overage, never block, never auto-upgrade, annual prepay | 10.1 |
| Fee collection and late payment | 10.2, 10.3 |
| MVP as chat-order store next to the marketplace; LINE / WhatsApp | Bottom line, 7.3 |
| Phase 2 spec answers: phone edit only, two languages, Thai BE year, AI translation, palettes, opt-in chat button, no undo-publish timer, three ordering modes, owner-set delivery, no tax, staff by plan | 5.1, 5.3, 6.3, 6.6, 6.8, 7.1, 8 |

## Area PRDs (draft, synthetic feedback)

Drafts from the synthetic user study, to confirm with real sellers: [onboarding](prd/onboarding.md) · [editor](prd/editor.md) · [templates](prd/templates.md) · [products](prd/products.md) · [phone editing](prd/phone-editing.md) · [language](prd/language.md) · [publishing](prd/publishing.md) · [checkout](prd/checkout.md) · [payments](prd/payments.md) · [delivery](prd/delivery.md) · [pricing](prd/pricing.md) · [trust](prd/trust.md). Summary and decisions: [BRIEF.md](../research/synthetic-study/BRIEF.md).
