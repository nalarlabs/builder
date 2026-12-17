# Payments platform model for a multi-merchant SEA website builder

Status: COMPLETE (first full pass), research date 2026-12-16. Not legal advice; every licensing conclusion below needs local counsel before launch.
Scope: ID, VN, MY, TH, PH, SG. Models: **(a)** bring-your-own gateway (BYO: API keys or OAuth), **(b)** platform / sub-merchant product from a licensed provider, **(c)** we collect and pay out (PayFac / merchant of record).
FX (ExchangeRate-API, 2026-12-16 00:02 UTC) [S-FX]: 1 USD = SGD 1.3001 = MYR 4.1797 = THB 33.964 = IDR 18,432.5 = PHP 64.001 = VND 26,036.6. USD figures are rounded.

## 1) Summary

1. **Model (c) is not realistic for us in any of the six countries before large scale.** Collecting buyer money and paying merchants is a licensed or registered activity everywhere we looked: BI PJP licence (ID), SBV intermediary payment licence with VND 50bn (US$1.92m) charter capital (VN), BNM merchant-acquirer registration (MY), MoF/BoT licence for "accepting payment on behalf" (TH), BSP OPS registration (PH), MAS SPI/MPI licence (SG) [S-ID3][S-VN1][S-MY1][S-TH1][S-PH1][S-SG1].
2. **Model (a) BYO carries the least regulatory risk.** Where we never touch funds, our role is a software or "technical service" provider. Singapore says so explicitly (MAS FAQ: data-only or technical providers that never hold money are excluded) [S-SG2]. In the other five, the same position is *Interpretation*, with no explicit exemption found; Malaysia leaves gateways and PayFacs to self-assess [S-MY1].
3. **Model (b) exists, but coverage is patchy by country.** Stripe Connect covers SG, MY and TH. Xendit xenPlatform covers ID and PH (fees published in IDR/PHP). PayMongo Onboarding-as-a-Service covers PH. HitPay for Platforms covers SG, MY and PH. DOKU sub-accounts cover ID. Adyen for Platforms in APAC is SG only (snippet). **Vietnam: no sub-merchant platform product found** [S-ST1][S-ST3][S-XE1][S-XE3][S-PM1][S-HP1][S-HP2][S-DK1][S-AD1].
4. **Onboarding friction is the real bottleneck, not licensing.** Xendit does not accept individuals or sole proprietors directly in ID, PH or MY. PayMongo disables unregistered "Individual" accounts after 30 days, **except fully managed linked accounts created by a platform**. Billplz and Curlec need an SSM registration. Midtrans, DOKU and payOS (VN) accept individuals [S-XE4][S-PM2][S-GWN].
5. **Shopify Payments is available only in Singapore** among the six. Everywhere, Shopify charges 2% (Basic), 1% (Grow), 0.6% (Advanced) or 0.2% (Plus) on third-party gateway orders [S-SH1..S-SH8]. Shopline does the same in SG (2% / 0.8% / 0.6% without Shopline Payments) [S-CMP]. "0% platform transaction fee on any gateway" is already table stakes among local builders such as EasyStore, Take App, Sapo and Ecwid [S-CMP][S-TA1][S-SP1].
6. **Most SEA builders use model (a) with local gateway partners.** Wix Payments is not available in any of the six [S-CMP]. EasyStore lists 13 MY gateways [S-ES1]. Sapo and Haravan (VN) refer merchants to VNPAY, MoMo, Payoo and PayME [S-SP1][S-HV1][S-HV2]. Take App uses Stripe, HitPay and Xendit [S-TA1]. Exceptions: Shopify (SG) and Shopline (SG and MY) run their own payments, and Mayar (ID) acts as merchant of record on top of Xendit and DOKU [S-MY-MOR].
7. **Revenue beyond subscription is possible without being a PayFac.** Stripe's "Stripe handles pricing" option offers revenue share to qualifying platforms. HitPay's Platform Key lets a platform take a % or fixed commission. Xendit's partner programme pays commission (rate not public). xenPlatform split rules can deduct a platform fee [S-ST4][S-HP1][S-XE5][S-XE2].
8. **Liability follows the charge type.** On Stripe, direct charges sit on the merchant, and Stripe can carry negative balances. Indirect (marketplace) charges sit on the platform's balance [S-ST5]. Under model (c), we would carry all refund, chargeback and fraud losses.
9. **Payout control is a selling point against marketplaces.** TikTok Shop Tokopedia held about Rp24bn (US$1.30m) from 217 sellers over suspected fraud, with 90+90-day timelines, and idEA objected (Katadata, 2026-09-11) [S-KD1]. Under model (a), merchants get paid by their own gateway, and we cannot freeze their money.
10. **Recommendation (Interpretation):** At MVP, use (a) BYO in every country, plus manual national-QR or bank-transfer checkout. At about 1,000 merchants, add (b) where it exists (xenPlatform in ID and PH, PayMongo OaaS in PH, Stripe Connect or HitPay in SG, MY and TH) to cut onboarding friction and earn platform fees. At about 10,000 merchants, deepen (b) and only consider (c) in SG (MAS licence) or via a licensed partner's PayFac programme. VN stays (a) at all three stages.

