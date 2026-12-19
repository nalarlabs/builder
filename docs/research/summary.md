# Phase 1 synthesis and Checkpoint 1 decisions

Phase 1, section 7 (`summary.md`). Written 2026-12-19 for the founders. This is the Checkpoint 1 document: nothing in Phase 2 starts until the decisions in section 8 are approved.

**Inputs (finished documents only):** `market.md` (2026-12-16, fact-checked 2026-12-19), `payments.md` (2026-12-16), `competitors.md` (2026-12-15/16), `editor-ux.md` (2026-12-16), `personas.md` (2026-12-19), `tech-options.md` (2026-12-16, fact-checked). The research notes were not re-read. Three web searches and three page reads were added in this step to close two gaps that affect the MVP scope (Shopee catalog import, LINE channel stability). They are marked **[new]** in Sources.

**How to read this document**
- [S#] points to the Sources section. Each source keeps the URL and date from the document that cited it; the origin document is named after each entry.
- **Fact** = a source says it. **Estimate** = arithmetic by a researcher, with assumptions in the origin document. **Interpretation** = our reading. **unverified** = no primary or reputable source was opened.
- Weights, scores, thresholds and scope lists are our proposals, not market data.

---

## Executive summary (Bottom line)

1. **The thesis is half right.** Marketplace fees rose steeply in all six countries: for a small fashion seller on Shopee, roughly 1.4x (Philippines) to 5x (Vietnam, core fees) since 2023–2024 (Estimates) [S1][S2]. But no country shows small sellers moving to their own websites. They reprice, lobby, quit, or move to TikTok Shop and chat. Indonesia's own-website share is 1.77%, down from 2.09% [S3][S4].
2. **The thesis that survives:** sellers want a cheap channel they own *next to* the marketplace, to serve buyers who already message them and buy again. The product is a good-looking, hard-to-break store that also works as a chat-order link with local QR payment. Sell it as "your own store next to Shopee", not "leave Shopee". The market, competitor and persona research all reach this independently [S42].
3. **Beachhead: Thailand, by a narrow margin and on conditions.** It scores 3.53 of 5, ahead of Indonesia (3.43) and Malaysia (3.40), and the top four sit within 0.20 of each other. Thailand has the best-documented fee pain [S5], the strongest own-channel signal [S6], prepaid habits (COD 7.92%) [S6] and a timing hook: the fee rollback ends 31 May 2027 [S7]. If the founders are based in Indonesia or Malaysia, that country becomes primary.
4. **The gap competitors leave:** nobody sells a guardrailed, design-led store editor at the entry tier, nobody shows store design editing on a phone, and nobody ties a dynamic national QR to the order with automatic confirmation inside the store checkout (Interpretation; the editors were not tested hands-on).
5. **Payments: bring-your-own gateway (model a) plus COD and order-linked QR with auto-confirm.** Collecting money ourselves (model c) is high licence risk in all six countries. In Thailand, individuals can be approved by Pay Solutions (with channel limits) and Stripe TH, and conditionally by Omise [S31][S32].
6. **Tech: path C (hybrid), scored 89 vs Puck 81.** We own the schema and renderer and assemble the editor from MIT parts. A 3-day spike in Phase 2 settles C vs Puck. Under 1,000 stores, hosting costs under US$1,000/month on any option (Estimate) [S52].
7. **Biggest risks:** demand (no proof that small sellers will move orders off-marketplace), willingness to pay (free anchors everywhere, including LINE's own MyShop), and regulators easing the very pain we sell against. **No seller has been interviewed yet.** Run the 15 Thai interviews (`market.md` section 7) before Phase 3 build.

---

## 1. Top 10 insights

| # | Insight | Key evidence | Confidence | Source doc |
|---|---|---|---|---|
| 1 | Fees rose steeply everywhere, mostly through new per-order fees and "optional" programmes, not headline commission | Thai regulator counts 10 Shopee rises since 2022 [S5]; take rate up ~1.4x to ~5x (Estimates) [S1][S2] | High | market |
| 2 | Sellers respond by repricing, lobbying, consolidating or moving to TikTok Shop and chat, not by building websites | No measured own-website migration in any country; ID own-website share 1.77% and falling [S3][S4]; top three platforms hold 98.8% of SEA platform e-commerce [S11] | High | market |
| 3 | Own-channel demand sits with brands and repeat-purchase sellers. An own store only works with traffic the seller already has | In a Vietnamese test, about half of buyers reached off-platform still bought on the marketplace [S12]; Meta ads cost about US$4–45 per first order (Estimate, vendor data) [S24] | Medium | market, personas |
| 4 | Regulators are capping the pain for the smallest sellers, which weakens urgency for micro-sellers | ID: at least 50% off service fees for verified micro and small sellers from 25 Oct 2026 [S14]; TH rollback 1 Dec 2026 – 31 May 2027 for ~1.2M small sellers [S7] | High | market |
| 5 | The real payment pain is "did this exact order get paid", not "can I receive money" | Small sellers rely on COD and transfer-plus-screenshot (ID businesses: COD 74.79%, unit unverified) [S25]; banks warn about forged slips in all six countries, e.g. Krungsri [S29] | Medium (no seller survey) | payments |
| 6 | Free is the price anchor, and "free" often hides a 3–5% take | Desty, Jubelio, Webcake, LINE MyShop are free; Mayar takes 3% [S41]; LINE MyShop charges 3.21% on payments [S18]. Paid entry is about US$7–60/month; the Thai tool band is ฿390–890 (US$12–27) [S16][S17] | Medium | competitors, market |
| 7 | No competitor sells a hard-to-break, design-led editor at the entry tier, and none shows phone design editing | Local tools are ad funnels, link pages, POS suites or theme-plus-form builders; Wix users complain the AI editor changed layouts unasked [S40] | Medium (editors not tested) | competitors |
| 8 | Owners break stores in three places: mobile layout, layout concepts, and recovering from a mistake. Every assessed competitor fails at least one | Wix help pages on broken mobile layouts [S48]; Shopify Canvas clears undo after AI edits [S46]; Shopify's 2026 phone editor is the best model to copy [S45] | Medium (desk research) | editor-ux |
| 9 | Store builders for micro-sellers have a poor survival record in SEA | Lummo liquidated in Sep 2023 after raising about US$147M [S19]; TokoTalk closed, SIRCLO pivoted to enterprise, Shopmatic dormant | Medium | market, competitors |
| 10 | The technical bet is low-risk if two choices are made early: pre-generate images at upload and keep the storefront portable | On-the-fly image transforms are the biggest cost trap at 10,000 stores; Vercel's top Flat Rate tier (150M CDN requests) is reached at about 2,000 stores under our traffic assumption (Estimate) [S52][S53] | Medium | tech-options |

---

## 2. Beachhead recommendation

**Primary: Thailand**, under two conditions: (1) the founders are not based in Indonesia or Malaysia, and (2) the 15 Thai seller interviews do not hit the "kill" thresholds in `market.md` 7d.

| Country | Score (base weights) | Rank | For | Against |
|---|---|---|---|---|
| **Thailand** | **3.53** | **1** | Best-documented pain (10 Shopee rises since 2022; 96% of 500+ operators name fees their top problem) [S5][S8]. Own website or app carried 23.6% of operators' online sales in 2023 (all firm sizes, so a ceiling) [S6]. COD only 7.92% [S6]. US$33B, +22% [S9]. LINE at 56M monthly users [S10]. Rollback ends 31 May 2027 [S7] | Thai UI and typography mandatory (EF rank #107) [S21]. LINE MyShop is free and expanding [S18][S58]. Lead over Indonesia is only 0.10 |
| Indonesia | 3.43 | 2 (1st if size dominates) | Largest market (US$85B in 2026) [S13]; 95.33% of e-commerce businesses sell via messaging [S3]; individual-friendly gateways (DOKU Personal, Midtrans) [S33] | Lowest price anchors (Berdu Rp75k, about US$4) [market]; 50% fee discount reduces urgency [S14]; PSE registration risk (law-firm source) [S20] |
| Malaysia | 3.40 | 3 (1st if ease of entry dominates) | English-friendly, paying order-form culture, higher willingness to pay | Small; e-commerce size unverified; most gateways need SSM registration |
| Vietnam | 3.33 | 4 | Highest recorded own-website share among registered firms; free VietQR rails | Crowded with cheap local suites; hardest entry |
| Singapore | 3.30 | 5 | Highest willingness to pay; clearest licence rules | Too small (US$9B); head-on with Shopify |
| Philippines | 3.08 | 6 | Least crowded locally (competitors.md lean) | Own-store counts flat [S15]; lowest willingness to pay; hardest payments for individuals (PayMongo 30-day rule) [S27] |

**One conflict resolved:** `competitors.md` leaned towards the Philippines on crowding alone. `market.md` (demand) and `payments.md` (onboarding) both rank it worst, so crowding does not outweigh them. We keep Thailand.

**Founder fit can flip the pick.** One extra point of ease of entry adds 0.15 to a country's total. A team based in Indonesia moves Indonesia to 3.575 (first). A team based in Malaysia moves Malaysia to 3.55 (first) [market 5e].

**What would change it** (from `market.md` section 6):

| If the interviews show… | Then… |
|---|---|
| Fewer than 4 of 15 Thai sellers took 10%+ of last month's orders outside marketplaces | Thailand drops to joint 3rd; run the Indonesia kit before choosing |
| Fewer than 3 of 15 pay ฿390+/month for any seller software | Thailand drops to 3rd; choose between Indonesia and Malaysia on founder fit |
| Thailand extends the rollback past 31 May 2027 or caps fees by law | Switch to Indonesia |
| 5+ of 15 already use LINE MyShop, Tellsell or LnwShop and would not switch | Re-test the design advantage with prototypes before committing |

**Next countries:** Indonesia (volume, WhatsApp + QRIS + COD), then Malaysia (easiest entry, higher price). Not now: Vietnam, the Philippines, Singapore.

---

## 3. Positioning (one sentence)

> **For Thai brand owners and LINE sellers who already sell on Shopee and TikTok Shop, we are the own store next to the marketplace: it looks professionally designed in an afternoon, it can't be broken, and it turns LINE chats into PromptPay-paid orders that confirm themselves, for one flat monthly price with no cut of your sales.**

Why each clause (Interpretation, tied to evidence): "next to the marketplace" (insights 2–3); "can't be broken" (insights 7–8); "PromptPay-paid orders that confirm themselves" (insight 5); "no cut of your sales" (insight 6, and Shopify's 2% third-party gateway fee [S37]).

---

## 4. The 3 biggest opportunities competitors miss

| # | Opportunity | Evidence that it is open | Why it is hard to copy (Interpretation) |
|---|---|---|---|
| 1 | **A guardrailed, design-led editor on the entry tier, with real phone editing.** Section-based, click-on-the-page editing, brand tokens with an automatic contrast check, one layout that adapts to phones, undo that survives publishing | Local tools are themes plus forms (Sapo, Haravan, Desty) or free-form canvases that break (LadiPage, Webcake) [competitors]. Good VN themes cost US$46–112 extra [competitors]. No competitor contrast check found [S49]. Only Shopify (2026) ships a capable phone editor [S45] | Local suites are built around POS and operations; the editor is a side feature. Rebuilding the editor model is a re-platforming job for them |
| 2 | **"Did this order get paid?" solved inside the checkout.** A dynamic national QR (PromptPay first) with the order amount and reference, confirmed automatically by a gateway webhook or slip-check API, plus COD and manual transfer, with no platform fee | Tools exist separately: slip checkers SlipOK and EasySlip [S30], payOS in VN [S35]. Shopify needs apps for PromptPay plus a 2% fee [S37][S39]. LINE MyShop charges 3.21% [S18] | Needs per-country payment adapters and a store-plus-order data model. Global builders lack the local rails; local link tools lack the store |
| 3 | **The store as a chat-order link, fed by the marketplace catalog.** Share a product or cart into LINE (WhatsApp in Indonesia), with the catalog imported from Shopee, at a cheap tier | Only EasyStore includes marketplace sync at entry (RM249) [S43]; Shoppego gates it to RM299 [S44]; global builders need US$5–49 apps [competitors]. Chat-first selling dominates (95.33% in ID) [S3] | Combines three things competitors sell separately: store design, chat ordering, catalog import |

---

## 5. Biggest risks

| # | Risk | Likelihood / impact (Interpretation) | Evidence | Mitigation |
|---|---|---|---|---|
| 1 | **Demand:** small sellers do not move enough orders off-marketplace to need a store | High / fatal | No country shows the move [S3][S4]; half of reached buyers still buy on the marketplace [S12] | 15 Thai interviews with pre-set thresholds before Phase 3 build; target brands and repeat-purchase sellers only |
| 2 | **Willingness to pay** below a viable price | Medium-high / high | Free anchors everywhere; LINE MyShop free [S18]; no seller spend survey in any country; Lummo's failure [S19] | Interview metric M3 (pays ฿390+); flat price with a small free tier; test pricing in interviews |
| 3 | **Regulators ease the pain** (rollback extended, fee caps) | Medium / high | TH freeze and rollback [S7]; ID 50% discount [S14] | Position on owning the customer relationship, not only on fees; keep Indonesia ready as the switch |
| 4 | **Platform dependency:** LINE (the owner's own free shop) and Shopee (catalog access) can change terms | Medium / medium | LINE shut LINE VOOM in Thailand on 28 Sep 2026 [S57] and keeps adding MyShop features [S58]. Shopee API access needs partner approval and per-shop authorization; regional seller eligibility thresholds are unverified [S59] | Use LINE as a hand-off and login channel, not as the store; make file import (CSV/Excel) the MVP baseline; apply for Shopee partner access now |
| 5 | **Payments onboarding and licensing** | Medium / high | No regional gateway makes individual sign-up easy; Xendit TH rejects individuals (snippet); only Singapore has a written exclusion for non-fund-holding platforms [S26] | Model (a) only at MVP; COD and slip-check need no gateway; legal opinion for Thailand before launch |
| 6 | **Thai localization cost and team fit** | Medium / medium | EF rank #107 [S21]; Thai script typography; seller support must be in Thai | Thai-coverage fonts only (subsets measured small in tech-options); Thai-speaking support hire or partner; settle founder fit first |
| 7 | **Path C takes longer than planned; storefront misses the mobile JS budget** | Medium / high | C vs Puck gap flips if time-to-MVP weight goes to about 30 [tech-options 4.3]; 75 KiB budget for a 3-second first load [S55] | 3-day spike with pass/fail rules; Puck fallback on the same schema and renderer; Astro fallback for the storefront |
| 8 | **Compliance in the next countries** | Certain to apply / medium | ID PSE registration for stores with checkout (law-firm claim) [S20]; ID GR 33/2026 from 2027-01-16 [tech-options]; PH Internet Transactions Act [market] | Build compliance helpers into store setup per country; local counsel before each launch |

---

## 6. Recommended MVP scope (Thailand)

Scope is for one beachhead, Thai + English, with the data model ready for Indonesia and Malaysia and for the later omnichannel and sales products (shared product, order and customer data).

### Must-have

| Area | Scope | Basis |
|---|---|---|
| Editor core | Section/block model; click-to-select on the live page; "+" between sections with a picture menu; named picture layouts (no Group/Direction controls); Simple inspector with "More options" | editor-ux R1–R5 |
| Guardrails | Brand palette → fixed colour schemes; font pairs; automatic contrast check; one layout that adapts to phones, with "hide on mobile/desktop" as the only override | editor-ux R6–R7 |
| Safety net | Autosave to draft; separate Publish with change summary and phone preview; unlimited undo that survives save, publish and AI edits; visual version history with one-tap restore | editor-ux R8–R10 |
| Phone editing | Store on screen + bottom sheet: edit text and photos, change prices, reorder and hide sections, preview, publish, undo | editor-ux R13; competitors gap 2 |
| Templates | 3–5 theme presets built from `reference/styles/` via the token pipeline; content kept separate so switching templates never loses work | editor-ux R11; tech-options |
| Catalog | Products, variants, prices in THB; manual add plus CSV/Excel import; images resized once at upload | personas success moment; tech-options; Shopee API access uncertain [S59] |
| Checkout | Mobile-first guest checkout; dynamic PromptPay QR per order, auto-confirmed via the owner's own gateway (Pay Solutions, Omise or Stripe TH) or a slip-check API; manual transfer with slip upload, clearly labelled; COD | payments 4.2 (TH) [S22][S30][S31][S32] |
| LINE hand-off | "Order via LINE" and share-to-LINE for product, cart and order links; order notifications to the owner | personas B; market section 6 |
| Orders and customers | Order list with paid/unpaid/shipped status; simple customer records (the shared data model) | CLAUDE.md; personas |
| Hosting | Subdomain per store plus custom domains with managed TLS; storefront at or below 100 KiB JS (target 75 KiB) | tech-options 5, 10 |
| Thai readiness | Thai UI and copy; Thai-script fonts; Thai address format; THB formatting | market 3d; tech-options |
| Account | Phone OTP or email login (Twilio SMS to Thailand is $0.0305 per message [S54]) | tech-options 7.5 |

### Should-have (if time allows, else first post-launch)

- One-tap Shopee catalog import through the Shopee Open Platform, once partner access is approved; then Lazada and TikTok Shop.
- Courier booking and labels through an aggregator API (SHIPPOP: 11 carriers, COD from 2% [market]).
- TrueMoney wallet through the owner's gateway.
- "Fee check": paste last month's marketplace statement and see the real take rate (personas A, success moment 4).
- Outline/layers panel, hidden by default (editor-ux R15, test H12).
- Chat-style onboarding that generates three designs from the owner's products (editor-ux R12, test H10 against a template gallery).
- AI "describe it" as a secondary way to add sections (editor-ux R3).

### Later

- Model (b) sub-merchant payments (Stripe Connect TH or xenPlatform TH) at about 1,000 merchants, after written confirmation that individuals are accepted (payments 3.4).
- Add-section and theme changes on phone; more mobile overrides if test H7 shows the need.
- Indonesia (Bahasa, WhatsApp, QRIS, COD couriers) and Malaysia (English/Malay, DuitNow, FPX).
- Marketplace inventory and order sync: this is product 2 (omnichannel), not the web builder.
- BNPL, real-time collaboration (Yjs), multi-store, raw CSS, free positioning (never, under principle 3).

---

## 7. Where the documents disagree, and how this summary resolves it

| Topic | Disagreement | Resolution |
|---|---|---|
| Beachhead | competitors.md leans Philippines; market.md picks Thailand; payments.md was written before the beachhead and calls PH "high" difficulty | Thailand (section 2) |
| Thai individual gateway access | personas.md lists it as an open gap | payments.md answers it: Pay Solutions yes (channel limits), Stripe TH individual type, Omise conditional [S31][S32]. Remaining unknown: bank QR APIs with webhooks for individuals (SCB, KBank) |
| LINE MyShop fee | competitors.md says 3%; market.md fact-check corrected it to 3.21% | 3.21% [S18] |
| LINE MyShop status | market.md fact-check notes hint at a closure | Not closing as far as found: features were added in Oct 2025 [S58]; a search found no closure notice. LINE VOOM, a different service, closed on 28 Sep 2026 [S57] |
| Legal opinions | payments.md suggests ID, PH, MY first | With Thailand as beachhead, do Thailand first, then Indonesia |

---

## 8. Checkpoint 1 decisions

Each decision lists the options and our recommendation. Approve, change or reject each one.

> **Approved 2026-12-19, with one change.** Decision 1 was changed from Thailand alone to **Thailand and Indonesia together**, because our team can serve both (`market.md` 5e). We build one shared product with a country pack per market and run 15 interviews in each country (`interview-kit.md`). Decisions 2–4 were approved as recommended, extended to Indonesia: Midtrans or DOKU Personal plus QRIS and COD, WhatsApp chat, and pricing in IDR. The full record is in the CLAUDE.md "Decisions log". The human follow-ups are in `team-actions.md`.

### Decision 1: Beachhead country

| Option | When it is right | Recommendation |
|---|---|---|
| **A. Thailand primary; Indonesia, then Malaysia next** | The team has no strong base in Indonesia or Malaysia | **Recommended**, conditional on the 15 Thai interviews (thresholds in section 2) |
| B. Indonesia primary | The team is based in Indonesia with Bahasa speakers and seller contacts, or market size matters most | Choose if founder fit applies (3.575 vs Thailand 3.525) |
| C. Malaysia primary | The team is based in Malaysia or Singapore | Choose if founder fit applies; accept the small market |
| D. Philippines primary | Only if least crowding outweighs demand and payments | Not recommended: weakest own-store pull, lowest willingness to pay, hardest individual onboarding |

**Also decide:** (1) Fill in the founder-fit row in `market.md` 5e. (2) Run the 15 Thai interviews during Phase 2 (PRD and prototype), before Phase 3 build. Recommendation: yes. Phase 2 work is mostly reusable if the beachhead switches to Indonesia.

### Decision 2: MVP payment strategy

| Option | What it means | Recommendation |
|---|---|---|
| 1. Manual only | Chat + bank transfer/QR screenshot + COD | No: keeps the fake-slip and reconciliation pain that is our wedge |
| **2. BYO gateway + COD + order-linked QR with auto-confirm (model a)** | Owner connects their own gateway (Pay Solutions, Omise, Stripe TH); dynamic PromptPay QR confirmed by webhook or slip-check API; manual transfer and COD as labelled fallbacks; we never hold funds, so there is no payout-freeze risk for sellers (TikTok Shop Tokopedia held about Rp24bn from 217 sellers [S36]). Fits Thailand, where bank transfer is about 44% of e-commerce value (secondary source) [S28] and COD now carries a 5-day courier hold [S38] | **Recommended** for MVP |
| 3. Sub-merchant platform from day 1 (model b) | We onboard sellers into Stripe Connect TH or xenPlatform | Not yet: target about 1,000 merchants, after written confirmation that individuals are accepted |
| 4. We collect and pay out (model c) | We hold funds and pay merchants | No: high licence risk in all six countries (Thailand needs a Thai entity plus a BoT licence) |

**Also decide:** (1) Authorise conversations with Pay Solutions, Omise, Stripe TH and Xendit to confirm individual acceptance and partner terms in writing. Recommendation: yes. (2) Commission a short legal opinion on the BYO position for Thailand first, then Indonesia. Recommendation: yes, before launch. (3) Revenue model: subscription only, no take on sales. Recommendation: yes (payments 2.5 Estimate: subscriptions beat a 0.3% commission at our scale).

### Decision 3: Tech path and stack

| Option | Score | Recommendation |
|---|---|---|
| A1. Puck (open-source editor framework; MIT, pre-1.0 with breaking changes each minor [S51]) | 81 | Fallback: adopt on top of our schema, tokens and renderer if the spike shows path C is too slow |
| A2. GrapesJS core | 61 | No: doesn't render our React components, and CSS-level freedom fights guardrails |
| B. Fully custom | 77 | No: rebuilds solved problems (touch drag, rich text, history) |
| **C. Hybrid** (own schema and renderer; dnd-kit, Tiptap 3, Zustand, Immer, Zod 4, all MIT [S50]) | **89** | **Recommended**, with the 3-day Phase 2 spike (pass/fail rules in tech-options section 10) |

**Stack (recommended):** Next.js editor and dashboard on Vercel; a lean storefront renderer kept Workers-compatible; Supabase Postgres in Singapore used as plain Postgres; Better Auth; images pre-generated into Cloudflare R2; next-intl in the editor and Paraglide in the storefront. **Trigger to move the storefront to Cloudflare:** monthly CDN requests, with an alert at about 100M (top Flat Rate tier is 150M), not store count [S52]. Hosting Estimate: US$111–129/month at 100 stores, US$601–706 at 1,000, US$8,116–9,001 at 10,000 on Vercel + Supabase, versus US$42–60, US$137–242 and US$779–1,664 on Cloudflare + Supabase + R2.

### Decision 4: MVP scope

| Option | What it means | Recommendation |
|---|---|---|
| **A. Design-led chat-order store for Thailand** | The must-have list in section 6 | **Recommended** |
| B. Chat-order link only, no design editor | Cheaper to build | No: competes head-on with free LINE MyShop and order forms, and drops our main differentiator |
| C. Shopify-parity store builder | Full catalog, apps, marketing tools | No: too slow for a small team, and the evidence does not show demand for it |

**Also decide:** (1) Positioning sentence in section 3. Recommendation: adopt. (2) Pricing: flat THB price with a small free tier and no take on sales. Recommendation: adopt as the hypothesis and test the price point in interviews. (3) Personas: Ploy (brand owner) and Ning (LINE seller) as primary, Khun Pete as secondary; micro, casual and TikTok/live sellers excluded for v1. Recommendation: adopt. (4) Apply now for Shopee Open Platform partner access. Recommendation: yes. Import from Shopee is the fastest route to the first success moment, and access is not guaranteed.

---

## 9. Gaps that remain

- **No primary research.** No seller interviews, no survey of seller software spend, no data on seller devices (phone or laptop) in any country.
- **Off-platform conversion** is unmeasured. The only data point is one Vietnamese anecdote [S12].
- **Editors untested hands-on.** "Nobody has a guardrailed editor" rests on official pages and app listings. Trial sign-ups (LnwShop, Tellsell, LINE MyShop, Desty, EasyStore) are needed before it goes into a pitch.
- **Shopee Open Platform eligibility for Thai sellers and ISVs** is unverified. The official developer guide could not be fetched; the only sources are third-party integrators [S59].
- **Thai bank QR APIs** (SCB, KBank) for individuals with webhooks are unverified. Pay Solutions document PDFs were not read.
- **Gateway evidence is thin** for VN, TH, MY and SG. Xendit official pricing returns 403. Licences were not checked against regulator registers.
- **Thai legal points** are unverified: Foreign Business Act, data-protection and platform-notification rules for a foreign SaaS.
- **Traffic per store** (5,000 views/month) is a guess that drives the hosting costs and the Vercel trigger.
- **Founder-market fit** is not filled in, and it can flip the beachhead.
- **LINE Login** as an owner or shopper sign-in option was not researched.

---

## Sources

Origin document in brackets. "accessed" dates are as recorded in the origin document.

- [S1] Cube Asia, "Shopee take rate tracker", updated 2026-11-01. https://cube.asia/shopee-take-rate-tracker/ [market 1]
- [S2] Sapo blog, "Tổng hợp các loại phí sàn Shopee mới nhất", 14 Dec 2026. https://www.sapo.vn/blog/phi-dich-vu-shopee-la-gi-tinh-phi-dich-vu-shopee [market 2]
- [S3] GoodStats, citing BPS *Statistik E-Commerce 2023*, 2025-02-28. https://goodstats.id/article/mayoritas-usaha-e-commerce-berjualan-lewat-aplikasi-pesan-instan-HmFph [market 4]
- [S4] Databoks (Katadata), citing BPS *eCommerce Statistics 2022/2023*, 2023-09-19. https://databoks.katadata.co.id/en/technology-telecommunications/statistics/753fabbff289ee3/few-local-e-commerce-players-sell-on-new-marketplaces [market 3]
- [S5] Positioning Magazine, "นับจากปี 2565 GP อีคอมเมิร์ซพุ่งเฉลี่ย 400%", 30 Oct 2026. https://positioningmag.com/digital/116741 [market 5]
- [S6] ETDA, Value of e-Commerce Survey 2023, 31 May 2024. https://www.etda.or.th/th/pr-news/Dgt_ecom_survey2024.aspx [market 6]
- [S7] The Nation Thailand, "Thai Commerce Ministry joins 3 e-commerce platforms to cut SME fees", 28 Oct 2026. https://www.nationthailand.com/business/economy/40072839 [market 7]
- [S8] Posttoday (Smart SME), THECA survey of 500+ operators, 14 May 2026. https://www.posttoday.com/smart-sme/742381 [market 72]
- [S9] Google, Temasek, Bain, e-Conomy SEA 2025 Thailand, Nov 2025. https://services.google.com/fh/files/misc/thailand_e_conomy_sea_2025_report.pdf [market 91]
- [S10] DataReportal, Digital 2026: Thailand, 8 Nov 2025. https://datareportal.com/reports/digital-2026-thailand [market 117]
- [S11] Momentum Works (The Lowdown), 2025 SEA platform e-commerce report, 2026-04-14. https://thelowdown.momentum.asia/new-report-southeast-asias-platform-ecommerce-reaches-us157-6b-in-2025-with-top-platforms-expanding-share-to-98-8/ [market 122]
- [S12] CafeF, "Vì sao nhà bán than phí nhưng không dám rời sàn", 2026-10-12. https://cafef.vn/vi-sao-nha-ban-than-phi-nhung-khong-dam-roi-san-188261012151233405.chn [market 123]
- [S13] Google, Temasek, Bain, e-Conomy SEA 2026 Indonesia, late 2026. https://services.google.com/fh/files/misc/indonesia_e_conomy_sea_2026_report.pdf [market 124]
- [S14] ANTARA, "UMKM dapat potongan biaya marketplace 50 persen mulai 25 Oktober", 16 Oct 2026. https://www.antaranews.com/berita/5792173/umkm-dapat-potongan-biaya-marketplace-50-persen-mulai-25-oktober [market 20]
- [S15] StoreLeads, Shopify country reports (e.g. PH), updated 2026-12-11. https://storeleads.app/reports/shopify/PH/top-stores [market 103]
- [S16] LnwShop pricing, undated, accessed 2026-12-15. https://www.lnwshop.com/pricing [market 141]
- [S17] Tellsell homepage/pricing, feature update 7 Nov 2026, accessed 2026-12-15. https://tellsell.app/ [market 142]
- [S18] LINE for Business TH, MyShop, undated (banner code 20251216). https://lineforbusiness.com/th/service/myshop [market 203; fee corrected to 3.21% in market fact-check]
- [S19] DealStreetAsia, Lummo voluntary liquidation, 2023-09-02. https://media.dealstreetasia.com/stories/indonesia-lummo-liquidation-360554 [market 210]
- [S20] Smartlegal.id, PSE registration for own stores, 18 May 2026 (law firm that sells registration services). https://smartlegal.id/perizinan-berusaha/2026/05/18/tren-tinggalkan-marketplace-bikin-toko-sendiri-wajib-daftar-pse-website/ [market 159]
- [S21] EF English Proficiency Index, Thailand, accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/thailand/ [market 171]
- [S22] Omise (Opn) Thailand pricing, undated, accessed 2026-12-15. https://www.omise.co/en/pricing/thailand [market 172]
- [S24] Sotros Infotech (agency, vendor data), "Paid Social Ads Benchmarks India & Southeast Asia 2026", 2026-06-12. https://sotrosinfotech.com/blog/paid-social-ads-benchmarks-india-southeast-asia-2026/ [market 223]
- [S25] GoodStats, citing BPS Statistik E-Commerce 2024, 2025-12-13. https://data.goodstats.id/statistic/metode-pembayaran-tunai-dominasi-transaksi-e-commerce-2024-smjEM [payments IP-S44]
- [S26] MAS, Payment Services Act FAQ, 2024-04-19. https://www.mas.gov.sg/-/media/mas-media-library/regulation/faqs/pd/faqs-on-payment-services-act-2019/payment-services-act-faq--19-april-2024.pdf [payments PM-S-SG2]
- [S27] PayMongo docs, "Doing business in the Philippines", updated 2026-11-13. https://docs.paymongo.com/docs/account-settings-doing-business-in-the-philippines.md [payments GI-S26]
- [S28] The Nation Thailand (Worldpay GPR 2026 shares), 2026-11-10. https://www.nationthailand.com/business/banking-finance/40073328 [payments VT-T6]
- [S29] Krungsri, how to check a fake slip, undated, accessed 2026-12-16. https://www.krungsri.com/th/plearn-plearn/lifestyle/living/how-to-check-fake-slip [payments VT-T14]
- [S30] SlipOK (AIS) and EasySlip docs, undated, accessed 2026-12-16. https://www.ais.th/consumers/package/postpaid/rsme/slip-ok ; https://document.easyslip.com/th/v1/verify/bank/payload [payments VT-T22]
- [S31] Pay Solutions pricing and eligibility, accessed 2026-12-16. https://payso.co/en/pricing ; https://payso.co/en/service-eligibility-policy [payments GV-12, GV-13]
- [S32] Stripe Thailand pricing; Stripe requirement selections by platform country, accessed 2026-12-16. https://stripe.com/th/pricing ; https://docs.stripe.com/_endpoint/get-requirement-selections-for-platform-country?platformCountry=SG [payments GR-S18, GR-S11]
- [S33] DOKU docs, business account activation, accessed 2026-12-16. https://docs.doku.com/get-started/activate-business/business-account [payments GI-S12]
- [S35] payOS, accessed 2026-12-16. https://payos.vn/ [payments GV-1, VT-V11]
- [S36] Katadata, seller balances held by platforms, 2026-09-11. https://katadata.co.id/digital/e-commerce/6aa3a8e90578c/asosiasi-e-commerce-minta-platfom-tak-asal-tahan-saldo-seller-atas-dugaan-fraud [payments PM-S-KD1]
- [S37] Shopify Help Center, Shopify Payments supported countries; third-party providers, accessed 2026-12-16. https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries ; https://help.shopify.com/en/manual/payments/third-party-providers [payments PM-S-SH1, PM-S-SH8; competitors G9]
- [S38] Tilleke & Gibbins, Thailand regulates COD logistics, 2024-07-09. https://www.tilleke.com/insights/thailand-regulates-cash-on-delivery-logistics-services/4/ [payments VT-T8]
- [S39] Shopify Community, "PromptPay Thailand", 2024-12-14 to 2025-01-26. https://community.shopify.com/t/promptpay-thailand/380859 [competitors G46]
- [S40] Trustpilot, Wix reviews, 2026-10 to 2026-12. https://www.trustpilot.com/review/www.wix.com [competitors G51]
- [S41] Mayar pricing, 2026-11-10. https://mayar.id/pricing [competitors I9]
- [S42] Katadata, own online stores for MSMEs as marketplace commissions rise, 2026-09-28 (promotional). https://katadata.co.id/digital/e-commerce/6abcce81d3f7b/komisi-marketplace-makin-mahal-bisnison-kembangkan-toko-online-untuk-umkm [competitors I27]
- [S43] EasyStore pricing (MY), accessed 2026-12-15/16. https://www.easystore.co/en-my/pricing [competitors M1; market 140]
- [S44] Shoppego pricing, accessed 2026-12-15/16. https://shoppego.my/pricing [competitors M25]
- [S45] Shopify Changelog, "Online store editor with Sidekick on mobile", 17 Jun 2026. https://changelog.shopify.com/posts/online-store-editor-with-sidekick-on-mobile [editor-ux 9]
- [S46] Ask Phill (agency), Shopify Canvas Editor hands-on review, 7 Oct 2026. https://askphill.com/blogs/blog/shopify-canvas [editor-ux 12]
- [S48] Wix Help Center, "Wix Editor: Alignment Issues on Your Live Mobile Site", updated 2026-02-13. https://support.wix.com/en/article/wix-editor-alignment-issues-on-your-live-mobile-site [editor-ux 35]
- [S49] Shopify Help Center, "Customizing colors in the theme editor", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/color-settings [editor-ux 5]
- [S50] GitHub REST API and npm registry (Puck, dnd-kit, Tiptap and others), accessed 2026-12-16. https://api.github.com/repos/{owner}/{repo} ; https://registry.npmjs.org/{package} [tech-options 1, 2]
- [S51] Puck docs and blog, posts 2023-09-07 to 2026-12-10, accessed 2026-12-16. https://puckeditor.com/docs ; https://puckeditor.com/blog [tech-options 5, 6]
- [S52] Vercel, Flat Rate CDN, last updated 2026-09-14. https://vercel.com/docs/pricing/flat-rate-cdn [tech-options 44]; cost totals are Estimates in tech-options section 7
- [S53] Cloudflare, R2 pricing, last updated 2026-12-15. https://developers.cloudflare.com/r2/pricing/ [tech-options 59]
- [S54] Twilio SMS pricing, "current as of November 2026". https://www.twilio.com/en-us/sms/pricing/th [tech-options 67]
- [S55] Alex Russell, "The Performance Inequality Gap, 2024", 2024-01-31. https://infrequently.org/2024/01/performance-inequality-gap-2024/ [tech-options 80]
- [S57] **[new]** The Nation Thailand, LINE VOOM shutdown set for 28 September, 3 Aug 2026 (accessed 2026-12-19). Does not mention LINE Official Account or MyShop. https://www.nationthailand.com/news/general/40069339
- [S58] **[new]** Marketeer Online, four new LINE MyShop features (direct transfer to merchant accounts, customer profiles, reminders, scheduled messages), 17 Oct 2025 (accessed 2026-12-19). https://marketeeronline.co/archives/440046
- [S59] **[new]** go-shopee (unofficial Go client for the Shopee Open Platform v2), v0.2.0, 25 May 2026 (accessed 2026-12-19): seller OAuth authorization per shop, partner ID from the Open Platform console, product read endpoints. https://pkg.go.dev/github.com/ultramcu/go-shopee . Regional seller-eligibility thresholds and ISV approval steps appeared only in search snippets of third-party connector guides (unverified); the official guide at open.shopee.com could not be fetched.
