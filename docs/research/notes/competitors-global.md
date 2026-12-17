# Competitors: global builders as used in Southeast Asia

Researcher notes. Checked 2026-12-16.

Scope: Shopify, Wix, Squarespace, Framer, Webflow, Canva Websites, WooCommerce, Hostinger Website Builder, Ecwid, plus global link-in-bio tools (Linktree, Shopify Linkpop) and the global marketplace-sync apps that sit on top of Shopify. Countries: ID, VN, TH, MY, SG, PH. Same table columns as `competitors-vn-th.md` and `competitors-my-sg-ph-regional.md`.

**FX used for every conversion** (X-Rates, 2026-12-16 06:01 UTC [1]): 1 USD = 18,419.68 IDR = 33.9986 THB = 4.17908 MYR = 1.301491 SGD = 64.022967 PHP. VND is not on X-Rates, so I used the ExchangeRate-API open feed (2026-12-16 00:02 UTC [2]): 1 USD = 26,036.55 VND. USD figures are rounded to the cent.

**Method limits (read first):**
- wix.com/plans and the canva.com help pages did not render or returned 403 to the fetcher. Wix local-currency pricing in SEA is **unverified**. Canva facts come from the PayPal page [27] and search snippets.
- The Shopify Trustpilot page is mostly shoppers complaining about Shopify-hosted merchants, not merchants complaining about Shopify. I use it only as a weak signal.
- I found no Reddit threads with SEA merchants through search. The complaint evidence comes from Shopify Community threads, Shopify App Store reviews (SEA merchants), Trustpilot and the Apple App Store. Samples are small.
- Store Leads counts are third-party crawler estimates. Several Store Leads pages give quarter-over-quarter labels that contradict their own tables (noted below). Use them for order of magnitude only.

---

## 1) Summary (max 10 bullets)

1. **Shopify is the only global builder that is really localized for SEA, and even it is not localized for payments outside Singapore.**
   - Fact: Shopify prices in local currency in ID, TH, MY, SG and PH, and in USD in VN. Basic is about USD 21–30 per month [3]-[8].
   - Fact: Shopify Payments is available in Singapore only, among the six countries [9]. Everywhere else, the merchant uses a third-party gateway and also pays Shopify's 2% / 1% / 0.6% third-party fee (Basic / Grow / Advanced) [3].
2. **Language coverage is good for ID/VN/TH/MY and missing for Filipino.**
   - Fact: Shopify's admin [10] and its checkout and theme translations (49 languages) [26] include Indonesian, Vietnamese, Thai and Malay, but not Filipino.
   - Fact: Wix's editor has Thai, Indonesian and Vietnamese but no Malay or Filipino [14]. Squarespace has no SEA admin language [snippet].
3. **The Western design-first builders (Squarespace, Framer, Webflow) are weak for SEA commerce.**
   - Fact: they are USD-priced and rely on Stripe/PayPal.
   - Fact: Stripe is not listed for PH or VN, and Indonesia is in "Preview" [18]. Squarespace explicitly cannot take Stripe or Squarespace Payments in Indonesia [17].
   - Fact: Framer has no native commerce [19]. Webflow's 2026 conference had no commerce news [28].
4. **Canva Websites is a reach play, not a store.**
   - Fact: there is no native checkout. PayPal promotes PayPal Payment Links inside Canva sites (article dated 2026-08-21) [27].
   - Interpretation: Canva's brand reach among SEA SMBs is large, but it is a "design a page, link out to pay" tool.
5. **WooCommerce is the de facto "own store" in VN, and large in ID/MY.**
   - Fact (Store Leads, Dec 2026): VN has 55,863 live WooCommerce stores vs 6,948 Shopify. ID has 19,834 vs 4,602. MY has 18,183 vs 9,369. In SG and PH, Shopify leads (17,984 vs 10,862; 10,345 vs 4,468) [29]-[40].
   - Fact: local plugins exist and are maintained: Midtrans (updated 2026-11-26, 5,000+ installs) [41], Xendit (QRIS, QRPh, GCash, OVO, DANA, ShopeePay, retail outlets, updated 2026-12-02) [42], and Indonesian courier plugins (JNE official and others) [43].
6. **Hostinger is the low-price anchor.**
   - Fact: Indonesian ecommerce plans start at Rp32,900 per month (USD 1.79), with 0% transaction fees and AI store generation [23].
   - Fact: Hostinger names only Stripe/PayPal-type methods. QRIS, Xendit, Midtrans and COD are not mentioned [23].