## 2) Detail by question

### 2.1 Licensing and compliance by country and model

Legend: Low / Medium / High = Interpretation of our regulatory exposure.

| Country, regulator, rule | (a) BYO: we never touch funds | (b) Platform product (provider is licensed; we may set fees) | (c) We collect and pay out |
|---|---|---|---|
| **ID**, Bank Indonesia. PBI 10/2025 (issued 24 Dec 2025, effective 31 Mar 2026) + PADG 32/2025 [S-ID2][S-ID3][S-ID4] | **Low.** We are software. **Watch-out:** PBI 10/2025 adds "supporting providers" (penyelenggara penunjang) classed critical / important / standard; critical and important must register with BI within 3 years [S-ID3]. Whether a website builder that routes payment data is a "standard" supporting provider: **unverified** | **Low-Medium.** Funds sit with the licensed PJP (e.g., Xendit, DOKU). "Bundle 2" (forwarding payment data and orders) explicitly covers receiving proceeds via sub-accounts for merchants, so the provider, not us, needs that licence [S-ID2][S-ID3]. Our fee deduction via split rules: legal characterisation **unverified** | **High.** Receiving and forwarding merchant proceeds is PJP activity needing a BI licence. Initial capital IDR 500m to IDR 15bn (US$27k to US$814k) by bundle [S-ID3]. Foreign-ownership limits for PJP: **unverified** in this pass |
| **VN**, State Bank of Vietnam. Decree 52/2024/ND-CP (effective 1 Jul 2024, replaced Decree 101/2012); Circular 40/2024, amended by 41/2025 [S-VN1][S-VN3] | **Low** (Interpretation). Payment gateway and collection/payment support (thu hộ, chi hộ) are licensed intermediary services; a builder that only redirects to a licensed gateway is outside those definitions (unverified). Sapo and Haravan operate this way [S-SP1][S-HV1] | **N/A.** No sub-merchant / platform product found from a VN-licensed provider. payOS has an "integration partner" affiliate scheme but no merchant-creation API found [S-GWN] | **High.** Needs an SBV intermediary payment licence (payment gateway, or collection and payment support), charter capital VND 50bn (US$1.92m) each [S-VN1]. The 49% foreign-ownership cap was proposed but dropped from Decree 52; the sector remains a "conditional business investment sector" (VIR, 2024-12-11) [S-VN2]. A draft amendment to Decree 52 exists (2026); content **unverified** |
| **MY**, Bank Negara Malaysia. FSA 2013 s.17; Policy Document on Merchant Acquiring Services (15 Sep 2021); FAQ and application form (Sep 2026) [S-MY1][S-MY2] | **Low.** Not contracting with merchants for settlement, not a network participant. | **Low-Medium.** Provider (e.g., Stripe MY, HitPay MY) is the registered acquirer or uses one. BNM says gateways and PayFacs are "not automatically required to register" but must self-assess [S-MY1] | **High.** The MA test is a merchant contract leading to fund settlement, plus facilitating acceptance, plus being a direct network participant. Operating unregistered is an offence: up to 8 years and/or RM25m (US$5.98m) [S-MY1]. A 2026 technology policy document for payment regulatees takes effect 12 Mar 2027 (snippet) [S-MY3] |
| **TH**, Bank of Thailand / Ministry of Finance. Payment Systems Act B.E. 2560 (effective 16 Apr 2018); BoT Notifications 3/2561, 5/2561, 6/2561, 10/2561 [S-TH1][S-TH3] | **Low** (Interpretation). No explicit "never holds funds" exemption found in the BoT FAQ [S-TH3] | **Low-Medium.** Provider (Stripe TH, Omise/Opn) holds the licence. BoT FAQ: payment facilitators are not scheme members and sit under a licensed acquirer that oversees their merchants. Agents of licensed operators are allowed only within the appointed scope [S-TH3] | **High.** "Accepting electronic payments for and on behalf of others" is a designated service needing a licence before starting [S-TH1]. Applicant must be a Thai-incorporated entity [S-TH3]. Minimum paid-up capital THB 10m (US$294k) per KPMG 2023, **snippet only, unverified**; Tilleke (2026) reports BoT plans to revise the licensing framework, including capital [S-TH2][S-TH4] |
| **PH**, Bangko Sentral ng Pilipinas. RA 11127 (National Payment Systems Act); Circular 1049 (2019), consolidated into MORPS by Circular 1191 (2024) [S-PH1][S-PH2] | **Low-Medium.** Circular 1049's OPS definition includes anyone who "owns or operates a computer application system" enabling payments [S-PH1]. A builder's checkout that hands off to a licensed gateway is arguably outside it (Interpretation; self-assessment required) | **Medium.** PayMongo, Xendit and HitPay (BSP-registered OPS/EMI) hold the licences [S-HP2]. If we use "fully managed" PayMongo accounts, where the parent owns and operates the child, we take on more operator-like responsibility (Interpretation) [S-PM3] | **High.** Collecting funds and transmitting them to sellers is a listed OPS example. Registration fee PHP 20,000 (US$312), register within 1 month of starting operations [S-PH1]. Reported Sep 2026 BSP proposal for a 12-month freeze on new OPS registrations: **unverified** (page 403) [S-PH3] |
| **SG**, Monetary Authority of Singapore. Payment Services Act 2019; licensing guidelines PS-G01 (new version effective 30 Nov 2026, not read) [S-SG1][S-SG2][S-SG3] | **Low (explicit).** FAQ 7.2: providers handling only payment instructions or data, not money, are treated as outsourcing. FAQ 26.3: First Schedule Part 2 para 2(h) excludes technical providers that never possess money [S-SG2] | **Low.** Stripe SG, HitPay (MPI) and Adyen hold the licences [S-HP2] | **High but feasible.** Merchant acquisition = contracting with a merchant to accept transactions that result in money transfer to it (FAQ 14.1) [S-SG2]. SPI: base capital S$100k (US$77k), under S$3m/month for one service. MPI: S$250k (US$192k) plus security deposit [S-SG1]. Merchant acquisition is treated as low ML/TF risk (FAQ 32.2) [S-SG2]. Whether a marketplace collecting for sellers falls under the "commercial agent" exclusion (para 2(a)): **unverified** (FAQ PDF unreadable to our tools) |

