# Competitor notes: Indonesia (own-store builders, chat-order / link-in-bio storefronts, omnichannel tools with a web store)

Researcher scope: Indonesia (ID). Checked 2026-12-16 (second pass the same day, after an interrupted first run).
Exchange rate for every conversion: **1 USD = Rp18,438** (Bank Indonesia JISDOR, 15 Dec 2026; opened and confirmed 2026-12-16) [S1].

Method limits (read first):
- Search budget was tight. Most facts come from **direct fetches of official pages and app-store listings**. Several planned local-language queries were not run (listed in section 4).
- Blocked or unreadable pages: Lynk.id (403), bukaolshop.com (403), Scalev pricing table (JavaScript, fetched twice), iSeller prices (JavaScript), Ginee site (JavaScript), Capterra and G2 (403), Tokoko (503), olsera.com/id/harga and qasir.id/harga (404), AppBrain (403). **Google Play app-detail pages return no text** to my fetcher; only Play *search* pages work, which show rating and review count but no review text.
- **Complaint evidence is thin.** About 15 visible reviews in total (Apple App Store listings, one Trustpilot page, one Shopify App Store page). No Google Play review text, Kaskus, Facebook seller groups or Reddit threads could be read. Treat complaint themes as directional.
- "Year not shown" means the App Store shows only day and month, which in practice means the current year (2026); I still label it.

---

## 1) Summary (max 10 bullets)

1. **Three crowded lanes, no design-led leader.** Indonesia has (a) conversion/COD funnel tools for ad-driven sellers (Scalev, OrderOnline, Berdu), (b) payment-link and link-in-bio storefronts (Mayar, Lynk.id, s.id), and (c) omnichannel and POS suites that bundle a basic web store (Mekari Desty, Jubelio, majoo, iSeller, Plugo, Kasir Pintar, Qasir). None markets a guardrailed, good-looking store editor. (Interpretation, from official pages [S2]–[S36].)
2. **Strongest by claimed scale:** Mayar 149,969+ businesses [S10], Scalev 100K+ active sellers [S6], Desty 35K–55K businesses (two figures on its own pages) [S7][S8], majoo 45,000+ merchants [S13]. **Mekari** (35,000+ companies) acquired Desty in Aug 2025 [S42], so the strongest free-store-plus-omnichannel offer now has a large SaaS group behind it. Scalev is the strongest pure own-channel player.
3. **Price range for a selling site:** free (Desty Store, Jubelio Store, Scalev Free, Mayar Starter, PosAja, Kasir Pintar Free) to about **Rp75k–499k per month (USD 4–27)** for local tools (Berdu Rp75k–795k [S2]; OrderOnline Rp149k–499k [S4]; Mayar Business Rp349k [S9]). Shopify sells in rupiah at Rp389k–445k (USD 21–24) with a Rp18k/month intro [S18]; Shoplazza only in USD 29–39 [S45].
4. **"Free" usually means a transaction fee.** Mayar 3% on physical products (free plan) [S9]; Lynk.id 5% plus Rp5,000 per withdrawal [S11]; OrderOnline 1–3% on e-payments on top of the subscription [S4]; Scalev 5% on subdomain e-payments (**unverified**) [S6]. Omnichannel per-order fees: Desty Rp25–150 (cap Rp1.5M per tier) [S7a], Jubelio Rp150 [S12].
5. **Very cheap store-plus-POS bundles:** majoolite "Webstore" from Rp50k/month (USD 2.71) [S15]; Kasir Pintar Pro bundle Rp666k/year (USD 36) and advertises free online selling [S43]; PosAja UMKM (state-owned Pos Indonesia) free store app with COD since 4 Jun 2026 [S23].
6. **Editors are not the selling point.** Local tools describe "custom design, no coding" or templates without a visual section editor (Desty, Jubelio, majoo, Berdu) [S7][S12a][S13][S3]. Scalev pushes "HTML Mode" for AI-generated pages and headless [S6]. bukaOlshop builds a seller's own Android app (Play 4.3, about 2,520 reviews) [S44]. No player shows store-design editing from a phone.
7. **Complaint themes (thin sample):** app errors and slowness (iSeller, majoo, majoolite); support vanishes after payment (Plugo, iSeller, majoolite); surprise charges (Plugo label coins); subscription activation failures (majoolite); buyer-trust/escrow worries (Lynk.id); stale apps (iSeller iOS last update Sep 2024) [S14]–[S17][S21].
8. **Push factors are real and rising in 2026:** TikTok Shop raised its per-unit commission cap from Rp40k to Rp650k from 18 May 2026 [S27]; marketplaces withhold 0.5% income tax under PMK 37/2025 [S47]. But media and vendors frame own stores as a **complement** to marketplaces, not a replacement [S27][S47]. A hidden hurdle: any own store with checkout, payments or customer data must register as a **PSE** with Komdigi or risk being blocked [S46].
9. **Shut down or pivoted:** Lummo (Tokko/LummoSHOP) liquidated Sep 2023 [S24]; tokoko.id 503 [S25]; TokoTalk closed 2022 [S26]; SIRCLO moved to enterprise [S19]; Lakoe is now an F&B POS [S22].
10. **Crowding: HIGH** on number of tools and price pressure; **MEDIUM** on store quality. **Gaps (Interpretation):** a hard-to-break visual editor; phone editing; a brand-looking store (not a funnel or link page); flat price with no % take; WhatsApp + COD + QRIS checkout by default; one-tap Shopee/TikTok catalog import; PSE registration help; reliable Bahasa Indonesia support (section 2.9).

---

## 2) Detail by question

### 2.1 Own-store / website and funnel builders

Prices monthly unless stated; Rp converted at 18,438 per USD; all checked 2026-12-16.