7. **Ecwid has moved upmarket.**
   - Fact: the free plan is gone. Paid plans run USD 5–149 per month, and the Starter plan allows only 10 products [24].
   - Fact: Trustpilot reviews from Dec 2025 to Oct 2026 complain about free-plan removal and repeated price rises (TrustScore 2.7) [44].
8. **No global builder syncs natively with Shopee, Lazada, TikTok Shop or Tokopedia.**
   - Fact: on Shopify, marketplace sync comes from third-party apps. The leading one, "Easy Shopee, Lazada & TikTok", has a 4.7 rating from 113 reviews and costs USD 5–49 per month [45]. OMNA has a weaker rating [snippet].
9. **Complaint themes from SEA merchants:**
   - Local payment methods are missing or need a workaround: PromptPay on Shopify TH [46]; IDR currency on Shopify ID [47]; QRIS and bank transfer on Wix ID [snippet, vendor-biased].
   - Shipping apps are buggy: EasyParcel for Shopify, 30% one-star from SG/MY merchants [48]; Ninja Van for Shopify, opaque errors and billing issues [49].
   - Stacked fees: the platform fee plus the gateway fee plus Shopify's 2% third-party fee. A Thai example totals about 3.65% before VAT [snippet].
   - Support is AI-first: Shopify App Store [50]; Wix Trustpilot [51].
10. **Own-store crowding for the global scope: Medium-High** overall. It is high in SG and medium in the other five countries (see section 2.9).
    - Gap: no global player offers a cheap, Filipino- or Bahasa-first, marketplace-native store with QRIS/PromptPay/GCash/COD and local couriers built in. Each of those needs an app or a plugin today.

---

## 2) Detail

### 2.1 Status check (active / shut down / pivoted)