**Interpretation:** No country gives a clear, citable "platform that never holds funds" safe harbour except Singapore. In ID (supporting-provider registration), PH (broad OPS definition) and MY (self-assessment), a legal opinion should be part of launch prep, even for model (a).

### 2.2 Which platform / sub-merchant products exist, and where

| Provider product | SG | MY | TH | ID | PH | VN | Platform fees (who pays) | Merchant KYC path | Source |
|---|---|---|---|---|---|---|---|---|---|
| **Stripe Connect** | Yes | Yes | Yes | Preview (VA only) | No | No | "Stripe handles pricing": no platform fees; revenue share possible. "You handle pricing": per monthly active account + payout fee. SG: $2 + 0.25% + $0.50 per payout (currency shown as $; SGD assumed). MY: RM6 (US$1.44) + 0.25% + RM1.50. TH: ฿60 (US$1.77) + 0.25% + ฿15. Instant payouts 1% (MY) | Stripe-hosted or platform-collected; TH and SG accept individuals; MY not in Connect requirement map [S-GWR] | [S-ST1][S-ST3][S-ST4][S-ST6] |
| **Xendit xenPlatform** | n/v | n/v | n/v | Yes | Yes | n/v | IDR 25,000 (US$1.36) / PHP 85 (US$1.33) per active sub-account per month, plus in-house transfer fees (help centre and pricing snippets agree; pages 403, not opened). Split rules deduct a platform fee before the sub-account balance; a 100% split fails | Mandatory KYC; the platform submits documents, or invites the merchant's representative. Direct Xendit accounts exclude individuals and sole proprietors in ID, PH and MY (2026-12-04). An archived 2025 doc allowed individual sub-accounts in ID; current status **unverified** | [S-XE1][S-XE2][S-XE3][S-XE4][S-XE6] |
| **PayMongo Onboarding-as-a-Service + Linked Accounts + split_payment** | - | - | - | - | Yes | - | Platform fee pricing: **unverified** | Platform must be a registered business approved for linked accounts. Child account identity KYC; partner KYC reliance on request. **Fully managed accounts are exempt from the 30-day Individual registration window** | [S-PM1][S-PM2][S-PM3] |
| **HitPay for Platforms** (OAuth beta or API key + Platform Key) | Yes (MAS MPI) | Yes (BNM) | Via Stripe Standard Connect only | No | Yes (BSP) | No | Platform sets % or fixed commission per transaction. Funds are not pooled through the platform; payouts go to the merchant | Merchant verifies directly with HitPay | [S-HP1][S-HP2] |
| **DOKU Sub-Account v2 / Split Settlement** | - | n/v | - | Yes | - | - | Fees: **unverified** | DOKU "Personal" accounts accept online sellers without a legal entity (KTP + selfie) | [S-DK1][S-DK2] |
| **Adyen for Platforms** | Yes (snippet) | n/v | n/v | n/v | n/v | n/v | Enterprise pricing (not public) | - | [S-AD1] |
| **Opn / Omise** platform | n/v | n/v | "PayFac" page (now redirects to omise.co); send-payouts product | - | - | - | **Unverified** | - | [S-OP1] |
| **Midtrans** | - | - | - | No self-serve platform/sub-merchant product found (docs mention "Partner account" vs "Merchant account"; content not read) | - | - | - | Individuals accepted with KTP (cards add NPWP) | [S-MT1][S-GWN] |
| **2C2P** | n/v | n/v | n/v | n/v | n/v | n/v | No platform/sub-merchant docs found | - | **Unverified** |
| **VN providers** (VNPAY, MoMo, ZaloPay, payOS, OnePay) | - | - | - | - | - | No platform product found | payOS: affiliate "integration partner" scheme (amount in sibling notes; not re-verified here) | MoMo merchant accounts: businesses and household businesses only (Circular 25/2025). payOS: individuals with a national ID (CCCD) | [S-GWN] |