| Player | Status (evidence 2025-26) | Target user | Countries | Pricing (plan names, local + USD, date checked) | Free plan | Editor model | Templates | Mobile editing | Local payments | Local shipping | Marketplace integration | Languages (admin / storefront) | Strengths | Weaknesses | Real user complaints |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Scalev** (funnel + store + headless) | Active. © 2026 [S6] | Ad-driven sellers ("Meta Ads native"); claims 100K+ active sellers, 10M+ transactions (same page also says "1 juta+") [S6] | ID | Plans Free / Lite / Basic / Pro / Ultimate (docs snippet); **prices unverified** (pricing table is JavaScript on scalev.id/plan and scalev.com/plan) [S6]. A plan-page snippet shows a tier capped at 200 orders/month, 1 store, 180-day history (tier not named, **unverified**). E-payment fee 5% on myscalev subdomain, 1% with own domain, bank transfer 0% (docs snippet, **unverified**) | Yes, "free forever" [S6] | Landing-page builder; "HTML Mode" uploads AI-generated HTML; headless API [S6] | Unverified | Not described | SingaPay, Durianpay [S6] | Unverified (COD not on homepage) [S6] | Not mentioned [S6] | Indonesian / unverified | Scale, Meta CAPI and pixel tracking, AI-HTML workflow, free tier | Built for performance marketers, not shop design; email-only support on free [S6] | None found (Indonesian search for reviews returned only unrelated Shopify COD apps) |
| **OrderOnline.id** (checkout/landing + COD) | Live; **weak 2025-26 evidence**: © 2024, latest images Nov 2024; blog HTTP 500 [S4][S5] | Online marketers, resellers | ID | Personal 149k (USD 8.08); Business 249k (USD 13.50); Enterprise 499k (USD 27.06). Annual 1.49M / 2.49M / 4.99M (USD 80.81 / 135.05 / 270.64). Plus e-payment fee 3% / 2% / 1% [S4] | No | Landing-page, checkout and funnel builder, A/B tests on forms [S5] | Not stated | Web app only [S5] | E-payment "instant" methods (not named) [S4] | COD via J&T, JNE, SAP, Ninja, ID Express; non-COD JNE, SiCepat, J&T, SAP [S4][S5] | No direct sync; manual marketplace order entry [S5] | Indonesian | COD built in, reseller system, WhatsApp/SMS/email follow-up | Dated look; 50-product cap on Personal [S4] | Not collected |
| **Berdu** (store + landing pages + COD) | Active. Blog posts Aug–Sep 2026 [S3a] | Small sellers; claims "hundreds of websites" [S3] | ID | Starter 75k (USD 4.07); Basic 295k (USD 16.00); Bisnis 395k (USD 21.42); Master 795k (USD 43.12). Annual = pay 10 months (Starter Rp750k, USD 40.68). Tiers differ only by product cap (100 / 500 / 2,000 / 4,000), email quota, staff, report history [S2] | No; 14-day trial [S2] | Website and landing-page builder; type not described [S3] | Not stated | Not mentioned [S3] | Payment gateway (provider not named) [S2] | COD, courier fee 2–10%; up to 30% shipping discount [S3] | "Sync data between marketplaces" (detail unverified) [S3] | Indonesian | Cheapest local entry price; COD, abandoned checkout and no-logo on every tier [S2] | Small scale; product caps | Not collected |
| **bukaOlshop** (builds the seller's own Android store app) | **Active on Google Play** (listing "bukaOlshop - Buat App Toko", package com.bukaolshop) [S44]; bukaolshop.com 403, so last-update date **unverified** | Micro sellers wanting "their own app" | ID | **Unverified** (site 403; no third-party price found) | Unverified | App builder (type unverified) | Unverified | Unverified | Unverified | Unverified | Unverified | Indonesian | Distinct "own app" pitch; rating 4.3 from about 2,520 Play reviews [S44] | Android app only (Interpretation); no web info | Review text not readable (Play detail page) |
| **BisnisOn** (white-label store) | Active per Katadata, 28 Sep 2026 (promotional article) [S27] | UMKM wanting own channel | ID | Flat monthly subscription; **price unverified** (article gives no figure) [S27] | Unverified | Unverified | Unverified | Unverified | Unverified | Unverified | Unverified | Indonesian | Positioned directly against marketplace commissions [S27] | Unknown scale | Not collected |
| **Shopify** (global reference) | Active. Fall '26 edition, rates as of 14 Dec 2026 [S18] | All sizes | Global | Basic 445k / 389k annual (USD 24.13 / 21.10); Grow 1.15M / 1.05M (USD 62.37 / 56.95); Advanced 7.1M / 6.39M (USD 385.07 / 346.57). Third-party gateway fee 2% / 1% / 0.6%. 3-day trial, then Rp18k/mo for 3 months (USD 0.98) [S18] | No | Sections and blocks (general knowledge, not re-verified) | Large (not counted) | Shopify app (general knowledge) | Via third-party gateways (not checked) | Via apps; TIKI programme integrates TIKI shipping [S28] | Via apps (Desty and Ginee list Shopify apps) [S29][S30] | Indonesian pricing page [S18] | Ecosystem and editor quality; TIKI x Shopify free-start programme for UMKM (Oct 2025) [S28] | 2% fee with local gateways; price above local tools | Not collected |
| **Shoplazza** (global, Indonesian-language site) | Active (Indonesian blog posts Jul 2026; pricing page © 2024) [S45] | DTC and cross-border sellers | Global | Basic USD 39/mo or 29.25 annual (Rp719k / 539k); Advanced USD 105 / 78.75; Pro USD 399 / 299.25. Transaction fee 2% / 1% / 0.5% [S45] | No; 7-day trial [S45] | Drag-and-drop builder plus AI Store Builder [S45] | Not counted | Unverified | "180+ methods" (PayPal, Klarna); no Indonesian methods named [S45] | No Indonesian couriers named [S45] | No | Indonesian site | AI store generation | USD-only, no local payments or couriers shown | Not collected |
| **Hostinger Website Builder** (global, very present in ID) | Active (price valid-until 2027-12-16) [S31] | Beginners, small businesses | Global | Ecommerce Growth Rp32,900/mo intro, Rp394,800 for 12 months (USD 1.78 / 21.41). Unlimited 59,900 (renews 121,900; USD 3.25 / 6.61). Pro 155,900 (renews 310,900; USD 8.46 / 16.86). 0% Hostinger transaction fee. Structured data shows different prices, so **partly unverified** [S31] | No; 30-day money-back [S31] | AI builder plus templates [S31] | "Mobile-friendly"; count not stated [S31] | Unverified | Stripe, PayPal, cards; Indonesian methods not named [S31] | Not stated | No | Indonesian site | Very low intro price, AI generation | No local payments or couriers named; renewal jump | Not collected |

### 2.2 Chat-order, payment-link and link-in-bio storefront tools

| Player | Status (evidence 2025-26) | Target user | Countries | Pricing (plan names, local + USD, date checked) | Free plan | Editor model | Templates | Mobile editing | Local payments | Local shipping | Marketplace integration | Languages (admin / storefront) | Strengths | Weaknesses | Real user complaints |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Mayar** (payment links, catalog, checkout) | Active. Page timestamp 10 Nov 2026; AI-agent SKILL.md, MCP server, CLI [S9][S10] | Creators and SMBs; claims 149,969+ businesses [S10] | ID | Starter Rp0; Business 349k (USD 18.93); Enterprise custom. Platform fee on physical products 3% / 2% / 0%. Channel fees: VA Rp4,000; card 2.6% + Rp2,000; e-wallet 1.5%; QRIS 0.7% (can be passed to buyer) [S9] | Yes (Starter, fee-based) [S9] | Form-based catalog, checkout links, AI landing-page builder [S10] | Not stated | Not mentioned (web) [S10] | VA, QRIS, e-wallets, cards, minimarket, Akulaku PayLater [S9] | "Various Indonesian couriers" (not named); COD not mentioned [S10] | None | Indonesian | Payments and checkout depth, WhatsApp/Telegram notifications, Zapier [S10] | Not a store design tool; % fee on free tier | Not collected |
| **Lynk.id** (link in bio + products) | Active. Pricing checked by third party 12 Nov 2026 [S11]; Trustpilot review 7 Nov 2026 [S21] | Creators selling digital products [S11] | ID | Basic: no fee, 5% transaction + Rp5,000 withdrawal. Pro Rp99k/mo (USD 5.37), 3%, free withdrawal. Third-party source; official page 403, so **unverified** [S11] | Yes (fee-based) [S11] | Link-in-bio page (type unverified) | Unverified | Web app (Play listing "LYNK ID" by developer "Sideris" is a TWA wrapper; official status **unverified**) [S44a] | E-wallets, VA [S11] | Physical goods shipping **unverified** | No | Indonesian | Strong creator brand | Physical goods secondary | Trustpilot 1 review (1 star, Nov 2026): no buyer transaction protection [S21] |
| **s.id Shop** (link in bio + shop) | Active. © 2026 [S32] | Creators | ID | Free, no subscription; service and gateway fees "may apply", % not stated [S32] | Yes [S32] | Link-in-bio | — | — | QRIS, Mandiri, BNI, BRI, Permata, DANA, OVO, LinkAja [S32] | **None: digital goods only** [S32] | No | Indonesian | Huge link-shortener reach (Interpretation) | No physical goods | Not collected |
| **Desty Page** (Mekari, link in bio) | Active (see Desty) | Sellers | ID | Free [S7a] | Yes | Drag-and-drop link page [S7] | Not stated | Unverified | Via Desty | Via Desty | Links to marketplace stores | Indonesian | Free, tied to Desty Store | Simple link page | Not collected |
| **PosAja UMKM** (Pos Indonesia) | New: Google Play since 4 Jun 2026 [S23] | UMKM, phone-first | ID | Free registration, no admin fee (other fees not stated) [S23] | Yes [S23] | App-based (form) store setup [S23] | Unverified | Yes: store, stock and orders from phone [S23] | Various methods incl. COD [S23] | Pos Indonesia with pickup [S23] | No | Indonesian | State-owned logistics, free, mobile-first | New; scale and quality unknown | Not collected |

### 2.3 Omnichannel / POS tools that also offer a web store

| Player | Status (evidence 2025-26) | Target user | Countries | Pricing (plan names, local + USD, date checked) | Free plan | Editor model | Templates | Mobile editing | Local payments | Local shipping | Marketplace integration | Languages (admin / storefront) | Strengths | Weaknesses | Real user complaints |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Mekari Desty** (Store + Page + Omnichannel + POS) | Active. Acquired by Mekari, announced Aug 2025 [S42]; Shopee Premium Service Partner Q1 & Q4 2026; © 2026 [S7]; Shopify app launched 22 Aug 2025 [S29] | Marketplace sellers; claims 55,000+ (hero) and 35,000+ (FAQ) businesses [S7][S8] | ID ("Southeast Asia" claim) [S7] | Store: free, no subscription [S8]. Omnichannel: from Rp25 per completed order; Omni Pro Rp150/order, max Rp1.5M per tier (USD 81.35); prepaid balance [S7a]. Mekari POS from Rp239k (USD 12.96), 1-year promo [S7a]. (A competitor blog, Jul 2026, says pricing is not public, which conflicts with the official price page [S48]) | Yes (Store, Page) [S8] | Store "without coding", custom design; type not shown [S7][S8]; WhatsApp sales chatbot on Desty Store [S8] | Not stated | No mobile app found on Play search [S44b] | "Various Indonesian payment methods" (not named) [S8] | Indonesian couriers (not named) [S8] | Shopee, Tokopedia, TikTok Shop, Lazada, Blibli, Shopify [S7][S29] | Indonesian, English [S8] | Free store tied to strong omnichannel; Mekari accounting (Jurnal) and sales distribution | Store is a side product; no editor detail; competitor notes onboarding effort for manual sellers [S48] | Shopify app 0 reviews [S29]; G2 shows 1 review (4.5, wants a clearer tutorial; search snippet, page 403, **unverified**) |
| **Jubelio** (omnichannel + Jubelio Store) | Active. Blog posts Apr, Aug, Nov 2026; Jubelio Chat AI (Aug 2026) [S12b] | Growing sellers with warehouses | ID | Rp150 per processed order (Rp150k = USD 8.14 per 1,000 orders), single plan, unlimited SKUs/users/stores [S12]. Jubelio Store "free", launch in a day [S12a] | Store free; omnichannel trial [S12][S12a] | Custom design or templates; type not named [S12a] | "Premium-looking"; count not stated [S12a] | Unverified | Bank transfer, VA, retail outlets, e-wallet, QRIS [S12a] | Shipping-cost calculation, AWB, tracking, multi-origin [S12a] | "All marketplaces" (not named) [S12] | Indonesian | Free store with real stock sync, WMS, POS, chat [S12] | Store secondary; Jubelio's own training material has a "failed sync" tab, so sync failures are a known case (Interpretation) [S49] | Not collected (search returned only promotional or competitor pieces) |
| **Ginee** (omnichannel) | Active. Accurate bundle promo 19 Jan 2026 – 19 Jan 2027 [S30a] | Mid-size multichannel sellers | ID and SEA (not verified) | Level 3 Rp11,221,200/yr (USD 608.59); Level 4 14,029,200 (USD 760.88); Level 5 16,729,200 (USD 907.32); −10% for Accurate users [S30a]. Shopify app Level 1 USD 297/yr to Level 4 USD 962.28/yr [S30] | Unverified | **No own web-store builder found**; integrates Shopify as a channel [S30] | — | Unverified | Unverified | Unverified | Marketplaces, Shopify [S30] | Unverified | Order and stock scale | Expensive for micro sellers; no own store | Shopify app 0 reviews [S30] |
| **majoo** (POS/ERP + Toko Online) | Active. iOS updates Nov–Dec 2025 and 1 Dec (year not shown) [S14] | Retail and F&B UMKM; 45,000+ merchants in 600 cities [S13] | ID | Per outlet, excl. VAT: Starter 249k (USD 13.50) basic Toko Online; Advance 499k (USD 27.06) adds display settings + own domain + Weborder; Prime 999k (USD 54.18) adds Webtree, premium domain, Shopee, GrabMart, GoFood/GrabFood; Marketplace add-on 499k (USD 27.06) [S13a] | No; 14-day trial [S13] | Website with limited customization [S13] | Not stated | Owner app (store-design editing **unverified**) [S14] | Digital payments (not named) [S13] | Courier choice (not named) [S13] | Shopee, Tokopedia, GrabMart, GoFood, GrabFood [S13] | Indonesian | Store inside POS, inventory, accounting | Customization and domain gated to Rp499k tier | iOS 4.2 / 737 ratings; constant errors, expensive for value (31 Jan 2024) [S14] |
| **majoolite** (cheap POS with Webstore) | Active. Reviews dated 2025; latest version 29 May (year not shown) [S15] | Micro sellers | ID | Free up to 10 transactions; Rp50k/mo (USD 2.71); Rp99k / 3 mo; Rp259k / 6 mo; Rp480k / 12 mo (USD 26.03) [S15] | Yes, 10 transactions [S15] | In-app "Webstore": products by category, orders in app [S15] | Not stated | Yes (phone app) [S15] | QRIS [S15] | Unverified | No | Indonesian | Cheapest store-plus-POS seen | iPad layout not updated | iOS 3.6 / 80 ratings. QRIS server errors (24 Apr 2025); Apple-paid subscription not activated for days (7 Nov 2025) [S15] |
| **Kasir Pintar** (POS with "Jualan Online Gratis") | Active. © 2026 [S43] | Micro retail and F&B | ID | Free plan; PRO monthly price not rendered; bundles Pro Rp666k/yr (USD 36.12), Hemat Bisnis / Hemat Desktop Rp1.133M/yr (USD 61.45), Heboh Rp1.499M/yr (USD 81.30); prices incl. VAT; 30-day trial [S43] | Yes (1 user, 1,000 items, watermark) [S43] | "Jualan Online Gratis" and "Online Shop" solution advertised; store type and plan **unverified** [S43] | Unverified | POS app (store editing unverified) | Unverified | Unverified | Unverified | Indonesian | Very low price, free tier | Online store not clearly specified | Not collected |
| **Qasir** (POS with "Website Usaha") | Status **unverified** in 2025-26 (pricing URL 404; sources are older news) | Micro merchants | ID | Free core app; Qasir Pro price **unverified** (a 2026 blog says about Rp70k/mo, low reliability) | Yes (core POS, per older news) | "Website Usaha" feature (older news snippet) | Unverified | POS app | Xendit (VA, cards, QRIS) per older news | Unverified | GrabFood (older news) | Indonesian | Free POS distribution | Store feature status unclear | Not collected |
| **Moka** (GoTo POS) | Active. © 2025 [S33] | F&B and retail outlets | ID | Basic 299k (USD 16.22); Pro 499k (USD 27.06); Enterprise 799k (USD 43.33) per outlet [S33] | No; 14-day trial [S33] | **No online store on pricing page**; "Moka Order" QR menu and "GoPay Bio" link page [S33] | — | — | GoPay ecosystem (Interpretation) | — | Not mentioned [S33] | Indonesian | GoTo distribution | Not a store builder | Not collected |
| **iSeller** (POS + online store) | Active site (© 2026) [S34]; iOS admin app last updated 28 Sep 2024 [S16] | Retail SMBs to chains | ID | Prices not rendered; yearly saves 10%; POS hardware add-ons Rp3.6M/yr [S34]. **Prices unverified** | No; trial [S34] | Online store in all plans; type not shown [S34] | Unverified | iOS admin app [S16] | Unverified | Unverified | Marketplaces (not named) [S34] | Indonesian, English | All plans have the same features [S34] | Old mobile app | iOS 3.3 / 32 ratings. Errors needing reinstall, no fix (12 Oct 2025); slow (15 Mar 2025); support hard to reach, no refunds (24 Aug, year not shown) [S16] |
| **Plugo** (store + POS + link + ads) | **Unclear**. Live counter 11 Nov 2025 (4.6M orders) [S35]; footer 2024 [S36]; iOS 3.2.2 on 24 Jun (year not shown) [S17] | Indonesian D2C brands | ID | Free sign-up; IDR prices not shown; ad spend and labels via "PlugoCoins" [S36][S17] | Yes [S36] | Templates or custom; type not shown [S36] | "Premium responsive templates" [S36] | Merchant Center app (products, orders, labels) [S17] | Payment gateway (not named) [S36] | Courier pickup, labels [S17] | Tokopedia, Shopee, Lazada [S17] | Indonesian | Store + link-in-bio + ads in one | Low activity signals | iOS 2.8 / 5 ratings. Outdated look (12 Nov); slow CS, sales staff vanish after payment, unexplained label coin fee, "Shopee would be cheaper" (11 Oct) [S17] |

Other players seen but not profiled: **BigSeller** (Chinese omnichannel tool marketing to Indonesian Shopee sellers; no own store found) [S50]; **HitPay** online store (its page lists Singapore, Malaysia and the Philippines, not Indonesia) [S51]; **WooCommerce** app on Play (global) [S44c].

### 2.4 Shut down, pivoted or unclear

| Player | What happened | Evidence |
|---|---|---|
| **Lummo** (ex-BukuKas; owned Tokko, renamed LummoSHOP Jan 2022) | Voluntary liquidation, Kroll appointed liquidator; layoffs in 2022 and 2023 | DealStreetAsia headline, 2 Sep 2023 [S24]; Bisnis.com 19 Jan 2022 (snippet) [S37]; Bisnis.com 13 Dec 2023 (snippet) [S38] |
| **Tokoko** (tokoko.id) | HTTP 503 on 2026-12-16. Link to Lummo is background knowledge, **unverified** | [S25] |
| **TokoTalk** (chat-commerce store builder) | Announced closure "from next month"; reason **unverified** | Bisnis.com headline, 15 Sep 2022 [S26] |
| **SIRCLO** | Pivoted from SMB store builder to enterprise omnichannel enabler (1,000 enterprise brands, 3.5M+ monthly orders) | [S19] |
| **Desty** | Not shut down: **acquired by Mekari** (announced Aug 2025), now "Mekari Desty" | [S42] |
| **Lakoe** (lakoe.id) | Redirects to a Framer site for **Lakoe POS**, an F&B cashier app (free; from Rp24k/mo, USD 1.30; Rp675k/yr, USD 36.61); page published 6 Jun 2026. Earlier offer **unverified** | [S22] |
| **Lakoo** (iSeller's free store app, launched Jun 2022) | No 2025-26 evidence; **unclear** | Warta Ekonomi (snippet) [S39] |
| **Plugo**, **OrderOnline.id**, **Qasir** website feature | Still live but weak 2025-26 activity signals | [S35][S36][S4][S5] |
| **bukaOlshop** | First pass marked it unclear (site 403). **Correction:** it is listed on Google Play with about 2,520 reviews, so treat as active | [S44] |

### 2.5 Cost to get a selling website for a small seller (Estimate)

Assumptions: list price × 12; one store; no promotions; no paid theme; average order Rp100,000 and 100 orders a month (Rp10M, about USD 542, monthly sales) where a % fee applies; payment-channel fees excluded unless stated. Estimates, not quotes.

| Option | Estimated first-year cost |
|---|---|
| Desty Store / Jubelio Store / Scalev Free / Kasir Pintar Free [S8][S12a][S6][S43] | Rp0 + payment fees (Scalev e-payment 5% on subdomain, unverified) |
| Mayar Starter, 3% of Rp120M a year [S9] | Rp3.6M (USD 195) |
| Lynk.id Basic, 5% of Rp120M [S11] | Rp6M (USD 325) plus withdrawal fees |
| majoolite 12 months [S15] | Rp480k (USD 26) |
| Kasir Pintar Pro bundle 12 months [S43] | Rp666k (USD 36) (online store inclusion unverified) |
| Berdu Starter annual (10 months) [S2] | Rp750k (USD 41) |
| OrderOnline Personal annual + 3% on e-payments [S4] | Rp1.49M (USD 81) + up to Rp3.6M (USD 195) if all orders are e-paid |
| Shopify Basic annual 389k × 12 (+2% third-party gateway) [S18] | Rp4.67M (USD 253) + up to Rp2.4M (USD 130) |
| majoo Advance 499k × 12 (website with own domain) [S13a] | Rp5.99M (USD 325) |
| Shoplazza Basic annual USD 29.25 × 12 (+2%) [S45] | USD 351 (Rp6.47M) + up to Rp2.4M (USD 130) |

Interpretation: a new builder competes with **free** web stores attached to omnichannel tools and with **Rp0.5–1.5M a year (USD 26–81)** local tools. Fee-based "free" plans get expensive as sales grow, which supports a flat-price pitch.

### 2.6 Complaint patterns

Facts are from the cited listings; grouping is my Interpretation.

| Theme | Evidence | Players |
|---|---|---|
| App errors, slowness, long gaps between updates | iSeller errors and reinstalls (Oct 2025), slow (Mar 2025), no iOS update since Sep 2024 [S16]; majoo "constant errors" (Jan 2024) [S14]; majoolite QRIS server errors (Apr 2025) [S15] | iSeller, majoo, majoolite |
| Support disappears after payment | Plugo sales staff stop responding after payment [S17]; iSeller support reachable before subscribing, not after; no refunds [S16]; majoolite told to wait 24h on failed subscription (Nov 2025) [S15] | Plugo, iSeller, majoolite |
| Hidden or surprise costs | Plugo label printing needs coins not explained at signup [S17]; % take on "free" plans (Mayar 3%, Lynk 5%, Scalev 5% on subdomain) [S9][S11][S6] | Plugo, Mayar, Lynk, Scalev |
| Value for money vs marketplace | Plugo reviewer: Shopee would be cheaper and faster [S17]; majoo "expensive" [S14] | Plugo, majoo |
| Outdated look | Plugo app looks outdated [S17]; majoolite iPad layout not updated [S15] | Plugo, majoolite |
| Buyer trust in own checkout | Lynk.id: no buyer transaction protection (Nov 2026) [S21]; GNFI notes new sellers take longer to earn trust on their own site than on marketplaces with reviews (Oct 2026) [S47] | Lynk.id; own stores in general |
| Learning curve / onboarding | G2 Desty reviewer wants a clearer tutorial (snippet, **unverified**); competitor blog flags onboarding effort for manual sellers [S48] | Desty |
| Stock sync failures | Jubelio training includes a "failed sync" tab with reasons [S49] (product reality, not a complaint) | Jubelio |

Caveat: about 15 visible reviews in total, iOS-skewed. No review text could be read for Desty, Jubelio, Ginee, Scalev, Berdu, OrderOnline or bukaOlshop.

### 2.7 Hypothesis check (Interpretation, from media and vendor positioning)

- **Fee pressure is real and growing.** Facts: TikTok Shop raised its maximum per-unit commission from Rp40,000 to Rp650,000 effective 18 May 2026, despite the UMKM minister asking it to hold off; some marketplace categories exceed 10% commission plus service and processing fees [S27]. Marketplaces withhold 0.5% PPh 22 on gross turnover under PMK 37/2025 [S47].
- **But own stores are framed as a complement.** Katadata (28 Sep 2026, promotional for BisnisOn) names Erigo, Scarlett and Buttonscarves as brands with own channels **alongside** marketplaces [S27]. GNFI (15 Oct 2026) describes sellers combining website/landing page, WhatsApp and physical store while keeping marketplaces, and lists own-site costs: domain, payments, ads, customer service [S47]. JawaPos (Jul 2026) reports a shift to own websites but cites only a website-services CEO [S41].
- **Regulatory friction.** A law firm (18 May 2026) says an own-store website with cart/checkout, a payment gateway or customer data collection is an electronic system operator (PSE) that must register via OSS under PP 71/2019 and Permenkominfo 5/2020 (amended by 10/2021); penalties escalate from warning to suspension to domain blocking [S46]. The source sells registration services, so the framing may be alarmist, but the rule itself is the known PSE regime.
- The largest own-channel players (Scalev, Mayar, OrderOnline) are built around ads, checkout and payment links, not catalog stores. Diversification goes to WhatsApp, live and ad funnels more than to classic stores. This supports "add an own channel", not "leave Shopee".

### 2.8 How crowded is the own-store market in Indonesia?

**HIGH on count and price; MEDIUM on store quality.**
- Fact: at least 14 active tools offer a web store, checkout or storefront to small sellers (Scalev, OrderOnline, Berdu, bukaOlshop, BisnisOn, Mayar, Lynk.id, s.id, Mekari Desty, Jubelio, majoo/majoolite, Kasir Pintar, iSeller, Plugo, PosAja), plus Shopify in rupiah, Shoplazza and Hostinger at Rp33k/month [S2]–[S45].
- Fact: free stores are bundled by Desty and Jubelio [S8][S12a]; a state-owned logistics firm launched a free store app in 2026 [S23]; Shopify partners with TIKI on free-start programmes [S28]; a large SaaS group (Mekari) now owns Desty [S42].
- Interpretation: tools are plentiful and price expectations are very low. But no player checked sells a good-looking, hard-to-break store with a real visual editor. Store builders here are either ad funnels, link pages, an "own app" wrapper, or a side feature of an operations suite.

### 2.9 Gaps no player fills well for small non-technical sellers (Interpretation)

1. **A guardrailed visual store editor.** Local tools offer templates plus forms (Desty, Jubelio, majoo) or funnel pages (OrderOnline, Berdu, Scalev, which now suggests uploading AI-generated HTML). None shows click-to-edit sections that cannot break.
2. **A store that looks like a brand.** The fee-pressured sellers building own channels are brands (Erigo, Scarlett, Buttonscarves [S27]). Funnel and link-in-bio tools do not deliver an "official website" look.
3. **Editing from the phone.** Apps exist for orders and POS (majoo, majoolite, Plugo, PosAja, bukaOlshop), but no player shows store-design editing on mobile.
4. **Flat, transparent pricing.** "Free" plans take 3–5% (Mayar, Lynk, Scalev) and add surprise charges (Plugo coins). A flat Rp price with no % take answers marketplace fee anger directly.
5. **WhatsApp + COD + QRIS by default.** These exist in pieces (OrderOnline and Berdu: COD; Mayar: QRIS; Scalev: WhatsApp tooling; Desty: WhatsApp chatbot), not in one simple store checkout.
6. **One-tap import from the marketplace store.** Omnichannel suites sync stock but are complex and priced for operations. Copying a Shopee/TikTok catalog into a nice store is not offered by the simple builders.
7. **Trust signals and compliance built in.** Buyer-protection worries (Lynk.id) and the PSE registration rule [S46] are friction no builder addresses visibly: reviews imported from marketplaces, clear refund policy blocks, guided PSE registration.
8. **Reliable support in Bahasa Indonesia after payment.** The most repeated complaint in the small sample.

---

## 3) Numbered sources

All accessed 2026-12-16 unless noted. "Undated" = no publication date on the page.

- S1. Bank Indonesia, JISDOR, https://www.bi.go.id/id/statistik/informasi-kurs/jisdor/default.aspx. Rate dated 15 Dec 2026.
- S2. Berdu, Harga, https://berdu.id/harga. Undated.
- S3. Berdu, Homepage, https://berdu.id/. Undated. S3a. Berdu, Blog, https://berdu.id/blog. Posts 24 Aug–30 Sep 2026.
- S4. OrderOnline.id, Harga, https://orderonline.id/harga. Undated (© 2024).
- S5. OrderOnline.id, Homepage, https://orderonline.id/. Undated (© 2024; images Nov 2024). Blog returned HTTP 500.
- S6. Scalev, Homepage, https://scalev.id/. Undated (© 2026). Pricing https://scalev.id/plan and https://scalev.com/plan (table not rendered; re-fetched 2026-12-16, still empty). Plan names, tier limits and fee rules from search snippets, **unverified**.
- S7. Mekari Desty, Homepage, https://desty.mekari.com/. Undated (© 2026). S7a. Mekari Desty, Harga, https://desty.mekari.com/harga. Undated.
- S8. Mekari, Desty product page (EN), https://mekari.com/en/product/desty/. Undated (© 2026).
- S9. Mayar, Pricing, https://mayar.id/pricing. Page timestamp 10 Nov 2026.
- S10. Mayar, Homepage, https://mayar.id/. Page timestamp 10 Nov 2026.
- S11. QUASA, "Lynk.id atau s.id Shop, biaya mana yang paling terasa saat jualan?", https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan. 14 Nov 2026 (third party). Official lynk.id returned 403.
- S12. Jubelio, Harga, https://jubelio.com/harga/. Undated (© 2023). S12a. Jubelio Store, https://jubelio.com/jubelio-store/. Undated (© 2023). S12b. Jubelio Blog, https://jubelio.com/blog/. Posts 29 Apr–26 Nov 2026.
- S13. majoo, Toko Online, https://majoo.id/toko-online. Undated (© 2023). S13a. majoo, Harga, https://majoo.id/harga. Undated.
- S14. Apple App Store (ID), majoo, https://apps.apple.com/id/app/majoo-aplikasi-kasir-pos-erp/id1642259472.
- S15. Apple App Store (ID), majoolite, https://apps.apple.com/id/app/majoolite-aplikasi-kasir/id1669605872.
- S16. Apple App Store (ID), iSeller Admin, https://apps.apple.com/id/app/iseller-admin/id1279627776.
- S17. Apple App Store (ID), Plugo Merchant Center, https://apps.apple.com/id/app/plugo-merchant-center/id6447521887.
- S18. Shopify, Indonesia pricing, https://www.shopify.com/id/pricing. Fall '26 edition, rates as of 14 Dec 2026.
- S19. SIRCLO, Homepage, https://www.sirclo.com/. Page dated 14 Dec 2026; press items Jul–Sep 2026.
- S20. (reserved)
- S21. Trustpilot, lynk.id, https://www.trustpilot.com/review/lynk.id. Review 7 Nov 2026.
- S22. Lakoe, https://lakoe.id/ (301 to https://lakoe.framer.website/). Published 6 Jun 2026.
- S23. VIVA Techno, "PosAja UMKM Meluncur di Android…", https://techno.viva.co.id/platform/31109-posaja-umkm-meluncur-di-android-buka-toko-online-dengan-pengiriman-lebih-cepat. 17 Jul 2026.
- S24. DealStreetAsia, "Indonesia's Lummo enters voluntary liquidation…", https://media.dealstreetasia.com/stories/indonesia-lummo-liquidation-360554. 2 Sep 2023 (headline only).
- S25. Tokoko, https://tokoko.id/. HTTP 503 on 2026-12-16.
- S26. Bisnis.com, "TokoTalk Tutup Layanan Mulai Bulan Depan", https://teknologi.bisnis.com/read/20220915/266/1577750/tokotalk-tutup-layanan-mulai-bulan-depan. 15 Sep 2022 (headline; page 403).
- S27. Katadata (Tim Publikasi, promotional), "Komisi Marketplace Makin Mahal, BisnisOn Kembangkan Toko Online untuk UMKM", https://katadata.co.id/digital/e-commerce/6abcce81d3f7b/komisi-marketplace-makin-mahal-bisnison-kembangkan-toko-online-untuk-umkm. 28 Sep 2026. (The related URL .../6ab9ece71863d/komisi-marketplace-makin-mahal-umkm-mulai-kembangkan-toko-online-sendiri returned the same article.)
- S28. detikFinance, "UMKM Kini Bisa Punya Website Gratis buat Jualan Online", https://finance.detik.com/berita-ekonomi-bisnis/d-8146260/umkm-kini-bisa-punya-website-gratis-buat-jualan-online. 5 Oct 2025.
- S29. Shopify App Store, Mekari Desty, https://apps.shopify.com/desty-omnichannel. Launched 22 Aug 2025; 0 reviews.
- S30. Shopify App Store, Ginee, https://apps.shopify.com/genie-3. 0 reviews. S30a. Accurate, Ginee promo, https://accurate.id/promo/optimalkan-penjualan-marketplace-dengan-ginee/. Promo 19 Jan 2026 – 19 Jan 2027.
- S31. Hostinger Indonesia, https://www.hostinger.com/id/website-toko-online. Undated.
- S32. s.id, Shop, https://home.s.id/lo/id/shop. Undated (© 2026).
- S33. Moka, Harga, https://www.mokapos.com/harga. Undated (© 2025).
- S34. iSeller, Pricing, https://www.isellercommerce.com/pricing. Undated (© 2026).
- S35. Plugo, live stats, https://plugo.world/. Updated 11 Nov 2025.
- S36. Plugo, Homepage, https://plugo.co/. Undated (footer 2024).
- S37. Bisnis.com, "Lummo Raih Dana Segar Rp1,1 Triliun, Perkuat LummoSHOP", https://teknologi.bisnis.com/read/20220119/266/1491144/lummo-raih-dana-segar-rp11-triliun-perkuat-lummoshop. 19 Jan 2022 (snippet).
- S38. Bisnis.com, "Daftar 11 Startup Tutup dan PHK di RI…", https://teknologi.bisnis.com/read/20231213/266/1723450/daftar-11-startup-tutup-dan-phk-di-ri-terbaru-ada-pegipegi/2. 13 Dec 2023 (snippet).
- S39. Warta Ekonomi, "Lakoo, aplikasi yang siap manjakan para UMKM", https://wartaekonomi.co.id/read434127/lakoo-aplikasi-yang-siap-manjakan-para-umkm. 2022 (snippet).
- S40. Bukaolshop, https://bukaolshop.com/ (403), 2026-12-16.
- S41. JawaPos, "Tren bisnis e-commerce bergeser, banyak pebisnis garap website sendiri", https://www.jawapos.com/bisnis/2607140134/tren-bisnis-e-commerce-bergeser-banyak-pebisnis-garap-website-sendiri. 14 Jul 2026 (promotional).
- S42. Okezone Economy, "Tips Jualan Online Anti Ribet, Ini Cara Kelola Bisnisnya", https://economy.okezone.com/read/2025/08/27/455/3165817/tips-jualan-online-anti-ribet-ini-cara-kelola-bisnisnya. 27 Aug 2025 (states Mekari announced the acquisition of Desty; Mekari 35,000+ companies).
- S43. Kasir Pintar, Harga, https://kasirpintar.co.id/harga. Undated (© 2026).
- S44. Google Play search "bukaolshop", https://play.google.com/store/search?q=bukaolshop&c=apps&hl=id. Accessed 2026-12-16 (shows "bukaOlshop - Buat App Toko", 4.3 stars, "2,52 rb ulasan"). Detail page https://play.google.com/store/apps/details?id=com.bukaolshop returned no text. S44a. Google Play search "lynk.id", https://play.google.com/store/search?q=lynk.id&c=apps&hl=id. S44b. Google Play searches "desty" and "desty seller omnichannel" (no Desty seller app found in visible results). S44c. Google Play search "jubelio" (no Jubelio app in visible results; WooCommerce listed).
- S45. Shoplazza, Indonesian pricing, https://www.shoplazza.com/id/pricing. Undated (© 2024). Indonesian blog posts 16–17 Jul 2026.
- S46. Smartlegal.id, "Tren Tinggalkan Marketplace, Bikin Toko Sendiri Wajib Daftar PSE Website", https://smartlegal.id/perizinan-berusaha/2026/05/18/tren-tinggalkan-marketplace-bikin-toko-sendiri-wajib-daftar-pse-website/. 18 May 2026 (law firm that sells registration services).
- S47. Good News From Indonesia (Kawan GNFI contributor), "Biaya Platform Mendorong Seller Membangun Kanal Penjualan Mandiri", https://ceritakawan.goodnewsfromindonesia.id/ekonomi-desa/biaya-platform-mendorong-seller-membangun-kanal-penjualan-mandiri. 15 Oct 2026.
- S48. HashMicro (competitor ERP vendor), "Desty Omnichannel: Fitur, Harga, dan Alternatif", https://www.hashmicro.com/id/blog/review-desty-omnichannel/. 3 Jul 2026.
- S49. Jubelio Edu, "Overview sinkronisasi stok manual", https://edu.jubelio.com/kelas-online/en/courses/jubelio-online-training-2/pelajaran/overview-sinkronisasi-stok-manual-dan-template-copy. Undated (search snippet).
- S50. BigSeller, "BigSeller vs Jubelio vs Ginee…2026", https://www.bigseller.com/blog/articleDetails/4440/omnichannel-terbaik-untuk-seller-besar.htm. 2026 (search result title; competitor content, not opened).
- S51. HitPay, Online store, https://hitpayapp.com/id/online-store. Page timestamp 16 Dec 2026 (no Indonesia listed).

### Local-language queries used (Bahasa Indonesia)
- "aplikasi buat toko online UMKM terbaik 2026"
- "website toko online UMKM gratis tanpa coding 2026 platform lokal"
- "buat toko online sendiri katalog checkout WhatsApp ongkir otomatis aplikasi Indonesia"
- "Ginee harga paket omnichannel webstore 2026"
- "Lummo Tokoko tutup layanan berhenti"
- "Bukaolshop aplikasi toko online android harga paket" / "Bukaolshop aplikasi toko online sendiri harga paket 2026" / "bukaOlshop buat aplikasi toko online android sendiri biaya premium review"
- "Lakoe aplikasi jualan online UMKM startup pendanaan"
- "Lakoo iSeller aplikasi toko online UMKM 2025"
- "Lynk.id biaya admin transaksi produk fisik link in bio kreator 2026"
- "Scalev harga paket Pro Business per bulan biaya transaksi landing page COD" / "Scalev harga paket Lite Basic Pro per bulan 2026" / "Scalev pengalaman pakai kekurangan landing page COD review seller"
- "Desty biaya per pesanan saldo Desty Store webstore harga 2026" / "Mekari Desty Store fitur template tema toko online editor 2026" / "play.google.com Desty seller app ulasan"
- "keluhan Scalev seller"
- "Jubelio ulasan pengguna error sinkron stok lambat keluhan" / "Jubelio kekurangan review pengguna stok tidak sinkron 2025"
- "Olsera harga paket toko online webstore marketplace 2026"
- "Qasir toko online gratis website toko UMKM 2026"
- "keluhan seller website toko online sendiri sepi pembeli tidak ada traffic marketplace lebih mudah"
- "reddit indonesia bikin website toko online sendiri worth it marketplace potongan admin" / "reddit indonesia bikin website toko online sendiri pakai apa shopify berdu scalev"
- Not run (budget): "Desty ulasan Google Play aplikasi seller error", "Tokoko aplikasi toko online Lummo dihentikan 2023", Kaskus and Facebook-group queries.

---

## 4) Gaps and open questions

1. **Google Play review text** (Indonesia's main mobile channel) is unreadable with my tools; only ratings from search pages. Next step: a human or a Play-scraper reads reviews for bukaOlshop, majoo, majoolite, Kasir Pintar, Plugo, PosAja, and any Desty/Jubelio/Scalev apps.
2. **Community voices**: Kaskus, Facebook seller groups ("komunitas seller"), X, TikTok comments and r/indonesia not sampled. Searches for Reddit threads returned none.
3. **Scalev plan prices and fee rules**: pricing table is JavaScript on both domains. Confirm Free/Lite/Basic/Pro/Ultimate prices and the 5%/1% e-payment rule (log in or ask cs@scalev.id).
4. **Lynk.id**: official pricing (403) and physical-goods shipping support.
5. **Desty Store and Jubelio Store**: actual editor (sections vs forms), template count and quality. Sign up for trials. Note Mekari ownership may change Desty's free-store policy.
6. **bukaOlshop**: plans, prices, what the seller can design, last update date.
7. **Kasir Pintar and Qasir**: what the "online store" actually is and which plan includes it; Qasir's 2025-26 status.
8. **Olsera, Pawoon** web stores not checked (Olsera pricing URL 404).
9. **Ginee**: whether it has any own web store; Indonesian plan list.
10. **Tokoko / LummoSHOP**: exact shutdown date and what happened to merchants. **Lakoe**: earlier offer and pivot date.
11. **OrderOnline.id** and **Plugo** 2025-26 activity.
12. **PSE registration in practice**: whether Komdigi enforces it on small stores, and whether builders (Shopify, Desty) register on the merchant's behalf.
13. **Market shares**: no data beyond company claims.
14. **WhatsApp Business catalog / cart** and Shopee/TikTok "shop page" features as free substitutes: not assessed.