| Player | Status | Evidence of 2025–2026 activity |
|---|---|---|
| Shopify | Active | iOS app updated "1d ago" (accessed 2026-12-16) [50]. Pricing pages live in all 6 countries [3]-[8]. |
| Wix | Active | Help pages updated 2026-11-13 and 2026-10-20 [13][14]. Price-change notice updated 2025-11-19 [15]. |
| Squarespace | Active | Help article updated 2026-08-28 [17]. |
| Framer | Active | Pricing page live [19]. Third-party Checkout Page plugin published 2026-07-30 [snippet]. |
| Webflow | Active. **Ecommerce is de-prioritized** (Interpretation). | Webflow Conf 2026 post (2026-09-02) has no ecommerce items [28]. Third-party (Swell) reports User Accounts, and with them native subscriptions, were switched off on 2026-01-29 [snippet, **unverified** at the Webflow source]. |
| Canva Websites | Active; no commerce | PayPal Payment Links for Canva article dated 2026-08-21 [27]. Canva Create 2026-04-16 [snippet]. |
| WooCommerce | Active | Midtrans plugin v2.32.4 (2026-11-26) [41]. Xendit plugin v8.1.0 (2026-12-02) [42]. |
| Hostinger Website Builder | Active | Indonesian and global pricing pages with "Agentic" AI mode, accessed 2026-12-16 [21][23]. |
| Ecwid (Lightspeed) | Active; **pivoted to paid-only** | Pricing © 2026 [24]. Free plan ended for new users in about Mar–Apr 2025 and for existing users on 2025-11-20 [25, snippet], confirmed by dated Trustpilot complaints [44]. |
| Shopify Linkpop (link-in-bio) | **Shut down** | Sign-ups closed 2025-06-11, service ended 2025-07-07. No official reason found (third-party blogs, snippet) [22]. |
| Linktree Shops | Active, **US-only** | Shops (affiliate commission, not the creator's own goods) available to "everyone in the U.S." (TechCrunch, 2025-04-23) [52]. |

### 2.2 Pricing by country (local currency + USD at the FX above, checked 2026-12-16)

**Shopify** (monthly billing / yearly billing per month) [3]-[8]:

| Country | Basic | Grow | Advanced | Intro promo | Third-party gateway fee |
|---|---|---|---|---|---|
| ID | Rp445,000 (USD 24.16) / Rp389,000 (21.12) | Rp1,150,000 (62.43) / Rp1,050,000 (57.00) | Rp7,100,000 (385.46) / Rp6,390,000 (346.91) | Rp18,000/mo × 3 (0.98) | 2 / 1 / 0.6% |
| TH | ฿790 (23.24) / ฿690 (20.29) | ฿2,100 (61.77) / ฿1,890 (55.59) | ฿12,900 (379.43) / ฿11,500 (338.25) | ฿30/mo × 3 (0.88) | same |
| VN | USD 25 / 19 | USD 65 / 49 | USD 399 / 299 | USD 1/mo × 3 | same |
| MY | RM99 (23.69) / RM89 (21.30) | RM259 (61.97) / RM235 (56.23) | RM1,590 (380.47) / RM1,450 (346.96) | RM4/mo × 3 (0.96) | same |
| SG | S$39 (29.97) / S$29 (22.28) | S$132 (101.42) / S$99 (76.07) | S$531 (408.00) / S$399 (306.57) | S$1/mo × 3 (0.77) | only if not using Shopify Payments |
| PH | ₱1,550 (24.21) / ₱1,350 (21.09) | ₱3,990 (62.32) / ₱3,590 (56.07) | ₱24,500 (382.67) / ₱21,900 (342.07) | ₱59/mo × 3 (0.92) | same |

- Note: the SG Grow monthly figure (S$132) is out of line with the other markets (about USD 62). It is recorded as captured and should be re-checked.
- Note: SG also lists an "Agentic" plan (S$0 per month, card rate from 3.2% + S$0.50) for selling in AI channels. The page does not say it includes an online store [7].

**Other players** (USD unless noted):

| Player | Plans and price | Free plan | Transaction fee |
|---|---|---|---|
| Wix | Light 17, Core 29, Business 39, Business Elite 159 per month, yearly (Wix blog, snippet). SEA local-currency prices **unverified**. The SG page shows "Price includes GST" (snippet). | Yes (Wix subdomain, no store checkout; snippet) | **unverified** |
| Squarespace [16] | Basic 25 (19 yearly), Core 39 (29), Plus 65 (49), Advanced 139 (99) | No (14-day trial) | 2% on Basic |
| Framer [19] | Free 0, Basic 10, Pro 30, Enterprise custom | Yes | n/a (no native commerce) |
| Webflow [20] | Ecommerce Standard 29 (500 items), Plus 74 (5,000), Advanced 212 (15,000), yearly | Starter site only | 2% on Standard |
| Canva | Publishing on a Canva domain is free. A custom domain needs Pro/Teams (snippet). | Yes | n/a (PayPal link fees) |
| WooCommerce | Free plugin. Hosting, theme, plugins and gateway fees are extra. **Estimate**: not computed (too variable). | Software free | Gateway only |
| Hostinger ID [23] | Ecommerce Growth Rp32,900 (USD 1.79) per month, renews at the same price. Unlimited Rp59,900 (3.25), renews Rp121,900 (6.62). Pro Rp155,900 (8.46), renews Rp310,900 (16.88). The page JSON-LD shows lower numbers (Rp24,900 / 38,900 / 116,900), an inconsistency. | No | 0% |
| Hostinger global [21] | Premium 2.99 intro / 10.99 renewal (no ecommerce). Unlimited 3.99 / 16.99. Pro 7.99 / 25.99. | No | 0% |
| Ecwid [24] | Starter 5 (10 products), Venture 35 (29 yearly), Business 65 (49), Unlimited 149 (119) | **No** (removed 2025) | 0% |

Interpretation: in local terms, Shopify Basic at about USD 21–24 costs roughly 7–13x a Hostinger Indonesia store. Regional players cited in the sibling notes sit in between (for example LnwShop at USD 7–22).

### 2.3 Local payments per country (facts)

| Player | ID | VN | TH | MY | SG | PH |
|---|---|---|---|---|---|---|
| Shopify [9][11][12][46] | Third-party: Xendit app, Midtrans (snippet). 2% fee on Basic. | Third-party only (Airwallex, PayPal per vendor blogs, snippet) | Third-party. PromptPay not in Shopify checkout via Stripe (community, 2024-12) [46]. A PromptPay Checkout app launched 2025-08-18 with 0 reviews (snippet). | Third-party (Billplz, SenangPay, HitPay, per vendor blogs, snippet) | **Shopify Payments available** | Third-party (PayMongo: GCash, Maya, GrabPay; HitPay) [12] |
| Wix [13] | PayPal, Xendit, Paymentwall, HitPay | PayPal, Paymentwall only | PayPal, Rapyd, Atome, Paymentwall, Stripe | PayPal, Stripe, Atome, HitPay | PayPal, Stripe, Braintree, Oceanpayment, Rapyd, WeChat Pay, Atome, TripleA, HitPay | PayPal, Xendit, Paymentwall, HitPay, DragonPay |
| Squarespace [17][18] | Not possible (no Stripe or Squarespace Payments account; IDR unavailable with PayPal) | PayPal only (VND not a store currency) | Stripe, PayPal | Stripe, PayPal | Stripe, PayPal | PayPal (Stripe not listed for PH) |
| Webflow [18][20] | Stripe "Preview" | No Stripe | Stripe | Stripe (no application fees in MY, so Plus/Advanced only; snippet) | Stripe | No Stripe |
| WooCommerce [41][42] | Midtrans, Xendit (QRIS, VA, OVO, DANA, ShopeePay, Alfamart and Indomaret) | Xendit (VND listed) plus local plugins (**unverified**) | Xendit (THB) | Xendit (MYR) | Xendit (SGD) | Xendit (GCash, QRPh, 7-Eleven, Cebuana, BillEase) |
| Hostinger [23] | Stripe/PayPal-type methods only named; no QRIS/COD named | **unverified** | **unverified** | **unverified** | **unverified** | **unverified** |
| Ecwid [53] | Xendit (2021 partnership; Xendit's current plugin docs no longer list Ecwid, so **unverified** today) | **unverified** | **unverified** | HitPay (FPX, DuitNow), iPay88 | HitPay (PayNow) | HitPay (GCash, QRPh), iPay88 |
| Canva [27] | PayPal Payment Links only (link out) | same | same | same | same | same |

Cash on delivery: no global builder ships a COD workflow with courier remittance. On Shopify, COD is a manual payment method (PH guides, snippet).

### 2.4 Local shipping (facts)

- **Shopify:** local carriers come only through apps.
  - Biteship (Indonesia; 5.0 from about 12 reviews, snippet).
  - Ninja Van (4.0 from 25 reviews; MY/SG reviewers; launched 2022-12-26) [49].
  - EasyParcel (4.0 from 10 reviews, with a 30% one-star share) [48].
  - Store Leads shows that SG and PH Shopify stores mostly detect US carriers (FedEx, UPS) at under 4% of stores [29][31]. Interpretation: local carrier integration is not visible on most stores.
- **WooCommerce (ID):** an official JNE plugin, plus multi-courier plugins (Epeken, AgenWebsite, SiteKargo, Jubelio Shipment) covering JNE, J&T, SiCepat, AnterAja and others. Some are paid or need a license [43].
- **Wix, Squarespace, Webflow, Framer, Canva, Hostinger, Ecwid:** I found no native SEA courier integration in the sources checked. **Unverified** beyond this.

### 2.5 Languages (admin UI and storefront)

| Player | Admin UI | Storefront and checkout |
|---|---|---|
| Shopify | ID, VI, TH, MS; **no Filipino** [10] | 49 checkout and theme languages incl. ID, VI, TH, MS; **no Filipino** [26] |
| Wix | TH, ID, VI; no MS, no Filipino [14] | Multilingual storefront: SEA coverage **unverified** |
| Squarespace | No SEA language (snippet) | **unverified** |
| WooCommerce | WordPress translations for ID/VI/TH/MS exist; completeness **unverified** | Translatable; quality depends on the theme |
| Hostinger | Local Indonesian site and checkout pages [23]; hPanel language list **unverified** | **unverified** |
| Ecwid | **unverified** | Multi-language storefront only on Business and above [24] |
| Framer, Webflow, Canva | Canva UI is localized (**unverified** list). Framer and Webflow: English (**unverified**). | Framer and Webflow support localization add-ons (**unverified** pricing) |

### 2.6 Master comparison table

| Player | Status | Target user | Countries | Pricing (date checked 2026-12-16) | Free plan | Editor model | Templates | Mobile editing | Local payments | Local shipping | Marketplace integration | Languages | Strengths | Weaknesses | Real user complaints |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shopify | Active | SMB to enterprise merchants | All 6 (local pricing in 5; VN in USD) | Basic about USD 21–30, Grow about USD 56–101, Advanced about USD 307–408 per month (2.2) [3]-[8] | No (USD 1-ish for 3 months) | Sections and blocks theme editor | Large theme store; local relevance low (**unverified** counts) | iOS/Android app (4.7 from about 45K ratings): products, orders, discounts, "store appearance" [50]. Full theme editing on mobile **unverified**. | Shopify Payments SG only. Elsewhere apps plus 2/1/0.6% fee. | Apps (Biteship, Ninja Van, EasyParcel) | Third-party apps (Easy Shopee/Lazada/TikTok, 4.7 from 113, USD 5–49) [45] | Admin ID/VI/TH/MS; no Filipino [10][26] | Ecosystem, checkout, scale; 17,984 SG stores [29] | Fees stack; payment and shipping via apps; no Filipino | PromptPay missing (TH 2024-12) [46]; IDR currency hassle (ID 2024-01) [47]; AI-only support, payout issues (App Store) [50] |
| Wix | Active | Small businesses, creators | Global; SEA via PayPal/Stripe/HitPay/Xendit | USD 17–159 per month yearly (snippet). Local prices **unverified**. Price rises announced [15]. | Yes (no checkout) | Free-form canvas plus AI editor | Large; local relevance **unverified** | Wix Owner app (details **unverified**; App Store page 404) | Varies by country; VN only PayPal/Paymentwall [13] | None native found | None native found | Admin TH/ID/VI; no MS/Filipino [14] | Design freedom; many gateways in SG | No Wix Payments in SEA; VN weak | Trustpilot 3.4 from 29,669: surprise renewals, withheld payouts, AI editor changes layouts unasked (Nov–Dec 2026) [51] |
| Squarespace | Active | Design-led creators | Effectively SG/MY/TH | USD 19–139 [16] | No | Sections (Fluid Engine) | Polished; Western | App (**unverified**) | Stripe/PayPal; none in ID [17] | None | None | No SEA admin language | Design quality | Not usable for ID/VN/PH commerce | None SEA-specific found |
| Framer | Active | Designers, startups | Global | USD 0–30 [19] | Yes | Free-form canvas plus AI | Designer marketplace | No (desktop) **unverified** | None native | None | None | English (**unverified**) | Design, speed | No commerce | n/a |
| Webflow | Active; commerce stagnant | Agencies, designers | Global | Ecommerce USD 29–212 [20] | Starter site | Free-form canvas (box model) | Designer marketplace | No (**unverified**) | Stripe only (none in VN/PH) | None | None | English (**unverified**) | Pixel control | Steep learning curve; commerce de-prioritized [28] | Subscriptions removed 2026-01-29 (third-party, snippet) |
| Canva Websites | Active | Everyone who uses Canva | Huge SEA reach (PH, ID; snippet) | Free on a Canva domain | Yes | Free-form canvas (design to page) | Thousands of Canva templates | Yes, Canva mobile app (**unverified** for websites) | PayPal Payment Links only [27] | None | None | Canva UI localized (**unverified**) | Reach, ease | No cart, catalog or orders | n/a |
| WooCommerce | Active | DIY or agency-built stores | All 6; dominant in VN [30] | Free software plus hosting | Software free | WordPress blocks or page builders | Thousands of themes | WP app (limited; **unverified**) | Best SEA coverage via plugins [41][42] | ID courier plugins [43] | Via third-party plugins (**unverified**) | Translatable | Control, local plugins, no platform fee | Needs hosting, setup, maintenance | Plugins stop being maintained (OngkosKirim.id, snippet) [43] |
| Hostinger Website Builder | Active | Budget first-time site owners | ID page verified; other SEA sites **unverified** | ID: Rp32,900–155,900 (USD 1.79–8.46) per month [23] | No | Drag-and-drop plus "Agentic" AI | 350–800+ (inconsistent claim) [21] | **unverified** | Stripe/PayPal-type; no QRIS/COD named [23] | None found | None | ID localized site | Price, AI | Basic commerce, 500-product cap (review sites, snippet) | Weak categories and filters; Hostinger-branded emails in Horizons (Product Hunt, snippet) |
| Ecwid | Active; free plan removed | SMBs adding a store to an existing site | Global; SEA via HitPay/iPay88 | USD 5–149 per month [24] | **No** (since 2025) | Store widget plus Instant Site | Few | Mobile app from Venture [24] | HitPay MY/SG/PH; iPay88 [53] | None found | Amazon/eBay/Walmart only, not SEA marketplaces [24] | Multi-language store from Business [24] | Embeddable anywhere; 0% fee | Price rises; SEA marketplaces absent | Trustpilot 2.7: free-plan removal, price rises, 90-day cancel terms (2025-12 to 2026-10) [44] |
| Linktree Shops | Active, US-only | Creators | US | n/a | Yes | Link list | n/a | App | Cards (per competitor claim, snippet) | None | None | n/a | Reach | Affiliate shop only; not in SEA [52] | n/a |
| Shopify Linkpop | **Shut down 2025-07-07** [22] | Creators | — | — | — | — | — | — | — | — | — | — | — | — | — |

### 2.7 Complaint patterns (SEA-specific where possible)

1. **Local payment friction.**
   - TH: a merchant could not show PromptPay in Shopify checkout. Shopify support said it was not yet available, and a community reply said Stripe methods other than cards cannot be used in Shopify checkout (2024-12-14/20) [46].
   - ID: the IDR checkout forces extra currency apps, and the merchant has asked for Shopify Payments in Indonesia repeatedly (2024-01-26) [47].
   - ID: Wix lacks QRIS and bank transfer (HitPay blog, vendor-biased, snippet).
2. **Fee stacking.**
   - Fact: Shopify charges 2% on Basic when the merchant uses a third-party gateway, on top of gateway fees [3].
   - A Thai example totals about 3.65% before VAT (Omise 1.65% + Shopify 2%) (ecommerce-platforms.com TH, snippet).
   - Malaysian comparisons frame the 2% as equal to a local platform's monthly fee at RM3,000 in sales (EasyStore blog, biased, snippet).
3. **Shipping-app reliability (SG/MY).**
   - EasyParcel for Shopify: buggy, missing orders, duplicate charges, slow support (SG reviews 2024-11-23 and 2025-08-04) [48].
   - Ninja Van for Shopify: generic errors (MY, 2025-11-28) and unanswered billing requests (SG, 2025-01-22) [49].
4. **AI-first or unreachable support.** Shopify App Store reviews [50]; Wix Trustpilot (Dec 2026) [51].
5. **Billing surprises and price hikes.**
   - Wix: auto-renewals and domain charges (Trustpilot, Nov–Dec 2026) [51].
   - Ecwid: free plan removed and repeated USD 5–10 increases (2025-12 to 2026-02) [44].
6. **AI editor overreach.** Wix reviewers say the AI editor changed layouts and colours they did not ask for, and that they could not switch out of it (2026-12-12/13) [51].

### 2.8 Local-language queries used

- Bahasa Indonesia: "Shopify pengalaman seller Indonesia mahal biaya aplikasi keluhan"; "Wix Indonesia toko online pengalaman lambat mahal pembayaran tidak tersedia"; "WooCommerce plugin ongkos kirim Indonesia JNE J&T plugin Midtrans Xendit".
- Vietnamese: "Shopify Việt Nam bán hàng có nên dùng thanh toán phí cổng thanh toán khó khăn".
- Thai: "Shopify ไทย ร้านค้าออนไลน์ ข้อเสีย ค่าธรรมเนียม ชำระเงิน PromptPay".
- Malay: "kedai online sendiri Shopify vs EasyStore Malaysia pengalaman peniaga mahal".
- Filipino/Tagalog: "sariling online store Shopify Wix Pilipinas mahal GCash seller karanasan".
- Result: the local-language results were dominated by vendor blogs (HitPay, Airwallex, WorldFirst, EasyStore). There were few first-hand seller posts.

### 2.9 How crowded is the own-store market (global players in SEA)?

**Rating: Medium-High overall. High in SG; Medium in MY, PH, ID and TH; Medium in VN (crowded by WooCommerce and local players rather than global SaaS).**

Store Leads live stores (Q4 2026 to date; pages updated 2026-12-11 where stated) [29]-[40]:

| Country | Shopify | WooCommerce |
|---|---|---|
| SG | 17,984 | 10,862 |
| PH | 10,345 | 4,468 |
| MY | 9,369 | 18,183 |
| VN | 6,948 | 55,863 |
| ID | 4,602 (Q3 5,272) | 19,834 |
| TH | 4,529 | 9,136 |

- Interpretation: relative to population, SG is saturated with Shopify stores. ID, TH and VN have few SaaS own-stores, which means either low demand or an unmet need. That fits the hypothesis that sellers stay on marketplaces and chat.
- Interpretation: the Indonesian Shopify count fell in Q4 to date. Q4 is a partial quarter, so this is not conclusive.
- Interpretation: global players are numerous, but few are SEA-fit. Only Shopify and WooCommerce are serious in all six countries.

### 2.10 Gaps no global player fills well for small non-technical sellers

1. **Local payments built in, with no extra platform fee.** QRIS, PromptPay, DuitNow/FPX, GCash/QRPh and VietQR all need apps or plugins, and Shopify adds 2% on Basic outside SG.
2. **COD as a first-class flow** (courier remittance and reconciliation). Nobody does this natively.
3. **Local couriers built in** (J&T, JNE, SiCepat, Ninja Van, Flash, GHN, LBC). On global builders these are third-party apps with mixed reviews.
4. **Native marketplace import and sync** (Shopee, Lazada, TikTok Shop, Tokopedia). On global builders this is a paid add-on at best, and absent outside Shopify.
5. **Filipino-language admin and checkout.** No global player offers it.
6. **Low price with a real store.** Hostinger is cheap but commerce-thin. Shopify is about USD 21–30 per month before apps and fees. Ecwid no longer has a free plan.
7. **A mobile-first editor that edits the storefront itself**, not just products and orders. Mobile design editing is **unverified** or weak across the players.
8. **Human, local-language support.** Complaints about AI-only support recur.

---

## 3) Sources

1. https://www.x-rates.com/table/?from=USD&amount=1 (X-Rates, 2026-12-16 06:01 UTC)
2. https://open.er-api.com/v6/latest/USD (ExchangeRate-API, 2026-12-16 00:02 UTC)
3. https://www.shopify.com/id/pricing (Shopify, undated, accessed 2026-12-16)
4. https://www.shopify.com/th/pricing (Shopify, undated, accessed 2026-12-16)
5. https://www.shopify.com/vn/pricing (Shopify, undated, accessed 2026-12-16)
6. https://www.shopify.com/my/pricing (Shopify, undated, accessed 2026-12-16)
7. https://www.shopify.com/sg/pricing (Shopify, undated, accessed 2026-12-16)
8. https://www.shopify.com/ph/pricing (Shopify, undated, accessed 2026-12-16)
9. https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries (Shopify Help, undated, accessed 2026-12-16)
10. https://help.shopify.com/en/manual/your-account/languages (Shopify Help, undated, accessed 2026-12-16)
11. https://apps.shopify.com/payments-by-xendit (Shopify App Store, launched 2022-03-14, accessed 2026-12-16)
12. https://apps.shopify.com/secure-payments-via-paymongo (Shopify App Store, snippet only)
13. https://support.wix.com/en/article/available-payment-providers-in-your-country (Wix, updated 2026-11-13)
14. https://support.wix.com/en/article/languages-available-in-wix (Wix, updated 2026-10-20)
15. https://support.wix.com/en/article/upcoming-changes-to-wix-premium-plan-pricing (Wix, updated 2025-11-19)
16. https://www.squarespace.com/pricing (Squarespace, undated, accessed 2026-12-16)
17. https://support.squarespace.com/hc/en-us/articles/205811248 (Squarespace, updated 2026-08-28)
18. https://stripe.com/global (Stripe, undated, accessed 2026-12-16)
19. https://www.framer.com/pricing (Framer, undated, accessed 2026-12-16)
20. https://webflow.com/pricing (Webflow, undated, accessed 2026-12-16)
21. https://www.hostinger.com/website-builder (Hostinger, undated, accessed 2026-12-16)
22. https://taplink.at/en/blog/linkpop-over.html ; https://bitbybit.studio/blog/linkpop-alternatives-for-shopify-best-link-in-bio-tools-after-shutdown/ (third-party blogs, snippet only)
23. https://www.hostinger.com/id/website-toko-online (Hostinger, undated, accessed 2026-12-16)
24. https://www.ecwid.com/pricing (Ecwid by Lightspeed, © 2026, accessed 2026-12-16)
25. https://fitsmallbusiness.com/ecwid-review/ ; https://pricingsaas.com/companies/ecwid/diffs/2025Q1 (third-party, snippet only)
26. https://help.shopify.com/en/manual/international/languages/requirements (Shopify Help, undated, accessed 2026-12-16)
27. https://www.paypal.com/sg/brc/article/canva-paypal-payment-links (PayPal, 2026-08-21)
28. https://webflow.com/blog/webflow-conf-2026-announcements (Webflow, 2026-09-02)
29. https://storeleads.app/reports/shopify/SG/top-stores (Store Leads, updated 2026-12-11)
30. https://storeleads.app/reports/woocommerce/VN/top-stores (Store Leads, updated 2026-12-11)
31. https://storeleads.app/reports/shopify/PH/top-stores (Store Leads, updated 2026-12-11)
32. https://storeleads.app/reports/shopify/MY/top-stores (Store Leads, updated 2026-12-11)
33. https://storeleads.app/reports/shopify/TH/top-stores (Store Leads, updated 2026-12-11)
34. https://storeleads.app/reports/shopify/VN/top-stores (Store Leads, updated 2026-12-11)
35. https://storeleads.app/reports/shopify/ID/top-stores (Store Leads, updated 2026-12-11)
36. https://storeleads.app/reports/woocommerce/ID/top-stores (Store Leads, Q4 2026 to date, accessed 2026-12-16; its QoQ label conflicts with its table)
37. https://storeleads.app/reports/woocommerce/TH/top-stores (Store Leads, updated 2026-12-11)
38. https://storeleads.app/reports/woocommerce/MY/top-stores (Store Leads, Q4 2026 to date, accessed 2026-12-16; its QoQ label conflicts with its table)
39. https://storeleads.app/reports/woocommerce/PH/top-stores (Store Leads, Q4 2026 to date, accessed 2026-12-16; its QoQ label conflicts with its table)
40. https://storeleads.app/reports/woocommerce/SG/top-stores (Store Leads, updated 2026-12-11; its QoQ label conflicts with its table)
41. https://wordpress.org/plugins/midtrans-woocommerce/ (WordPress.org, v2.32.4 2026-11-26)
42. https://wordpress.org/plugins/woo-xendit-virtual-accounts/ (WordPress.org, v8.1.0 2026-12-02)
43. https://wordpress.org/plugins/jne-shipping-official/ ; https://wordpress.org/plugins/epeken-all-kurir/ ; https://wordpress.org/plugins/ongkoskirim-id/ (WordPress.org, snippet; undated, accessed 2026-12-16)
44. https://www.trustpilot.com/review/ecwid.com (Trustpilot, reviews 2025-12 to 2026-10, accessed 2026-12-16)
45. https://apps.shopify.com/shopee-channel (Shopify App Store, launched 2019-06-04, accessed 2026-12-16)
46. https://community.shopify.com/t/promptpay-thailand/380859 (Shopify Community, 2024-12-14 to 2025-01-26)
47. https://community.shopify.com/t/what-is-the-best-free-payment-gateway-for-use-in-indonesia/196064/12 (Shopify Community, post 2024-01-26)
48. https://apps.shopify.com/easyparcel-delivery-made-easy/reviews (Shopify App Store, reviews 2023-04 to 2026-12, accessed 2026-12-16)
49. https://apps.shopify.com/ninja-van-app (Shopify App Store, launched 2022-12-26, accessed 2026-12-16)
50. https://apps.apple.com/us/app/shopify-your-ecommerce-store/id371294472 (Apple App Store, accessed 2026-12-16)
51. https://www.trustpilot.com/review/www.wix.com (Trustpilot, reviews Oct–Dec 2026, accessed 2026-12-16)
52. https://techcrunch.com/2025/04/23/linktree-rolls-out-a-suite-of-monetization-features-for-creators/ (TechCrunch, 2025-04-23)
53. https://hitpayapp.com/ecwid (HitPay, dated 2026-12-16); https://www.ecwid.com/apps/featured/ipay88-philippines (Ecwid, snippet); https://docs.xendit.co/integrations/ecwid (Xendit, 2025-08-12; does not list Ecwid)
54. https://www.trustpilot.com/review/shopify.com (Trustpilot, TrustScore 1.2 from 5,463, mostly shopper complaints; accessed 2026-12-16; weak signal only)

## 4) Gaps and open questions

- Wix local-currency pricing in SEA (the page did not render): **unverified**.
- Hostinger pricing and payment methods for the VN, TH, MY and PH sites: **unverified**. The ID page has inconsistent prices (visible text vs JSON-LD).
- Whether Shopify's mobile app can edit theme sections (not just products and orders): **unverified**.
- Canva Websites: official confirmation of no native commerce (canva.com returned 403). Canva SEA user numbers are snippet-only.
- Webflow User Accounts and subscriptions sunset on 2026-01-29: confirm in Webflow's help center.
- Shopify Linkpop shutdown reason: not found.
- No Reddit, Kaskus, Pantip, Lowyat or PinoyExchange threads surfaced. A direct forum crawl would strengthen the complaint evidence.
- Shopify SG Grow price (S$132 monthly) looks anomalous and should be re-checked.
- Store Leads counts are crawler estimates with internal inconsistencies. They need a cross-check (BuiltWith, AfterShip).
- Global omnichannel players with a web store (for example Zoho Commerce, BigCommerce) were not covered. The regional ones (SHOPLINE, EasyStore, SiteGiant) are in the sibling notes.