n/v = not verified in this pass.

### 2.3 Fees: who pays what, by model

| Item | (a) BYO | (b) Platform product | (c) PayFac / MoR |
|---|---|---|---|
| Processing (MDR) | Merchant pays the gateway directly at its list or negotiated rate (e.g., Stripe SG cards 3.4% + S$0.50; Midtrans QRIS 0.7%; PayMongo QR Ph 1.34%) [S-ST3][S-GWN] | Merchant pays the provider. Under Stripe "you handle pricing", the platform pays Stripe and sets the merchant's price | We pay the acquirer (wholesale) and set the merchant price; the spread is our margin |
| Platform per-account fees | None | Stripe (you handle pricing): RM6 / ฿60 / $2 per active account per month. xenPlatform: IDR 25,000 / PHP 85 per active sub-account per month [S-ST3][S-ST4][S-ST6][S-XE3] | Licence, capital, compliance staff, scheme fees (amounts **unverified**) |
| Payout fees | Merchant pays its gateway (e.g., PayMongo PHP 10 per transfer) [S-GWN] | Stripe: 0.25% + fixed per payout (you handle pricing) | We pay bank transfer costs |
| Builder's own fee on payments | Shopify: 2% / 1% / 0.6% / 0.2% on third-party gateways; Shopline SG: 2% / 0.8% / 0.6% without Shopline Payments; EasyStore, Take App, Ecwid, Hostinger: 0% [S-SH2..S-SH8][S-CMP][S-TA1] | Optional application fee or commission (HitPay Platform Key; xenPlatform split rule; Stripe application fee) | Built into the MDR mark-up |

### 2.4 Merchant onboarding friction (individual vs company; time to approve)

| Country | Individual / unregistered seller can get a gateway directly? (examples) | Company | Time to approve (stated) | Effect of model (b) |
|---|---|---|---|---|
| ID | Yes: Midtrans (KTP; cards add NPWP; card review up to 10 working days), DOKU Personal (KTP + selfie; capped at 5 transactions / IDR 1m before verification), iPaymu, Mayar. No: Xendit direct [S-GWN][S-XE4] | NIB, deed, etc. | Midtrans cards up to 10 working days; iPaymu 2 x 24h [S-GWN] | xenPlatform: platform can submit KYC. Individual sub-accounts allowed in a 2025 archived doc; now **unverified** |
| VN | payOS: yes (CCCD, about 5 min). MoMo: no (business or household business only). Sapo Money: individuals, household businesses and enterprises [S-GWN] | Business registration | payOS ~5 min (vendor claim) | No (b) option found |
| MY | Mostly no: Billplz and Curlec need SSM; HitPay docs list registered types, but its blog says sole traders are accepted (conflict); Xendit excludes individuals and sole proprietors [S-GWN][S-GWR][S-XE4] | SSM | n/v | Stripe Connect MY or HitPay platform; registration still likely needed |
| TH | Yes: Stripe TH (บุคคลธรรมดา), ChillPay (personal account) [S-GWR][S-GWN]. No: Xendit [S-XE4] | DBD registration | Pay Solutions ~1 day after documents [S-GWN] | Stripe Connect TH |
| PH | Narrowing: PayMongo Individual accounts must register (DTI/SEC + BIR) within 30 days or are disabled; Xendit excludes individuals [S-PM2][S-XE4] | DTI/SEC + BIR 2303 | n/v | **PayMongo fully managed linked accounts are exempt from the 30-day window** [S-PM2], the clearest onboarding advantage of (b) found |
| SG | Yes: Stripe SG individuals; HitPay docs list ACRA companies only [S-GWR] | ACRA | n/v | Stripe Connect / HitPay platform |

**Interpretation:** Our target users (marketplace sellers) are often unregistered or registered as household or sole businesses. Model (a) pushes them into each gateway's own KYC, which is where many will drop off. That cost is biggest in PH and MY.

### 2.5 Our revenue options by model

| Option | (a) | (b) | (c) | Evidence |
|---|---|---|---|---|
| Subscription only | Yes | Yes | Yes | Standard in market (EasyStore, Take App) |
| Transaction-fee mark-up on third-party gateways (Shopify-style) | Possible, but unpopular. Local rivals advertise 0% | n/a | n/a | [S-SH8][S-CMP] |
| Referral / revenue share from gateways | Xendit partner commission (rate undisclosed); payOS affiliate; HitPay reseller programme (terms not read) | Stripe "Stripe handles pricing" revenue share for qualifying platforms | n/a | [S-XE5][S-ST4][S-GWN] |
| Application fee / commission per transaction | No | Yes: HitPay Platform Key; xenPlatform split rule; Stripe application fees | n/a | [S-HP1][S-XE2] |
| PayFac margin (MDR spread) | No | Partial (Stripe "you handle pricing") | Yes | [S-ST3] |

