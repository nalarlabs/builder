# Market validation and beachhead recommendation

Web builder for Southeast Asian (SEA) marketplace sellers. Phase 1 research synthesis, written 2026-12-16 for the founders. This is a checkpoint document: it needs human approval before any product work starts.

How to read this document:
- **Fact** = a number or event from a source, cited as [n] (see section 8).
- **Estimate** = arithmetic by a researcher, with assumptions shown in the cited notes.
- **Interpretation** = our reading of the facts.
- **unverified** = a researcher could not open a primary or reputable source.

---

## 1. Bottom line

1. **The thesis is weak as stated.** The fee half is strongly supported: for a small fashion seller on Shopee, the illustrative take rate rose roughly 1.4x (Philippines) to 5x (Vietnam, core fees) since 2023–2024 (Estimates, table 3a-2) [1][2]. The "so they move to their own stores" half is not: in none of the six countries did we find data showing small sellers moving to their own websites. They raise prices, lobby, quit, or shift to TikTok Shop, chat apps and live selling. In Indonesia only 1.77% of e-commerce businesses sell through their own website, down from 2.09% [3][4].
2. **Per country:** Indonesia, Vietnam, Thailand and Malaysia are **moderate** (real pain, some own-channel pull, crowded tools). The Philippines and Singapore are **weak** (own-store counts flat in the Philippines; own stores in Singapore exist but are not fee-driven).
3. **Reframed thesis the evidence does support:** fee pain makes sellers want a cheap channel they own *next to* the marketplace, mainly to serve buyers who already message them and buy again. The product that fits is a good-looking store that also works as a chat-order link (LINE, WhatsApp, Zalo), with local QR payments and courier booking built in, for brands and repeat-purchase sellers. Sell it as "your own channel next to Shopee", not "leave Shopee".
4. **Beachhead: Thailand, by a narrow margin.** It scores 3.53 of 5 on our base weights, first of six, and stays first or second under four of five alternative weightings. Reasons: the best-documented fee pain (the regulator counts 10 Shopee fee rises since 2022) [5], the strongest own-channel signal (own website or app carried 23.6% of operators' online sales in 2023, all industries and firm sizes, not small sellers) [6], prepaid payments (cash on delivery only 7.9%) [6], and a fee rollback that ends 31 May 2027, around when we could launch [7]. The lead over Indonesia is only 0.10, and Thai is the hardest UI language in the set. **Next: Indonesia** (largest market, chat-first) **and Malaysia** (easiest entry, higher willingness to pay). If the founders are based in Indonesia or Malaysia, that country becomes primary instead (section 5e). Either way, run the 15 seller interviews in section 7 before building.

---

## 2. Method

**Date.** Research notes were compiled 2026-12-15 and 2026-12-16. This synthesis was written 2026-12-16.

**Inputs (all read in full).**

| Input | What it covers |
|---|---|
| `notes/country-id.md`, `country-vn.md`, `country-my.md`, `country-th.md`, `country-ph.md`, `country-sg.md` | Six country deep-dives on one template: A pain, B behavior, C opportunity, D barriers, E competition, F verdict, G suggested scores |
| `notes/thesis-skeptic.md` | A designated skeptic's case against the thesis |
| `notes/competitors-vn-th.md`, `notes/competitors-my-sg-ph-regional.md`, `notes/competitors-id.md` | Own-store builders, chat-order tools and omnichannel suites per country |

Not used: `competitors-global.md` and the payments, editor-UX and tech notes. They cover other questions.

**How scores were set.**
1. Each country researcher suggested 1–5 scores with a confidence level (section G of each note). The Thailand note has no section G, so we set all Thailand scores ourselves from its evidence.
2. We normalized scores across countries so the same evidence gets the same score everywhere. Every change is listed in 5b with the reason.
3. We proposed weights before computing totals, then tested five alternative weightings.

**Confidence levels.** H (high) = several reputable sources opened and consistent. M (medium) = one reputable source, or several secondary sources (vendor blogs, press quoting vendors). L (low) = mostly unverified, vendor claims, or memory.

**Limits (read these).**
- Every researcher ran out of shared web-search budget partway through. Later evidence came from opening known pages directly.
- Local-language coverage is uneven: good for Indonesia, Vietnam and Thailand; partial for Malaysia; thin for the Philippines; **none** for Singapore (no Chinese or Malay searches ran).
- Seller voices come mostly from news articles quoting sellers. Forums (Pantip, Kaskus, Lowyat, Reddit) and Facebook seller groups were mostly not reachable.
- Many tool "user" figures are vendor claims, not independent counts.
- Market-size editions differ (e-Conomy SEA 2025 vs 2026; government figures). Malaysia's e-commerce size could not be verified at all.
- Each note used its own exchange rate. We quote local currency plus the USD figure from the note.
- StoreLeads assigns a store's country by inference, so counts are indicative.
- **No primary research with sellers has been done yet.** Willingness to pay is the least-evidenced criterion in every country.
- **Our own design choices carry no source:** weights, scores, interview thresholds, sample sizes and incentive amounts in sections 5–7 are proposals, not market data.

---

## 3. Country comparison

Same metrics for every country. Facts first; interpretation is labeled.

### 3a. The pain

**Table 3a-1. Marketplace fee changes, 2023–2026 (selected, non-Mall sellers unless noted)**

| Country | 2023–2024 | 2025 | 2026 | Relief or regulator action |
|---|---|---|---|---|
| Indonesia | Lazada commission Cat A 6% → 8% (Sep 2024) [8]. Tokopedia service-fee cap 6.5% → 10% (Sep 2024) [9] | Tokopedia/TikTok Shop new "dynamic commission" ~4–6%, cap Rp40k per item (Jun) [10]. Shopee new Rp1,250 per-order fee (Jul) [11] | Shopee admin fee fashion 4.25–9% (Jan) [12]. TikTok Shop logistics fee charged to sellers (May) [13]. Shopee free-shipping programme fashion 5.5% → 7.5% (May) [14]. Dynamic commission beauty 4% → 7%, cap Rp40k → Rp650k (May) [15][16]. 0.5% income tax withheld by four marketplaces (from 1 Oct) [17][18] | Written fee contracts and seller approval for fee changes (Permendag 19/2026) [19]. At least 50% off service fees for verified micro and small sellers from 25 Oct 2026 [20] |
| Vietnam | Shopee 4% fixed fee extended to all sellers; payment fee 4% → 5% (Jul 2024) [21] | Shopee category fees up to ~10% (Apr) [22][23]. Shopee 3,000 VND per order (Jul) [24]. Platforms withhold 1% VAT + 0.5% income tax (Jul) [25]. Shopee beauty and FMCG 11.78% → 14% (Dec) [26] | Shopee transaction fee → 6% (May) [2]. TikTok Shop transaction fee 5% → 6% (May) [27]. TikTok Shop beauty commission 17.8% → 19.8% (Aug) [28] | Competition commission made Shopee postpone a 1% "display maintenance" deduction (May 2026) [29] |
| Malaysia | Shopee commission 2% → 2.5–4% (Jan 2023) [30]. Shopee transaction fee 2.0% → 3.5% (Aug 2024) [31]. TikTok Shop transaction fee 2.16% → 3.78% (Sep 2024) [32] | Shopee SPayLater fee 3.5% → 4.5% (May) [33]. Shopee RM0.50 per-order fee (Jul) [34]. Lazada commission up to 22.5% (Nov) [35] | TikTok Shop RM0.50 per-order fee (Feb) [36]. Shopee fashion 14–17% without Cashback programme (Aug) [37] | RM0.50 fee waived under 100 orders a month [38]. Essentials commission cuts by Shopee and by TikTok Shop with the trade ministry (Jun–Jul 2026) [39][40] |
| Thailand | Shopee commission 2.14% → 4.28% (Apr 2023; snippet only, unverified) [41]. Shopee headline take 10% → 13% (Jul 2024) [42] | Shopee +0.6–1.0 points plus ฿1 per order (Sep). Lazada +2 points (Sep). TikTok Shop new growth fee 5.35–6.42% (Oct) [43] | Shopee raised fees three times: 7 Apr, 1 Jun, 4 Aug [44][45][46]. Shopee non-Mall maximum 13.38% → 14.98% (Jun) [45]. Lazada ~+2% (Aug) [47] | Regulator froze increases 27 Aug 2026 – 27 Feb 2027 [5]. Rollback to 1 Jan 2026 rates, 1 Dec 2026 – 31 May 2027, for ~1.2M small sellers [7][48] |
| Philippines | Shopee 1% programme discount removed (Jan 2024) [49]. Shopee commission 5–6.5% (Apr 2024) [50][51]. 0.5% effective tax withheld above ₱500k a year (Apr 2024) [50][52] | Shopee commission +1–3 points (Jun; secondary source) [53][54]. Shopee and Lazada ₱5 per-order fee (Sep) [55]. TikTok Shop ₱5 fee, charged at ₱3 (Dec) [56] | Shopee "Seller Growth Support Fee" 1–1.5% (May) [57][58]. TikTok Shop full ₱5 (Sep) and growth fee 1–1.5% (Nov) [59][60] | ICT Secretary said his team would study the ₱5 fee; no action reported [55] |
| Singapore | Shopee c.2024: 3.82% commission + 2% transaction fee [61] | Shopee transaction fee 3.27% (by Oct) [62] | Lazada +3 points (Feb) [63]. Shopee Promo Xtra programme 3.27–5.45% (May) [64][65]. Shopee non-Mall general 11.99% → 14.17% outside the programme (Aug) [64][66] | None found |

Regulator-counted scale (Thailand): 10 Shopee increases since 2022 (+433% cumulative) and 7 at Lazada (+367%) [5].

**Table 3a-2. Illustrative total take rate, small non-Mall fashion seller on Shopee (all Estimates by the country researchers)**

| Country | Example order | Then | Now | Change | Cross-check from sellers or trackers |
|---|---|---|---|---|---|
| Indonesia | Rp100,000; joins "optional" programmes | 2023: ~9–11% before ads; ~12–14% with ads [8][9] | ~21% before ads; ~26% with ads [12][11][14] | ~2x | Sellers keep ~70% now vs up to 92% in 2024 [67]; total deductions 25–30% [68] |
| Vietnam | 200,000 VND; no ads | 2023: core ~4%; ~10–13% with programmes [21][28] | Core ~19.5% (range 16.5–24%); ~25% with Voucher Xtra; plus 1.5% tax withheld [2][24][25] | Core ~5x; ~2x with programmes | Seller estimates 24.5–30.5% in fees, 40–45% with ads [69][23] |
| Malaysia | RM50; 100+ orders a month | 2023: 6.36% [30][70] | 19.98–23.22% (no Cashback); 23.22–25.38% (in Cashback) [37] | ~3–4x | A brand founder puts platform costs at 18–23% of revenue [71] |
| Thailand | ฿300; joins programme | 2023 H2: mandatory ≈7.5–8.6%; ≈11.5–13.6% with programme (partly assumed) [41] | Aug 2026 peak: mandatory ≈19.4–20.7%; ≈24.8–29.2% with programme. During rollback: mandatory ≈15.3% [1][47][44] | Mandatory ~2.3–2.7x | Association members report total take of 22–40% [72] |
| Philippines | ₱500; past new-seller exemptions | 2023: ~10.3–11.8% with free-shipping programme [73][49] | ~14.7% (low case) to ~20.8% (high case) [58][1][53] | ~1.4–1.8x | Tracker: 17.28–17.91% + ₱5 [1]; a seller: 20–25% incl. VAT and refunds [74] |
| Singapore | S$30 | c.2024: 5.8% mandatory; 6.2% in programme [61] | 15.7–17.4% mandatory; 19.6% in Promo Xtra (20.7% on campaign days) [1][64][66] | ~2.7–3.4x | TikTok Shop is now cheaper: 10.36–11.45% vs Lazada 14.17% [75][76] |

Caveats: the 2023 baselines are partly assumed in Vietnam (payment fee) and Thailand (transaction and programme fees). Singapore's earliest verified baseline is c.2024. Ads, affiliates and returns are excluded unless stated.

**Table 3a-3. How sellers reacted**

| Country | Visible complaint | Government or regulator | Measured exits or consolidation | Where diversification goes | Evidence of moving to own websites |
|---|---|---|---|---|---|
| Indonesia | MSME minister gets complaints almost daily [77]. "Just leave for now" press stories [68] | Two new regulations; 50% discount live [19][20]. TikTok Shop raised fees after the minister asked it not to [15] | None quantified | WhatsApp (incl. Channels), Telegram, live selling, offline [67][78][79] | Brands M231 and Mayoutfit push buyers to official sites [78]. Own-website share 1.77% (2023), falling [4] |
| Vietnam | National press; ~70% of small sellers did not clearly understand the fees [80] | Competition commission intervened [29]; trade ministry monitoring [69] | Shops with orders −20.25% (~165,000) in 2024 [81]; Shopee sellers −32% to ~210,000 in 2025 [82]; then +14% to 613,800 in H1 2026 [83] | Facebook, Zalo, Instagram, TikTok [22][84][69] | Named in lists, never measured [84][81]. A 15k-seller survey did not list own websites among top expansion plans [85] |
| Malaysia | Petition with 844 signatures [86]; Facebook group complaints [33] | Minister: regulation needed; bill planned [71] | None quantified | TikTok Shop, WhatsApp order forms, agent networks [87][88] | Vendor anecdotes only [89][90] |
| Thailand | 96% of 500+ surveyed operators name fees their top problem [72]; ~8–9K operators in one Facebook group [72] | Freeze and six-month rollback [5][7] | None quantified | TikTok Shop (video sellers +175% to 850K) [91]; LINE chat | No quantified evidence; "escape the fee" content comes from agencies and builders [92][93] |
| Philippines | Facebook seller forums; sellers tagged the trade department [55] | Statement only [55] | None found | TikTok Shop, video and live (475K sellers, +90%) [94] | Own-store counts flat or down: Shopify +3%, WooCommerce −4%, Wix −6% [95][96][97] |
| Singapore | One Reddit thread, not opened (unverified) [98] | None found | Lazada GMV −23%, Shopee +10%, TikTok Shop +24% (FY2025) [99] | TikTok Shop and live selling [99][100] | Own stores exist (~36,200) but predate the fee rises [101][102] |

**Interpretation.** Pain is real everywhere and loudest in Thailand, Indonesia and Vietnam, where regulators acted. In all six countries the measured response is repricing, lobbying, consolidation or a move to another platform. Not one note found measured migration to own websites.

### 3b. The behavior

| Country | Seller channel mix (survey data) | Own stores, Dec 2026: Shopify / WooCommerce live stores (YoY, Q3 2026) [103][104] | Link, chat-order and landing-page tools (vendor claims) | Video-commerce sellers (2025) |
|---|---|---|---|---|
| Indonesia | E-commerce businesses (2023): instant messaging 95.33%, social media 33.29%, own website 1.77% [4]. Small online sellers using messaging: 69% (n=523) [105] | 4,602 (+27%) / 19,834 (−11%) | Scalev 100K+ active sellers [106]; Mayar ~149,969 businesses [107]; KiriminAja (shipping outside marketplaces) 500K+ members [108] | ~800K (+75%) [109] |
| Vietnam | Registered enterprises (5,000+): social networks 52%, own website 46%, marketplaces 26% [110][111] | 6,948 (+4%) / 55,863 (−15%) | LadiPage 800,000+ customers [112]; Pancake 260,000+ businesses [113] | 650K (+60%) [114] |
| Malaysia | None found (gap) | 9,369 (+15%) / 18,183 (−8%) | OnPay 72,023 users [88]; Orderla 21,000+ merchants [87] | Not found |
| Thailand | Operators, all industries (n=3,440, 2023): marketplaces 24.58%, own website/app 23.60%, social 22.25% of online sales [6] | 4,529 (+30%) / 9,136 (+11%) | LnwShop claims 911,313 shops [115]; Page365 350,000+ shops [116]; LINE has 56M monthly users [117] | 850K (+175%) [91] |
| Philippines | None found (gap) | 10,345 (+3%) / 4,468 (−4%) | PayMongo Storefront and a free courier storefront exist; usage unknown [118][119] | 475K (+90%) [94] |
| Singapore | None found (gap) | 17,984 (+12%) / 10,862 (+3%) | Take App claims 300,000+ merchants worldwide [120] | 80K (+125%) [121] |

Regional facts:
- Shopee, TikTok Shop (with Tokopedia) and Lazada held 98.8% of SEA platform e-commerce in 2025. Content commerce (video and live) grew from 20% to 32% of GMV [122].
- Off-platform experiments convert poorly. A Vietnamese toy seller spent ~20% of revenue on Facebook ads (vs ~10% for in-app ads), and about half of the buyers reached still bought on the marketplace. A supplement seller saw ~10% of parcel-card recipients buy off-platform [123].
- Shopify grew 27% in Indonesia and 30% in Thailand, while WooCommerce shrank in four of six countries [103][104]. Interpretation: existing own-store sellers are moving to hosted tools, a migration within a small base.

**Interpretation.** Thailand and Vietnam have the most own-channel behavior on record, though both figures cover larger firms. Indonesia is chat-first and website-light. Malaysia has a distinct "order form + WhatsApp" culture. The Philippines shows the least own-store pull.

### 3c. The opportunity

| Country | E-commerce GMV | Growth | Seller base | Devices | What sellers already pay for tools (per month) |
|---|---|---|---|---|---|
| Indonesia | US$73B (2025); US$85B (2026 est.), ~38% of SEA-6 [124] | +18% (2025), +16% (2026) [124] | 4.4M e-commerce businesses (2024) [125]; ~800K video sellers [109]; 64–65M MSMEs (unverified) | Phone-first seller stories (Interpretation); data unverified | Berdu Rp75k (US$4.1); OrderOnline Rp149k (US$8.1); Moka POS Rp299k (US$16.2); Shopify Rp445k (US$24.1) [126][127][128][129] |
| Vietnam | US$25B (2025, e-Conomy SEA) [114]; ~US$31B B2C (trade ministry) [130] | +17% (e-Conomy); +25.5% (ministry); top-4 marketplaces +44.1% in H1 2026 [83] | 2.54M household businesses [131]; 601,800 marketplace shops with orders (2025) [82] | 96% of consumers often order by phone [132] | KiotViet with website 330k VND (US$12.69); Sapo Web 499k (US$19.19); Haravan Omni Pro 680k (US$26.15); Webcake free [133][134][135][136] |
| Malaysia | Not verified (gap). Government e-commerce revenue incl. B2B RM1.22 trillion (2024) [71] | Not verified | ~1.1M MSMEs (unverified); 36.1M people, 98% online [137] | Web traffic 50.1% mobile, 48.6% desktop [138] | Orderla RM30 (US$7.2); OnPay RM33–72 (US$8–17); Shopify RM89–99 (US$21–24); EasyStore RM139–249 (US$33–60) [87][88][139][140] |
| Thailand | US$33B (2025) [91] | +22%; ~US$59B by 2030 [91] | ~1.2M small sellers eligible for the rollback, 1.02M of them individuals [7]; ~3.2M MSMEs (unverified) | Not found; LINE-based tools suggest phone-first (Interpretation) | LnwShop ฿242–890; Tellsell ฿390–1,490; Page365 from ฿799; Shopify ฿790; a ~US$12–27 band [141][142][143][144] |
| Philippines | US$24B (2025); US$28B (2026) [145] | +15% (2026); US$54B by 2030 [145] | 1.24M registered MSMEs, 90.66% micro [146]; video order value only US$4.5–5.5 [94] | Cellular connections equal to 99.3% of the population (early 2024) [147] | PayMongo Storefront ₱349 (US$5.5); Prosperna US$29; Shopify ₱1,550 (US$24.3); courier storefront free [118][148][149][119] |
| Singapore | US$9B (2024) [150] | Three-platform GMV +4% (FY2025) [99] | SME count unverified | Not found | Shopify S$29–39 (US$22–30) [151]; HitPay store free + 0.2% [152]; Take App US$29 [120] |

Willingness to pay: no country has a survey of seller software spend. All WTP evidence is price lists and installed bases. The skeptic calls this the biggest open risk.

**Interpretation.** Indonesia is by far the largest pool. Thailand and Vietnam are the next tier and growing fast. Malaysia and Singapore are small, but sellers there already pay US$20–60 a month for store tools.

### 3d. Barriers

| Country | Language (EF English score, rank) | Buyer trust and COD | Small-merchant payments | Logistics for independent stores | Business registration | Unknowns for us as a foreign SaaS |
|---|---|---|---|---|---|---|
| Indonesia | 469, #73 [153]. Bahasa Indonesia UI mandatory | Buyers default to marketplace vouchers [154]; a failed COD costs ~Rp5,000 each way [155] | QRIS 0% fee for micro merchants up to Rp500k [156]; Midtrans QRIS 0.7% [157]. Card/VA gateways for individuals unverified | Biteship 30+ couriers via one API [158]; KiriminAja 21+ couriers, COD with same-day settlement [108] | Business number (NIB) via online system; marketplaces may block unlicensed sellers [19] | Own stores with checkout must register as an electronic system operator (PSE) or risk blocking (law-firm source) [159]; data localisation unverified |
| Vietnam | 489, #62 [160]. Vietnamese UI mandatory | 58% of consumers worry about site or seller reputation [111]; 74% want 50+ reviews before trusting a product (n=200) [161] | payOS: individuals accept VietQR with a national ID only; free tier 1,000 transactions a year [162] | GHN from 15,500 VND per order [163]; GHTK claims 4M+ sellers [164] | Not needed for bank QR [162]; platforms must verify seller identity from 1 Jul 2026 [165] | Data-localisation decree and website notification rules unverified |
| Malaysia | 574, #23 [166]. English usable; Malay and Chinese help | No data (gap) | CHIP: no monthly fee, FPX RM1.00, QR 1.0% [167] | EasyParcel: 60+ couriers, API, COD, from RM4.50 [168] | RM30–60 a year [169]; e-invoicing exempt under RM3m turnover [170] | Not checked |
| Thailand | 406, #107 [171]. Thai UI, support and Thai-script typography mandatory | COD only 7.92% of B2C payments; mobile/internet banking 68.12% (operators, 2023) [6]. Transfer-slip fraud is a seller concern [143] | Omise PromptPay 1.65% [172]. Card gateways for individuals unverified | SHIPPOP: 11 carriers, API, COD from 2% [173] | E-commerce registration with the business department required for the rollback [48] | Foreign Business Act, data-protection law and platform-notification rules unverified |
| Philippines | 565, #25 [174]. English UI fine; Taglish copy helps | Internet Transactions Act: business identity on every e-retailer homepage [175]. COD share unverified | PayMongo QR Ph 1.34%, GCash 2.23%, no monthly fee [118]. Digital payments 57% of retail payment volume (2024) [94] | GoGo Xpress free COD, pouch from ₱80 [119] | Business-name registration plus a mayor's permit [176] | 12% VAT on nonresident digital services [177] |
| Singapore | Not shown on the EF page (unverified). English sufficient | Scam concern high; TikTok-related scams +38% (sponsored source) [178] | PayNow free for individuals [179]; HitPay PayNow 0.65% + S$0.30 [152] | EasyParcel from S$2.45, API [180] | S$100 a year [181] | The PSG grant (closed 29 Sep 2026) required applicant SMEs to have 30% local shareholding; whether its replacement covers store builders is unverified [182][183] |

**Interpretation.** Payments and couriers are solved enough everywhere: an independent store pays roughly 1–3% to accept money against 15–30% marketplace take. The real barriers are buyer trust in unknown sites, language (hardest in Thailand), and compliance in Indonesia (PSE) and the Philippines (ITA).

### 3e. Competition intensity

| Country | Crowding (competitor researchers) | Strongest local own-store or link-store players | Free floor | Shopify entry price | Gap no player fills well (Interpretation) |
|---|---|---|---|---|---|
| Indonesia | **High** on count and price; medium on store quality | Mayar 149,969+ businesses [107]; Scalev 100K+ sellers [106]; Mekari Desty 35K–55K businesses [184]; majoo 45,000+ merchants [185]; Berdu from Rp75k [126] | Desty Store, Jubelio Store, Scalev Free, PosAja (state-owned, free) [186][187][188] | Rp445k (US$24.13) [129] | Guardrailed visual editor; phone editing; flat price with no % take; WhatsApp + COD + QRIS in one checkout |
| Vietnam | **High** | KiotViet 300K+; Sapo 230K+; Pancake 260K+; Haravan 60K+; LadiPage 800K+ [189][190][191][192][193] | Webcake, LadiPage Starter, MISA eShop for small households [136][193][194] | US$25 monthly / US$19 annual [195] | Website at the entry tier; good design without paid themes (US$46–112) [196] |
| Malaysia | **High** | EasyStore RM249 (US$59.58) [140]; SiteGiant from RM125 [197]; Shoppego RM99 [198]; OnPay; Orderla [87] | HitPay store, Take App Basic, Orderla Basic, BigSeller ERP [199][200][201] | RM99 (US$23.69) [139] | Design quality at a micro-seller price; marketplace import at the entry tier |
| Thailand | **Medium-high** | LnwShop 911,313 shops claimed, ฿242–890 [141][115]; Page365 350,000+ [116]; MakeWebEasy 100,000+ [202]; Tellsell, a new LINE-first store builder [142] | LINE MyShop: free, 3.21% payment fee [203] | ฿790 (US$23.26) [144] | A self-serve, good-looking, LINE- and PromptPay-native store (LnwShop's free plan needs staff activation) [141] |
| Philippines | **Medium** | Prosperna from US$29 [204]; EasyStore PH ₱2,499 [205]; PayMongo Storefront ₱349 [118] | HitPay store, Take App Basic, GoGo Xpress storefront [206][119] | ₱1,550 (US$24.25); no Shopify Payments [149][207] | GCash, Maya, QR Ph, COD and courier booking in one place; Filipino admin UI |
| Singapore | **High (small market)** | Shopify 17,984 stores [101]; Shopline S$39 [208]; HitPay; Take App | HitPay store, Take App Basic, Shopify S$0 "Agentic" plan [209][151] | S$39 (US$30.00) [151] | UX quality, not availability |

Failure history of SEA store builders for small sellers: Lummo (TOKKO/LummoShop) liquidated in Sep 2023 after raising about US$147M [210][211]; TokoTalk closed in 2022 [212]; SIRCLO moved to enterprise brands [213]; Shopmatic is effectively dormant after its 2022 acquisition [214]; GoSELL's domain no longer resolves [215]; Shopline's Thai and Philippine sites redirect to its global site [216][217].

**Interpretation.** Every market has many cheap tools. None of the researchers found a player selling a hard-to-break, good-looking store editor, store editing from a phone, or a store that doubles as a chat-order link with local payments and couriers in one flow. That is the gap. Price expectations are low everywhere except Singapore and parts of Malaysia.

---

## 4. Thesis test

Thesis tested: "Rising marketplace fees push SEA SMB sellers toward their own online stores, so a simple own-store builder can win."

### 4a. Key findings (ranked by strength of evidence)

| # | Finding | Confidence | Main evidence |
|---|---|---|---|
| 1 | Marketplace fees rose steeply in all six countries in 2024–2026, mostly through new per-order fees and "optional" programmes rather than headline commission | High | Table 3a-1; Thailand's regulator count [5] |
| 2 | Sellers respond by repricing, lobbying, consolidating or moving to TikTok Shop and chat, not by building websites | High | Tables 3a-3 and 3b; Vietnam prices +33% and ~48k sellers left [218] |
| 3 | Regulators are capping the pain for the smallest sellers (Indonesia 50% discount, Thailand rollback, Vietnam postponement, Malaysia essentials relief) | High | [20][7][29][39] |
| 4 | Own-channel demand concentrates in brands and repeat-purchase sellers | Medium | Mall shops are ~2% of Vietnamese sellers but 30%+ of revenue [218]; Indonesian brands push their own sites [78] |
| 5 | Tools are crowded and cheap everywhere, but no one sells a design-led, hard-to-break store editor | Medium (editors not tested hands-on) | Section 3e |
| 6 | Store builders for micro-sellers have a poor survival record in SEA | Medium | Lummo, TokoTalk, Shopmatic, SIRCLO pivot (3e) |
| 7 | Willingness to pay is unverified everywhere; price anchors sit at roughly US$4–27 a month outside Singapore | Low–Medium | Section 3c |

### 4b. Evidence for and against

| For the thesis | Against the thesis |
|---|---|
| Fees up ~1.4x to ~5x for a small fashion seller (Estimates, table 3a-2) | No country has data showing small sellers moving to own websites (table 3a-3) |
| Regulators in three countries acted on fees [19][29][5] | Indonesia's own-website share is 1.77% and falling [4] |
| Brands openly push buyers to their own sites in Indonesia and Vietnam [78][219] | Top three platforms hold 98.8% of SEA platform e-commerce [122] |
| Thai operators already sell 23.6% online through own websites or apps [6] | Philippine own-store counts flat or shrinking during the fee rises [95][96] |
| Hosted store counts grow: Shopify +27% Indonesia, +30% Thailand [103] | Vietnam's 15k-seller survey: expansion plans are social (28%), marketplaces (23%), TikTok Shop (21%) [85] |
| Malaysia has a paying order-page culture (OnPay 72,023 users) [88] | Platform vouchers give buyers 25–40% off; an own store cannot match that [123] |
| Platform risk is real: Indonesia shut TikTok's shop in 2023 and froze its licence in 2025 [220][221] | Regulation now protects the smallest sellers [20][7] |

### 4c. The skeptic's strongest points, and whether the country evidence answers them

| Skeptic's point | Does the country evidence answer it? |
|---|---|
| 1. Few sellers use own websites and the share is shrinking (Indonesia 2.09% → 1.77%) [3][4] | **Partly, for larger firms only.** Vietnam's 46% [110] and Thailand's 23.6% [6] cover registered or all-size firms, not small sellers. For small sellers, no country contradicts the skeptic. |
| 2. When fees rise, sellers raise prices, consolidate or quit [218][85] | **No, it is confirmed.** Every country note reports repricing and moves to TikTok Shop or chat (table 3a-3). |
| 3. Off-platform experiments convert poorly (half still buy on the marketplace; ~10% parcel-card response) [123] | **Not answered.** No country has conversion data. This must be tested in interviews (section 7). |
| 4. Demand and subsidies stay on the platforms [122][123] | **Confirmed.** Shopee gained share in Singapore despite the highest fee rises [99]; Vietnam is 97% two platforms [222]. |
| 5. Paid traffic does not pay at SEA basket sizes: about US$4–45 per first order from Meta ads (Estimate) [223] | **Not answered, but it shapes the wedge.** An own store only works with traffic the seller already has: repeat buyers, chat contacts, followers. |
| 6. Investor-backed micro-seller store builders failed [224][225] | **Confirmed and extended.** Competitor scans add TokoTalk, GoSELL, Shopmatic and Shopline's retreat (3e). |
| 7. Regulators are going after the pain [226] | **Confirmed, and stronger than the skeptic knew.** Indonesia's 50% discount went live on 25 Oct 2026 [20]; Thailand's rollback runs to 31 May 2027 [7]. |

### 4d. Seller segments the thesis fits best

| Segment | Fit | Why |
|---|---|---|
| Brands with repeat-purchase products (beauty, skincare, supplements, fashion basics) already selling on marketplaces | **High** | They already push buyers to own sites [78][219]; repeat orders avoid the paid-traffic problem; they can pay |
| Chat-first sellers with repeat buyers (WhatsApp, LINE, Zalo, Facebook) | **High for a chat-order store; low for a classic website** | 95% of Indonesian e-commerce businesses sell via messaging [4]; chat tools have large bases [116][87]; integration across steps is the named pain [227] |
| Growing sellers above fee exemptions (e.g., 100+ orders a month in Malaysia) | **Medium** | Pay the new per-order fees [38]; most able to pay for software (Interpretation) |
| Micro and casual sellers | **Low** | Protected by discounts and waivers [20][38]; low order values (US$4.5–5.5 in Philippine video commerce) [94]; many quit instead [228] |
| TikTok and live sellers | **Low** | Checkout happens inside the app, so outbound links are discouraged (skeptic's interpretation) |

---

## 5. Country scorecard

### 5a. Criteria and weights

| Criterion | Weight | Rationale (one line) |
|---|---|---|
| pain (Marketplace fee pain) | 15 | The trigger in the thesis, but section 4 shows pain alone does not create own-store demand |
| own_store_pull (Own-store pull) | 20 | The most direct evidence of demand for what we would build |
| size (Market size and growth) | 15 | A beachhead needs enough sellers, but it can be smaller than the largest market |
| willingness_to_pay (Willingness and ability to pay) | 15 | A SaaS needs paying users; the Lummo failure shows the cost of ignoring this |
| enablers (Payments, logistics, trust) | 10 | Needed, but mostly solvable through gateways and courier aggregators in every country |
| competition_room (Room vs competition) | 10 | All six are crowded, so this separates countries less |
| ease_of_entry (Ease of entry for a startup) | 15 | Localization, regulation and reach decide how fast a small team can learn |
| **Total** | **100** | |

### 5b. Score normalization (changes to the researchers' suggestions)

| Country, criterion | Researcher | Final | Why |
|---|---|---|---|
| Indonesia, own_store_pull | 3 | **2.5** | The skeptic found government data the country researcher could not reach: own-website share 1.77% and falling, 95.33% sell via messaging [4]. Link tools (Scalev, Mayar) keep it above 2 |
| Singapore, size | 2 | **1.5** | Smallest (US$9B) [150] and slowest-growing (+4%) [99]; separated from Malaysia, whose size is unverified but whose population is 36.1M [137] |
| Thailand, all seven | none (no section G) | set by us | pain 5: regulator-documented hikes and intervention [5]. own_store_pull 3.5: 23.6% own-site sales share and Shopify +30%, but no small-seller data [6][103]. size 4: US$33B, +22% [91]. willingness_to_pay 3: established ฿390–890 tool band, thin margins (2.3% average net profit) [141][72]. enablers 4: COD 7.92%, PromptPay, courier API [6][173]. competition_room 2.5: medium-high crowding. ease_of_entry 2.5: Thai UI mandatory, EF rank #107 [171], foreign-business rules unverified |
| All other scores | — | kept | Consistent with the evidence in section 3 |

### 5c. Scorecard (base weights)

Scores 1–5 with confidence (H/M/L). Weighted total = sum of score × weight ÷ 100, so the maximum is 5.

| Country | pain (15) | own_store_pull (20) | size (15) | willingness_to_pay (15) | enablers (10) | competition_room (10) | ease_of_entry (15) | **Weighted total** | **Rank** |
|---|---|---|---|---|---|---|---|---|---|
| Thailand | 5 (H) | 3.5 (M) | 4 (H) | 3 (M) | 4 (M) | 2.5 (M) | 2.5 (L) | **3.53** | **1** |
| Indonesia | 5 (H) | 2.5 (M) | 5 (H) | 2.5 (M) | 3.5 (M) | 2.5 (M) | 3 (L) | **3.43** | **2** |
| Malaysia | 4.5 (M) | 3.5 (M) | 2 (L) | 3.5 (M) | 4 (M) | 2 (M) | 4 (M) | **3.40** | **3** |
| Vietnam | 5 (H) | 3 (M) | 4 (H) | 3 (M) | 3.5 (M) | 2 (M) | 2.5 (M) | **3.33** | **4** |
| Singapore | 3 (M) | 3.5 (M) | 1.5 (H) | 4.5 (M) | 4.5 (M) | 2 (M) | 4 (M) | **3.30** | **5** |
| Philippines | 4 (M) | 2 (M) | 3.5 (M) | 2 (L) | 3 (M) | 3.5 (M) | 4 (M) | **3.08** | **6** |
| *Founder-market fit (team location, language, network)* | *not scored: founders to fill in* | | | | | | | | |

Exact totals: Thailand 3.525, Indonesia 3.425, Malaysia 3.400, Vietnam 3.325, Singapore 3.300, Philippines 3.075.

**Read this carefully:** the top four are within 0.20 of each other. That is inside the uncertainty of the scores themselves (many are M or L confidence). The scorecard says "Thailand, Indonesia and Malaysia are all plausible"; it does not prove one is clearly best.

### 5d. Sensitivity analysis

Weights listed in criterion order: pain / own_store_pull / size / willingness_to_pay / enablers / competition_room / ease_of_entry.

| Weighting | Weights | 1st | 2nd | 3rd | 4th | 5th | 6th | Does Thailand stay on top? |
|---|---|---|---|---|---|---|---|---|
| Base | 15/20/15/15/10/10/15 | TH 3.53 | ID 3.43 | MY 3.40 | VN 3.33 | SG 3.30 | PH 3.08 | Yes |
| Size-heavy | 10/15/35/10/10/10/10 | ID 3.78 | TH 3.63 | VN 3.45 | PH 3.18 | MY 3.03 | SG 2.85 | No, 2nd |
| Pain-heavy | 35/15/10/10/10/10/10 | TH 3.88 | ID 3.78 | VN 3.70 | MY 3.65 | PH 3.30 | SG 3.23 | Yes |
| Ease-of-entry-heavy | 10/15/10/15/10/10/30 | MY 3.50 (tie) | SG 3.50 (tie) | TH 3.28 | ID 3.25 | PH 3.20 | VN 3.10 | No, 3rd |
| Demand-evidence-heavy | 10/35/10/25/10/5/5 | SG 3.55 | TH 3.53 | MY 3.45 | VN 3.28 | ID 3.13 | PH 2.63 | No, 2nd |
| Equal weights | 14.3 each | TH 3.50 | ID 3.43 | MY 3.36 | VN 3.29 | SG 3.29 | PH 3.14 | Yes |

Single-score checks on the base weights:
- If Indonesia's own_store_pull stays at the researcher's 3, Indonesia ties Thailand at 3.525.
- If Thailand's rollback is extended or fees are capped by law (pain drops to 3.5), Thailand falls to 3.30, below Indonesia and Malaysia.
- If interviews show Thai own-channel pull is weaker (own_store_pull 2.5), Thailand falls to 3.33, joint third with Vietnam, behind Indonesia and Malaysia.
- If Thai willingness to pay proves low (2), Thailand falls to 3.38, below Indonesia and Malaysia.

**Does the top pick hold?** Partly. Thailand is the only country in the top two under every weighting except ease-of-entry-heavy, where it is third. Indonesia wins only when size dominates. Malaysia and Singapore win only when ease of entry or proven demand dominate, and Singapore is too small to be a beachhead on its own (US$9B) [150]. Thailand is the most robust choice, but not a dominant one.

### 5e. Founder-market fit (not scored)

The founders should fill this in. It can change the pick because the top four are so close: **one extra point of ease_of_entry adds 0.15** to a country's base total.

| If the team… | Effect on the base total | Result |
|---|---|---|
| …is based in Indonesia, speaks Bahasa Indonesia and has seller contacts | Indonesia ease_of_entry 3 → 4: 3.425 → 3.575 | **Indonesia becomes primary** |
| …is based in Malaysia (or Singapore) with Malay or Chinese speakers | Malaysia ease_of_entry 4 → 5: 3.400 → 3.550 | **Malaysia becomes primary**, with the size caveat |
| …has a Thai co-founder or Thai seller network | Thailand ease_of_entry 2.5 → 3.5: 3.525 → 3.675 | Thailand's lead widens |
| …is based in Vietnam | Vietnam ease_of_entry 2.5 → 3.5: 3.325 → 3.475 | Still behind Thailand; Vietnam needs stronger pull evidence too |
| …has no link to any of the six | No change | Thailand stays primary |
| **Our team (filled in 2026-12-19, Checkpoint 1)**: can serve both Thailand and Indonesia (language, seller contacts and local knowledge in both) | Thailand ease_of_entry 2.5 → 3.5: 3.525 → 3.675. Indonesia ease_of_entry 3 → 4: 3.425 → 3.575 | **Thailand and Indonesia together** as a joint beachhead: one shared product with a country pack per market. 15 interviews per country in Phase 2 (`interview-kit.md`); each country is judged separately against the 7d thresholds |

Why this matters more than a decimal point: language fluency, a seller network for interviews and pilots, and knowing local payment and tax rules cut months off learning. In a crowded, low-price market, speed of learning is the main advantage a small team has.

---

## 6. Beachhead recommendation

**Primary: Thailand** (unless founder-market fit points to Indonesia or Malaysia; see 5e).

Reasons, tied to the scorecard:
1. **Pain (5, H).** The best-documented fee pain in SEA: 10 Shopee rises since 2022 counted by the regulator [5], three in 2026 alone [44][45][46], and 96% of 500+ surveyed operators naming fees their top problem [72].
2. **Own-store pull (3.5, M).** The highest recorded own-channel share in the set (23.6% of operators' online sales via own website or app) [6], Shopify +30% and WooCommerce +11%, and Singapore is the only other country where both grew (Shopify +12%, WooCommerce +3%) [103][104], and a LINE-based chat-commerce habit (LINE: 56M monthly users) [117].
3. **Enablers (4, M).** Buyers already pay by transfer: COD is only 7.92% of B2C payments [6]. PromptPay costs 1.65% through Omise [172]. Couriers have an aggregator API [173].
4. **Timing.** The fee freeze ends 27 Feb 2027 and the rollback ends 31 May 2027 [5][7]. Sellers who just had six months of lower fees will feel the snap-back. A product launched mid-2027 meets that moment.
5. **Size and willingness to pay (4 and 3).** A US$33B market growing 22% [91], with sellers used to paying ฿390–890 a month for tools [141][142].

What it costs us: a Thai-first UI with proper Thai typography (EF rank #107) [171], LINE integration as a core feature, and direct competition from LnwShop, LINE MyShop and Tellsell [115][203][142].

**What to build first for Thailand (Interpretation):** a good-looking, hard-to-break store that is also a LINE order link: catalog → cart → PromptPay QR or transfer with slip check → courier label, with the conversation finishing in LINE. Import the seller's Shopee catalog. Target brands and repeat-purchase sellers, not micro sellers.

**Next countries:**
1. **Indonesia** (base rank 2; rank 1 if size dominates). Largest market (US$85B in 2026) [124] and the biggest chat-commerce base (95.33% sell via messaging) [4]. The same chat-order store fits, with WhatsApp, QRIS and COD. Watch: low price anchors, the PSE registration rule [159], and the 50% discount for micro sellers [20].
2. **Malaysia** (base rank 3; rank 1 if ease of entry dominates). English-friendly (EF #23) [166], cheap registration [169], a paying order-page culture (OnPay 72,023 users; Orderla 21,000+) [88][87]. Small and crowded, so it is a good second market rather than a beachhead.

Not now: Vietnam (crowded with cheap local suites and the hardest entry; revisit if a Vietnamese team member joins), the Philippines (weakest pull and lowest willingness to pay), Singapore (too small; competes head-on with Shopify).

**Specific evidence that would change this recommendation:**

| If we find… | Then… |
|---|---|
| Fewer than 4 of 15 interviewed Thai sellers took 10% or more of last month's orders outside marketplaces (chat, link, website) | Thai own_store_pull is lower than scored (drop to 2.5 → Thailand ranks joint 3rd with Vietnam, behind Indonesia and Malaysia). Run the Indonesia kit (7e) before choosing |
| Fewer than 3 of 15 Thai sellers pay ฿390 a month or more for any seller software today | Willingness to pay is lower than scored (drop to 2 → Thailand ranks 3rd, 3.38, behind Indonesia and Malaysia). Choose between Indonesia and Malaysia on founder-market fit |
| Thailand extends the rollback past 31 May 2027 or passes a law capping fees | Pain drops (to 3.5 → Thailand ranks 4th). Switch primary to Indonesia |
| 5 or more of 15 Thai sellers already use LINE MyShop, Tellsell or LnwShop and would not switch | Competition room is lower than scored. Re-test the design advantage with prototypes before committing |
| Indonesia's comparison interviews (7e) show at least 1.5x Thailand's rate on both the off-marketplace and the paying-for-tools measures | Switch primary to Indonesia |
| Founders are based in Indonesia or Malaysia | Switch primary to that country (5e) |

---

## 7. Validate with real users

The founders can run this themselves in two to three weeks. Plan: 15 interviews of 15 minutes, plus a short survey to reach 50 or more sellers. Sample sizes are our proposal.

### 7a. 15-minute interview guide

**Screener (who qualifies)**
- Owns or co-owns the shop and decides where to sell.
- Sells physical products, and sold on Shopee, Lazada or TikTok Shop in the last 3 months.
- Has about 30 or more orders a month across all channels.
- Has been selling online for at least 6 months.
- Not an agency, and does not work for a marketplace or a store-builder company.
- Mix to aim for: about 5 brands or own-label sellers, 5 resellers or general sellers, 5 chat-heavy sellers (LINE or Facebook).

Screener questions: (1) Do you own or run this shop yourself? (2) Which platforms did you sell on in the last 3 months? (3) Roughly how many orders a month across all channels? (4) What do you sell? (5) Do you also take orders through LINE, Facebook, Instagram or your own website?

**Intro script (read aloud)**
> "Thanks for your time. My name is ___. We're studying how online sellers in Thailand handle selling across marketplaces and chat. I'm not selling anything today. There are no right or wrong answers; I'm interested in what you actually did recently. It takes about 15 minutes. May I take notes, and record audio only for my notes? You can skip any question."

**Timed sections and questions** (all about past behavior, not hypotheticals)

| Time | Section | Questions |
|---|---|---|
| 0:00–1:30 | Intro and consent | Script above |
| 1:30–4:00 | A. Business and channels | 1. Walk me through the last order you received. Where did it come from, and what happened from the first message or click to delivery?<br>2. Last month, roughly what share of your orders came from each place: Shopee, Lazada, TikTok Shop, LINE, Facebook or Instagram, your own website, offline?<br>3. How has that mix changed in the past 12 months? What caused the change? |
| 4:00–7:30 | B. Fees and what they did | 4. When did you last notice a fee change on a marketplace? What did you do about it?<br>5. Roughly how much did the platforms keep from your sales last month, in total? How do you know? (If they are willing, ask to see the statement.)<br>6. In the past year, did you stop selling on any platform, or reduce effort on one? What happened?<br>7. What, if anything, did the fee rollback from 1 December change for your shop? |
| 7:30–11:00 | C. Selling outside marketplaces | 8. Tell me about the last time a customer bought from you outside a marketplace. How did they find you, how did they pay, and how did you ship?<br>9. Have you ever tried to bring marketplace customers to buy from you directly (a card in the parcel, LINE OA, a website)? What happened? How many came back?<br>10. Have you ever had, or tried to build, your own website or shop page? What did you use, what did it cost, and what happened to it?<br>11. What is the most annoying part of taking an order through chat today? Can you show me? |
| 11:00–13:30 | D. Tools and money | 12. Which apps or tools do you pay for to run the shop (for example LnwShop, Page365, accounting, ads, shipping)? How much a month? Which have you stopped paying for, and why?<br>13. The last time you started using a new tool for your shop, how did you find it, and what made you decide to pay? |
| 13:30–15:00 | Wrap-up | 14. If you could change one thing about how you sell online today, what would it be? Why?<br>"Who else should I talk to?" Thank them and arrange the incentive. |

**Probes (use freely):** "Can you tell me more?" · "When was that, exactly?" · "What did you do next?" · "How much did that cost?" · "Can you show me?" · "Why do you think that happened?"
Avoid: "Would you use…?", "Would you pay for…?", "Do you like this idea?" These produce polite, unreliable answers.

**What to listen for**

| Strong signal (supports the reframed thesis) | Weak or negative signal |
|---|---|
| 10% or more of orders already come through chat, links or a website | Everything comes through marketplaces and they have never tried otherwise |
| Has tried to move repeat buyers (parcel cards, LINE OA) and can say how many came back | "I just raise prices" or "I'll wait for the government" |
| Pays for at least one seller tool, ideally ฿390+ a month | Has never paid for software; uses only free tools and will not pay |
| Can state fees in baht or percent, ideally from a statement | Vague about fees; does not track them |
| Had a website before and can explain why it failed (traffic, effort, payments) | Tried a website and concluded "nobody comes", with no repeat buyers to bring |
| Describes chat-order chores in detail: copying addresses, checking transfer slips, making labels | Chat orders are rare or easy |

**Thai version** (machine-assisted translation; **have a native speaker review before use**)

**เกณฑ์คัดเลือกผู้ให้สัมภาษณ์**
- เป็นเจ้าของหรือหุ้นส่วนร้าน และเป็นคนตัดสินใจว่าจะขายช่องทางไหน
- ขายสินค้าที่จับต้องได้ และเคยขายบน Shopee, Lazada หรือ TikTok Shop ใน 3 เดือนที่ผ่านมา
- มีออเดอร์รวมทุกช่องทางประมาณ 30 ออเดอร์ต่อเดือนขึ้นไป
- ขายออนไลน์มาแล้วอย่างน้อย 6 เดือน
- ไม่ใช่เอเจนซี่ และไม่ได้ทำงานให้มาร์เก็ตเพลสหรือบริษัทรับทำเว็บไซต์/ระบบร้านค้า

คำถามคัดเลือก: (1) คุณเป็นเจ้าของหรือดูแลร้านเองใช่ไหมคะ/ครับ (2) 3 เดือนที่ผ่านมาขายบนแพลตฟอร์มไหนบ้าง (3) รวมทุกช่องทางมีออเดอร์ประมาณเดือนละกี่ออเดอร์ (4) ขายสินค้าอะไร (5) รับออเดอร์ผ่าน LINE, Facebook, Instagram หรือเว็บไซต์ของตัวเองด้วยไหม

**บทเปิดการสัมภาษณ์**
> "ขอบคุณที่สละเวลานะคะ/ครับ ชื่อ ___ ค่ะ/ครับ ตอนนี้เรากำลังศึกษาว่าร้านค้าออนไลน์ในไทยขายผ่านมาร์เก็ตเพลสและแชทกันอย่างไร วันนี้ไม่ได้มาขายอะไรนะคะ/ครับ ไม่มีคำตอบถูกหรือผิด อยากฟังสิ่งที่คุณทำจริงในช่วงที่ผ่านมา ใช้เวลาประมาณ 15 นาที ขออนุญาตจดโน้ต และอัดเสียงไว้ใช้ประกอบการจดเท่านั้นได้ไหมคะ/ครับ ถ้าข้อไหนไม่สะดวกตอบ ข้ามได้เลยค่ะ/ครับ"

| เวลา | ช่วง | คำถาม |
|---|---|---|
| 0:00–1:30 | แนะนำตัวและขออนุญาต | ตามบทเปิดด้านบน |
| 1:30–4:00 | ก. ร้านและช่องทางขาย | 1. ช่วยเล่าออเดอร์ล่าสุดที่ได้รับให้ฟังหน่อย ลูกค้ามาจากช่องทางไหน และเกิดอะไรขึ้นบ้างตั้งแต่ลูกค้าทักหรือกดสั่งจนถึงส่งของ<br>2. เดือนที่แล้ว ออเดอร์มาจากแต่ละช่องทางประมาณเท่าไร: Shopee, Lazada, TikTok Shop, LINE, Facebook หรือ Instagram, เว็บไซต์ของตัวเอง, หน้าร้าน<br>3. ใน 12 เดือนที่ผ่านมา สัดส่วนนี้เปลี่ยนไปอย่างไร อะไรทำให้เปลี่ยน |
| 4:00–7:30 | ข. ค่าธรรมเนียมและสิ่งที่ทำ | 4. ครั้งล่าสุดที่สังเกตว่ามาร์เก็ตเพลสปรับค่าธรรมเนียมคือเมื่อไร แล้วคุณทำอะไรบ้าง<br>5. เดือนที่แล้วแพลตฟอร์มหักเงินจากยอดขายไปรวมประมาณเท่าไร รู้ตัวเลขนี้จากไหน (ถ้าสะดวก ขอดูหน้าสรุปยอดได้ไหม)<br>6. ในรอบปีที่ผ่านมา เคยเลิกขายหรือลดการขายบนแพลตฟอร์มไหนไหม เกิดอะไรขึ้น<br>7. การลดค่า GP ตั้งแต่ 1 ธันวาคม ทำให้อะไรในร้านเปลี่ยนไปบ้าง (ถ้ามี) |
| 7:30–11:00 | ค. การขายนอกมาร์เก็ตเพลส | 8. ครั้งล่าสุดที่ลูกค้าซื้อกับคุณนอกมาร์เก็ตเพลสเป็นอย่างไร ลูกค้าเจอร้านจากไหน จ่ายเงินอย่างไร และส่งของอย่างไร<br>9. เคยพยายามชวนลูกค้าจากมาร์เก็ตเพลสให้มาซื้อตรงไหม เช่น ใส่การ์ดในกล่อง ให้แอด LINE OA หรือทำเว็บไซต์ ผลเป็นอย่างไร มีลูกค้ากลับมาซื้อกี่คน<br>10. เคยมีหรือเคยลองทำเว็บไซต์หรือหน้าร้านออนไลน์ของตัวเองไหม ใช้อะไรทำ ค่าใช้จ่ายเท่าไร และตอนนี้เป็นอย่างไรบ้าง<br>11. ตอนนี้เวลารับออเดอร์ทางแชท ขั้นตอนไหนน่าปวดหัวที่สุด ช่วยเปิดให้ดูได้ไหม |
| 11:00–13:30 | ง. เครื่องมือและค่าใช้จ่าย | 12. ตอนนี้จ่ายค่าแอปหรือเครื่องมืออะไรบ้างสำหรับร้าน (เช่น LnwShop, Page365, โปรแกรมบัญชี, โฆษณา, ขนส่ง) เดือนละเท่าไร มีอันไหนที่เลิกจ่ายไปแล้ว เพราะอะไร<br>13. ครั้งล่าสุดที่เริ่มใช้เครื่องมือใหม่สำหรับร้าน รู้จักมันจากไหน และอะไรทำให้ตัดสินใจจ่ายเงิน |
| 13:30–15:00 | ปิดท้าย | 14. ถ้าเปลี่ยนได้หนึ่งอย่างเกี่ยวกับการขายออนไลน์ของคุณตอนนี้ จะเปลี่ยนอะไร เพราะอะไร<br>"มีเพื่อนพ่อค้าแม่ค้าคนไหนที่คิดว่าเราควรคุยด้วยอีกไหม" ขอบคุณและนัดส่งของขอบคุณ |

คำถามเจาะลึก: "ช่วยเล่าเพิ่มอีกนิดได้ไหม" · "เกิดขึ้นเมื่อไรคะ/ครับ" · "แล้วทำอะไรต่อ" · "ค่าใช้จ่ายเท่าไร" · "ช่วยเปิดให้ดูได้ไหม" · "คิดว่าทำไมถึงเป็นแบบนั้น"
หลีกเลี่ยงคำถามแบบ "ถ้ามี… จะใช้ไหม" หรือ "จะยอมจ่ายไหม"

### 7b. Short survey (12 questions)

Use Google Forms or a LINE-friendly form. Keep it under 4 minutes. Answer bands are our proposal.

| # | Question (English) | Answer options |
|---|---|---|
| 1 | Which platforms did you sell on in the last 3 months? (choose all) | Shopee · Lazada · TikTok Shop · LINE (OA or MyShop) · Facebook or Instagram · Own website · Offline shop · Other |
| 2 | About how many orders a month do you get across all channels? | Under 30 · 30–99 · 100–299 · 300–999 · 1,000+ |
| 3 | What do you mainly sell? | Fashion · Beauty and personal care · Food and drinks · Home and living · Electronics and accessories · Other |
| 4 | Last month, about what share of your orders came from outside marketplaces (chat, social, own website, offline)? | 0% · 1–10% · 11–25% · 26–50% · Over 50% |
| 5 | In the last 12 months, what did you do when marketplace fees went up? (choose all) | Raised prices · Left a promo or free-shipping programme · Cut ads · Moved effort to another marketplace · Moved more orders to LINE or Facebook chat · Opened or improved my own website · Stopped selling some products · Nothing · Other |
| 6 | In total, about what share of each marketplace sale do platforms keep (fees, programmes, ads)? | Under 10% · 10–19% · 20–29% · 30% or more · Don't know |
| 7 | How do customers who buy outside marketplaces usually pay? (choose all) | PromptPay or bank transfer · Card · E-wallet · Cash on delivery · No such customers |
| 8 | Do you have your own website or online shop page today? | Yes, in use · Had one, stopped · Never had one |
| 9 | If yes or had: which tool? | LnwShop · MakeWebEasy · Shopify · WordPress/WooCommerce · LINE MyShop · Page365 · Tellsell · Other |
| 10 | Which seller tools do you pay for today? (choose all) | Store or website builder · Chat and order tool (e.g., Page365) · Stock and order system (e.g., ZORT) · Accounting · Marketplace ads · Shipping service · None |
| 11 | In total, how much do you pay a month for seller software (not ads, not shipping)? | ฿0 · ฿1–299 · ฿300–899 · ฿900–1,999 · ฿2,000+ |
| 12 | Would you join a 30-minute test of a new store tool, with a thank-you gift? | Yes (LINE ID or phone: ___) · No |

**Thai version** (**have a native speaker review before use**)

| # | คำถาม | ตัวเลือก |
|---|---|---|
| 1 | 3 เดือนที่ผ่านมา คุณขายบนช่องทางไหนบ้าง (เลือกได้หลายข้อ) | Shopee · Lazada · TikTok Shop · LINE (OA หรือ MyShop) · Facebook หรือ Instagram · เว็บไซต์ของตัวเอง · หน้าร้าน · อื่นๆ |
| 2 | รวมทุกช่องทาง มีออเดอร์ประมาณเดือนละกี่ออเดอร์ | น้อยกว่า 30 · 30–99 · 100–299 · 300–999 · 1,000 ขึ้นไป |
| 3 | สินค้าหลักที่ขายคืออะไร | แฟชั่น · ความงามและของใช้ส่วนตัว · อาหารและเครื่องดื่ม · ของใช้ในบ้าน · อิเล็กทรอนิกส์และอุปกรณ์เสริม · อื่นๆ |
| 4 | เดือนที่แล้ว ออเดอร์ที่มาจากนอกมาร์เก็ตเพลส (แชท โซเชียล เว็บไซต์ของตัวเอง หน้าร้าน) มีสัดส่วนประมาณเท่าไร | 0% · 1–10% · 11–25% · 26–50% · มากกว่า 50% |
| 5 | ใน 12 เดือนที่ผ่านมา เมื่อค่าธรรมเนียมมาร์เก็ตเพลสขึ้น คุณทำอะไรบ้าง (เลือกได้หลายข้อ) | ขึ้นราคา · ออกจากโปรแกรมโปรโมชันหรือส่งฟรี · ลดงบโฆษณา · ย้ายไปเน้นมาร์เก็ตเพลสอื่น · ย้ายออเดอร์ไปทาง LINE หรือแชท Facebook มากขึ้น · เปิดหรือปรับปรุงเว็บไซต์ของตัวเอง · เลิกขายสินค้าบางตัว · ไม่ได้ทำอะไร · อื่นๆ |
| 6 | โดยรวมแล้ว แพลตฟอร์มหักเงินจากยอดขายแต่ละออเดอร์ไปประมาณเท่าไร (ค่าธรรมเนียม โปรแกรม โฆษณา) | น้อยกว่า 10% · 10–19% · 20–29% · 30% ขึ้นไป · ไม่ทราบ |
| 7 | ลูกค้าที่ซื้อนอกมาร์เก็ตเพลสมักจ่ายเงินด้วยวิธีไหน (เลือกได้หลายข้อ) | พร้อมเพย์หรือโอนผ่านธนาคาร · บัตร · e-wallet · เก็บเงินปลายทาง · ไม่มีลูกค้านอกมาร์เก็ตเพลส |
| 8 | ตอนนี้คุณมีเว็บไซต์หรือหน้าร้านออนไลน์ของตัวเองไหม | มีและยังใช้อยู่ · เคยมีแต่เลิกใช้แล้ว · ไม่เคยมี |
| 9 | ถ้ามีหรือเคยมี ใช้เครื่องมืออะไรทำ | LnwShop · MakeWebEasy · Shopify · WordPress/WooCommerce · LINE MyShop · Page365 · Tellsell · อื่นๆ |
| 10 | ตอนนี้จ่ายค่าเครื่องมืออะไรบ้างสำหรับร้าน (เลือกได้หลายข้อ) | ระบบสร้างร้านหรือเว็บไซต์ · ระบบจัดการแชทและออเดอร์ (เช่น Page365) · ระบบจัดการสต็อกและออเดอร์ (เช่น ZORT) · โปรแกรมบัญชี · โฆษณาบนมาร์เก็ตเพลส · บริการขนส่ง · ไม่ได้จ่ายเลย |
| 11 | รวมแล้วจ่ายค่าซอฟต์แวร์สำหรับร้านเดือนละเท่าไร (ไม่รวมค่าโฆษณาและค่าส่ง) | ฿0 · ฿1–299 · ฿300–899 · ฿900–1,999 · ฿2,000 ขึ้นไป |
| 12 | สนใจร่วมทดลองใช้เครื่องมือสร้างร้านแบบใหม่ 30 นาที พร้อมของขวัญขอบคุณไหม | สนใจ (LINE ID หรือเบอร์โทร: ___) · ไม่สนใจ |

### 7c. Where to find 10–20 Thai sellers

Named in the research:

| Channel | Why it is promising | How to reach |
|---|---|---|
| Thai e-Commerce Association (THECA) | Ran the 500+ operator fee survey and took seller complaints to the competition regulator [72][229] | Ask them to share a call for interviews with members. Contact page not found in the research |
| The Facebook group of ~8–9K affected operators that THECA mentioned [72] | Self-selected sellers who care about fees | Group name not found; ask THECA for it |
| Thai SME federation, whose president commented on the rollback [230] | Reaches registered small businesses | Request a member call-out |
| Bobae and Pratunam wholesale clothing markets, Bangkok | Thai PBS interviewed fashion sellers there about the fees in Jul 2026 [46] | Visit in person on a weekday morning; many stall owners also sell online |
| Sellers who registered for the rollback (e-commerce registration with the business department) [48] | 1.02M individuals were eligible [7]; registration shows active intent | Approach through seller associations and training events |
| Government and TikTok e-commerce training programmes [43] | Gather small sellers in one room | Ask organisers for 10 minutes at the end of a session |
| Users of local tools: LnwShop (LINE OA FAQ page) [231], Page365 [116], LINE MyShop shops [203], Tellsell [142] | Already sell outside marketplaces; know the tools' gaps | Find shops publicly listed in LINE or on these platforms and message them |
| Readers of "escape the GP fee" content: Southern Whale, Content Shifu, ooiweb [92][232][93] | Sellers actively researching own channels | Comment threads and the agencies' own audiences |
| Pantip forum (https://pantip.com) | Large Thai forum; the research found no matching thread yet | Post in the business or online-selling rooms |
| Marketplace shop pages showing a LINE ID or Facebook link | Sellers already pointing buyers to chat | Filter non-Mall fashion and beauty shops; message via LINE, not via marketplace chat (platforms restrict steering off-platform) [123] |

**Recruiting message**

English:
> "Hi [name], I'm [your name]. We're talking to Thai online sellers about how marketplace fees and chat orders affect their shop. It's 15 minutes by phone or video. We're not selling anything. As thanks, we'll send [gift] and a short summary of how other sellers handle fees. Could we talk this week? Reply here or add our LINE: [ID]."

Thai (have a native speaker review before use):
> "สวัสดีค่ะ/ครับ คุณ [ชื่อ] ชื่อ [ชื่อของคุณ] นะคะ/ครับ ตอนนี้เรากำลังคุยกับร้านค้าออนไลน์ในไทย เรื่องค่าธรรมเนียมมาร์เก็ตเพลสและการรับออเดอร์ทางแชท ขอเวลาคุยทางโทรศัพท์หรือวิดีโอคอลประมาณ 15 นาที ไม่มีการขายของใดๆ ทั้งสิ้น เพื่อเป็นการขอบคุณ เราจะส่ง [ของขอบคุณ] และสรุปสั้นๆ ว่าร้านอื่นรับมือกับค่าธรรมเนียมอย่างไร สะดวกคุยสัปดาห์นี้ไหมคะ/ครับ ตอบกลับที่นี่ หรือแอด LINE: [ID] ได้เลย"

**Incentive ideas** (our suggestions; amounts are not market data)
- A PromptPay transfer or e-voucher of about ฿300–500 per interview.
- A free "fee check": we calculate their real take rate from last month's marketplace statement. This is useful to them and gives us data.
- Free early access (for example 6 months) when the product launches.
- The anonymized summary of what other sellers do about fees.

### 7d. Decision rule

Measure these per interview (thresholds are our proposal, set before the interviews so we cannot move the goalposts):
- **M1 Off-marketplace share:** took 10% or more of last month's orders through chat, links, a website or offline.
- **M2 Moved buyers:** actively tried to move buyers off-platform in the last 12 months and can say what happened.
- **M3 Pays:** pays ฿390 a month or more for any seller software today (the bottom of the local tool band) [141][142].
- **M4 Knows the pain:** can state fees in baht or percent, ideally from a statement.
- **M5 Commits:** agrees to a concrete next step: a 30-minute prototype test with their real catalog, or a paid pre-order.

| Result (out of 15 interviews) | Verdict | Action |
|---|---|---|
| M1 ≥ 8, M3 ≥ 6, M5 ≥ 4, and the same chat-order chore comes up in ≥ 5 interviews. Survey (50+): 30% or more report over 10% off-marketplace orders | **Confirms** the reframed thesis in Thailand | Start product design for the chat-order store (Thai + English) |
| M1 4–7, or M3 3–5, or M5 1–3 | **Weakens** it | Narrow to the segment where the signals cluster (for example brands only), then run 10 Indonesia interviews (7e) before building |
| M1 ≤ 3, or M3 ≤ 2, or M5 = 0 | **Kills** it for Thailand | Do not build an own-store product for Thailand. Run the Indonesia kit. If that also fails, the evidence says sellers do not want an own store; revisit the product line (for example marketplace operations tools) |
| M4 high but M1 and M2 low | Pain without action | Fee pain is real but not converting to behavior; treat as "weakens" |

### 7e. Indonesia comparison kit (Bahasa Indonesia)

Use this if founder-market fit points to Indonesia, or if the Thai results weaken or kill the thesis. Same screener and timing as 7a. Replace question 7 with the 50% service-fee discount from 25 Oct 2026 [20]. Replace LINE with WhatsApp, PromptPay with QRIS, and Thai tools with local ones (Scalev, OrderOnline, Berdu, Mayar, Desty).

**Interview questions** (have a native speaker review before use)
1. Coba ceritakan pesanan terakhir yang Anda terima. Datang dari mana, dan apa saja yang terjadi dari chat atau klik pertama sampai barang dikirim?
2. Bulan lalu, kira-kira berapa persen pesanan Anda datang dari Shopee, Tokopedia/TikTok Shop, Lazada, WhatsApp, Instagram/Facebook, website sendiri, dan toko offline?
3. Dalam 12 bulan terakhir, bagaimana komposisi itu berubah? Apa penyebabnya?
4. Kapan terakhir Anda sadar ada perubahan biaya admin di marketplace? Lalu apa yang Anda lakukan?
5. Bulan lalu, kira-kira berapa total potongan dari marketplace? Dari mana Anda tahu angkanya? (Kalau berkenan, boleh lihat laporannya?)
6. Dalam setahun terakhir, apakah Anda berhenti atau mengurangi jualan di salah satu platform? Apa yang terjadi?
7. Apakah diskon biaya layanan 50% untuk UMKM sejak 25 Oktober mengubah sesuatu untuk toko Anda? Apakah Anda sudah mendaftar di SAPA UMKM?
8. Ceritakan terakhir kali pembeli membeli langsung dari Anda di luar marketplace. Dari mana mereka tahu toko Anda, bagaimana bayarnya, dan bagaimana pengirimannya?
9. Pernahkah Anda mencoba mengajak pembeli marketplace untuk beli langsung (kartu di paket, WhatsApp, website)? Hasilnya bagaimana? Berapa yang kembali membeli?
10. Pernahkah Anda punya atau mencoba membuat website atau halaman toko sendiri? Pakai apa, berapa biayanya, dan sekarang bagaimana?
11. Bagian apa yang paling merepotkan saat menerima pesanan lewat chat sekarang? Boleh tunjukkan?
12. Aplikasi atau layanan apa saja yang Anda bayar untuk toko (misalnya Scalev, OrderOnline, Berdu, Desty, iklan, pengiriman)? Berapa per bulan? Mana yang sudah berhenti Anda bayar, dan kenapa?
13. Terakhir kali mulai memakai alat baru untuk toko, Anda tahu dari mana, dan apa yang membuat Anda mau bayar?
14. Kalau bisa mengubah satu hal tentang cara Anda jualan online sekarang, apa itu? Kenapa?

**Survey** (same answer bands as 7b; use rupiah bands Rp0 · Rp1–74rb · Rp75–299rb · Rp300–999rb · Rp1jt+, anchored on local tool prices of Rp75k–445k) [126][129]
1. Di platform mana saja Anda berjualan dalam 3 bulan terakhir? (boleh lebih dari satu)
2. Berapa kira-kira jumlah pesanan per bulan dari semua saluran?
3. Produk utama yang Anda jual apa?
4. Bulan lalu, berapa persen pesanan datang dari luar marketplace (chat, media sosial, website sendiri, offline)?
5. Dalam 12 bulan terakhir, apa yang Anda lakukan saat biaya marketplace naik? (boleh lebih dari satu)
6. Secara total, berapa persen dari setiap penjualan yang dipotong marketplace (biaya, program, iklan)?
7. Pembeli di luar marketplace biasanya bayar pakai apa? (QRIS/transfer bank · kartu · e-wallet · COD · tidak ada)
8. Apakah Anda punya website atau halaman toko online sendiri saat ini?
9. Kalau punya atau pernah punya, pakai apa?
10. Alat apa saja untuk toko yang Anda bayar saat ini? (boleh lebih dari satu)
11. Total biaya software toko per bulan (di luar iklan dan ongkir)?
12. Bersedia ikut uji coba 30 menit alat toko online baru, dengan hadiah terima kasih? (Ya, nomor WhatsApp: ___ · Tidak)

**Where to find Indonesian sellers** (from the research)
- Sellers and creators quoted in the May 2026 "kabur aja dulu" (just leave for now) coverage [68][67], and the Palembang sellers interviewed about the 50% discount [79].
- Shipping aggregators that serve sellers outside marketplaces: KiriminAja (500K+ members) [108] and Biteship (10K+ businesses) [158]. Ask for a call-out to their users.
- Users of local own-channel tools: Scalev, OrderOnline, Berdu, Mayar [106][127][126][107].
- MicroSave's study network (458 social-commerce sellers in 7 provinces) [227].
- Kaskus and Facebook seller groups were not sampled in the research (gap), but are the obvious next places to post.
- Incentive (suggestion): an e-wallet top-up of about Rp100,000–150,000, plus the free fee check.

Use the same decision rule (7d), replacing ฿390 with about Rp150,000 a month, which sits inside the local tool range [126][127].

## 8. Sources

One consolidated list. Each entry is copied from the research note that cited it (publisher, title, date and URL as recorded there; "accessed" dates are 2026-12-15 or 2026-12-16 unless the entry says otherwise). The note file and its original number are in brackets so every figure can be traced. "Snippet only" or "not opened" means the researcher saw the figure in a search result but could not open the page.

1. Cube Asia, "Shopee take rate tracker", last updated 2026-11-01. https://cube.asia/shopee-take-rate-tracker/ (notes: country-ph.md [5]; country-th.md [3]; country-sg.md [1])
2. Sapo blog, "Tổng hợp các loại phí sàn Shopee mới nhất" (Dec 2026 update), 14 Dec 2026. https://www.sapo.vn/blog/phi-dich-vu-shopee-la-gi-tinh-phi-dich-vu-shopee (notes: country-vn.md [21])
3. Databoks (Katadata), citing BPS *eCommerce Statistics 2022/2023*, "Few Local E-commerce Players Sell on New Marketplaces", 2023-09-19. https://databoks.katadata.co.id/en/technology-telecommunications/statistics/753fabbff289ee3/few-local-e-commerce-players-sell-on-new-marketplaces (notes: thesis-skeptic.md [1])
4. GoodStats, citing BPS *Statistik E-Commerce 2023*, "Mayoritas usaha e-commerce berjualan lewat aplikasi pesan instan", 2025-02-28. https://goodstats.id/article/mayoritas-usaha-e-commerce-berjualan-lewat-aplikasi-pesan-instan-HmFph (notes: thesis-skeptic.md [2])
5. Positioning Magazine, "นับจากปี 2565 GP อีคอมเมิร์ซพุ่งเฉลี่ย 400%", 30 Oct 2026. https://positioningmag.com/digital/116741 (notes: country-th.md [11])
6. ETDA, "ETDA เผยมูลค่าอีคอมเมิร์ซไทย ปี 66 …" (Value of e-Commerce Survey 2023), 31 May 2024. https://www.etda.or.th/th/pr-news/Dgt_ecom_survey2024.aspx (notes: country-th.md [14])
7. The Nation Thailand, "Thai Commerce Ministry joins 3 e-commerce platforms to cut SME fees", 28 Oct 2026. https://www.nationthailand.com/business/economy/40072839 (notes: country-th.md [1])
8. https://katadata.co.id/amp/digital/e-commerce/66d7f93970c29/perbandingan-biaya-admin-penjual-shopee-tiktok-shop-tokopedia-lazada-september/ (Katadata, 4 Sep 2024) (notes: country-id.md [3])
9. https://katadata.co.id/amp/digital/e-commerce/66ce92cc2ea80/susul-shopee-tokopedia-naikkan-biaya-admin-penjual-jadi-tembus-10/ (Katadata, 28 Aug 2024) (notes: country-id.md [4])
10. https://ukmindonesia.id/baca-deskripsi-posts/platform-marketplace-tokopedia-berlakukan-biaya-komisi-dinamis-hingga-rp40-ribu-per-item-apakah-menguntungkan-penjual (UKMINDONESIA.ID, 23 Jun 2025) (notes: country-id.md [5])
11. https://katadata.co.id/amp/digital/e-commerce/687dc73f0685d/shopee-resmi-kenakan-biaya-proses-pesanan-rp-1250-ke-pedagang/ (Katadata, 21 Jul 2025) (notes: country-id.md [2])
12. https://katadata.co.id/amp/digital/e-commerce/6937d0df005bd/biaya-admin-seller-shopee-berubah-mulai-januari-2026-ada-tambahan-biaya-baru/ (Katadata, Dec 2025; the fetched page showed an ambiguous date, but the URL ID and parallel Bisnis.com coverage on 9 Dec 2025 point to 9 Dec 2025) (notes: country-id.md [1])
13. https://www.cnnindonesia.com/ekonomi/20260506182503-92-1355891/tiktok-shop-bebankan-ongkir-ke-penjual-per-1-mei (CNN Indonesia, 6 May 2026) (notes: country-id.md [9])
14. https://katadata.co.id/digital/e-commerce/69dc895b0656c/shopee-naikkan-biaya-gratis-ongkir-ke-penjual-mulai-2-mei-bersifat-opsional (Katadata, 13 Apr 2026) (notes: country-id.md [10])
15. https://www.cnbcindonesia.com/tech/20260518132932-37-735586/komisi-tiktok-shop-naik-potongan-ke-penjual-bisa-naik-16-kali-lipat (CNBC Indonesia, 18 May 2026) (notes: country-id.md [7])
16. https://katadata.co.id/digital/e-commerce/6a0a8ae3741b3/tiktok-shop-tokopedia-sesuaikan-biaya-admin-seller-per-18-mei-ada-yang-naik (Katadata, 18 May 2026) (notes: country-id.md [8])
17. https://pajak.go.id/id/tentang-pajak/marketplace (Directorate General of Taxes, undated, accessed 2026-12-15) (notes: country-id.md [28])
18. https://news.ddtc.co.id/berita/nasional/1824356/shopee-cs-setor-pph-pasal-22-dari-pedagang-online-rp2546-miliar (DDTCNews, 23 Nov 2026) (notes: country-id.md [30])
19. https://katadata.co.id/indepth/telaah/6a2effeb060c2/biaya-berlapis-penggerus-untung-akhirnya-diatur-tapi-seller-online-punya-pr-baru (Katadata Telaah, 15 Jun 2026) (notes: country-id.md [19])
20. https://www.antaranews.com/berita/5792173/umkm-dapat-potongan-biaya-marketplace-50-persen-mulai-25-oktober (ANTARA, 16 Oct 2026) (notes: country-id.md [24])
21. BigSeller blog, "Phí sàn Shopee 2024 tổng cộng là bao nhiêu?", 2 Jul 2024. https://www.bigseller.com/blog/articleDetails/1972/phi-san-shopee-2024-tong-cong-la-bao-nhieu.htm (notes: country-vn.md [5])
22. VnExpress International, "Shopee, TikTok Shop fee hikes to squeeze vendors' profits", 17 Mar 2025. https://e.vnexpress.net/news/business/data-speaks/shopee-tiktok-shop-fee-hikes-to-squeeze-vendors-profits-4861224.html (notes: country-vn.md [2])
23. CafeF, "Shopee tăng phí sàn, người bán 'than'...", 13 Mar 2025. https://cafef.vn/shopee-tang-phi-san-nguoi-ban-than-ca-su-nghiep-dat-ca-vao-gio-khong-khac-gi-xay-nha-tren-dat-nguoi-khac-188250313112459612.chn (notes: country-vn.md [3])
24. Báo Pháp luật Việt Nam (Doanh nhân), "Shopee áp thu phí hạ tầng 3.000 đồng/đơn hàng kể từ ngày 1/7", 13 Jun 2025. https://doanhnhan.baophapluat.vn/shopee-ap-thu-phi-ha-tang-3000-dongdon-hang-ke-tu-ngay-17-83633.html (notes: country-vn.md [6])
25. EY Vietnam, tax update on Decree 117/2025/ND-CP (issued 9 Jun 2025, effective 1 Jul 2025), Jun 2025. https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/tin-nhanh-tu-van-thue-nhan-su-thang-6-nam-2025-nghi-dinh-117-ve-quan-ly-thue-doi-voi-hoat-dong-kinh-doanh-tren-nen-tang-thuong-mai-dien-tu-nen-tang-so (notes: country-vn.md [9])
26. Người Quan Sát, "Từ 29/12 Shopee chính thức tăng phí...", 16 Dec 2025. https://nguoiquansat.vn/tu-29-12-shopee-chinh-thuc-tang-phi-hang-trieu-nguoi-dung-bi-anh-huong-261185.html (notes: country-vn.md [11])
27. Báo Công Thương, "Từ 9/5, TikTok Shop tiếp tục tăng biểu phí với nhà bán hàng", 3 May 2026. https://congthuong.vn/tu-9-5-tiktok-shop-tiep-tuc-tang-bieu-phi-voi-nha-ban-hang-454850.html (notes: country-vn.md [13])
28. VietnamBiz, "Shopee, TikTok Shop liên tiếp tăng phí...", 9 Jul 2026. https://vietnambiz.vn/shopee-tiktok-shop-lien-tiep-tang-phi-con-bi-cuc-khong-thay-hoi-thai-lai-cua-cac-nha-ban-hang-2026798754912.htm (notes: country-vn.md [20])
29. Người Lao Động (via tuoitre.vn/nld), "Yêu cầu Shopee không áp dụng các loại phí mới với người bán hàng", 29 May 2026. https://tuoitre.vn/nld/yeu-cau-shopee-khong-ap-dung-cac-loai-phi-moi-voi-nguoi-ban-hang-196260528162242269.htm (notes: country-vn.md [19])
30. Lowyat.NET, "Shopee increase commission fee January 2023", 22 Dec 2022. https://www.lowyat.net/2022/290981/shopee-increase-commission-fee-january-2023/ (notes: country-my.md [1])
31. The Star, "Shopee to revise transaction fee for sellers from 2.0% to 3.5%, effective Aug 1", 22 Jul 2024. https://www.thestar.com.my/tech/tech-news/2024/07/22/shopee-to-revise-transaction-fee-for-sellers-from-20-to-35-effective-aug-1 (notes: country-my.md [2])
32. The Star, "TikTok Shop to increase seller transaction fees from 2.16% to 3.78% starting Sept 5", 22 Aug 2024. https://www.thestar.com.my/tech/2024/08/22/tiktok-shop-to-increase-seller-transaction-fees-from-to-216-to-378-starting-sept-5 (notes: country-my.md [29])
33. The Star, "Shopee to raise SPayLater seller fee to 4.5% starting May 8", 7 May 2025. https://www.thestar.com.my/tech/tech-news/2025/05/07/shopee-to-raise-spaylater-seller-fee-to-45-starting-may-8 (notes: country-my.md [5])
34. Lowyat.NET, "Shopee to introduce RM0.50 seller fee from 16 July 2025", 23 Jun 2025. https://www.lowyat.net/2025/356600/shopee-to-introduce-rm0-50-seller-fee-from-16-july-2025/ (notes: country-my.md [6])
35. The Star, "Lazada raises seller commission rate, now charges up to 22.5%", 3 Nov 2025. https://www.thestar.com.my/tech/tech-news/2025/11/03/lazada-raises-seller-commission-rate-now-charges-up-to-225 (notes: country-my.md [24])
36. BigSeller, "TikTok Shop Introduces Platform Support Fee in Malaysia (Effective 15 February 2026)", 5 Feb 2026. https://www.bigseller.pro/blog/articleDetails/4306/tiktok-shop-platform-support-fee.htm (notes: country-my.md [30])
37. WorldFirst, "Shopee seller fees Malaysia", last updated 30 Oct 2026. https://www.worldfirst.com/my/blog/e-commerce-online-sellers/shopee-seller-fees-malaysia/ (notes: country-my.md [15])
38. Lowyat.NET, "Shopee: no platform support fee for sellers with fewer than 100 orders a month", 17 Jul 2025. https://www.lowyat.net/2025/359809/shopee-no-platform-support-fee-for-sellers-with-fewer-than-100-orders-a-month/ (notes: country-my.md [8])
39. RinggitPlus, "Shopee Waives Fees For New Sellers And Cuts Essentials Commissions", 27 Jul 2026. https://ringgitplus.com/en/blog/online-shopping/shopee-waives-fees-for-new-sellers-and-cuts-essentials-commissions.html (notes: country-my.md [16])
40. TikTok Newsroom, "TikTok Shop and KPDN launch cost-of-living relief…", 30 Jun 2026. https://newsroom.tiktok.com/tiktok-shop-and-kpdn-launch-cost-of-living-relief-with-reduced-commission-fees-on-essentials-and-discounted-shipping-in-malaysia?lang=en-MY (notes: country-my.md [32])
41. Prachachat, Apr 2023 Shopee/Lazada fee hike (2.14% → 4.28%). https://www.prachachat.net/hilight-prachachat/news-1235678 (403) (notes: country-th.md [S1])
42. Thairath, Shopee fee increase story citing Bloomberg, 13 Aug 2024. https://www.thairath.co.th/money/tech_innovation/tech_companies/2807481 (notes: country-th.md [5])
43. Chiang Rai Times, "E-commerce platforms raise fees", 30 Sep 2025. https://www.chiangraitimes.com/business/e-commerce-platforms-raise-fees/ (notes: country-th.md [6])
44. Thairath, "ช้อปปี้ขึ้นค่าธรรมเนียม 2–3%", 6 Apr 2026. https://www.thairath.co.th/money/economics/thai_economics/2924893 (notes: country-th.md [7])
45. THE STANDARD, e-commerce selling costs, 9 Jun 2026. https://thestandard.co/e-commerce-selling-costs/ (notes: country-th.md [9])
46. Thai PBS, "ผู้ค้าสะเทือน 'ช้อปปี้' ปรับค่าธรรมเนียม 1-2%", 8 Jul 2026. https://www.thaipbs.or.th/news/content/508035 (notes: country-th.md [10])
47. FlowAccount blog, Shopee/Lazada/TikTok Shop fee update 2569/2026, updated 10 Aug 2026. https://flowaccount.com/blog/commission-fees-ecommerce-shopee-lazada-tiktok/ (notes: country-th.md [8])
48. Thai PBS, "พาณิชย์เปิดเกณฑ์ลดค่า GP ร้านค้าออนไลน์", 2 Nov 2026. https://www.thaipbs.or.th/news/content/572014 (notes: country-th.md [12])
49. BigSeller, "New Transaction Fee and Commission Fee for Shopee Philippines in 2024", 2023-12-18. https://www.bigseller.pro/blog/articleDetails/1085/New-Transaction-Fee-and-Commission-Fee-for-Shopee-Philippines-in-2024.htm (notes: country-ph.md [7])
50. BigSeller, "New Commission Fee and BIR 1% Withholding Tax for Shopee Philippines 2024", 2024-03-12. https://www.bigseller.pro/blog/articleDetails/1563/New-Commission-Fee-and-BIR-1-Withholding-Tax-for-Shopee-Philippines-2024.htm (notes: country-ph.md [8])
51. BigSeller, "Effective Next Month! Shopee Adjusts Philippine Site Commission Rates", 2024-03-12. https://www.bigseller.com/blog/articleDetails/1566.htm (notes: country-ph.md [9])
52. BigSeller, "Shopee Seller Fees and Taxes Philippines 2026", 2026-09-22. https://www.bigseller.com/blog/articleDetails/shopee-seller-fees-taxes-philippines-2026.4957.htm (notes: country-ph.md [14])
53. BigSeller, "Be Prepared! Shopee Philippines Will Usher In Four Major Fees Policy Changes", 2025-05-15. https://www.bigseller.com/blog/articleDetails/3267/shopee-ph-new-fees-policy.htm (notes: country-ph.md [10])
54. Duoke, "How to Adapt to Shopee Philippines' 2025 Commission Fee Hike", 2025-05-22. https://www.duoke.com/en/blog/article/91-How-to-Adapt-to-Shopee-Philippines-2025-Commission-Fee-Hike-Product-Trends-Strategies-Growth-Guide (notes: country-ph.md [11])
55. Philstar, R.A. Ronda, "Online sellers hit additional fee charged by Shopee, Lazada", 2025-08-25. https://www.philstar.com/headlines/2025/08/25/2467874/online-sellers-hit-additional-fee-charged-shopee-lazada (notes: country-ph.md [1])
56. Philstar, R.A. Ronda, "TikTok Shop to charge sellers P5 fee starting December 1", 2025-11-17. https://www.philstar.com/headlines/2025/11/17/2487784/tiktok-shop-charge-sellers-p5-fee-starting-december-1 (notes: country-ph.md [3])
57. Duoke, "Shopee Philippines to Launch Seller Growth Service Fee in 2026", 2026-04-30. https://www.duoke.com/en/blog/article/388-Shopee-Philippines-to-Launch-Seller-Growth-Service-Fee-in-2026 (notes: country-ph.md [12])
58. PayMongo blog, "Shopee, Lazada, and TikTok Shop Seller Fees (and What You Keep When You Sell Direct)", last updated Sep 2026 (page shows 16 Sep 2026). Vendor with an interest in direct selling. https://www.paymongo.com/blog/shopee-lazada-tiktok-shop-seller-fees (notes: country-ph.md [4])
59. LKL.ai, "Sell on TikTok Shop Philippines 2026: Fees, Setup & Seller Centre", published 2026-09-17, updated 2026-12-11. https://www.lkl.ai/how-to-sell-on-tiktok-shop-philippines (notes: country-ph.md [17])
60. HeyCross (republishing AMZ123), "TikTok Shop Philippines to Raise Seller Growth Fee Starting November 1, 2026", 2026-10-27. https://www.heycross.com/article/89aa52BN6Dzkn (notes: country-ph.md [18])
61. Pilotoasia, "How to Become a Successful Seller on Shopee Singapore: 2025 Guide", https://www.pilotoasia.com/guide/how-to-sell-on-shopee (1 Jan 2025) (notes: country-sg.md [10])
62. Wise SG, "Best E-commerce Platform Singapore", https://wise.com/sg/blog/best-ecommerce-platform-singapore (16 Oct 2025) (notes: country-sg.md [11])
63. Duoke, "Lazada Commission Fee Adjustments 2026", https://www.duoke.com/en/blog/article/296-Lazada-Commission-Fee-Adjustments-2026 (4 Feb 2026) (notes: country-sg.md [14])
64. SGPayNowQR blog (vendor), "Shopee Fees Keep Going Up...", https://sgpaynowqr.com/blog/shopee-fees-keep-going-up-heres-what-sellers-are-doing-about-it/ (last modified 14 Sep 2026) (notes: country-sg.md [6])
65. OneCart, "Shopee Seller Fees 2026", https://www.getonecart.com/shopee-seller-fees/ (10 Mar 2026) (notes: country-sg.md [9])
66. SGPayNowQR blog (vendor), "Shopee vs Lazada vs Own Website", https://sgpaynowqr.com/blog/shopee-vs-lazada-vs-own-website-singapore/ (last modified 26 Aug 2026) (notes: country-sg.md [7])
67. https://www.beritasatu.com/ekonomi/2994737/seller-mulai-tinggalkan-marketplace-potongan-biaya-dinilai-mencekik (Beritasatu, 17 May 2026) (notes: country-id.md [16])
68. https://www.beritasatu.com/ekonomi/2994234/seller-ramai-ramai-kabur-aja-dulu-dari-marketplace-ngaku-tercekik (Beritasatu, 15 May 2026) (notes: country-id.md [15])
69. VCCI, "Sàn thương mại điện tử đua tăng phí đẩy người bán hàng vào thế khó", 23 May 2026. https://vcci.com.vn/tin-tuc/san-thuong-mai-dien-tu-dua-tang-phi-day-nguoi-ban-hang-vao-the-kho (notes: country-vn.md [18])
70. EasyStore blog, "Shopee Malaysia Seller Fees Explained (2025 Update)", published 15 Oct 2022, updated 15 May 2025. https://blog.easystore.co/en-my/shopee-malaysia-seller-fees (notes: country-my.md [22])
71. TheRakyatPost, "How e-commerce fee adjustments are building a fairer, stronger marketplace for all", 13 Oct 2025 (platform-friendly framing). https://www.therakyatpost.com/news/malaysia/2025/10/13/how-e-commerce-fee-adjustments-are-building-a-fairer-stronger-marketplace-for-all/ (notes: country-my.md [36])
72. Posttoday (Smart SME), THECA survey of 500+ operators, 14 May 2026. https://www.posttoday.com/smart-sme/742381 (notes: country-th.md [13])
73. BigSeller, "Shopee Commission and Transaction Fees Philippines 2023", 2023-02-10. https://www.bigseller.pro/blog/articleDetails/274/Shopee-Commission-and-Transaction-Fees-Philippines-2023.htm (notes: country-ph.md [6])
74. Interaksyon (Philstar), J. Malasig, "Pinoy sellers, buyers decry new fees from online shopping apps", 2025-08-27. https://interaksyon.philstar.com/trends-spotlights/2025/08/27/301154/pinoy-sellers-buyers-new-fees-online-shopping-apps/ (notes: country-ph.md [2])
75. Cube Asia, "TikTok Shop Take-Rate Tracker", https://cube.asia/tiktok-shop-take-rate-tracker/ (updated 1 Nov 2026) (notes: country-sg.md [3])
76. Cube Asia, "Lazada Take-Rate Tracker", https://cube.asia/lazada-take-rate-tracker/ (updated 1 Nov 2026) (notes: country-sg.md [2])
77. https://katadata.co.id/digital/e-commerce/6a016ad5a037c/kemendag-dan-kementerian-umkm-siapkan-aturan-seller-marketplace-ini-rinciannya (Katadata, 11 May 2026) (notes: country-id.md [20])
78. https://digitalmama.id/2026/05/biaya-admin-marketplace-naik-banyak-brand-mulai-pindah-ke-website-sendiri/ (digitalMamaID, 22 May 2026) (notes: country-id.md [17])
79. https://sumateraekspres.bacakoran.co/berita-utama/read/126194/banyak-pelaku-umk-belum-tahu-diskon-biaya-admin-marketplace-50-persen-mulai-25-oktober-2026 (Sumatera Ekspres, 1 Nov 2026) (notes: country-id.md [26])
80. VietnamPlus (EN), "Businesses backlash to e-commerce platforms collecting additional fees", 1 Jul 2025. https://en.vietnamplus.vn/businesses-backlash-to-e-commerce-platforms-collecting-additional-fees-post321867.vnp (notes: country-vn.md [7])
81. VCCI, "Bán hàng online hết thời dễ ăn: người mua tăng, người bán tháo chạy" (Metric data), 30 Apr 2025. https://www.vcci.com.vn/tin-tuc/ban-hang-online-het-thoi-de-an-nguoi-mua-tang-nguoi-ban-thao-chay (notes: country-vn.md [23])
82. MISA eShop, "Báo cáo Thương mại điện tử 2025..." (Metric full-year 2025), 31 Jan 2026. https://www.misaeshop.vn/37099/bao-cao-thuong-mai-dien-tu-2025/ (notes: country-vn.md [25])
83. Tiền Phong, "Doanh thu sàn thương mại điện tử tăng vọt, người bán vẫn không 'dễ thở'?" (Metric H1 2026), 25 Jul 2026. https://tienphong.vn/doanh-thu-san-thuong-mai-dien-tu-tang-vot-nguoi-ban-van-khong-de-tho-post1862456.tpo (notes: country-vn.md [26])
84. Đại Đoàn Kết, "Phí sàn thương mại điện tử tăng, người bán người mua tìm cách đối phó", 16 Jun 2025. https://daidoanket.vn/phi-san-thuong-mai-dien-tu-tang-nguoi-ban-nguoi-mua-tim-cach-doi-pho-10308173.html (notes: country-vn.md [8])
85. Công Thương, republished by Sapo (vendor), "Khảo sát từ Sapo khẳng định vị thế của thương mại điện tử trong bán lẻ hiện đại", 2025-07-10. https://www.sapo.vn/bao-chi-noi-ve-sapo/Khao-sat-tu-Sapo-khang-dinh-vi-the-cua-thuong-mai-dien-tu-trong-ban-le-hien-dai-a2639.html (notes: thesis-skeptic.md [12])
86. Change.org, "Shopee, Please Hear Us, Malaysian Small Sellers Are Struggling", created 23 Jun 2025, accessed 2026-12-15. https://www.change.org/p/shopee-please-hear-us-malaysian-small-sellers-are-struggling (notes: country-my.md [9])
87. Orderla.my homepage and pricing, accessed 2026-12-15. https://orderla.my/ (notes: country-my.md [50]; competitors-my-sg-ph-regional.md [17])
88. OnPay homepage and pricing (Malay), accessed 2026-12-15. https://onpay.my/ (notes: country-my.md [51])
89. EasyStore blog, "How Rising Marketplace Fees in 2024 Are Shaping Malaysian Retailers' Brand Strategies", 2 Oct 2024 (updated 28 May 2025). https://blog.easystore.co/en-my/rising-marketplace-fees-malaysia-2024 (notes: country-my.md [4])
90. Solbright, "The Marketplace Fee Hike 2026: A Wake-Up Call for Malaysian Online Retailers", undated (footer © 2025–), accessed 2026-12-15. https://solbright.com.my/blog/the-marketplace-fee-hike/ (notes: country-my.md [18])
91. Google, Temasek, Bain, e-Conomy SEA 2025, Thailand country deck (pp. 3, 7). Published Nov 2025. https://services.google.com/fh/files/misc/thailand_e_conomy_sea_2025_report.pdf (notes: country-th.md [2])
92. Southern Whale blog, "ขายของออนไลน์ 2026 ฉบับบอกตรง ๆ", 7 Aug 2026 (agency content). https://southernwhale.com/blog/sell-online-thailand-guide/ (notes: country-th.md [31])
93. ooiweb (agency), "แพงเกินไปไหม? ค่า GP Shopee และ Lazada…", likely Oct 2024 (no explicit date). https://ooiweb.com/3998/ (notes: country-th.md [35])
94. Google, Temasek, Bain & Company, "e-Conomy SEA 2025: Philippines" country report (PDF), 2025, accessed 2026-12-15. https://services.google.com/fh/files/misc/philippines_e_conomy_sea_2025_report.pdf (notes: country-ph.md [22])
95. Store Leads, "Shopify stores in Philippines", updated 2026-12-11. https://storeleads.app/reports/shopify/PH/top-stores (notes: country-ph.md [30])
96. Store Leads, "WooCommerce stores in Philippines", updated 2026-12-11. https://storeleads.app/reports/woocommerce/PH/top-stores (notes: country-ph.md [31])
97. Store Leads, "Wix stores in Philippines", updated 2026-12-11. https://storeleads.app/reports/wix/PH/top-stores (notes: country-ph.md [32])
98. Reddit r/askSingapore, "Shopee platform fees increase (seller)", https://www.reddit.com/r/askSingapore/comments/1is5ywb/shopee_platform_fees_increase_seller/ (c. Feb 2025; **not opened**, fetch blocked; cited via [6]) (notes: country-sg.md [52])
99. Cube Asia, "E-commerce in Singapore", https://cube.asia/e-commerce-in-singapore/ (23 Jun 2026; FY2025 data) (notes: country-sg.md [4])
100. TikTok Newsroom, "TikTok Shop deepens commitment to Singapore's discovery commerce ecosystem...", https://newsroom.tiktok.com/tiktok-shop-deepens-commitment-to-singapores-discovery-commerce-ecosystem-at-inaugural-tiktok-shop-singapore-summit?lang=en-SG (30 Jul 2026) (notes: country-sg.md [22])
101. Store Leads, Shopify stores in Singapore, https://storeleads.app/reports/shopify/SG/top-stores (updated 11 Dec 2026) (notes: country-sg.md [28])
102. Store Leads, WooCommerce stores in Singapore, https://storeleads.app/reports/woocommerce/SG/top-stores (11 Dec 2026) (notes: country-sg.md [29])
103. StoreLeads, Shopify country reports, all updated 2026-12-11: https://storeleads.app/reports/shopify/ID/top-stores https://storeleads.app/reports/shopify/VN/top-stores https://storeleads.app/reports/shopify/MY/top-stores https://storeleads.app/reports/shopify/TH/top-stores https://storeleads.app/reports/shopify/PH/top-stores https://storeleads.app/reports/shopify/SG/top-stores (notes: thesis-skeptic.md [20])
104. StoreLeads, WooCommerce country reports, all updated 2026-12-11: https://storeleads.app/reports/woocommerce/ID/top-stores https://storeleads.app/reports/woocommerce/VN/top-stores https://storeleads.app/reports/woocommerce/MY/top-stores https://storeleads.app/reports/woocommerce/TH/top-stores https://storeleads.app/reports/woocommerce/PH/top-stores https://storeleads.app/reports/woocommerce/SG/top-stores (notes: thesis-skeptic.md [21])
105. Databoks (Katadata), citing Mandiri Institute *Mandiri Business Survey 2024*, 2024-11-20. https://databoks.katadata.co.id/en/technology-telecommunications/statistics/673d740337c25/these-are-the-popular-online-sales-channels-used-by-small-businesses-in-2024 (notes: thesis-skeptic.md [5])
106. https://scalev.id/ (Scalev, undated, accessed 2026-12-15) (notes: country-id.md [47]; competitors-id.md [S6])
107. https://mayar.id/ (Mayar, undated, accessed 2026-12-15) (notes: country-id.md [48]; competitors-id.md [S10])
108. https://kiriminaja.com/ (KiriminAja, undated, accessed 2026-12-15) (notes: country-id.md [51])
109. https://services.google.com/fh/files/misc/indonesia_e_conomy_sea_2025_report.pdf (Google, Temasek, Bain & Company, e-Conomy SEA 2025 Indonesia, Nov 2025) (notes: country-id.md [34])
110. Đại biểu Nhân dân, "Doanh nghiệp ít quan tâm xuất khẩu trực tuyến" (VECOM EBI 2025), 25 Apr 2025. https://daibieunhandan.vn/doanh-nghiep-it-quan-tam-xuat-khau-truc-tuyen-10370529.html (notes: country-vn.md [31])
111. VietnamPlus, "Tên miền quốc gia .vn góp phần xây dựng niềm tin số thời thương mại điện tử" (EBI 2026), 10 Aug 2026. https://www.vietnamplus.vn/ten-mien-quoc-gia-vn-gop-phan-xay-dung-niem-tin-so-thoi-thuong-mai-dien-tu-post1129197.vnp (notes: country-vn.md [33])
112. LadiPage homepage, accessed 2026-12-15. https://www.ladipage.vn/ (notes: country-vn.md [47])
113. Pancake homepage, accessed 2026-12-15. https://pancake.vn/ (notes: country-vn.md [46])
114. VIR, "Vietnam's digital economy to touch $39 billion in 2025" (e-Conomy SEA 2025), 26 Nov 2025. https://vir.com.vn/vietnams-digital-economy-to-touch-39-billion-in-2025-141430.html (notes: country-vn.md [28])
115. LnwShop, Homepage, https://www.lnwshop.com. Undated (© 2026). (notes: competitors-vn-th.md [S29])
116. Page365, Home (EN), https://www.page365.net/home-en?lang=en. Undated. (notes: competitors-vn-th.md [S32])
117. DataReportal, Digital 2026: Thailand, 8 Nov 2025 (data as of Oct 2025). https://datareportal.com/reports/digital-2026-thailand (notes: country-th.md [15])
118. PayMongo, Pricing, undated (© 2026), accessed 2026-12-15. https://www.paymongo.com/pricing (notes: country-ph.md [34])
119. GoGo Xpress, homepage, undated, accessed 2026-12-15. https://www.gogoxpress.com/ (notes: country-ph.md [39])
120. Take App, homepage and pricing, https://take.app/ (undated, accessed 2026-12-15) (notes: country-sg.md [38])
121. Bain & Company, e-Conomy SEA 2025 press release, https://www.bain.com/about/media-center/press-releases/sea/e-conomy-sea-2025/ (11 Nov 2025) (notes: country-sg.md [24])
122. Momentum Works (The Lowdown), press release on the 2025 SEA platform e-commerce report, 2026-04-14. https://thelowdown.momentum.asia/new-report-southeast-asias-platform-ecommerce-reaches-us157-6b-in-2025-with-top-platforms-expanding-share-to-98-8/ (notes: thesis-skeptic.md [6])
123. CafeF, "Vì sao nhà bán than phí nhưng không dám rời sàn", 2026-10-12. https://cafef.vn/vi-sao-nha-ban-than-phi-nhung-khong-dam-roi-san-188261012151233405.chn (notes: thesis-skeptic.md [8])
124. https://services.google.com/fh/files/misc/indonesia_e_conomy_sea_2026_report.pdf (Google, Temasek, Bain & Company, e-Conomy SEA 2026 Indonesia, late 2026; survey fielded Jul 2026). SEA-6 total of US$226B for 2026 from https://economysea.withgoogle.com/ (accessed 2026-12-15) (notes: country-id.md [33])
125. GoodStats Data, citing BPS *Statistik E-Commerce 2024*, "Jumlah Usaha E-Commerce Indonesia Tembus 4 Juta pada 2024", 2025-12-05. https://data.goodstats.id/statistic/jumlah-usaha-e-commerce-indonesia-tembus-4-juta-pada-2024-SJrOt (notes: thesis-skeptic.md [3])
126. https://berdu.id/harga (Berdu, undated, accessed 2026-12-15) (notes: country-id.md [44]; competitors-id.md [S2])
127. https://orderonline.id/harga (OrderOnline.id, undated, accessed 2026-12-15) (notes: country-id.md [45])
128. https://www.mokapos.com/harga (Moka, undated, accessed 2026-12-15) (notes: country-id.md [42])
129. https://www.shopify.com/id/pricing (Shopify, undated, accessed 2026-12-15) (notes: country-id.md [41]; competitors-id.md [S18])
130. Viet Nam News, "Việt Nam sees strong e-commerce growth in 2025" (MoIT), 30 Dec 2025. https://vietnamnews.vn/Economy/1732871/viet-nam-sees-strong-e-commerce-growth-in-2025.html (notes: country-vn.md [29])
131. VCCI, "Thuế hộ kinh doanh bước sang giai đoạn mới", 2 Jan 2026. https://www.vcci.com.vn/news/thue-ho-kinh-doanh-buoc-sang-giai-doan-moi (notes: country-vn.md [36])
132. Đại biểu Nhân dân, "90% người tiêu dùng Việt mua sắm trực tuyến" (VECOM EBI 2026), 29 May 2026. https://daibieunhandan.vn/90-nguoi-tieu-dung-viet-mua-sam-truc-tuyen-10418563.html (notes: country-vn.md [32])
133. KiotViet, Service fees, https://www.kiotviet.vn/phi-dich-vu/. Undated (© 2010–2026). (notes: competitors-vn-th.md [S12])
134. Sapo, Sapo Web pricing, https://www.sapo.vn/bang-gia-sapo-web.html. Undated (© 2026). (notes: competitors-vn-th.md [S6])
135. Haravan, Pricing page, https://www.haravan.com/pages/pricing. Undated; promo 10–30/12/2026. (notes: competitors-vn-th.md [S1])
136. Pancake, Pricing, https://pancake.vn/pricing. Undated (© 2025; prices show placeholders). (notes: competitors-vn-th.md [S17])
137. DataReportal, "Digital 2026: Malaysia", 8 Nov 2025. https://datareportal.com/reports/digital-2026-malaysia (notes: country-my.md [41])
138. StatCounter, "Desktop vs Mobile vs Tablet Market Share Malaysia", Nov 2026 data, accessed 2026-12-15. https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/malaysia (notes: country-my.md [42])
139. Shopify, Malaysia pricing, accessed 2026-12-15. https://www.shopify.com/my/pricing (notes: country-my.md [47]; competitors-my-sg-ph-regional.md [28])
140. EasyStore, Malaysia pricing, accessed 2026-12-15. https://www.easystore.co/en-my/pricing (notes: country-my.md [48]; competitors-my-sg-ph-regional.md [1])
141. LnwShop pricing page, undated, accessed 2026-12-15. https://www.lnwshop.com/pricing (notes: country-th.md [16]; competitors-vn-th.md [S28])
142. Tellsell homepage/pricing, last feature update listed 7 Nov 2026, accessed 2026-12-15. https://tellsell.app/ (notes: country-th.md [24])
143. Page365 pricing page, undated, accessed 2026-12-15. https://www.page365.net/pricing (notes: country-th.md [17])
144. Shopify Thailand pricing, undated, accessed 2026-12-15. https://www.shopify.com/th/pricing (notes: country-th.md [23]; competitors-vn-th.md [S41])
145. Google, Temasek, Bain & Company, "e-Conomy SEA 2026: Philippines" country report (PDF), 2026 (exact date not printed; YouGov survey July 2026), accessed 2026-12-15. https://services.google.com/fh/files/misc/philippines_e_conomy_sea_2026_report.pdf (notes: country-ph.md [21])
146. DTI (Bureau of SME Development), "2024 Philippine MSME Statistics", undated (assets suggest about Oct 2025), accessed 2026-12-15. https://www.dti.gov.ph/dti-knowledge-hub/dti-statistics/dti-msme-statistics/ (notes: country-ph.md [25])
147. DataReportal, "Digital 2024: The Philippines", 2024-02-21. https://datareportal.com/reports/digital-2024-philippines (notes: country-ph.md [28])
148. Prosperna, Pricing, undated, accessed 2026-12-15. https://www.prosperna.com/pricing (notes: country-ph.md [35])
149. Shopify, Pricing (Philippines), undated, accessed 2026-12-15. https://www.shopify.com/ph/pricing (notes: country-ph.md [33]; competitors-my-sg-ph-regional.md [30])
150. Bain & Company, e-Conomy SEA 2024 press release, https://www.bain.com/about/media-center/press-releases/sea/e-conomy-sea-2024/ (5 Nov 2024) (notes: country-sg.md [25])
151. Shopify, Singapore pricing, https://www.shopify.com/sg/pricing (undated, accessed 2026-12-15) (notes: country-sg.md [35]; competitors-my-sg-ph-regional.md [29])
152. HitPay, pricing, https://www.hitpayapp.com/pricing (undated, accessed 2026-12-15) (notes: country-sg.md [39])
153. https://www.ef.com/wwen/epi/regions/asia/indonesia/ (EF Education First, EF EPI, undated edition, accessed 2026-12-15) (notes: country-id.md [37])
154. https://mojok.co/terminal/seller-shopee-frustrasi-dengan-tekanan-biaya-admin-yang-mencekik/amp/ (Mojok Terminal, 26 Jun 2025) (notes: country-id.md [18])
155. https://katadata.co.id/amp/digital/e-commerce/6a0448d937533/biaya-di-marketplace-bisa-tembus-30-seller-umkm-keluhkan-margin-kian-tipis (Katadata, 13 May 2026) (notes: country-id.md [14])
156. https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx (Bank Indonesia, undated, accessed 2026-12-15) (notes: country-id.md [38])
157. https://midtrans.com/id/pricing (Midtrans, undated, accessed 2026-12-15) (notes: country-id.md [40])
158. https://biteship.com/id (Biteship, undated, accessed 2026-12-15) (notes: country-id.md [50])
159. Smartlegal.id, "Tren Tinggalkan Marketplace, Bikin Toko Sendiri Wajib Daftar PSE Website", https://smartlegal.id/perizinan-berusaha/2026/05/18/tren-tinggalkan-marketplace-bikin-toko-sendiri-wajib-daftar-pse-website/. 18 May 2026 (law firm that sells registration services). (notes: competitors-id.md [S46])
160. EF EPI, Vietnam country page, undated (fact-sheet path 2026), accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/vietnam/ (notes: country-vn.md [38])
161. Q&Me, "How Vietnamese consumers trust online reviews", listed 24 Sep 2026 (page undated). https://qandme.net/en/report/how-vietnamese-consumers-trust-online-reviews.html (notes: country-vn.md [52])
162. payOS homepage, accessed 2026-12-15. https://payos.vn/ (notes: country-vn.md [49])
163. GHN homepage, accessed 2026-12-15. https://ghn.vn/ (notes: country-vn.md [50])
164. GHTK homepage, accessed 2026-12-15. https://ghtk.vn/ (notes: country-vn.md [51])
165. VnEconomy, "Luật Thương mại điện tử 2025: 'Cầm cương' và minh bạch hóa thị trường", 3 Feb 2026. https://vneconomy.vn/luat-thuong-mai-dien-tu-2025-cam-cuong-va-minh-bach-hoa-thi-truong.htm (notes: country-vn.md [37])
166. EF, "EF English Proficiency Index: Malaysia", 2026 edition, accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/malaysia/ (notes: country-my.md [43])
167. CHIP, pricing, accessed 2026-12-15. https://www.chip-in.asia/pricing (notes: country-my.md [53])
168. EasyParcel Malaysia, homepage, accessed 2026-12-15. https://easyparcel.com/my/en/ (notes: country-my.md [56])
169. SSM (Companies Commission of Malaysia), "Registration of Business: Table of Fees", undated, accessed 2026-12-15. https://www.ssm.com.my/Pages/Services/Registration-of-Business-(ROB)/table-of-fees/Table-of-Fees.aspx (notes: country-my.md [46])
170. LHDN (Inland Revenue Board), "e-Invoice Implementation Timeline", updated 30 Aug 2026. https://www.hasil.gov.my/en/e-invois/pelaksanaan-e-invois-di-malaysia/garis-masa-pelaksanaan-e-invois/ (notes: country-my.md [44])
171. EF English Proficiency Index, Thailand page (edition inferred as 2026), accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/thailand/ (notes: country-th.md [25])
172. Omise (Opn) Thailand pricing, undated, accessed 2026-12-15. https://www.omise.co/en/pricing/thailand (notes: country-th.md [21])
173. SHIPPOP homepage, undated, accessed 2026-12-15. https://www.shippop.com/ (notes: country-th.md [22])
174. EF Education First, EF EPI: Philippines, edition year not stated (likely 2025/2026), accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/philippines/ (notes: country-ph.md [43])
175. Lawphil, Republic Act No. 11967 (Internet Transactions Act of 2023), approved 2023-12-05. https://lawphil.net/statutes/repacts/ra2023/ra_11967_2023.html (notes: country-ph.md [44])
176. DTI, Business Registration and Permits page, undated, accessed 2026-12-15. https://www.dti.gov.ph/dti-business-center/dti-business-registration-permits/ (notes: country-ph.md [47])
177. Lawphil, Republic Act No. 12023 (VAT on digital services), approved 2024-10-02. https://lawphil.net/statutes/repacts/ra2024/ra_12023_2024.html (notes: country-ph.md [45])
178. Vulcan Post (sponsored), "A lot of S'pore livestreams struggle to sell...", https://vulcanpost.com/912744/singapore-livestream-businesses-cracked-the-code/ (18 Aug 2026) (notes: country-sg.md [49])
179. Association of Banks in Singapore, PayNow, https://www.abs.org.sg/consumer-banking/pay-now (undated, accessed 2026-12-15) (notes: country-sg.md [42])
180. EasyParcel Singapore, https://easyparcel.com/sg/en/ (undated, accessed 2026-12-15) (notes: country-sg.md [47])
181. ACRA, "Sole proprietorship or partnership", https://www.acra.gov.sg/register/business/registering-different-business-structures/sole-proprietorship-or-partnership/ (accessed 2026-12-15) (notes: country-sg.md [46])
182. Enterprise Singapore, Productivity Solutions Grant, https://www.enterprisesg.gov.sg/financial-support/productivity-solutions-grant (accessed 2026-12-15) (notes: country-sg.md [43])
183. Enterprise Singapore, EDGE Grant, https://www.enterprisesg.gov.sg/financial-support/edge-grant (accessed 2026-12-15) (notes: country-sg.md [44])
184. Mekari Desty, Homepage, https://desty.mekari.com/. Undated (© 2026). S7a. Mekari Desty, Harga, https://desty.mekari.com/harga. Undated. (notes: competitors-id.md [S7])
185. majoo, Toko Online, https://majoo.id/toko-online. Undated (© 2023). S13a. majoo, Harga, https://majoo.id/harga. Undated. (notes: competitors-id.md [S13])
186. Mekari, Desty product page (EN), https://mekari.com/en/product/desty/. Undated (© 2026). (notes: competitors-id.md [S8])
187. Jubelio, Harga, https://jubelio.com/harga/. Undated (© 2023). S12a. Jubelio Store, https://jubelio.com/jubelio-store/. Undated (© 2023). S12b. Jubelio Blog, https://jubelio.com/blog/. Posts 29 Apr–26 Nov 2026. (notes: competitors-id.md [S12])
188. VIVA Techno, "PosAja UMKM Meluncur di Android…", https://techno.viva.co.id/platform/31109-posaja-umkm-meluncur-di-android-buka-toko-online-dengan-pengiriman-lebih-cepat. 17 Jul 2026. (notes: competitors-id.md [S23])
189. KiotViet, Homepage, https://www.kiotviet.vn. Undated. (notes: competitors-vn-th.md [S13])
190. Sapo, Homepage, https://www.sapo.vn. Undated (© 2026). (notes: competitors-vn-th.md [S8])
191. Pancake, Homepage, https://pancake.vn. Undated (© 2025). (notes: competitors-vn-th.md [S18])
192. Haravan, Homepage, https://www.haravan.com. Undated. (notes: competitors-vn-th.md [S2])
193. LadiPage, Homepage, https://ladipage.vn. Undated (© 2026; Black Friday/Christmas 2026 promos). (notes: competitors-vn-th.md [S20])
194. MISA, MISA eShop, https://www.misaeshop.vn. Press items dated 1/5/2026. (notes: competitors-vn-th.md [S23])
195. Shopify, Vietnam pricing, https://www.shopify.com/vn/pricing. Fall 2026 edition. (notes: competitors-vn-th.md [S26])
196. Haravan, Theme store, https://themes.haravan.com. Undated. (notes: competitors-vn-th.md [S3])
197. https://zenweb.my/blog/sitegiant-price-malaysia/ — ZenWeb (agency) — 2026-11-12 (prices checked 2026-10-08) (notes: competitors-my-sg-ph-regional.md [10])
198. https://shoppego.my/pricing — Shoppego — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [25])
199. https://hitpayapp.com/my/online-store — HitPay — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [43])
200. https://www.take.app/pricing — Take App — © 2026, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [20])
201. https://www.bigseller.com/blog/articleDetails/erp-tools-cost-malaysian-sellers.4643.htm — BigSeller (vendor) — 2026-06-11 (notes: competitors-my-sg-ph-regional.md [56])
202. MakeWebEasy, Homepage, https://www.makewebeasy.com/th. Undated; blog images 2026/10–11. (notes: competitors-vn-th.md [S37])
203. LINE for Business TH, MyShop, https://lineforbusiness.com/th/service/myshop. Undated (banner code 20251216). (notes: competitors-vn-th.md [S40])
204. https://prosperna.com/pricing — Prosperna — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [48])
205. https://www.easystore.co/en-ph/pricing — EasyStore — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [3])
206. https://hitpayapp.com/ph/online-store — HitPay — 2026-12-15 (notes: competitors-my-sg-ph-regional.md [42])
207. https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries — Shopify Help Center — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [31])
208. https://shopline.sg/pricing — Shopline — undated, accessed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [35])
209. https://hitpayapp.com/sg/online-store — HitPay — 2026-12-15 (notes: competitors-my-sg-ph-regional.md [44])
210. DealStreetAsia, Lummo voluntary liquidation (Kroll), 2023-09-02. https://media.dealstreetasia.com/stories/indonesia-lummo-liquidation-360554 (notes: thesis-skeptic.md [25])
211. Inc42, "Sequoia Capital-backed Lummo lays off 50% Indian workforce", 2022-06-08, updated 2022-06-09. https://inc42.com/buzz/sequoia-capital-backed-lummo-lays-off-50-indian-workforce/ (notes: thesis-skeptic.md [26])
212. Bisnis.com, "TokoTalk Tutup Layanan Mulai Bulan Depan", https://teknologi.bisnis.com/read/20220915/266/1577750/tokotalk-tutup-layanan-mulai-bulan-depan. 15 Sep 2022 (headline; page 403). (notes: competitors-id.md [S26])
213. SIRCLO, Homepage, https://www.sirclo.com/. Page dated 14 Dec 2026; press items Jul–Sep 2026. (notes: competitors-id.md [S19])
214. https://www.wappalyzer.com/technologies/ecommerce/shopmatic — Wappalyzer — data as of 2026-12-09 (notes: competitors-my-sg-ph-regional.md [63])
215. GoSELL, https://gosell.vn and https://www.gosell.vn. DNS did not resolve on 2026-12-15. (notes: competitors-vn-th.md [S24])
216. Observed redirect shopline.co.th to shopline.com (2026-12-15). 2021 launch price from a Prachachat news snippet, https://www.prachachat.net/ict/news-639395 (2021, not opened, **unverified**). (notes: competitors-vn-th.md [S43])
217. https://shopline.ph/pricing — Shopline — 301 redirect to shopline.com/pricing observed 2026-12-15 (notes: competitors-my-sg-ph-regional.md [36])
218. VietNamNet (VNA), "Higher marketplace fees weigh on online sellers", 2026-03-18. https://vietnamnet.vn/en/higher-marketplace-fees-weigh-on-online-sellers-2498318.html (notes: thesis-skeptic.md [11])
219. 24HMoney, "Nhà bán hàng tìm cách kéo khách khỏi Shopee, TikTok Shop", 2026-10-06. https://24hmoney.vn/news/nha-ban-hang-tim-cach-keo-khach-khoi-shopee-tiktok-shop-c2a2840719.html (notes: thesis-skeptic.md [9])
220. UPI, "Indonesia TikTok shopping service ending", 2023-10-04. https://www.upi.com/Top_News/World-News/2023/10/04/Indonesia-TikTok-shopping-service-ending/3831696432248/ (notes: thesis-skeptic.md [33])
221. Anadolu Agency, "Indonesia freezes TikTok's operating license…", 2025-10-03. https://aa.com.tr/en/asia-pacific/indonesia-freezes-tiktok-s-operating-license-for-incomplete-data-on-livestream-function-during-protests/3706835 (notes: thesis-skeptic.md [34])
222. KrASIA, "TikTok Shop narrows the gap with Shopee in Southeast Asia's e-commerce market", 2026-03-03. https://kr-asia.com/tiktok-shop-narrows-the-gap-with-shopee-in-southeast-asias-e-commerce-market (notes: thesis-skeptic.md [7])
223. Sotros Infotech (agency, vendor data), "Paid Social Ads Benchmarks India & Southeast Asia 2026", 2026-06-12, updated 2026-06-17. https://sotrosinfotech.com/blog/paid-social-ads-benchmarks-india-southeast-asia-2026/ (notes: thesis-skeptic.md [22])
224. DealStreetAsia, "Sequoia India-backed Lummo said to be weighing shutdown, to return over $70m to investors", 2023-04-26. https://www.dealstreetasia.com/stories/lummo-may-close-operations-340722 (notes: thesis-skeptic.md [24])
225. CapitalEDGE newsletter (maily.so), on Lummo's shutdown, 2023-05-02. https://maily.so/capitaledge/posts/92zeeyn7zep (notes: thesis-skeptic.md [27])
226. Katadata, "Biaya Berlapis Penggerus Untung Akhirnya Diatur tapi Seller Online Punya PR Baru", 2026-06-15. https://katadata.co.id/amp/indepth/telaah/6a2effeb060c2/biaya-berlapis-penggerus-untung-akhirnya-diatur-tapi-seller-online-punya-pr-baru (notes: thesis-skeptic.md [16])
227. MicroSave Consulting via Microfinance Gateway, "The Landscape and Financial Access of Social Commerce Sellers in Indonesia", 2025-09. https://microfinancegateway.org/slide-deck/2025/09/landscape-and-financial-access-of-social-commerce-sellers-in-indonesia (notes: thesis-skeptic.md [37])
228. Tuổi Trẻ, "Làn sóng rút lui của các nhà bán lẻ online có tư duy 'bán cho vui'", 2025-08-02. https://tuoitre.vn/lan-song-rut-lui-cua-cac-nha-ban-le-online-co-tu-duy-ban-cho-vui-20250801230519388.htm (notes: thesis-skeptic.md [10])
229. Thai PBS Policy Watch, TCC draft on e-commerce pricing and delivery, 12 Nov 2026. https://policywatch.thaipbs.or.th/article/economy-316 (notes: country-th.md [33])
230. Pattaya Mail, "Thailand secures six-month fee cuts for SMEs…", 2 Nov 2026. https://www.pattayamail.com/?p=570521 (notes: country-th.md [34])
231. LnwShop, FAQ on LINE, https://page.line.me/LnwShop/faq/1585841175114324. Undated. (notes: competitors-vn-th.md [S30])
232. Content Shifu, "Marketplace vs owned website", 23 Apr 2026 (cites MarketingOops 2025). https://contentshifu.com/blog/marketplace-vs-owned-website-ecommerce/ (notes: country-th.md [32])

---

## Fact-check log

Checked 2026-12-19 against the matching notes in `docs/research/notes/` (the notes record the sources opened by the researchers; no source URL was re-opened in this pass, so "OK" means "matches the note that cites the source"). Scorecard arithmetic was recomputed from the tables in 5a and 5c. The recommendation (Thailand primary, then Indonesia and Malaysia) and all scores and rankings in 5c and 5d are unchanged. Three ranking statements in 5d and section 6 were corrected (see below); none changes the pick.

| # | Claim | Result |
|---|---|---|
| 1 | Bottom line: Indonesia own-website share 1.77%, down from 2.09% [3][4] | OK (thesis-skeptic.md) |
| 2 | Indonesia: 95.33% messaging, 33.29% social, 4.4M e-commerce businesses (2024) | OK |
| 3 | Thailand: regulator counts 10 Shopee increases since 2022 (+433%), 7 at Lazada (+367%) [5] | OK (country-th.md) |
| 4 | Thailand: own website or app 23.6% of operators' online sales; marketplaces 24.58%; social 22.25%; n=3,440; COD 7.92%; banking 68.12% [6] | OK. Wording corrected: the Bottom line now says the 23.6% covers all industries and firm sizes, as the note and section 4c already did |
| 5 | Thailand: rollback 1 Dec 2026 – 31 May 2027, ~1.2M small sellers (1.02M individuals); freeze 27 Aug 2026 – 27 Feb 2027 [5][7] | OK |
| 6 | Thailand: Shopee raised fees 7 Apr, 1 Jun, 4 Aug 2026; non-Mall max 13.38% → 14.98% | OK |
| 7 | Thailand: 96% of 500+ operators name fees top problem; 22–40% take rate; 2.3% average net profit; ~8–9K in one Facebook group [72] | OK |
| 8 | Thailand: GMV US$33B (2025), +22%, ~US$59B by 2030; video sellers 850K (+175%) | OK |
| 9 | Thailand: LINE 56M monthly users | OK |
| 10 | Thailand: EF score 406, rank #107; PromptPay 1.65% via Omise; SHIPPOP 11 carriers, COD from 2% | OK |
| 11 | Thailand: Shopee commission 2.14% → 4.28% (Apr 2023); headline take 10% → 13% (Jul 2024) | OK (first is snippet only, already flagged unverified) |
| 12 | Thailand tool prices: LnwShop ฿242–890, Tellsell ฿390–1,490, Page365 from ฿799, Shopify ฿790; LnwShop 911,313 and Page365 350,000+ shops claimed | OK |
| 13 | Thailand: LINE MyShop payment fee "3%" | **Corrected: 3% → 3.21%** (note cites 3.21%, no GP). Competition table, row 3e. No score change |
| 14 | Thailand/Shopify/WooCommerce: Shopify +30%, WooCommerce +11% (4,529 / 9,136) | OK |
| 15 | Section 6, own-store pull: Thailand is "the only country where both [Shopify and WooCommerce] grew" | **Corrected:** Singapore also had both grow (Shopify +12%, WooCommerce +3%). Reworded. Thailand's own_store_pull score of 3.5 rests mainly on the 23.6% figure and is unchanged |
| 16 | Indonesia: Lazada Cat A 6% → 8% (Sep 2024); Tokopedia cap 6.5% → 10%; Shopee Rp1,250 per order (Jul 2025); dynamic commission cap Rp40k, beauty 4% → 7%, cap Rp650k (May 2026) | OK (country-id.md) |
| 17 | Indonesia: ~21% take before ads, ~26% with ads (Estimate), sellers keep ~70% vs 92%; 25–30% total deductions | OK |
| 18 | Indonesia: 50% service-fee discount live 25 Oct 2026; Permendag 19/2026; 0.5% income tax withheld from 1 Oct 2026 | OK |
| 19 | Indonesia: GMV US$73B (2025, +18%), US$85B (2026, +16%), ~38% of SEA-6; ~800K video sellers (+75%); EF 469 #73 | OK |
| 20 | Indonesia: Scalev 100K+, Mayar 149,969, KiriminAja 500K+; QRIS 0% to Rp500k; Midtrans QRIS 0.7%; Shopify Rp445k; Berdu Rp75k | OK |
| 21 | Vietnam: core fees ~4% → ~19.5% (~5x); transaction fee → 6%; 70% of small sellers did not understand fees | OK (country-vn.md) |
| 22 | Vietnam: shops with orders −20.25% (~165,000) in 2024; Shopee sellers −32% to ~210,000; 613,800 in H1 2026 (+14%); ~48k left, prices +33% | OK |
| 23 | Vietnam: VECOM survey of 5,000+ enterprises: 46% own website, 52% social, 26% marketplaces | OK, with the skeptic note's caveat that 52% and 26% came from search results; the 46% is confirmed by a second edition |
| 24 | Vietnam: GMV US$25B (+17%, e-Conomy) vs ~US$31B B2C (+25.5%, ministry); top-4 marketplaces +44.1% H1 2026; Sapo 15k-seller survey 28/23/21% | OK |
| 25 | Malaysia: Shopee commission 2% → 2.5–4% (Jan 2023); transaction fee 2.0% → 3.5% (Aug 2024); RM0.50 fee (Jul 2025); fee waived under 100 orders; petition 844 signatures; Take rate 6.36% → 19.98–23.22% | OK (country-my.md; note records an unresolved conflict on Shopee's 2026 transaction fee, 3.5% vs 2.16%) |
| 26 | Malaysia: OnPay 72,023 users, Orderla 21,000+; population 36.1M, 98% online; EF 574 #23; Shopify/WooCommerce 9,369 / 18,183 | OK |
| 27 | Philippines: ₱5 fee, growth fee 1–1.5%, take 10.3–11.8% → ~14.7–20.8% (1.4–1.8x); GMV US$24B (2025), US$28B (2026, +15%); 475K video sellers (+90%); Shopify +3%, WooCommerce −4% | OK (country-ph.md) |
| 28 | Singapore: take 5.8% → 15.7–17.4% (2.7–3.4x); TikTok Shop 10.36–11.45% vs Lazada 14.17%; GMV US$9B (2024), three-platform GMV +4%; Lazada −23%, Shopee +10%, TikTok +24%; ~36,200 stores; 80K video sellers | OK (country-sg.md) |
| 29 | Region: top three platforms 98.8% of SEA platform e-commerce (2025); content commerce 20% → 32% of GMV | OK |
| 30 | Method and 5a: every number in Bottom line and Beachhead recommendation not listed above (Lummo ~US$147M, Mall shops ~2% of sellers and 30%+ of revenue, toy-seller ~20% ad spend, ~10% parcel-card response) | OK against thesis-skeptic.md |
| 31 | Scorecard totals (5c): TH 3.525, ID 3.425, MY 3.400, VN 3.325, SG 3.300, PH 3.075; lead over Indonesia 0.10; top four within 0.20 | OK (recomputed from weights 15/20/15/15/10/10/15) |
| 32 | Sensitivity table (5d): all five alternative weightings, ranks and totals; "first or second under four of five"; "only country in top two under every weighting except ease-of-entry-heavy" | OK (recomputed) |
| 33 | 5d single-score checks: Indonesia own_store_pull 3 → ties at 3.525; Thai pain 3.5 → 3.30; Thai own_store_pull 2.5 → 3.33; Thai willingness 2 → 3.38 | Totals OK. Rank wording in the own_store_pull check corrected: **"fourth" → "joint third with Vietnam"** (3.325 each, behind Indonesia 3.425 and Malaysia 3.400) |
| 34 | 5e founder-market-fit totals (ID 3.575, MY 3.550, TH 3.675, VN 3.475; one ease_of_entry point = 0.15) | OK |
| 35 | Section 6 triggers: "willingness to pay drops to 2 → Thailand ranks 4th" | **Corrected: 4th → 3rd** (3.375, behind Indonesia 3.425 and Malaysia 3.400, ahead of Vietnam). The "own_store_pull 2.5" trigger was corrected the same way (joint 3rd, not 4th). The "pain 3.5" trigger (3.30, 4th, level with Singapore) is OK. The advice attached to each trigger is unchanged |
| 36 | Indonesia licence frozen by government in 2025 (section 4b); Thailand Foreign Business Act and other compliance items; MSME counts (ID 64–65M, MY 1.1M, TH 3.2M) | Unverifiable here: the notes mark these unverified or cite background knowledge. Left as written, already labeled unverified |

Summary: 36 claim groups checked (at most 40). 4 corrected (items 13, 15, 33 and 35; item 4 was a wording clarification), 1 unverifiable group (item 36), rest OK. No score, total, ranking in 5c/5d or recommendation changed.
