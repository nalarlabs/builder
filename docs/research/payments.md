# Payments: methods, gateways, platform model and MVP strategy (Phase 1, section 2)

Research date: 2026-12-16 (all notes). Not legal advice: every licensing statement needs local counsel before launch. Citation tags such as [IP-S14] point to the Sources section at the end; each tag keeps the URL and date from the underlying research note. Items labelled "unverified" were not confirmed on an official page.

## Executive summary (Bottom line)

1. **Our target seller mostly takes COD or a manual transfer plus a chat screenshot, and fake receipts are a documented problem in all six countries.** Indonesian businesses report cash/COD 74.79% and bank transfer 16.61% as payment methods (BPS 2024, via GoodStats; the unit is unverified) [IP-S44]. Banks and police in ID, TH, VN, MY, SG and PH publish warnings about forged slips [IP-S18][VT-T14][VT-V16][MS-36][MS-37]. **No source quantifies how many small sellers rely on this** (unverified in every country). We need seller interviews.
2. **The product gap is not "receive money" (free and universal). It is "did this exact order get paid".** The core checkout feature is a dynamic national QR (QRIS, VietQR, PromptPay, QR Ph, DuitNow QR, PayNow) carrying the order amount and reference, with automatic confirmation. Cash on delivery (COD) stays as an option because it is the trust default for unknown stores (Interpretation).
3. **Consumer mix differs by country** (Worldpay GPR 2026, 2025 e-commerce value, via secondary sources): ID wallets 42% / bank transfer 34% / COD 13%; PH wallets 41% / COD 23%; TH bank transfer 44% / wallets 25% / COD 15%; VN wallets 38% / bank transfer 28% / COD 16%; MY bank transfer 35% / wallets 26% / COD 8%; SG cards 44% / wallets 40% / PayNow about 11%. The primary PDFs were not opened.
4. **No regional gateway makes "unregistered individual, direct sign-up, all local methods" easy anywhere.** Individual-friendly options found: DOKU Personal, Mayar and Midtrans (conditional) in ID; payOS and SePay in VN; Pay Solutions in TH; Stripe (SG, TH); toyyibPay in MY (conditional, 2023 source). Xendit direct, Billplz, Curlec and senangPay reject unregistered sellers [GI][GV][GR].
5. **Model (c), where we collect and pay out, is high-risk in all six countries** (licence, capital, liability). **Model (a), bring-your-own (BYO) gateway, is lowest risk.** Singapore is the only country with an explicit written exclusion for technical providers that never hold money [PM-S-SG2]. **Model (b), a licensed provider's sub-merchant product, exists in SG, MY, TH, ID and PH but not VN**, and it is where onboarding friction can be cut.
6. **The best onboarding win found is in the Philippines.** PayMongo disables direct Individual accounts after 30 days unless the seller registers (rule for accounts activated from 2026-11-27), but fully managed linked accounts created by a platform are exempt [GI-S26]. That exemption could change.
7. **Subscription revenue dominates payment revenue at our scale.** Illustrative only (assumption, not sourced): 1,000 merchants and US$1,500 GMV each at a 0.3% commission is about US$4,500 per month, versus US$10,000 for a US$10 subscription [PM-2.5]. Local rivals already advertise 0% transaction fees [PM-S-CMP].
8. **Recommended MVP:** model (a) in every country, plus COD and manual national-QR/bank transfer with automatic confirmation where a licensed or bank-API tool exists. At about 1,000 merchants, add model (b) where it exists. Consider (c) only in SG or through a licensed partner at about 10,000 merchants [PM-1].
9. **Payments readiness for the MVP (this document's lens only; reconcile with market.md, which was not read for this step):** ID, VN and TH are strongest for individual sellers. PH is workable only through PayMongo managed accounts or manual QR. MY and SG sellers are mostly registered, so standard gateways apply.
10. **Biggest open items:** written confirmation from Xendit, DOKU, PayMongo and Stripe MY that individual sub-merchants are accepted; the thin evidence base for VN, TH, MY and SG gateways (see Gaps); and legal opinions per country.

---

## 1. How shoppers pay online, by country

### 1.1 Method shares (consumer, share of e-commerce value, 2025)

Source: Worldpay / Global Payments Report 2026, reached only through secondary sources (Antom, Fintech News Singapore, The Nation, Gazet, Databoks). The primary PDFs exceeded fetch limits. Treat shares as indicative.

| Method | ID | PH | VN | TH | MY | SG |
|---|---|---|---|---|---|---|
| Digital wallets | 42% | 41% | 38% (36% in one snippet) | 25% | 26% | 40% |
| Bank transfer / A2A (incl. national QR, VA) | 34% | 13% | 28% | 44% | 35% | about 11% |
| Cash / COD | 13% | 23% | 16% | 15% | 8% | marginal (about 2-3%) |
| Cards | 5% (other sources 7-8%) | 11% credit + 7% debit | 12% credit + 4% debit | 10% credit + 3% debit | 16% credit + 9% debit | 44% |
| BNPL | 3% | not split | inside "other" 2% | about 1% | not split | 3% |

Sources: ID [IP-S2][IP-S3][IP-S15]; PH [IP-S20][IP-S21][IP-S22]; VN [VT-V1][VT-V2]; TH [VT-T6][VT-T2]; MY [MS-1][MS-2]; SG [MS-14][MS-2b].

Conflicts to keep in view:
- **ID, two lenses.** Marketplace-weighted value (wallets 42%) differs sharply from the BPS business survey (COD 74.79%, bank transfer 16.61%, e-wallet 5.92%, QRIS 2.10%, cards 0.58%) [IP-S44]. Interpretation: marketplace checkout dominates the value figures, while the long tail of independent sellers lives on COD and transfer. That tail is our user.
- **SG:** 2C2P/IDC says cards 73%, wallets 11%, PayNow 9% [MS-15] versus Worldpay's cards 44%, wallets 40%. The gap likely comes from how Apple Pay and Google Pay are classified (Interpretation).
- **MY:** 2C2P/IDC gives COD 6% (2024) [MS-3], close to Worldpay's 8% cash.
- **PH:** other estimates differ (IDC for 2C2P: wallets 28%, cash and other 22% [IP-S24]).
- Surveys of shoppers rather than value: Indonesia Jakpat (n=1,931, May 2025) e-wallet 75%, COD 64% [IP-S48]; Thailand YouGov 2023 (n=2,028) e-wallets 50%, COD 49%, PromptPay 33% (2023 data) [VT-T7]; Vietnam TGM 2025: COD is the most preferred method at 35% [VT-V3].

COD is shrinking but not disappearing: TH 15% to 11% by 2030, VN 16% to 12%, ID 13% to 10%, PH 23% to 18% [VT-T6][VT-V2][IP-S2][IP-S20]. Over-the-counter (convenience store) shares were not found for any country (unverified).

### 1.2 National schemes (names verified on official sites unless noted)

| Country | Real-time bank transfer and QR | Merchant QR rules and fees | Can an individual receive? | Notable 2024-2026 change |
|---|---|---|---|---|
| **ID** | QRIS (BI standard); BI-FAST (sender fee max Rp2,500); bank virtual accounts (a bank/gateway product) [IP-S6][IP-S10] | From 1 Oct 2026 QRIS MDR is 0% up to Rp500k for micro merchants (0.3% above), and 0% up to Rp100k for other tiers (0.7% above); MDR may not be surcharged to the buyer [IP-S7][IP-S8] | Yes via any licensed provider after KYC; GoPay Merchant targets social sellers [IP-S6][IP-S46] | Credit card added as a QRIS funding source (17 Aug 2026) [IP-S8] |
| **PH** | QR Ph (person-to-merchant only), InstaPay (max PHP 50,000, free to receive), PESONet [IP-S29a][IP-S30] | Circular 1238 and M-2026-025 (17 Jun 2026) say small merchants should not be charged for receiving digital payments [IP-S34]. PayMongo still lists QR Ph at 1.34% + VAT [IP-S53]. How the rule reaches gateway customers: **unverified** | Yes through InstaPay QR to a personal account; BSP now steers merchant payments to QR Ph; low-risk micro merchants can onboard with any valid ID [IP-S30][IP-S36] | P2P QR renamed "InstaPay QR" (29 Jul 2026) [IP-S30] |
| **VN** | NAPAS FastFund 247, VietQR (P2P), VIETQRPay (merchant) [VT-V9][VT-V10] | VIETQRPay is not free; no published MDR (unverified) [VT-V5][VT-V7] | Yes for VietQR into a personal account; VIETQRPay is for merchants under Circular 15/2024 [VT-V7] | SBV is steering from P2P to merchant QR; from 2026 household businesses must declare every receiving account to the tax office [VT-V5][VT-V12] |
| **TH** | PromptPay and the Thai QR Payment standard [VT-T3][VT-T4] | PromptPay is free up to THB 5,000 per transaction; bank merchant QR fees are snippet-only (e.g. Bangkok Bank free for individual merchants "until further notice", unverified) [VT-T3][VT-T18] | Yes, link ID or phone to a bank account [VT-T3] | PromptPay designated systemically important (Feb 2026), so fees come under BOT oversight [VT-T10]. Banks report accounts with 3,000+ incoming transfers a year to the tax office [VT-T16] |
| **MY** | DuitNow (transfer), DuitNow QR, FPX being succeeded by DuitNow Pay (soft launch Nov 2026, full rollout targeted 2027), JomPAY (billers only) [MS-11][MS-12][MS-13] | MDR varies by acquirer. From 1 Jan 2027 TNG ends its waiver (0.5%) with a full rebate at RM4,000/month or less; RHB charges 0.25-0.50% (zero at RM4,000/month or less) [MS-8][MS-9] | Yes via TNG "Individual Traders" and "P2P Sellers" (NRIC, no SSM) [MS-39]. PayNet says SSM is generally required (snippet only) [MS-40] | Waivers ending 1 Jan 2027; BNM response to MCA Youth pending (10 Dec 2026) [MS-8] |
| **SG** | PayNow (over FAST), PayNow Corporate, SGQR, NETS [MS-16][MS-19][MS-18] | UOB PayNow Corporate incoming S$0.20, waived until 31 Dec 2028 [MS-19]. SGQR fees are commercial, not regulated [MS-24] | Personal PayNow: yes. PayNow Corporate and merchant acceptance need a UEN [MS-19][MS-21] | PayNow nicknames removed 6 Jun 2026 (payer sees masked name); PayNow Gen2 merchant rules from 2028 [MS-22][MS-23] |

### 1.3 Wallets and BNPL (status as of Dec 2026)

| Country | Wallet leaders | BNPL status | MVP relevance |
|---|---|---|---|
| ID | ShopeePay (68% "most used online"), GoPay 17%, DANA 10%, OVO 2% (Ipsos Feb 2026) [IP-S39] | OJK PADK 2/2026 requires borrowers aged 18+ (or married) with income of Rp3M+ a month from 1 Jul 2026 [IP-S40] | BNPL is nice-to-have (3% of value) |
| PH | GCash (39.1M monthly users in 2025; parent Mynt listed 20 Oct 2026), then Maya [IP-S41][IP-S42] | BillEase, SPayLater, Home Credit, Atome active; GGives not checked [IP-S43] | BNPL not core |
| VN | MoMo leads; ZaloPay, ShopeePay, Viettel Money; GrabPay by Moca shut down [VT-V13] | Fundiin, Kredivo, Home PayLater operate; Atome exited (snippet) [VT-V14] | One wallet button (MoMo); skip BNPL |
| TH | TrueMoney leads (market share is a secondary claim); LINE Pay and ShopeePay active [VT-T11][VT-T12] | BNPL about 1% of online spend; BOT licence expected about Jan 2027 (unverified details) [VT-T6][VT-T17] | TrueMoney button via gateway; skip BNPL |
| MY | Touch 'n Go eWallet dominant; MAE challenger [MS-27] | Consumer Credit Act 2025; SPayLater first licensed (4 Dec 2026) [MS-29] | Optional Atome via gateway |
| SG | Apple Pay, PayPal, ShopeePay, GrabPay online; survey date unverified [MS-34] | Four accredited providers under a voluntary code; Grab buying 60% of Atome, close expected Q3 2027 [MS-31][MS-33] | Optional Atome |

### 1.4 How small sellers get paid off-marketplace

| Pattern | Evidence | Problem |
|---|---|---|
| Transfer to a personal account or wallet, then a screenshot over chat | ID: Bank Indonesia warns a payment proof is "just an image" [IP-S45]. TH: Krungsri says AI makes convincing slips in minutes [VT-T14]. VN: forged bills sold in social groups [VT-V16]. MY: RM78,706 lost to fake receipts in 2021 [MS-36]. SG: police case Nov 2025 [MS-37]. PH: fake GCash receipt templates sold on Facebook [IP-S26] | Fake receipts, manual reconciliation, no order record |
| COD via courier | ID: Lincah.id says about 25% of its COD orders involve non-serious buyers (methodology not given) [IP-S49]. MY: 46 COD complaints in Jan-Aug 2026 versus 18 in all of 2025; E-Commerce Bill drafted [MS-41][MS-42]. TH: couriers hold COD money 5 days; buyers may inspect or refuse goods [VT-T8][VT-T9] | Refusals, return costs, delayed cash |
| Payment request over chat | ID: GoPay Merchant "Tagih via QRIS" (Jun 2026) [IP-S46]. TH: slip-check tools SlipOK and EasySlip [VT-T22]. VN: payOS and SePay confirm VietQR into the seller's own account [VT-V11][VT-V20] | Tools exist but are separate from the store |

Shopper trust (all interpretation unless cited): COD is the trust anchor for unknown stores in ID, PH, VN and TH [IP-S48][VT-V3][VT-T7]. Familiar branded checkout (QRIS, GCash, gateway-hosted page) with automatic confirmation should raise trust; no survey tested this for small stores. In SG, card or Apple Pay carries chargeback protection, and a PayNow payment to a personal account at an unknown store is the riskiest for the buyer [MS-37].

---

## 2. Payment gateways

Fees exclude VAT unless noted. All pricing was read from official pages on 2026-12-16 unless labelled snippet or competitor-sourced. FX on 2026-12-16: 1 USD = SGD 1.3001, MYR 4.1797, THB 33.964, IDR 18,432.5, PHP 64.001, VND 26,036.6 [GR-S1].

### 2.1 Can an unregistered individual seller be approved? (the key question)

| Country | Yes / conditional | No or unlikely | Key conditions and conflicts |
|---|---|---|---|
| **ID** | DOKU Personal: yes (KTP, selfie, business-proof photo; capped at 5 transactions / IDR 1M before verification; citizens only) [GI-S12]. Mayar: yes (NPWP optional) [GI-S20]. Midtrans: conditional (KTP alone for bank transfer, GoPay, QRIS; cards need NPWP; docs page conflicts) [GI-S3][GI-S5]. iPaymu: conditional (conflicting NPWP rules; needs a live site) [GI-S17][GI-S18] | Xendit direct: no (2026-12-04) [GI-S6] | Faspay needs a physical store; Duitku is snippet-only |
| **PH** | PayMongo: conditional and narrowing (direct Individual accounts are QR Ph only and must register within 30 days; managed linked accounts exempt) [GI-S26][GI-S28]. GCash for Business Starter: yes but in-person QR/cards, not web checkout [GI-S38] | Xendit PH and Dragonpay: no [GI-S40][GI-S39] | Maya Business unverified; HitPay conflicting |
| **VN** | payOS: yes (one CCCD, no business licence) [GV-1]. SePay: yes, likely (personal bank accounts) [GV-4] | MoMo Business: no (businesses and household businesses only) [GV-5]. VNPAY, OnePay: likely no | ZaloPay unclear; no VN price lists published for VNPAY, MoMo, ZaloPay, OnePay, Payoo or 9Pay |
| **TH** | Pay Solutions (Payso): yes with channel limits [GV-13]. Stripe TH: Individual type [GR-S11]. Omise: conditional (ID card, selfie, passbook; the entity list omits individuals) [GR-S30][GR-S29] | Xendit TH: no (snippet) [GV-25] | ChillPay and Beam: unverified for individuals |
| **MY** | toyyibPay: conditional (SSM optional with a personal bank account; 2023 source) [GV-34] | Billplz, Curlec, senangPay, Xendit MY, Omise MY: no [GV-30][GV-38][GV-36][GV-28][GR-S31]. CHIP likely no | Fiuu: SSM optional but needs a company bank account [GR-S55]. Stripe MY unclear |
| **SG** | Stripe SG: Individual type [GR-S11]. Airwallex connected accounts (individual KYC, deferred checks) [GR-S32] | HitPay docs (ACRA entities), Omise SG (ACRA sole proprietorship minimum), NETS, FOMO Pay likely no [GR-S20][GV-24] | HitPay's blog says sole traders are accepted; its docs list registered types only [GR-S23] |

Real seller experience is thin. Xendit reviewers report rejections after months of integration (1.7/5 on 18 Trustpilot reviews) [GR-S46]; HitPay reviewers report unexplained rejections (4.4/5 on 507 reviews) [GR-S47]; Airwallex reviewers report closures and frozen funds (2.7/5 on 2,610 reviews) [GR-S48]; PayMongo has 2.7/5 on 9 reviews [GI-S45]. For VN, TH, MY and SG local gateways, complaint data is largely missing (see Gaps).

### 2.2 Regional gateways (summary of the master table)

| Gateway | Countries | Published fee examples | Individuals? | Platform product | Main caveat |
|---|---|---|---|---|---|
| **Xendit** | ID, PH, TH, MY, VN | Official pricing 403 (unverified). Doc fee model: per-attempt processing fee, method fee, payout fee; USD 50 monthly minimum from month 2 [GR-S7]. HitPay's comparison quotes PH QR Ph 1.5% + PHP 11 (competitor source) [GR-S10] | Direct: no in ID, PH, MY, TH. Sub-account API allows INDIVIDUAL in ID, PH, TH, not MY or VN [GR-S9] | xenPlatform: split rules, platform fee deducted first [GR-S8b] | One note says xenPlatform excludes individuals in TH and MY [GV-25][GV-28], another says the API accepts INDIVIDUAL in TH [GR-S9]. Conflict, confirm with Xendit |
| **Stripe** | SG, MY, TH; ID preview (VA only); not PH, VN | SG domestic cards 3.4% + SGD 0.50, PayNow 1.3%; MY cards 3% + MYR 1; TH cards 3.65% + THB 10, PromptPay 1.65% [GR-S16][GR-S17][GR-S18] | SG, TH yes; MY unclear [GR-S11][GR-S13] | Stripe Connect | Docs best in class; MY Connect availability unconfirmed |
| **HitPay** | SG, MY, PH | SG PayNow 0.65% + SGD 0.30; MY FPX MYR 2.50, DuitNow QR 1.2%; PH QR Ph 1% (min PHP 20) [GR-S24][GR-S25][GR-S26] | Conflicting (see above) | HitPay for Platforms: merchant verifies with HitPay, no KYC API, OAuth in beta [GR-S19] | Rejections without reasons |
| **Omise (Opn)** | TH, SG, MY | TH PromptPay 1.65%, cards up to 3.65%, payout THB 20; SG PayNow 1.00% + SGD 0.15 [GR-S28][GR-S37] | TH conditional; MY no | Recipients/Transfers API only [GR-S39] | Individual rules conflict between two pages |
| **Airwallex** | SG, MY, ID, VN licensed | SG domestic cards 3.30% + SGD 0.50 [GR-S35] | SG via connected accounts | Connected Accounts, deferred KYC [GR-S32] | Account closures; no TH or PH licence listed |
| **2C2P, Antom, Adyen** | Regional | Not published (Adyen indicative: PayNow USD 0.13 + 1.30%) [GR-S36] | No (business registration or sales-led) [GR-S51][GR-S49] | Adyen for Platforms, SG only [GR-S52] | Not a fit for micro-sellers |
| **PayPal** | All six (VN international only) | Domestic 3.4-3.9% plus fixed; international 4.4% [GR-S40][GR-S41][GR-S42] | Yes (Interpretation, eligibility pages not opened) | Payouts exist | Expensive; SEA complaints not collected |

### 2.3 Local gateways by country

**Indonesia and Philippines [GI]**

| Gateway | Fees (checked 2026-12-16) | Payout | Platform product |
|---|---|---|---|
| Midtrans | QRIS 0.7%; VA IDR 4,000; GoPay/ShopeePay 2%; cards 2.9% + IDR 2,000 [GI-S2] | Withdrawal only for transactions settled 3+ business days earlier [GI-S4] | None; prohibits processing for unregistered sub-merchants [GI-S43] |
| DOKU | QRIS 0.7% (0% + IDR 1,000 up to IDR 100k from 1 Nov 2026); VA IDR 4,000; cards 2.8% + IDR 2,000 [GI-S11] | QRIS T+1; cards T+2-3 [GI-S13] | Sub-Account v2 and Split Settlement; KYC rules and fees not stated [GI-S14][GI-S15] |
| iPaymu | VA IDR 3,500-4,500; QRIS 0.5-0.7% [GI-S16] | H+0 to H+3 | Split payment, each recipient needs an account [GI-S34] |
| Mayar | Channel fees plus admin fee up to 3% on physical products (Starter) [GI-S19] | Withdrawal IDR 2,775 | Itself a merchant of record on Xendit/DOKU [GI-S21] |
| PayMongo | QR Ph 1.34%; GCash 2.23%; cards 3.125% + PHP 13.39; payout PHP 10 [GI-S25] | 2-7 days (competitor source) [GI-S37] | Onboarding-as-a-Service, fully managed accounts, split_payment; platform must be a registered business; pricing unverified [GI-S29][GI-S30][GI-S31] |
| Maya Business | QR Ph 1.0%; cards 3.5% + PHP 10; page footer 2022 [GI-S35] | Not published | None found |

Worked example (assumptions: single payment, published "starts at" rates, ex-VAT): a PHP 800 order costs PHP 10.72 on PayMongo QR Ph and PHP 17.84 on PayMongo GCash [GI-S25]. An IDR 150,000 QRIS order costs IDR 1,050 on Midtrans or DOKU, and IDR 5,550 on Mayar Starter (physical product) [GI-S2][GI-S11][GI-S19].

**Vietnam, Thailand, Malaysia, Singapore [GV] (thin evidence, see Gaps)**

| Gateway | Fees (checked 2026-12-16) | Individuals? | Notes |
|---|---|---|---|
| payOS (VN) | Free plan, 1,000 transactions a year; paid tiers not shown [GV-1] | Yes, CCCD only | A2A into the seller's own bank account; no merchant-creation API found; integrator earns VND 100 per transaction [GV-2] |
| SePay (VN) | Free 50 transactions a month; STARTUP VND 120,000 a month [GV-4] | Likely yes | Webhooks and API; direct API with 12 banks |
| Pay Solutions (TH) | PromptPay 1.35% (min THB 5); cards 2.95-3.00%; T+7 weekly [GV-12] | Yes, some channels limited [GV-13] | Document PDFs not read |
| ChillPay (TH) | Flat 3.25%; T+1 [GV-15] | Unverified | Reseller/white-label mentioned, no terms |
| Beam (TH) | Cards from 1.80%; PromptPay free or 0.25% [GV-17] | Unverified | Beam Bridge embedded payments, terms not public [GV-18] |
| toyyibPay (MY) | FPX RM1; DuitNow QR 1% or RM1; cards 1.5% local (earlier-session read) [GV-33] | Conditional (2023) | Pricing fetch this session showed no figures |
| Billplz (MY) | FPX RM1.25 (Basic); cards 1.8%; DuitNow QR 1.5% [GV-29] | No | FPX split with up to 2 other accounts |
| CHIP (MY) | FPX RM1; DuitNow QR 1.0%; local debit 1.0% [GV-31] | Likely no | Lowest published rates among registered-only options |
| Curlec (MY) | Basic cards 2.40%; FPX 1.50% [GV-37] | No | Curlec Route linked accounts created via support, MYR only, settle in 2 working days [GV-39] |
| VNPAY, MoMo, ZaloPay, OnePay, 9Pay (VN) | No public price lists; intermediaries about 1-3% plus fixed fee (Airwallex, competitor-authored) [GV-3] | MoMo no; others likely no | Not usable for unregistered sellers |
| NETS, FOMO Pay (SG) | Not published | Likely no | Not evaluated beyond their sites |

### 2.4 Interim reading

Interpretation: price does not differentiate us. National QR costs about 0.7% in ID and 1.0-1.34% in PH, and cards cost roughly 2.5-3.65% plus a fixed fee everywhere. The differentiators are onboarding acceptance for unregistered sellers and, in VN, a licence-free A2A route.

---

## 3. The platform model: (a) BYO gateway, (b) sub-merchant product, (c) we collect and pay out

### 3.1 Comparison

| Dimension | (a) Merchant connects own gateway account | (b) Platform product, we onboard sub-merchants | (c) We collect and pay out |
|---|---|---|---|
| Licensing exposure | **Low.** We never touch funds. SG: explicit exclusion for technical providers [PM-S-SG2]. Other five: Interpretation, no explicit exemption. Watch ID "supporting provider" registration (PBI 10/2025, unverified fit) and the PH operator-of-payment-system definition [PM-S-ID3][PM-S-PH1] | **Low to medium.** The provider holds the licence. PH "fully managed" accounts push us towards operator-like duties (Interpretation) [PM-S-PM3]. Our split-rule fee: legal characterisation unverified in ID | **High everywhere.** ID: BI PJP licence, capital IDR 500m-15bn. VN: SBV licence, VND 50bn. MY: BNM merchant acquirer registration, offence up to 8 years and/or RM25m if unregistered. TH: Thai entity plus BoT licence (capital figure unverified). PH: BSP operator registration, PHP 20,000 fee. SG: SPI S$100k or MPI S$250k plus deposit [PM-2.1] |
| Onboarding friction | **Highest.** Each seller passes the gateway's own KYC, which is where unregistered sellers drop out, especially in PH and MY [PM-2.4] | **Lower.** Platform submits KYC or invites the seller; PayMongo managed accounts exempt from the 30-day rule | Lowest for seller, highest for us |
| Merchant fees | Seller pays the gateway at list rate | Seller pays the provider; under Stripe "you handle pricing" we pay Stripe SGD 2 / MYR 6 / THB 60 per active account per month plus 0.25% of payouts and a per-payout fee [GR-S16][GR-S17][GR-S18]. xenPlatform about IDR 25,000 / PHP 85 per active sub-account per month (snippets, unverified) [PM-S-XE3] | We pay the acquirer wholesale and keep the spread |
| Our revenue options | Subscription; gateway referral (Xendit partner commission, payOS affiliate, rates undisclosed); markup on third-party gateways is unpopular since local builders advertise 0% | Plus application fee or commission: HitPay Platform Key, xenPlatform split rule, Stripe application fee or revenue share ("Stripe handles pricing") [PM-S-HP1][PM-S-XE2][PM-S-ST4] | MDR spread |
| Refund / chargeback / fraud liability | Merchant, under its own contract (Interpretation) | Depends on charge type. Stripe direct charges sit on the connected account; marketplace-style charges sit on the platform balance [PM-S-ST5]. xenPlatform and PayMongo: unverified | Us, entirely, plus scheme fines (unverified) |
| Payout control | None, and no freeze risk. A selling point: TikTok Shop Tokopedia held about Rp24bn from 217 sellers (Katadata, 2026-09-11) [PM-S-KD1] | Provider-dependent; Stripe platform can pause payouts only if it carries negative-balance responsibility | Full control, full liability |
| PCI scope | Lightest with hosted/redirect checkout (Interpretation) | Same | Full PCI DSS if we capture cards |

### 3.2 Where model (b) exists

| Product | SG | MY | TH | ID | PH | VN | Individuals as sub-merchants |
|---|---|---|---|---|---|---|---|
| Stripe Connect | Yes | Yes per platform note; MY missing from Stripe's requirement map per the regional note (conflict) | Yes | Preview, VA only | No | No | SG, TH yes |
| Xendit xenPlatform | n/v | n/v | API lists it | Yes | Yes | n/v | ID, PH, TH per API doc (2026-07-09); ID per 2025 archive; confirm [GR-S9] |
| PayMongo OaaS + managed accounts | - | - | - | - | Yes | - | Yes in practice (exempt from 30-day rule; PHP 50,000 send limit unless agreed) [GI-S26] |
| HitPay for Platforms | Yes | Yes | via Stripe | No | Yes | No | Registered types per docs |
| DOKU Sub-Account v2 | - | n/v | - | Yes | - | - | Unverified |
| Curlec Route | - | Yes (manual, via support) | - | - | - | - | No (Curlec rejects unregistered) |
| Beam Bridge | - | - | Yes (terms not public) | - | - | - | Unverified |

"n/v" means not verified. Vietnam has no sub-merchant platform product from any licensed provider found [PM-1][GV-3].

### 3.3 How existing builders do it

Most SEA builders use model (a) with local gateway partners. Shopify Payments exists only in SG among the six, and Shopify charges 2% / 1% / 0.6% / 0.2% (Basic to Plus) on third-party gateway orders in all six [PM-S-SH1][PM-S-SH8]. Wix Payments is not available in any of the six [PM-S-CMP]. EasyStore lists 13 MY gateways at 0% platform fee [PM-S-ES1]. Sapo and Haravan (VN) refer merchants to VNPAY, MoMo, Payoo and PayME [PM-S-SP1][PM-S-HV1]. Take App uses Stripe, HitPay and Xendit [PM-S-TA1]. Mayar (ID) acts as merchant of record on Xendit and DOKU with an admin fee [GI-S21].

### 3.4 Recommendation on model

- **Now:** (a). It has the lowest regulatory risk and fits our principle of simple by default. Mitigate onboarding friction by offering COD and QR/bank transfer that need no gateway.
- **About 1,000 merchants:** add (b) in PH (PayMongo managed accounts), ID (xenPlatform or DOKU sub-accounts), and SG/MY/TH (Stripe Connect or HitPay), subject to written confirmation of individual sub-merchant acceptance.
- **About 10,000 merchants:** deepen (b). Consider (c) only in SG (clearest licence path) or via a licensed partner's PayFac programme. VN stays (a) at all stages [PM-2.10].
- **Before launch:** legal opinion per country, even for (a). Only SG has a written exclusion.

---

## 4. MVP payment strategy per country

Method at every stage: our checkout shows what the owner enabled, always as hosted or redirect flows (no card data on our servers). "Auto-confirm" means the order is marked paid by a webhook or bank API, not a screenshot. The ranking of beachhead candidates belongs to market.md. The table below is the payments view for each candidate country.

### 4.1 Summary

| Country | MVP (0-100 merchants) | Next (about 1,000) | Later (about 10,000) | Payments difficulty for individual sellers |
|---|---|---|---|---|
| **ID** | COD; manual bank transfer / QRIS with proof upload; BYO DOKU Personal and Midtrans (auto-confirm QRIS, VA, wallets) | xenPlatform or DOKU sub-accounts for in-flow onboarding and a platform fee | Deepen (b); (c) only via a licensed PJP partnership | Low |
| **VN** | COD; personal VietQR with auto-confirm via payOS or SePay (A2A, we never hold funds); referral to VNPAY/MoMo for registered sellers | Same plus referral/affiliate deals | Same; (c) needs VND 50bn; no (b) exists | Low for payments, rising tax friction |
| **TH** | COD; PromptPay QR with slip check or gateway auto-confirm; BYO Payso, Stripe TH, Omise, ChillPay | Stripe Connect TH (individuals) or xenPlatform TH | (b); (c) needs a Thai entity and licence | Low to medium |
| **PH** | COD; GCash/Maya/InstaPay QR with proof upload as fallback; PayMongo for registered sellers with a 30-day warning | PayMongo managed accounts (exempt from the 30-day rule) or xenPlatform | (b); (c) needs BSP registration | High |
| **MY** | COD (optional); DuitNow QR, TNG individual QR; BYO toyyibPay (unregistered), HitPay/Billplz/CHIP/Stripe (registered) | HitPay Platforms or Stripe Connect | (b) | Medium; registered sellers dominate gateways |
| **SG** | Cards and PayNow via BYO Stripe or HitPay; optional Atome | Stripe Connect or HitPay Platforms | (b), or (c) with a MAS SPI licence | Low (most sellers registered, Interpretation) |

### 4.2 Country detail

**Indonesia.**
- Why: COD and manual transfer dominate small sellers (BPS: COD 74.79%) [IP-S44]. Wallets lead value at marketplaces. 51% of Xendit/Cube survey respondents abandoned a purchase when their method was missing [IP-S4][IP-S5].
- MVP: COD with risk controls (order reconfirmation over WhatsApp). Dynamic QRIS and VA through DOKU Personal or Midtrans with webhook confirmation. These are individual-friendly and published (DOKU individuals can transact before verification, capped at IDR 1M) [GI-S12].
- Fee note: gateway QRIS at 0.7% is above BI's 0% micro tier (up to Rp500k). Letting a micro seller connect their own QRIS merchant provider could keep 0%, but automatic confirmation depends on that provider's API (unverified) [IP-S7].
- Watch: Mayar's 1.5-4% admin fee is a competitor or channel [GI-S19]; OJK's income floor shrinks BNPL [IP-S40].

**Vietnam.**
- Why: free VietQR to a personal account is the norm and the fastest-growing rail (QR value +150.67% yoy, first nine months of 2025) [VT-V5]. The pain is fake slips.
- MVP: dynamic VietQR with amount and order code in the memo, confirmed by payOS or SePay (A2A, money lands in the seller's account) [VT-V11][VT-V20]. COD (16% of value). MoMo is the one wallet worth a button, through a registered seller's own account.
- Risks: SBV pushes P2P to merchant QR (VIETQRPay); from 2026 household businesses must declare receiving accounts [VT-V12]. payOS paid tiers, licence status and any partner API are unknown [GV gaps].

**Thailand.**
- Why: most "bank QR first" market. A2A is 44% of value, so PromptPay QR is mandatory [VT-T6]. COD now carries a 5-day hold and refund rights, which favours prepaid QR for sellers [VT-T8][VT-T9].
- MVP: dynamic PromptPay QR per order, confirmed by a gateway (Payso PromptPay 1.35%, Stripe 1.65%, Omise 1.65%) or a slip-verification API (SlipOK, EasySlip) [GV-12][GR-S18][VT-T22]. COD. TrueMoney through a gateway.
- Unknown: whether individuals can use bank QR APIs with webhooks (SCB, KBank), and the Aug 2025 anti-mule rules' effect on sellers (unverified) [VT-T21].

**Philippines.**
- Why: highest COD in SEA (about 23% of value, Xendit and Worldpay agree) [IP-S20][IP-S21]. Fake GCash receipts and bogus COD buyers hurt sellers; buyers fear prepaying strangers [IP-S26][IP-S51].
- MVP: COD with caps and reconfirmation. Dynamic QR Ph via PayMongo for sellers who register; for those who cannot, an offline GCash/Maya/InstaPay QR with proof upload, clearly labelled as manual. Warn sellers about the 30-day DTI/BIR rule [GI-S26].
- Next: PayMongo managed accounts. Accept higher liability and run a BSP self-assessment (the reported Sep 2026 registration freeze is unverified) [PM-S-PH3].
- Watch: whether Circular 1238 makes QR Ph free for micro sellers at gateways (unverified); it could make QR Ph the cheapest default [IP-S34].

**Malaysia.**
- Why: FPX/DuitNow dominate online (35% A2A) and COD is small (8%) [MS-2]. Most gateways require SSM, so unregistered sellers have few options.
- MVP: DuitNow QR (TNG individual or P2P merchant accounts for unregistered sellers) and toyyibPay (conditional, confirm in writing). Registered sellers use HitPay (FPX MYR 2.50, DuitNow QR 1.2%), CHIP or Billplz [GR-S25][GV-31][GV-29].
- Watch: 1 Jan 2027 DuitNow QR MDR changes (rebate at RM4,000/month or less) and the FPX to DuitNow Pay migration [MS-8][MS-12].

**Singapore.**
- Why: cards and wallets lead. PayNow is about 9-11% and growing. COD is marginal [MS-14][MS-15].
- MVP: Stripe or HitPay for cards, Apple Pay, PayNow (HitPay PayNow 0.65% + SGD 0.30) [GR-S24]. Stripe accepts individuals. Show a verified business name and dynamic QR to counter the riskiest pattern (PayNow to a personal account) [MS-37].
- SG is the only market with an explicit regulatory exclusion for non-fund-holding platforms [PM-S-SG2].

---

## 5. Decisions for the founder

1. Approve model (a) as the MVP position in all countries, with model (b) targeted at about 1,000 merchants.
2. Decide whether COD and manual-QR-with-proof stay as first-class MVP options (recommended: yes, because they match today's seller behaviour).
3. Authorise sales conversations with Xendit, DOKU, PayMongo and Stripe MY to confirm individual sub-merchant acceptance in writing.
4. Commission a short legal opinion per beachhead country on the BYO position (ID, PH, MY first).

## 6. Gaps and unverified items

- **VN, TH, MY and SG gateway evidence is thin.** The research session was interrupted and the search budget ran out. VN: no price lists for VNPAY, MoMo, ZaloPay, OnePay, Payoo, 9Pay; payOS paid tiers and licence unknown; Payoo and KSher not covered. TH: Payso document PDFs unread; ChillPay and Beam individual rules unverified (Beam's "Small Shop" plan was seen only in an earlier session). MY: toyyibPay's no-SSM route rests on a 2023 EasyStore article and its pricing page showed no figures this session; CHIP eligibility not stated; Curlec's KYC page now redirects. SG: NETS and FOMO Pay pricing and eligibility not public. **User complaints for these four countries were not collected** (Pantip, Lowyat, Voz, Tinhte not searched).
- **Consumer share sources are secondary.** Worldpay GPR 2026 PDFs were never opened. VN wallet share conflicts (38% vs 36%). BPS payment unit unconfirmed. SG cards share conflicts between Worldpay and IDC.
- **No survey of independent sellers** (manual transfer versus QR versus gateway versus COD) in any country. This is the core of our thesis and needs interviews.
- **Xendit official fees** (pricing pages return 403); PH quotes conflict. xenPlatform individual sub-account rules, documents, limits and liability need confirmation. Notes disagree about xenPlatform in TH and MY.
- **Stripe Malaysia** (individuals; Connect availability) unconfirmed. **HitPay** docs versus blog conflict. **Omise TH** two official pages conflict.
- **PH:** BSP Circular 1238 text not opened (micro-merchant threshold, effective date, gateway pass-through). PayMongo platform pricing, terms, chargeback liability and permanence of the exemption unknown. Maya Business requirements unknown.
- **Licensing:** most gateway licences not checked against regulator registers. TH capital figure is snippet-only; PH registration freeze unverified; SG PS-G01 (effective 2026-11-30) and the MAS commercial-agent exclusion not read; ID foreign-ownership limits unverified.
- **Not covered:** iPay88, AsiaPay, DOKU in MY, Fiuu rate card, 2C2P/Antom SMB pricing, over-the-counter payment shares, TH consumer survey 2024-2026, ID rekber (escrow) evidence.
- **Web searches in this step:** none run (0 of 5 used). Gaps are listed instead.

---

## Sources

Tags map to the research notes in `docs/research/notes/`. Every item is cited with URL and date as recorded in those notes. Full lists (including items not used here) are in the notes. "Snippet" means a search result not opened.

**IP: payments-methods-id-ph.md**
- [IP-S2] https://www.antom.com/us/guides/markets/indonesia (Antom, undated, accessed 2026-12-16)
- [IP-S3] https://gazetinternational.com/digital-wallets-overtake-cash-and-cards-in-indonesias-e-commerce-market/ (2026-07-17)
- [IP-S4] https://www.akurat.co/keuangan/900390/60-persen-pembelian-konsumen-ri-pakai-dompet-digital-siapa-pemain-utamanya (2026-10-21)
- [IP-S5] https://investortrust.id/market/119428/missing-payment-options-cost-online-merchants-sales-as-51-of-indonesian-shoppers-abandon-carts (Oct 2026, snippet)
- [IP-S6] https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx (accessed 2026-12-16)
- [IP-S7] https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-QRIS.aspx (2026-10-13)
- [IP-S8] https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2815926.aspx (2026-08-17)
- [IP-S10] https://www.ocbc.id/id/article/2026/12/01/biaya-transfer-bi-fast (2026-12-02)
- [IP-S15] https://databoks.katadata.co.id/en/technology-telecommunications/statistics/6b00136df30fa/e-wallets-primary-payment-method-for-indonesian-e-commerce-consumers-in-2025 (2026-11-20)
- [IP-S18] https://www.bca.co.id/id/informasi/awas-modus/2025/04/09/09/32/awas-modus-bukti-transfer-palsu-ini-tips-keamanannya (2025-04-09)
- [IP-S20] https://www.antom.com/us/guides/markets/philippines (accessed 2026-12-16)
- [IP-S21] https://tribune.net.ph/2026/10/20/cash-on-delivery-still-dominates-phl-online-shopping (2026-10-21)
- [IP-S22] https://context.ph/2026/10/15/cash-still-accounts-for-a-fourth-of-ph-e-commerce-sales/ (2026-10-15)
- [IP-S24] https://2c2p.com/blog/philippines-payment-methods (2026-06-19)
- [IP-S26] https://unbox.ph/news/fake-gcash-receipts/ (2024-07-19)
- [IP-S29a] https://www.bsp.gov.ph/PaymentAndSettlement/FAQ_Instapay.pdf (accessed 2026-12-16)
- [IP-S30] https://www.bsp.gov.ph/Media_And_Research/Primers%20Faqs/FAQs-QR-Ph-Rebranding.pdf (as of 2026-07-29)
- [IP-S34] https://www.gmanetwork.com/news/money/economy/991913/bsp-rolls-out-rules-for-lower-digital-transfer-fees-free-payments-for-small-merchants/story/ (2026-06-18)
- [IP-S36] https://www.philstar.com/entertainment/2026/06/23/2537065/bsp-wants-more-informal-sellers-accept-digital-payments (2026-06-23)
- [IP-S39] https://www.ipsos.com/sites/default/files/ct/news/documents/2026-03/Press%20Release%20IPSOS%20Research%20%28Digital%20Wallet%202026%29%20%2823%20Feb%202026%29%20%281%29.pdf (2026-02-23)
- [IP-S40] https://keuangan.kontan.co.id/news/ojk-implementasi-ketentuan-analisis-kelayakan-calon-debitur-bnpl-berjalan-baik (2026-09-15)
- [IP-S41] https://mynt.com.ph/newsroom/gcash-parent-mynt-submits-sec-registration-statement-pse-listing-application-for-proposed-ipo (2026-06-27)
- [IP-S42] https://www.gmanetwork.com/news/money/companies/1002054/gcash-rallies-40m-users-ahead-of-mynt-s-ipo/story/ (2026-09-11)
- [IP-S43] https://fintechnews.ph/top-bnpl-philippines/ (updated 2026-01-07)
- [IP-S44] https://data.goodstats.id/statistic/metode-pembayaran-tunai-dominasi-transaksi-e-commerce-2024-smjEM (2025-12-13, citing BPS Statistik E-Commerce 2024, released 2025-11-28)
- [IP-S45] https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx (2026-11-11)
- [IP-S46] https://www.jpnn.com/news/gopay-merchant-hadirkan-fitur-tagih-via-qris-penjual-kini-makin-praktis-terima-pembayaran (2026-06-11)
- [IP-S48] https://data.goodstats.id/statistic/64-publik-ri-pilih-cod-untuk-belanja-online-PXZsk (2025-08-09, citing Jakpat)
- [IP-S49] https://www.metrotvnews.com/read/NgxCDwpR-90-transaksi-di-pakai-sistem-cod-tapi-banyak-yang-iseng (2025-09-05)
- [IP-S51] https://blog.ninjavan.co/en-ph/how-to-avoid-bogus-buyers/ (2023-10-04)
- [IP-S53] https://www.paymongo.com/pricing (accessed 2026-12-16)

**VT: payments-methods-vn-th.md**
- [VT-V1] https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/ (2026-04-03, updated 2026-04-15)
- [VT-V2] https://www.antom.com/us/guides/markets/vietnam (undated, accessed 2026-12-16)
- [VT-V3] https://tgmresearch.com/vietnam-ecommerce-payment-shift-2025.html (2025-06-23)
- [VT-V5] https://en.vneconomy.vn/shift-towards-merchant-based-qr-payments.htm (2025-12-19)
- [VT-V7] https://vneconomy.vn/tu-chuyen-khoan-ca-nhan-den-thanh-toan-thuong-mai-chuan-quoc-gia.htm (2025-11-24)
- [VT-V9] https://en.napas.com.vn/napas-fastfund-247-with-vietqr-code-service (accessed 2026-12-16)
- [VT-V10] https://en.napas.com.vn/napas-and-kiotviet-partner-to-expand-the-vietqr-payment-ecosystem-184260820095404275.htm (2026-08-05)
- [VT-V11] https://payos.vn/ (accessed 2026-12-16)
- [VT-V12] https://vietnamnet.vn/co-quan-thue-luu-y-thoi-han-ho-kinh-doanh-phai-thong-bao-so-tai-khoan-nhan-tien-2496157.html (2026-03-10)
- [VT-V13] https://theinvestor.vn/e-wallets-get-thin-as-banking-apps-prosper-in-vietnam-d13450.html (2024-11-22)
- [VT-V14] https://vir.com.vn/vietnams-bnpl-market-set-for-changes-amid-intensifying-competition-131836.html (2025-07-03)
- [VT-V16] https://luatvietnam.vn/linh-vuc-khac/lam-gia-bill-chuyen-khoan-883-93678-article.html (2023-04-11)
- [VT-V20] https://wordpress.org/plugins/sepay-gateway/ (updated Nov 2026)
- [VT-T2] https://www.antom.com/us/guides/markets/thailand (undated, accessed 2026-12-16)
- [VT-T3] https://www.bot.or.th/en/financial-innovation/digital-finance/digital-payment/promptpay.html (accessed 2026-12-16)
- [VT-T4] https://www.bot.or.th/th/research-and-publications/articles-and-publications/articles/article-2024may14.html (2024-05-14)
- [VT-T6] https://www.nationthailand.com/business/banking-finance/40073328 (2026-11-10)
- [VT-T7] https://yougov.com/articles/47446-online-shopping-in-thailand-which-payment-methods-are-most-popular (2023-09-29)
- [VT-T8] https://www.tilleke.com/insights/thailand-regulates-cash-on-delivery-logistics-services/4/ (2024-07-09)
- [VT-T9] https://www.thaipbs.or.th/news/content/344996 (2024-10-06)
- [VT-T10] https://www.tilleke.com/insights/thailand-introduces-systemically-important-payment-system-framework-starting-with-promptpay/27/ (2026-02-27)
- [VT-T11] https://fintechnews.sg/112757/e-wallets/top-e-wallets-in-thailand-2025/ (2026-01-07)
- [VT-T12] https://today.line.me/th/v3/article/PGepz8r (2026-07-05)
- [VT-T14] https://www.krungsri.com/th/plearn-plearn/lifestyle/living/how-to-check-fake-slip (undated, accessed 2026-12-16)
- [VT-T16] https://www.finnomena.com/finspace/e-payment-tax (2025-07-15)
- [VT-T17] https://www.bakermckenzie.com/en/insight/publications/2026/12/thailand-bot-updates-bnpl-and-car-motorcycle-leasing-rules (Dec 2026, snippet)
- [VT-T18] https://www.bangkokbank.com/th/fragments/accordions/business-banking/manage-my-business/merchant-services/payments-on-edc (undated, snippet)
- [VT-T21] https://www.bot.or.th/th/news-and-media/news/news-20250819.html (2025-08-19, snippets only)
- [VT-T22] https://www.ais.th/consumers/package/postpaid/rsme/slip-ok ; https://document.easyslip.com/th/v1/verify/bank/payload (undated, accessed 2026-12-16)

**MS: payments-methods-my-sg.md**
- [MS-1] https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/ (2026-04-03)
- [MS-2] https://www.antom.com/guides/markets/malaysia ; [MS-2b] https://www.antom.com/guides/markets/singapore (undated, accessed 2026-12-16)
- [MS-3] https://2c2p.com/blog/malaysia-payment-methods (2026-07-30)
- [MS-8] https://www.malaysiakini.com/news/916269-mca-youth-wants-bank-negara-to-clarify-tngs-new-merchant-discount-rate-policy (2026-12-10)
- [MS-9] https://www.rhbgroup.com/-/media/Files/others/highlights/announcements/h20261203-1.pdf (2026-12-07)
- [MS-11] https://thepaypers.com/payments/news/rhb-enables-duitnow-pay-acceptance-for-merchants-through-rhb-pay (2026-11-12)
- [MS-12] https://soyacincau.com/2026/11/12/rhb-bank-first-to-offer-duitnow-pay/ (2026-11-12)
- [MS-13] https://paynet.my/business-solutions/jompay.html (accessed 2026-12-16)
- [MS-14] https://technode.global/2026/04/01/asia-remains-worlds-most-wallet-led-region-as-a2a-payments-accelerate-worldpay/ (2026-04-01)
- [MS-15] https://2c2p.com/blog/singapore-payment-methods (2026-06-09)
- [MS-16] https://www.abs.org.sg/consumer-banking/pay-now (accessed 2026-12-16)
- [MS-18] https://www.mas.gov.sg/development/e-payments/sgqr (2024-11-07)
- [MS-19] https://www.uob.com.sg/business/transact/payments/paynow-corporate.page (accessed 2026-12-16)
- [MS-21] https://www.dbs.com.sg/corporate/paynow-sgqr (accessed 2026-12-16)
- [MS-22] https://mustsharenews.com/paynow-remove-nickname/ (2026-04-29)
- [MS-23] https://www.mas.gov.sg/news/media-releases/2026/mas-and-abs-set-out-paynow-generation-2-implementation-roadmap (2026-11-18)
- [MS-24] https://finance.yahoo.com/economy/policy/articles/singapore-payment-fees-push-retailers-085518498.html (2026-04-09)
- [MS-27] https://www.ipsos.com/en-my/ipsos-press-release-e-wallet-landscape-2026 (2026-08-07)
- [MS-29] https://technode.global/2026/12/09/spaylater-malaysia-first-bnpl-license/ (2026-12-09)
- [MS-31] https://techwireasia.com/2026/09/grab-atome-acquisition-bnpl-users/ (2026-09-17)
- [MS-33] https://theindependent.sg/bnpl-trustmark-awarded-to-abnk-atome-grab-and-seamoney/ (2024, snippet)
- [MS-34] https://fintechnews.sg/112214/payments/digital-wallets-overtake-credit-cards-as-top-e-commerce-payment-method-in-singapore/ (2025-06-06)
- [MS-36] https://www.sinarharian.com.my/article/150682/BERITA/Semasa/Peniaga-dalam-talian-rugi-RM-78706-ditipu-pelanggan (2021-07-18)
- [MS-37] https://www.police.gov.sg/media-hub/news/2025/11/20251102_man_to_be_charged_for_cheating (2025-11-02)
- [MS-39] https://h5-web.tngdigital.com.my/merchant/be-a-merchant (undated, accessed 2026-12-16)
- [MS-40] https://knowledgebase.paynet.my/hc/en-us/articles/49583136924441-How-do-merchants-onboard-to-DuitNow-QR (undated, snippet)
- [MS-41] https://www.thestar.com.my/news/nation/2026/11/10/more-bane-than-boon-for-sellers (2026-11-10)
- [MS-42] https://www.thestar.com.my/news/nation/2026/11/10/new-bill-proposed-to-protect-cod-sellers (2026-11-10)

**GR: payments-gateways-regional.md** (all accessed 2026-12-16 unless dated)
- [GR-S1] https://open.er-api.com/v6/latest/USD (2026-12-16 00:02 UTC)
- [GR-S7] https://docs.xendit.co/docs/transaction-fees (2026-12-03)
- [GR-S8b] https://docs.xendit.co/docs/sub-accounts (2026-10-01)
- [GR-S9] https://docs.xendit.co/apidocs/create-account-v3.md (2026-07-09)
- [GR-S10] https://hitpayapp.com/hitpay-vs-xendit (competitor source, rates checked 2026-11-23)
- [GR-S11] https://docs.stripe.com/_endpoint/get-requirement-selections-for-platform-country?platformCountry=SG
- [GR-S13] https://stripe.com/legal/ssa/my ; https://community.shopify.com/t/how-to-create-stripe-account-without-registration-number/327159 (snippets)
- [GR-S16] https://stripe.com/sg/pricing ; [GR-S17] https://stripe.com/my/pricing ; [GR-S18] https://stripe.com/th/pricing
- [GR-S19] https://docs.hitpayapp.com/platforms/overview
- [GR-S20] https://docs.hitpayapp.com/onboarding/requirements-sg
- [GR-S23] https://hitpayapp.com/blog/freelancer-payments-southeast-asia-hitpay (2026-08-13, updated 2026-11-02)
- [GR-S24] https://hitpayapp.com/pricing ; [GR-S25] https://hitpayapp.com/my/pricing ; [GR-S26] https://hitpayapp.com/ph/pricing
- [GR-S28] https://www.omise.co/pricing/thailand ; [GR-S37] https://www.omise.co/pricing/singapore
- [GR-S29] https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/thailand (2026-06-25)
- [GR-S30] https://docs.omise.co/en/how-do-i-enable-live-account/thailand (2026-02-26)
- [GR-S31] https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/malaysia (2026-06-25)
- [GR-S32] https://www.airwallex.com/docs/connected-accounts/onboarding/kyc-and-onboarding/native-api/individual-kyc-requirements/sg
- [GR-S35] https://www.airwallex.com/sg/pricing
- [GR-S36] https://www.adyen.com/pricing
- [GR-S39] https://docs.omise.co/recipients-api
- [GR-S40] https://history.paypal.com/ph/webapps/mpp/merchant-fees ; [GR-S41] .../sg/... ; [GR-S42] .../my/... (all updated 2026-10-28)
- [GR-S46] https://www.trustpilot.com/review/xendit.co ; [GR-S47] https://www.trustpilot.com/review/hitpayapp.com ; [GR-S48] https://www.trustpilot.com/review/airwallex.com
- [GR-S49] https://2c2p.com/about-us ; [GR-S51] https://global-agna.alipay.com/docs/ac/merchant_service/merchant_onboard (2026-04-22)
- [GR-S52] https://www.adyen.com/press-and-media/adyen-announces-platforms-payments-solution-in-singapore-to-simplify-payments-for-local-businesses (2023-11-22)
- [GR-S55] https://support.easystore.co/en/article/fiuu-payment-gateway-7e14m5/ (2026-08-17)

**GI: payments-gateways-id-ph.md** (accessed 2026-12-16 unless dated)
- [GI-S2] https://midtrans.com/id/pricing ; [GI-S3] https://docs.midtrans.com/docs/what-are-the-legal-documents-required-for-midtrans-account-registration (2025-11-11) ; [GI-S4] https://docs.midtrans.com/docs/when-can-i-withdraw-my-transaction-funds-from-midtrans (2025-11-11) ; [GI-S5] https://midtrans.com/passport
- [GI-S6] https://docs.xendit.co/docs/indonesia-business-documents.md (2026-12-04)
- [GI-S11] https://www.doku.com/en-us/pricing ; [GI-S12] https://docs.doku.com/get-started/activate-business/business-account ; [GI-S13] https://docs.doku.com/accept-payments/finance-and-settlement/settlement-time ; [GI-S14] https://docs.doku.com/wallet-as-a-service/sub-account/faq ; [GI-S15] https://developers.doku.com/accept-payments/finance-and-settlement/split-settlement (search summary)
- [GI-S16] https://ipaymu.com/en/pricing/ ; [GI-S17] https://ipaymu.com/en/faq-account-and-verification ; [GI-S18] https://docs.ipaymu.com/en/docs/verification ; [GI-S34] https://ipaymu.com/en/split-payment/
- [GI-S19] https://docs.mayar.id/mor/fees ; [GI-S20] https://docs.mayar.id/businessverify ; [GI-S21] https://docs.mayar.id/mor/introduction.md
- [GI-S25] https://www.paymongo.com/pricing
- [GI-S26] https://docs.paymongo.com/docs/account-settings-doing-business-in-the-philippines.md (updated 2026-11-13) ; [GI-S28] https://docs.paymongo.com/docs/account-settings-business-types.md (2026-11-17) ; [GI-S29] https://docs.paymongo.com/docs/onboarding-as-a-service.md (2026-11-13) ; [GI-S30] https://docs.paymongo.com/docs/onboarding-aas-fully-managed-accounts.md (2026-10-12) ; [GI-S31] https://docs.paymongo.com/docs/account-settings-linked-transactions.md (2026-12-07)
- [GI-S35] https://www.maya.ph/business/pricing (footer 2022)
- [GI-S37] https://hitpayapp.com/ph/maya-vs-gcash-vs-paymongo-vs-hitpay (competitor source, published 2026-12-16)
- [GI-S38] https://gcash.com/business/msme/micro (footer 2025)
- [GI-S39] https://www.dragonpay.ph/requirements/ ; [GI-S40] https://docs.xendit.co/docs/philippines-business-documents.md (2026-12-04)
- [GI-S43] https://docs.midtrans.com/docs/can-all-types-of-businesses-accept-payments-through-midtrans (2026-06-04)
- [GI-S45] https://ca.trustpilot.com/review/paymongo.com (reviews 2022-2026)

**GV: payments-gateways-vn-th-my-sg.md** (numbers refer to that note's source list; accessed 2026-12-16 unless dated)
- [GV-1] https://payos.vn/ ; [GV-2] https://payos.vn/docs/ ; [GV-3] https://www.airwallex.com/vn/blog/cong-thanh-toan-truc-tuyen-so-sanh-va-huong-dan-2026 (2026-03-20, competitor-authored)
- [GV-4] https://sepay.vn/bang-gia.html
- [GV-5] https://www.momo.vn/tin-tuc/thong-cao-bao-chi/momo-cap-nhat-moi-nhat-ve-giai-phap-nhan-tien-8587 (2026-03-20)
- [GV-12] https://payso.co/en/pricing ; [GV-13] https://payso.co/en/service-eligibility-policy
- [GV-15] https://www.chillpay.co/en/pricing (images about Oct 2025)
- [GV-17] https://www.beamcheckout.com/pricing ; [GV-18] https://beamcheckout.com/accept-payments/bridge
- [GV-24] https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/singapore (2026-06-26)
- [GV-25] https://help.xendit.co/hc/en-us/articles/60834562399001-How-do-I-migrate-from-GB-Prime-to-a-Xendit-account (snippet) ; [GV-28] https://help.xendit.co/hc/en-us/articles/60834475959065-How-do-I-migrate-from-Payex-to-Xendit (snippet)
- [GV-29] https://main.billplz.com/pricing ; [GV-30] https://support.billplz.com/guide/sign-up-for-a-billplz-account
- [GV-31] https://www.chip-in.asia/pricing
- [GV-33] https://toyyibpay.com/ ; [GV-34] https://support.easystore.co/en/article/connect-with-toyyibpay-xc3g6x/ (2023-11-06)
- [GV-36] https://guide.senangpay.com/required-documents-to-register (snippet)
- [GV-37] https://curlec.com/pricing/ ; [GV-38] https://curlec.com/docs/payments/business-types-kyc-documents/ (earlier session, snippet) ; [GV-39] https://razorpay.com/docs/my/payments/route ; https://curlec.com/blog/all-new-curlec-route-revolutionising-split-settlements/ (2024-12-05)

**PM: payments-platform-model.md** (tags as in that note; accessed 2026-12-16 unless dated)
- [PM-1], [PM-2.1], [PM-2.4], [PM-2.5], [PM-2.10]: sections of that note (internal, 2026-12-16).
- [PM-S-SG2] https://www.mas.gov.sg/-/media/mas-media-library/regulation/faqs/pd/faqs-on-payment-services-act-2019/payment-services-act-faq--19-april-2024.pdf (MAS, 2024-04-19)
- [PM-S-ID3] https://www.abnrlaw.com/news/decoding-the-future-of-indonesian-payments-from-primary-psps-to-critical-supporters (2026-03-27)
- [PM-S-PH1] https://www.bsp.gov.ph/Regulations/Issuances/2019/c1049.pdf (2019-09-09)
- [PM-S-PH3] https://techrepublic.com/article/news-bsp-payment-operator-freeze-apac-philippines/ (Sep 2026, snippet; 403)
- [PM-S-PM3] https://docs.paymongo.com/docs/onboarding-aas-fully-managed-accounts.md (2026-10-12)
- [PM-S-XE2] https://docs.xendit.co/docs/sub-accounts.md (2026-10-01) ; [PM-S-XE3] https://help.xendit.co/hc/en-us/articles/4413990486041-How-Much-is-XenPlatform-Fee (snippet; 403)
- [PM-S-HP1] https://docs.hitpayapp.com/platforms/overview
- [PM-S-ST4] https://stripe.com/my/connect/pricing ; [PM-S-ST5] https://docs.stripe.com/connect/risk-management
- [PM-S-KD1] https://katadata.co.id/digital/e-commerce/6aa3a8e90578c/asosiasi-e-commerce-minta-platfom-tak-asal-tahan-saldo-seller-atas-dugaan-fraud (2026-09-11)
- [PM-S-SH1] https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries ; [PM-S-SH8] https://help.shopify.com/en/manual/payments/third-party-providers
- [PM-S-ES1] https://support.easystore.co/en/article/transaction-fees-for-payment-gateways-malaysia-1r3sik3/ (2025-05-09)
- [PM-S-SP1] https://www.sapo.vn/sapo-money.html (snippet) ; [PM-S-HV1] https://vnba.org.vn/vi/payoo-ho-tro-doanh-nghiep-trong-he-sinh-thai-cua-haravan-thanh-toan-toan-dien-7348.htm (2026-07-28, snippet)
- [PM-S-TA1] https://www.take.app/help/automated-payments (snippet)
- [PM-S-CMP] internal notes competitors-global.md and competitors-my-sg-ph-regional.md (cited by the platform-model note; not read here)