**Estimate (illustrative only).** Assumptions: 1,000 paying merchants; average online-store GMV through our checkout of US$1,500 per merchant per month (**assumption, not sourced**); a 0.3% platform commission via (b).
- Commission revenue: 1,000 × 1,500 × 0.3% = US$4,500 per month.
- Less xenPlatform-style active-account fees if we absorb them: about 1,000 × US$1.35 = US$1,350.
- Net: about US$3,150 per month.
- A US$10 per month subscription on the same base = US$10,000 per month.

Interpretation: at this scale, subscription dominates and payments revenue is a supplement.

### 2.6 Refund, chargeback and fraud liability

| Model | Who carries losses | Evidence |
|---|---|---|
| (a) BYO | Merchant, under its own gateway contract. We carry none (Interpretation) | Inferred from gateway merchant agreements (e.g., Omise MSA requires KYC/CDD on the merchant) [S-OP2] |
| (b) Stripe Connect, direct charges | Connected account's balance. Stripe can be responsible for negative balances ("Stripe is responsible" config) and runs risk ops; then the platform cannot pause payouts | [S-ST5] |
| (b) Stripe Connect, destination / separate charges (marketplace) | Platform's balance. Platform must take negative-balance responsibility. Stripe may hold reserves on the platform | [S-ST5] |
| (b) HitPay | Funds not pooled through the platform; merchant contracts with HitPay (liability terms not read) | [S-HP1] |
| (b) xenPlatform / PayMongo fully managed | **Unverified.** PayMongo Terms Part IV covers it, not read. With fully managed accounts, the parent owns and operates the child (Interpretation: higher platform exposure) | [S-PM1][S-PM3] |
| (c) | Us, entirely, plus scheme fines (amounts **unverified**) | Interpretation |

### 2.7 Payout control

- (a): payouts go from the merchant's gateway to the merchant. We have no control and no freeze risk (Interpretation).
- (b) Stripe: the platform can pause payouts only if it carries negative-balance responsibility [S-ST5]. HitPay: payouts go directly to the merchant [S-HP1]. xenPlatform: the platform can pay out to sub-account bank accounts [S-XE1].
- (c): full control, and full liability.
- Market signal: marketplaces holding seller balances is a live grievance. TikTok Shop Tokopedia held about Rp24bn (US$1.30m) from 217 sellers, citing fraud (2026-09-11) [S-KD1].

### 2.8 Data and PCI scope

Interpretation (general PCI DSS practice; no numbers): with hosted or redirect checkout (Stripe Checkout, Xendit Invoice, PayMongo links, Midtrans Snap), card data never touches our servers. That gives the lightest scope for us (typically self-assessment for redirect or iframe integrations). Under (c) with direct card capture, we would need full PCI DSS compliance. All three models still make us a processor of buyer personal data under local data laws (ID PDP Law, VN Decree 13/2023, MY PDPA, TH PDPA, PH DPA, SG PDPA). Their obligations were not researched here.

### 2.9 How existing builders do it in SEA

| Builder | Model | Own payments product, by country | Fee on third-party gateways | Notes | Sources |
|---|---|---|---|---|---|
| **Shopify** | (b)/(c)-like where Shopify Payments exists; (a) elsewhere | Shopify Payments in **SG only** of the six | Basic 2%, Grow 1%, Advanced 0.6%, Plus 0.2% in all six. Basic monthly price: RM99 (US$23.69), S$39 (US$30.00), Rp445,000 (US$24.14), ₱1,550 (US$24.22), ฿790 (US$23.26), US$25 (VN) | PayPal exempt from the fee, with exceptions | [S-SH1..S-SH8] |
| **Wix** | (a) | Wix Payments: none of the six. VN gets only PayPal and Paymentwall | n/v | ID: Xendit, HitPay; PH: Xendit, DragonPay, HitPay; MY/SG/TH: Stripe and others | [S-CMP] |
| **EasyStore** (MY) | (a) | 13 MY gateways listed (Fiuu, Billplz, eGHL, iPay88, senangPay, Payex, Stripe, HitPay…). Own "EasyStore Payments": not found | 0% transaction fee (pricing page) | Payex promo "from RM0.99 per transaction" (EasyStore blog, updated 2025-04-30) | [S-ES1][S-ES2][S-CMP] |
| **SiteGiant** (MY) | (a) | Own payments: not found; HitPay plugin | n/v | - | [S-SG-HP] |
| **Shopline** | Own payments + (a) | Shopline Payments in SG and MY (help centre); TH not found | SG: 2% / 0.8% / 0.6% by plan without Shopline Payments | Fee page 403 | [S-SL1][S-CMP] |
| **Haravan** (VN) | (a) via partners | Partnerships with Payoo (cards, QR, wallets, instalments) and PayME (2025) | n/v | Fees not public | [S-HV1][S-HV2] |
| **Sapo** (VN) | (a), assisted | Sapo Money / "Sapo Pay" portal registers merchants with VNPAY, MoMo, ZaloPay, VNPT EPAY at no Sapo fee | None from Sapo; partner fees apply | Individuals and household businesses can register | [S-SP1][S-SP2][S-GWN] |
| **Take App** (SG) | (a) | Stripe (Connect-style onboarding in-app), HitPay (API key + salt; Business plan), Xendit (ID/PH legacy: account must be created via Take App) | Take App charges no processing fee | Xendit flow is sub-account-like | [S-TA1] |
| **HitPay** (SG) | Payment company with a free store | Licensed SG/MY/PH | n/a | Also sells "for Platforms" | [S-HP1][S-HP2] |
| **Mayar** (ID) | (c) MoR | Built on Xendit and/or DOKU | Admin fee on physical products: 3% / 2% / 0% by plan | Merchants handle their own tax | [S-MY-MOR][S-GWN] |

### 2.10 Which model is realistic, and when (Interpretation, with reasons)

| Country | MVP (0-100 merchants) | ~1,000 merchants | ~10,000 merchants |
|---|---|---|---|
| **ID** | (a): Midtrans, DOKU, Xendit (company sellers), plus manual QRIS / bank transfer with proof upload. Reason: individuals can self-onboard on Midtrans and DOKU; zero licensing | (b) xenPlatform or DOKU sub-accounts for embedded onboarding and a platform fee; keep (a) as fallback. Check BI "supporting provider" status | Deepen (b). (c) only via acquiring a licensed PJP or a formal PJP partnership; capital up to IDR 15bn plus BI process |
| **VN** | (a): payOS (individuals, VietQR), VNPAY / MoMo via referral like Sapo | (a) + referral / affiliate deals | (a). (c) needs VND 50bn capital and an SBV licence; (b) does not exist |
| **MY** | (a): Billplz, Curlec, HitPay, Stripe, plus DuitNow QR manual | (b) HitPay platform or Stripe Connect (Stripe handles pricing, for revenue share) | (b). (c) only if BNM MA self-assessment and registration are justified by GMV |
| **TH** | (a): Omise, Stripe TH, ChillPay, Pay Solutions, plus PromptPay manual | (b) Stripe Connect TH (individuals supported) | (b). (c) requires a Thai company and an MoF/BoT licence |
| **PH** | (a): PayMongo, Xendit, HitPay. Warn merchants about the 30-day DTI/BIR rule | (b) PayMongo OaaS fully managed accounts (exempt from the 30-day window) or xenPlatform. Reason: biggest onboarding win found. Accept higher liability and get a BSP OPS self-assessment | (b). (c) needs OPS registration; check the reported registration freeze |
| **SG** | (a): Stripe, HitPay (OAuth) | (b) Stripe Connect / HitPay platform | (b), or (c) with a MAS SPI licence (S$100k capital). The only market with an explicit tech-provider exclusion and a clear licence path |

## 3) Sources (numbered; URL, publisher, date)

- [S-FX] https://open.er-api.com/v6/latest/USD — ExchangeRate-API — 2026-12-16 00:02 UTC
- [S-ID2] https://chambers.com/practice-guides/guides/fintech-2026/indonesia/law-and-practice — Chambers and Partners — undated (2026 guide), accessed 2026-12-16
- [S-ID3] https://www.abnrlaw.com/news/decoding-the-future-of-indonesian-payments-from-primary-psps-to-critical-supporters — ABNR — 2026-03-27
- [S-ID4] https://www.bi.go.id/id/publikasi/peraturan/Pages/PBI_102025.aspx — Bank Indonesia — Dec 2025 (snippet)
- [S-VN1] https://www.tilleke.com/insights/vietnams-new-decree-on-non-cash-payments/16/ — Tilleke & Gibbins — 2024-06-19
- [S-VN2] https://vir.com.vn/standout-features-established-in-e-payment-decree-119478.html — Vietnam Investment Review — 2024-12-11
- [S-VN3] https://vbpl.moj.gov.vn/TW/Lists/vbpq/Attachments/186078/29.2025.VBHN.NHNN.doc — VN Ministry of Justice — 2025 (snippet)
- [S-MY1] https://www.bnm.gov.my/documents/20124/57659/FAQ+for+Application+to+Provide+Merchant+Acquiring+Services.pdf — Bank Negara Malaysia — Sep 2026
- [S-MY2] https://www.bnm.gov.my/-/pd-merchant-acquiring-services — BNM — 2021-09-15 (snippet)
- [S-MY3] https://www.bnm.gov.my/-/pd-techreq-psr — BNM — 2026 (snippet; effective 2027-03-12)
- [S-TH1] https://www.bot.or.th/en/our-roles/payment-systems/payment-act-oversight.html — Bank of Thailand — undated, accessed 2026-12-16
- [S-TH2] https://kpmg.com/th/en/home/insights/2023/03/legal-news-update-issue-23.html — KPMG Thailand — 2023-03 (capital figure snippet only)
- [S-TH3] https://www.bot.or.th/th/our-roles/payment-systems/payment-act-oversight/payment-faq0.html — Bank of Thailand (Thai FAQ) — undated (© 2023), accessed 2026-12-16
- [S-TH4] https://www.tilleke.com/insights/thailand-tightens-qualifications-for-payment-service-operators/3 — Tilleke & Gibbins — 2023-07-14 (2026 revision plan: snippet only)
- [S-PH1] https://www.bsp.gov.ph/Regulations/Issuances/2019/c1049.pdf — BSP — 2019-09-09
- [S-PH2] https://www.grantthornton.com.ph/contentassets/76f153e20c5644618a9d5e11f617a408/bsp-circular-no.-1191---creation-of-morps.pdf — Grant Thornton PH — 2024 (snippet)
- [S-PH3] https://techrepublic.com/article/news-bsp-payment-operator-freeze-apac-philippines/ — TechRepublic — Sep 2026 (snippet; 403)
- [S-SG1] https://www.mas.gov.sg/regulation/payments/licensing-for-payment-service-providers — MAS — 2024-09-02
- [S-SG2] https://www.mas.gov.sg/-/media/mas-media-library/regulation/faqs/pd/faqs-on-payment-services-act-2019/payment-services-act-faq--19-april-2024.pdf — MAS — 2024-04-19
- [S-SG3] https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/pso/ps-g01-guidelines-on-licensing-for-payment-service-providers/guidelines-on-licensing-for-payment-service-providers-psg01-wef-30-november-2026.pdf — MAS — effective 2026-11-30 (not read)
- [S-ST1] https://stripe.com/global — Stripe — accessed 2026-12-16
- [S-ST2] https://docs.stripe.com/connect/cross-border-payouts — Stripe — accessed 2026-12-16
- [S-ST3] https://stripe.com/sg/connect/pricing — Stripe — accessed 2026-12-16
- [S-ST4] https://stripe.com/my/connect/pricing — Stripe — accessed 2026-12-16
- [S-ST5] https://docs.stripe.com/connect/risk-management — Stripe — accessed 2026-12-16
- [S-ST6] https://stripe.com/th/connect/pricing — Stripe — accessed 2026-12-16
- [S-AD1] https://docs.adyen.com/platforms — Adyen — undated (snippet)
- [S-XE1] https://docs.xendit.co/xenplatform — Xendit — 2026-10-01
- [S-XE2] https://docs.xendit.co/docs/sub-accounts.md — Xendit — 2026-10-01
- [S-XE3] https://help.xendit.co/hc/en-us/articles/4413990486041-How-Much-is-XenPlatform-Fee — Xendit — undated (snippet; 403)
- [S-XE4] https://docs.xendit.co/docs/indonesia-business-documents.md (and /philippines-, /malaysia-, /thailand-business-documents.md) — Xendit — 2026-12-04 (via sibling notes payments-gateways-regional.md)
- [S-XE5] https://www.xendit.co/en/partners/ — Xendit — undated (snippet)
- [S-XE6] https://archive.docs.xendit.co/xenplatform/account-holder — Xendit (archived) — 2025-06-04 (via sibling notes)
- [S-HP1] https://docs.hitpayapp.com/platforms/overview — HitPay — undated, accessed 2026-12-16
- [S-HP2] https://docs.hitpayapp.com/getting-started/availability-by-market — HitPay — undated, accessed 2026-12-16
- [S-PM1] https://docs.paymongo.com/docs/onboarding-as-a-service.md — PayMongo — 2026-11-13
- [S-PM2] https://docs.paymongo.com/docs/account-settings-doing-business-in-the-philippines.md — PayMongo — 2026-11-13
- [S-PM3] https://docs.paymongo.com/docs/onboarding-aas-fully-managed-accounts.md — PayMongo — 2026-10-12 (via sibling notes)
- [S-DK1] https://docs.doku.com/wallet-as-a-service/sub-account/faq — DOKU — undated (via sibling notes)
- [S-DK2] https://docs.doku.com/get-started/activate-business/business-account — DOKU — undated (via sibling notes)
- [S-MT1] https://docs.midtrans.com/llms.txt — Midtrans — undated (snippet)
- [S-OP1] https://www.opn.ooo/products/send-payouts — Opn — undated (snippet)
- [S-OP2] https://cdn.omise.co/assets/screenshots/Legal+Documents/Omise-MSA-Thailand-Organic-ver-202410.pdf — Omise — 2024-10 (snippet)
- [S-SH1] https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries — Shopify — accessed 2026-12-16
- [S-SH2..S-SH7] https://www.shopify.com/{my,sg,id,ph,th,vn}/pricing — Shopify — accessed 2026-12-16
- [S-SH8] https://help.shopify.com/en/manual/payments/third-party-providers — Shopify — accessed 2026-12-16
- [S-ES1] https://support.easystore.co/en/article/transaction-fees-for-payment-gateways-malaysia-1r3sik3/ — EasyStore — updated 2025-05-09
- [S-ES2] https://blog.easystore.co/en-us/payex-online-payment-gateway-malaysia — EasyStore — updated 2025-04-30 (snippet)
- [S-SG-HP] https://hitpayapp.com/my/sitegiant — HitPay — undated (snippet)
- [S-SL1] https://help.shopline.com/hc/en-001/sections/41283776877465-Country-and-Region-Availability — Shopline — undated (snippet)
- [S-HV1] https://vnba.org.vn/vi/payoo-ho-tro-doanh-nghiep-trong-he-sinh-thai-cua-haravan-thanh-toan-toan-dien-7348.htm — Vietnam Banks Association — 2026-07-28 (snippet)
- [S-HV2] https://payme.vn/en/web/blog/payme-and-haravan-creating-a-convenient-payment-collection-solution-for-sellers — PayME — 2025 (snippet)
- [S-SP1] https://www.sapo.vn/sapo-money.html — Sapo — undated (snippet; see sibling notes)
- [S-SP2] https://www.sapo.vn/blog/tich-hop-vnpay-tang-ma-giam-gia-50000vnd-don-hang — Sapo — undated (snippet)
- [S-TA1] https://www.take.app/help/automated-payments ; https://www.take.app/help/hitpay ; https://www.take.app/help/xendit-payment-legacy — Take App — undated (snippets)
- [S-MY-MOR] https://docs.mayar.id/mor/introduction.md — Mayar — undated, accessed 2026-12-16
- [S-KD1] https://katadata.co.id/digital/e-commerce/6aa3a8e90578c/asosiasi-e-commerce-minta-platfom-tak-asal-tahan-saldo-seller-atas-dugaan-fraud — Katadata — 2026-09-11
- [S-CMP] /Users/fandika/Documents/nalar/webbuilder/docs/research/notes/competitors-global.md and competitors-my-sg-ph-regional.md — internal notes (Wix providers: support.wix.com, updated 2026-11-13; Shopline SG pricing, accessed 2026-12-15)
- [S-GWN] /Users/fandika/Documents/nalar/webbuilder/docs/research/notes/payments-gateways-id-ph.md and payments-gateways-vn-th-my-sg.md — internal notes; underlying URLs listed there (Midtrans, DOKU, PayMongo, payOS, MoMo, Billplz, Curlec, ChillPay, Pay Solutions), accessed 2026-12-16
- [S-GWR] /Users/fandika/Documents/nalar/webbuilder/docs/research/notes/payments-gateways-regional.md — internal notes (Stripe entity types, HitPay onboarding), accessed 2026-12-16

### Local-language queries used (this session and prior pass)
- Bahasa Indonesia: "platform e-commerce menampung dana penjual wajib izin Bank Indonesia PJP rekening penampung marketplace"; "Midtrans split payment atau multi merchant partner onboarding API dokumentasi"; "Indonesia PBI 10/2025 penyelenggara penunjang payment gateway teknologi tidak menyimpan dana pendaftaran Bank Indonesia".
- Vietnamese: "Haravan Payments cổng thanh toán phí giao dịch website bán hàng"; "Sapo web cổng thanh toán tích hợp VNPay MoMo phí Sapo Pay"; "Nghị định 52/2024 tỷ lệ sở hữu nước ngoài trung gian thanh toán 49% cổng thanh toán thu hộ chi hộ".
- Thai: "รับชำระเงินแทน ใบอนุญาต ธปท. แพลตฟอร์ม ร้านค้าออนไลน์ payment facilitator พ.ร.บ.ระบบการชำระเงิน".
- Malay: "peniaga online payment gateway lambat bayar duit tahan akaun disekat kedai online sendiri".
- Filipino/Taglish: "PayMongo individual account kailangan DTI BIR registration online seller disabled 2026".

## 4) Gaps and open questions

1. **Legal opinions needed** for every country on whether a BYO builder is a "supporting provider" (ID), an OPS (PH), or must self-assess (MY). Only SG has an explicit written exclusion.
2. Xendit: xenPlatform availability in MY, TH and VN; current individual sub-account policy in ID; sub-account fee pages (403). Ask Xendit sales.
3. PayMongo Terms Part IV (platform liability), platform fee pricing, and the liability of "fully managed" accounts.
4. HitPay platform commission limits; HitPay reseller programme terms; Stripe revenue-share thresholds (not public).
5. Thailand: current paid-up capital for "accepting payment on behalf" (KPMG 2023 says THB 10m, snippet only) and the 2026 BoT revision.
6. PH: status of the reported Sep 2026 BSP OPS-registration freeze; BSP Aug 2025 Apple Pay / Google Pay exemption rationale (403).
7. SG: MAS FAQ on the "commercial agent" and escrow exclusions (PDF not machine-readable here); PS-G01 (effective 30 Nov 2026) changes.
8. VN: draft amendment to Decree 52 (2026); any VN provider offering sub-merchant APIs (VNPAY, OnePay, ZaloPay, Baokim, NganLuong not checked).
9. 2C2P and Midtrans platform features: none found; confirm with vendors.
10. Shopify Payments SG card rates by plan; EasyStore / Shopline own-payments rates (pages 403 or image-only).
11. Indonesia foreign-ownership limits for PJP under PBI 10/2025 (not verified).
