# Regional payment gateways in SEA: notes

Research date: 2026-12-16. Status: complete second pass, with gaps listed in section 4. The web-search budget ran out near the end, so a few last checks were made only by opening pages directly.

FX used everywhere (ExchangeRate-API, data timestamp 2026-12-16 00:02 UTC) [S1]: 1 USD = SGD 1.3001 = MYR 4.1797 = THB 33.964 = IDR 18,432.5 = PHP 64.001 = VND 26,036.6. USD figures are rounded.

Fetch limits: xendit.co marketing and pricing pages, help.xendit.co, www.paypal.com and support.2c2p.com return HTTP 403 to our fetcher. PayPal fee pages were read through the history.paypal.com mirror of the official pages. Fiuu's rate appendix PDF is image-only and could not be read. Any number that comes from a search snippet or a competitor's page is labelled as such.

---

## 1) Summary

- **Unregistered individuals are mostly blocked by regional gateways when they sign up directly.** Xendit says individuals and sole proprietors are "currently not accepted" in ID, PH and MY. In TH, individuals are not accepted (docs updated 2026-12-04) [S2-S5]. HitPay's onboarding docs list only registered types: ACRA entities in SG, SSM in MY, and DTI + BIR in PH [S20-S22]. Its marketing blog says sole traders are accepted [S23], so HitPay contradicts itself.
- **Stripe accepts individuals in SG, TH and ID.** Stripe's account requirement data lists the "Individual" type for SG and TH [S11]. Stripe Indonesia lists Individual, but only for IDR bank transfer (VA), with no cross-border payments and no plug-ins [S14]. Stripe does not serve local merchants in PH or VN [S15]. MY is unclear: the agreement includes "other persons", but sellers report being asked for a business registration number (BRN) [S13].
- **Omise (TH) accepts individuals:** Thai ID card, selfie with the ID and a passbook. The live-account page (updated 2026-02-26) says the KYC team aims to respond within 30 business days [S30]. The entity-document list (updated 2026-06-25) leaves individuals out [S29], so treat this as conditional. In MY, Omise needs SSM Form D for sole proprietors [S31].
- **Platform route is the bigger opening:** Xendit's sub-account API (Create Account v3, updated 2026-07-09) allows the `INDIVIDUAL` entity type in ID, PH and TH, but not in MY or VN [S9]. Direct Xendit accounts reject individuals in those countries. Interpretation: a builder using xenPlatform may be able to onboard unregistered sellers that Xendit would not accept directly. Confirm this with Xendit sales.
- **Airwallex connected accounts** support individual KYC in SG, and identity checks can be deferred until a volume threshold [S32]. Airwallex licences: SG (MAS Major Payment Institution, MPI), MY (BNM, approved 2026-03-31), ID (bought PJP licence holder PT Skye Sab, Dec 2025), VN (IPS licence). It has no TH or PH licence [S33][S34].
- **Stripe Connect** pricing when "you handle pricing", per monthly active account: SGD 2 (USD 1.54), MYR 6 (USD 1.44), THB 60 (USD 1.77). Each adds 0.25% of payout volume plus a per-payout fee. If Stripe handles pricing, there is no platform fee [S16-S18].
- **HitPay for Platforms**: each merchant opens its own HitPay account and passes HitPay's KYC. There is no KYC API, and OAuth is in beta. The platform can take a commission per transaction. Funds are never pooled [S19]. Licensed in SG (MAS), MY (BNM) and PH (BSP) [S19].
- **HitPay MY has the lowest published card rates:** domestic cards 1.2% + MYR 1, FPX MYR 2.50, DuitNow QR 1.2% [S25]. SG PayNow costs 0.65% + SGD 0.30 [S24]. PH QR Ph costs 1% with a PHP 20 minimum [S26].
- **2C2P (now "2C2P by Antom"), Antom and Adyen** sell through sales teams and publish no SMB pricing. The exception is Adyen's indicative list, for example PayNow USD 0.13 + 1.30% and PromptPay USD 0.13 + 3.75%, plus a minimum invoice [S36]. None is a fit for unregistered micro-sellers (Interpretation).
- **PayPal** is the one regional option any individual can use. It is expensive: domestic 3.4-3.9% plus a fixed fee, international 4.4% plus a fixed fee [S40-S44]. Users often complain about holds and fees in general, but we did not collect SEA-specific complaint data this pass.

---

## 2) Detail by question

### 2.1 Master gateway table

Fees exclude VAT/GST/SST unless noted. "Checked" = date we opened the official page.

| Gateway | HQ | Countries covered | Methods (cards / national QR / bank transfer or VA / e-wallets / BNPL / OTC / COD) | Fees per method (official pricing page, date checked) | Setup or monthly fees | Payout speed and minimums | SMB onboarding and KYC documents | Can an unregistered individual seller be approved? | Platform or sub-merchant product | API and developer experience | Licensing in each country | Notable user complaints |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Xendit** | Jakarta, ID | ID, PH, TH, MY, VN (the sub-account API lists all five) [S9] | Cards yes / QRIS, QR Ph, PromptPay, DuitNow yes / VA yes / e-wallets yes / PayLater yes / retail OTC yes (PH via Dragonpay) / COD no | **Official pricing page 403: unverified.** Fee model (docs, 2026-12-03): processing fee per attempt (cards are charged on failed authorised attempts too), plus a payment-method fee, payout fee, chargeback fee and third-party integration fee (e.g., Shopify) [S7]. PH rates as quoted by HitPay's comparison page (competitor source, checked 2026-11-23): QR Ph 1.5% (min PHP 15) + PHP 11 processing fee; GCash 3% + PHP 11; local cards 3.5% + PHP 11 [S10]. Xendit's own PH calculator snippet shows GCash 2.30% and QR Ph 1.00% or PHP 15 [S8, snippet] (conflict) | **USD 50 monthly minimum from the 2nd month** if fees accrued are lower; flat maintenance fee for legacy-API users (amount not stated) [S7] | Not verified (help centre 403). Reserves possible per merchant agreement [S45] | Business documents per country (NIB/deed in ID; DTI/SEC + BIR in PH; SSM in MY) [S2-S6] | **No for direct accounts** in ID, PH, MY ("currently not accepted", 2026-12-04). TH: individuals not accepted [S2-S5]. **Conditional via xenPlatform:** sub-account API allows `INDIVIDUAL` in ID, PH and TH (2026-07-09) [S9]. Archived docs: PH individual sub-accounts need a selfie with ID plus a service agreement; low-risk ID individuals may get instant activation with limits (search snippet) | **xenPlatform**: sub-accounts created by the platform. KYC is submitted by the platform (dashboard/API) or by the merchant through an invite link [S8b]. Split rules (flat or %) take the platform fee before funds reach the sub-account [S8b]. Merchant of record: not stated | Strong public docs, API reference, test mode, webhooks, hosted checkout and payment links, split-rule API, `for-user-id` header [S8b][S9] | Not verified this pass (BI, BSP, BNM, BOT, SBV). Owns Dragonpay (PH) (see id-ph notes) | Trustpilot 1.7/5 on 18 reviews (all 1-star). Themes: slow templated support, failed payments, rejections after long integration, fee rises including fees on failed card attempts, USD 50 to close an account, 4-5 day settlement (reviews 2025-2026) [S46] |
| **Stripe** | San Francisco / Dublin | SG, MY, TH (full); ID (invite-only preview); not PH, VN [S15][S14] | SG: cards, PayNow, GrabPay, ShopeePay, TNG, Alipay. TH: cards, PromptPay, ShopeePay, TrueMoney [S11]. MY: cards, Alipay, FPX/GrabPay (rates on a separate page). ID: VA only [S14]. No OTC/COD | SG: domestic cards 3.4% + SGD 0.50 (USD 0.38); PayNow 1.3%; GrabPay 3.3% [S16]. MY: cards and bank 3% + MYR 1 (USD 0.24); Alipay 2.9% + MYR 1 [S17]. TH: domestic cards 3.65% + THB 10 (USD 0.29); PromptPay 1.65% [S18]. All checked 2026-12-16 | No setup or monthly fees [S17] | Not checked this pass | Online sign-up; ID + bank account; business-type field [S11] | **Yes in SG** (Individual) and **TH** (Individual) [S11]. **Yes in ID** (Individual listed) but VA-only, IDR-only [S14]. **MY unclear** (BRN often requested per community, unverified) [S13] | **Stripe Connect** (SG, MY, TH platforms). "Stripe handles pricing": no platform fees. "You handle pricing": SGD 2 / MYR 6 / THB 60 per monthly active account + 0.25% of payout volume + SGD 0.50 / MYR 1.50 / THB 15 per payout [S16-S18]. Cross-border Connect payouts only for US/UK/EEA/CA/CH platforms (see platform-model notes) | Best-in-class docs, sandbox, SDKs, webhooks, Checkout, Payment Links, Connect onboarding UI | SG: MAS licence (not verified this pass). Others: not verified | SEA-specific complaints not collected this pass (gap) |
| **HitPay** | Singapore | SG, MY, PH (licensed); other markets through Stripe Standard Connect [S19] | SG: cards, PayNow, GrabPay, ShopeePay, Atome, ShopBack, WeChat Pay [S24]. MY: cards, FPX, DuitNow QR, TNG, GrabPay, ShopeePay, Atome [S25]. PH: cards, QR Ph, GCash, GrabPay, ShopeePay, BillEase, InstaPay/PESONet [S26]. No OTC/COD | **SG** domestic cards 2.8% + SGD 0.50; intl 3.65% + SGD 0.50; PayNow 0.65% + SGD 0.30 (>= SGD 100) or 0.9% min SGD 0.20; GrabPay 3%; ShopeePay 3%; Atome 5.5% [S24]. **MY** domestic cards 1.2% + MYR 1; intl 3% + MYR 1 (+2% FX); FPX MYR 2.50 (USD 0.60); DuitNow QR 1.2%; TNG 1.9%; GrabPay 2%; ShopeePay 2.2%; Atome 5.5% + MYR 1; +0.2% when used through payment links, online store, etc. [S25]. **PH** local cards 3% + PHP 15 (USD 0.23); intl 4% + PHP 15; GCash 2.3%; QR Ph 1% or PHP 20 (USD 0.31); GrabPay 2.2%; ShopeePay 2.5%; BillEase 1.5%; ex 12% VAT [S26]. All checked 2026-12-16 | None (no setup, monthly or lock-in) [S24-S26] | SG: non-card T+1 calendar, cards from T+1 business day. MY: FPX T+1, DuitNow/e-wallets T+2 business days. PH: non-card T+1, online cards T+7. No payout fee in PH [S24-S26]. Minimum: not stated | SG: ACRA profile via CorpPass/MyInfo or manual upload, owner IDs, proof of business [S20]. MY sole proprietor: SSM profile [S21]. PH sole proprietor: DTI + BIR 2303 + ID + proof of business + bank proof [S22] | **Conditional / conflicting.** Docs list only registered types [S20-S22]. Blog (2026-08-13, updated 2026-11-02) says sole traders and self-employed are accepted with individual details [S23]. Some features may need a registered entity (search snippet) | **HitPay for Platforms**: merchant opens its own HitPay account and verifies in the dashboard (no KYC API). Access by OAuth (beta) or API key. Platform commission is a % or fixed amount per transaction. Payouts go direct to the merchant; HitPay is the regulated entity [S19] | API, webhooks, payment links, hosted checkout, plugins (WooCommerce, Shopify) | MAS (SG), BNM (MY), BSP (PH) per HitPay [S19] | Trustpilot 4.4/5 on 507 reviews. Complaints: slow support, rejections without reasons (including approved-then-rejected within two weeks, Oct 2026) [S47] |
| **Omise** (was "Opn Payments" 2023-2025) | Bangkok, TH | TH, SG, MY (plus JP, US) [S27] | TH: cards, PromptPay, mobile banking, direct debit, TrueMoney, ShopeePay, LINE Pay, WeChat, Alipay+, SPayLater, Atome [S28]. SG: cards, PayNow, GrabPay, ShopeePay, Atome [S37]. MY: cards, FPX, DuitNow (QR and banking), TNG, GrabPay, ShopeePay, Boost, Atome, Grab PayLater [S38]. No OTC/COD on pages | **TH** cards up to 3.65%; PromptPay 1.65%; mobile banking/direct debit THB 10; ShopeePay/TrueMoney 2.65%; Atome 6%; payout THB 20 (<= THB 2M); ex 7% VAT [S28]. **SG** cards 3.30% + SGD 0.30; PayNow 1.00% + SGD 0.15; GrabPay/ShopeePay 2.80% + SGD 0.15; Atome 5.50% + SGD 0.15; multi-currency SGD 35/currency/month [S37]. **MY** domestic cards 2.50%, intl 3.80% (+MYR 0.50 under MYR 40); DuitNow QR, TNG, GrabPay, ShopeePay, Boost 1.50%; FPX/DuitNow banking MYR 1.50; Atome 6% + MYR 1.20 [S38]. All checked 2026-12-16 | Not stated on pricing pages | TH: payout fee THB 20 per transfer. MY: MYR 1 under MYR 300. SG: free [S28][S37][S38]. Speed not stated | TH live account: ID card, selfie with ID, Thai passbook matching the ID name, live website with refund policy before checkout. Certified true copies. Review "within 30 business days" [S30]. MY: Form D/E (sole proprietor or partnership), signboard photo, ID, bank statement [S31] | **TH: conditional yes.** Individuals are listed with ID + selfie + passbook [S30], but the legal-entity list (2026-06-25) leaves them out [S29]. **MY: no** (SSM needed) [S31]. SG: not checked | No sub-merchant KYC product found. **Recipients + Transfers API** pays individuals or corporations to bank accounts (SG/TH/JP); TH "Payout Service" asks for relationship type and documents [S39] | Docs, test keys, recipients/transfers API, hosted and API checkout | Not stated in sources opened. Thairath (2025-03-18) reports 230,000+ merchants and USD 17bn+ volume in 2024; no change of ownership reported [S27] | Status-page incidents: transfer API down until 2025-02-18; debit-card failures Nov-Dec 2025 (search snippet). Merchant complaints on Pantip: none found |
| **Airwallex** | Melbourne / Singapore | SG, MY, ID, VN licensed; serves PH/TH cross-border (licences not listed) [S33] | Cards; "160+ local methods" incl. GrabPay, WeChat Pay [S35]; PayNow/FPX/DuitNow not named on pricing pages | **SG** domestic cards 3.30% + SGD 0.50; intl 3.60% + SGD 0.50; local methods SGD 0.50 + method fee; FX 0.4-0.6% [S35]. **MY** domestic cards and wallets 1.90% + MYR 0.50; intl +1.90%; local methods 1.4% + MYR 0.50; FX 0.4-1.0% [S34b]. Checked 2026-12-16 | SG plans: Explore free, Grow SGD 79/month (USD 61), Accelerate from SGD 399 (USD 307) [S35]. MY: no setup or maintenance fees [S34b] | Local transfers free [S35] | Company documents (ACRA etc.) for direct accounts (search snippet) | **Direct: unclear** (sole proprietors probably; individuals not confirmed). **Via platform: yes in SG.** Connected-account individual KYC in SG needs name, DOB, nationality, address, ID or passport. Identity checks can be deferred until a threshold [S32] | **Airwallex for Platforms / Connected Accounts** (native API or hosted onboarding, deferred KYC) [S32]. Fee split: not checked | Modern API docs, sandbox, hosted payment page, payment links | SG: MAS MPI PS20200541. MY: BNM MSB Class A, merchant acquirer registration, e-money approval. ID: PT Skye Sab Indonesia, BI PJP (converted to Activity Bundle 1B). VN: SBV IPS licence via acquired entity. TH, PH: none listed [S33][S34] | Trustpilot 2.7/5 on 2,610 reviews, 37% 1-star. Account closures with funds inside, KYC re-reviews, frozen funds, SG account restricted 30 days (Dec 2026) [S48] |
| **2C2P** ("2C2P by Antom") | Singapore (Bangkok office) | ID, MY, PH, SG, TH, VN [S49] | Full SEA method coverage (cards, QR, banking, wallets, BNPL, OTC) per 2C2P market guides (see payments-methods notes) | **Not published.** G2 says no pricing provided (search snippet) | Not published | Not published | Sales-led ("Get in touch"); no self-serve sign-up found [S49] | **No (Interpretation):** enterprise sales-led, no individual route found | Marketplace/platform offering not verified this pass | Demo and production portals; developer docs exist (not reviewed) | Not stated on About page [S49] | Not collected |
| **Antom** (Ant International) | Singapore | Global; SEA via 2C2P subsidiary [S50] | Wallets, cards, 300+ methods [S50] | **Not published** (antom.com/pricing 404) | Not published | Not published | Self-serve dashboard for SG/HK needs a business registration document. Other countries need a registration number, UBOs and directors. Review up to 1 business day [S51] | **No**: business registration required [S51] | Not a builder product. PH: GCash for Business + Antom partnership for MSMEs (2026-07-06), merchants onboard at business.gcash.com [S50] | Developer docs; Copilot onboarding assistant | Not checked | Not collected |
| **Adyen** | Amsterdam | SG acquiring; Adyen for Platforms launched SG 2023-11-22 [S52]; other SEA methods offered to global merchants [S36] | Cards, GrabPay, PayNow, PromptPay, GCash, DuitNow, TNG, Boost, DANA, MoMo [S36] | USD 0.13 per transaction + method fee: cards Interchange++ + 0.60%; PayNow 1.30%; PromptPay 3.75%; GCash 3.2%; DuitNow 1.5%; GrabPay SG 2.8% / MY 1.5% / PH 2.2%; TNG 1.60%; DANA 3%; MoMo 3.0% + VND 3,650 [S36] (checked 2026-12-16) | No setup or monthly fee, but a **minimum invoice** by industry (amount via sales) [S36] | Not checked | Sales-led KYB | **No for direct.** Classic platforms docs say individual sub-merchants are possible in SG (search snippet) | **Adyen for Platforms** (SG only among SEA) [S52] | Strong docs; enterprise | NL bank licence; SG local entity (not verified) | Not collected |
| **Fiuu** (was Razer Merchant Services, renamed Mar 2024) | Kuala Lumpur, MY | MY, SG, TH, PH, VN, ID (+TW, HK, CN) [S53] | MY: cards, FPX, DuitNow, 20 banks, TNG, MAE, GrabPay, Boost, ShopeePay, OTC (7-Eleven, 99 Speedmart), Atome, Grab PayLater, SPayLater. PH: GCash, Maya, QR Ph, OTC (7-Eleven, Bayad, Cebuana, ECPay). ID: banks, OVO, ShopeePay, LinkAja, Alfamart/Indomaret, Kredivo [S53] | **No public pricing page (fiuu.com/pricing 404).** HitPay quotes Fiuu's 2026-08-17 appendix (competitor source, checked 2026-11-16): domestic credit cards 2.00% + MYR 0.45, debit 1.79% + MYR 0.45, foreign cards 4.01% + MYR 0.84 [S54]. FPX/DuitNow figures in third-party pages conflict: FPX 1.00% (min MYR 1.20, max MYR 2.00) vs MYR 2.50 (unverified) | Per HitPay: sign-up MYR 999 (waived), MYR 99/year from year 2 [S54]. Free with EasyStore annual plans (valued MYR 899) [S55] | Per HitPay: cards and DuitNow weekly (Thursdays); e-wallets T+2; minimum settlement MYR 100 [S54] | Via EasyStore (2026-08-17): recent bank statement, photo of premises with signboard. SSM "optional, not compulsory". The **bank account must be a company account, not personal** [S55] | **Unclear, leaning no**: SSM optional per EasyStore, but the company bank account requirement excludes most unregistered sellers [S55] | Reseller/partner route exists (EasyStore bundles Fiuu accounts) [S55]. Sub-merchant API: not found | GitHub SDKs and plugins (github.com/RazerMS) | MY entity Razer Merchant Services Sdn Bhd. Licences not verified | No merchant complaints found (forum search returned nothing) |
| **PayPal** | San Jose, US | All six (receiving); VN international only listed [S40-S44] | PayPal wallet + cards (PayPal checkout); advanced card processing in SG [S41]. No QR/VA/OTC/COD | **SG** 3.90% + SGD 0.50 domestic; 4.40% + SGD 0.50 intl; advanced cards 3.40% + SGD 0.50 (updated 2026-10-28) [S41]. **MY** 3.90% + MYR 2.00 domestic (USD 0.48); 4.40% intl (2026-10-28) [S42]. **PH** 3.40% + PHP 15 domestic; 4.40% + PHP 15 intl (2026-10-28) [S40]. **ID** 3.40% domestic, 4.40% intl, USD 0.30 fixed (2026-10-28) [S43]. **TH** 3.90% domestic, 4.40% intl + THB 11 (page last updated 2021-08-30; dated) [S44]. **VN** 4.40% intl + fixed fee (2026-05-28) [S44b]. FX spread 3-4% | None | Withdrawal fees: SG free > SGD 200 else SGD 1; MY free > MYR 400 else MYR 3; PH free > PHP 7,000 (USD 109) else PHP 50; ID free > IDR 1.5M (USD 81) else IDR 16,000; TH free >= THB 5,000 else THB 50; VN VND 60,000 (USD 2.30) [S40-S44b] | Personal or business account; ID verification | **Yes (Interpretation, based on PayPal's standard account model).** Individuals can receive payments. Formal eligibility pages not opened (403) | PayPal Commerce Platform/Payouts exist; Payouts fee 2% capped (e.g., PHP 50 domestic) [S40] | Mature SDKs, sandbox, webhooks | TH: PayPal (Thailand) Co., Ltd. named on fee page [S44]. Others not checked | Fee level and FX spread (Interpretation). SEA reviews not collected |

### 2.2 Can an unregistered individual seller be approved? (the key question)

Facts:
- **Xendit direct:** no in ID, PH, MY (individuals and sole proprietors), and no for individuals in TH (2026-12-04) [S2-S5]. **Xendit sub-accounts:** the API (Create Account v3, 2026-07-09) accepts `INDIVIDUAL` for ID, PH and TH. It accepts only registered types (including sole proprietorship) for MY and VN [S9]. Individual documents are not listed on that page. Archived docs mention a selfie with ID plus a service agreement for PH (snippet only).
- **Stripe:** Individual type offered in SG and TH [S11]. ID lists Individual, with VA only [S14]. MY needs confirmation [S13].
- **Omise TH:** individuals listed (ID card, selfie with ID, passbook in the same name) [S30]. The newer entity list omits them [S29]. MY needs SSM [S31].
- **HitPay:** docs say registered only [S20-S22]; marketing says sole traders accepted [S23].
- **Airwallex:** individual connected accounts in SG with deferred identity checks [S32]. Direct individual accounts not confirmed.
- **Antom / 2C2P / Adyen:** business registration required or sales-led [S36][S49][S51].
- **Fiuu (MY):** SSM optional but company bank account required (EasyStore guide) [S55].
- **PayPal:** open to individuals (Interpretation; eligibility page not opened).

Real seller experiences (sources limited): Xendit reviewers report rejections after months of integration (2026-04-16) [S46]. HitPay reviewers report rejections without reasons, one after approval (Oct 2026) [S47]. Airwallex reviewers report closures and frozen balances (Nov-Dec 2026) [S48]. Shopify community threads say Stripe MY asks for a BRN (snippet only) [S13].

Interpretation: no regional gateway makes "unregistered individual, direct sign-up, all local methods" easy in any of the six countries. The most promising route is a **platform/sub-account product where the platform submits KYC**: xenPlatform (ID/PH/TH individuals), Stripe Connect (SG/TH individuals) and Airwallex Connected Accounts (SG individuals, deferred KYC). Local gateways cover the rest; see the id-ph and vn-th-my-sg notes (DOKU/Mayar/Midtrans in ID, PayMongo managed accounts in PH, payOS/SePay in VN).

### 2.3 Platform / marketplace products a website builder can use

| Product | Countries | Sub-merchant onboarding | Individuals as sub-merchants | Merchant of record | Split / platform fee | Platform cost |
|---|---|---|---|---|---|---|
| Xendit xenPlatform | ID, PH, TH, MY, VN | Platform creates sub-accounts. KYC through platform (dashboard/API) or merchant invite link [S8b] | ID, PH, TH yes; MY, VN no [S9] | Not stated (Interpretation: each sub-account is a Xendit merchant) | Split rules, flat or %, platform fee deducted first [S8b] | Not published; USD 50 monthly minimum applies to accounts [S7] |
| Stripe Connect | SG, MY, TH (ID preview) | Stripe-hosted or embedded onboarding | SG, TH yes [S11] | Depends on charge type (direct vs destination); not checked this pass | Application fees | "You handle pricing": SGD 2 / MYR 6 / THB 60 per active account per month + 0.25% + per-payout fee; or none if Stripe handles pricing [S16-S18] |
| HitPay for Platforms | SG, MY, PH | Merchant opens and verifies its own HitPay account; OAuth (beta) or API key; no KYC API [S19] | Per docs, registered only [S20-S22] | HitPay is the regulated entity; funds not pooled [S19] | Commission % or fixed per transaction (Platform Key) [S19] | No platform setup fee [S19] |
| Airwallex Connected Accounts | SG (individual KYC page); other markets not confirmed | Native API or hosted; deferred KYC [S32] | SG yes [S32] | Not checked | Not checked | Custom pricing via sales [S34b] |
| Adyen for Platforms | SG | Sales-led | SG individuals per classic docs (snippet) | Not checked | Split payments | Minimum invoice [S36] |
| Omise Recipients/Transfers | TH, SG (JP) | Payouts to recipients, not sub-merchant acquiring [S39] | Recipients can be individuals [S39] | Platform is the merchant (Interpretation) | Platform pays out | Transfer fee THB 20 [S28] |
| PayMongo (PH local, see id-ph notes) | PH | Onboarding-as-a-Service; fully managed linked accounts | Managed accounts exempt from the 2026-11-27 registration rule (id-ph notes) | Parent operates the child account | split_payment | Not published |

Interpretation: if the platform acts as merchant of record and pays sellers out (as the Omise Recipients model does), we would take on regulatory risk as a payment intermediary. Licensing rules differ by country and need legal review.

### 2.4 Best options per country (Interpretation, based on the facts above)

| Country | (1) Unregistered individuals | (2) Platform integration |
|---|---|---|
| SG | Stripe (Individual) [S11]; Airwallex connected account (individual, deferred KYC) [S32]; PayPal | Stripe Connect; Airwallex Connected Accounts; HitPay Platforms (registered merchants) |
| MY | No regional gateway confirmed. Most require SSM (HitPay, Omise, Xendit). Fiuu needs a company bank account. PayPal works but is costly | xenPlatform (sole proprietors with SSM); HitPay Platforms (BNM-licensed, lowest published rates); Stripe Connect (MY availability on Connect not confirmed) |
| TH | Stripe (Individual) [S11]; Omise (conditional) [S30]; Xendit via xenPlatform `INDIVIDUAL` [S9] | Stripe Connect TH (THB 60/account if you price); xenPlatform TH |
| ID | Xendit via xenPlatform `INDIVIDUAL` [S9]; Stripe ID (VA only, preview) [S14]; local gateways in id-ph notes | xenPlatform (strongest coverage: QRIS, VA, e-wallets) |
| PH | Xendit via xenPlatform `INDIVIDUAL` [S9]; PayMongo managed accounts (local); PayPal | xenPlatform PH; PayMongo OaaS; HitPay Platforms (registered) |
| VN | No regional gateway; Xendit sub-accounts exclude individuals [S9]; PayPal international only; local payOS/SePay (vn-th notes) | None confirmed for individuals; xenPlatform VN (registered only); 2C2P/Airwallex sales-led |

---

## 3) Sources

S1. https://open.er-api.com/v6/latest/USD (ExchangeRate-API, 2026-12-16 00:02 UTC)
S2. https://docs.xendit.co/docs/indonesia-business-documents.md (Xendit Docs, updated 2026-12-04)
S3. https://docs.xendit.co/docs/philippines-business-documents.md (Xendit Docs, updated 2026-12-04)
S4. https://docs.xendit.co/docs/malaysia-business-documents.md (Xendit Docs, updated 2026-12-04)
S5. https://docs.xendit.co/docs/thailand-business-documents.md (Xendit Docs, updated 2026-12-04)
S6. https://docs.xendit.co/docs/vietnam-business-documents.md (Xendit Docs, updated 2026-01-05)
S7. https://docs.xendit.co/docs/transaction-fees (Xendit Docs, updated 2026-12-03)
S8. https://www.xendit.co/en-ph/pricing-calculator-ph/ (Xendit, undated; search snippet only, page 403)
S8b. https://docs.xendit.co/docs/sub-accounts (Xendit Docs, updated 2026-10-01)
S9. https://docs.xendit.co/apidocs/create-account-v3.md (Xendit API reference, updated 2026-07-09)
S10. https://hitpayapp.com/hitpay-vs-xendit (HitPay, competitor comparison, rates checked 2026-11-23)
S11. https://docs.stripe.com/_endpoint/get-requirement-selections-for-platform-country?platformCountry=SG (Stripe Docs data endpoint, accessed 2026-12-16)
S12. https://docs.stripe.com/_endpoint/get-requirement-selections-for-platform-country?platformCountry=MY (Stripe, accessed 2026-12-16; MY absent from map)
S13. https://stripe.com/legal/ssa/my and https://community.shopify.com/t/how-to-create-stripe-account-without-registration-number/327159 (Stripe; Shopify Community; search snippets, accessed 2026-12-16)
S14. https://support.stripe.com/questions/supported-payment-methods-currencies-and-businesses-for-stripe-accounts-in-indonesia (Stripe Support, undated, accessed 2026-12-16)
S15. https://stripe.com/global (Stripe, accessed 2026-12-16, via payments-platform-model notes)
S16. https://stripe.com/sg/pricing (Stripe, accessed 2026-12-16)
S17. https://stripe.com/my/pricing (Stripe, accessed 2026-12-16)
S18. https://stripe.com/th/pricing (Stripe, accessed 2026-12-16)
S19. https://docs.hitpayapp.com/platforms/overview (HitPay Docs, undated, accessed 2026-12-16)
S20. https://docs.hitpayapp.com/onboarding/requirements-sg (HitPay Docs, undated)
S21. https://docs.hitpayapp.com/onboarding/requirements-my (HitPay Docs, undated)
S22. https://docs.hitpayapp.com/onboarding/requirements-ph (HitPay Docs, undated)
S23. https://hitpayapp.com/blog/freelancer-payments-southeast-asia-hitpay (HitPay blog, 2026-08-13, updated 2026-11-02)
S24. https://hitpayapp.com/pricing (HitPay SG, accessed 2026-12-16)
S25. https://hitpayapp.com/my/pricing (HitPay MY, accessed 2026-12-16)
S26. https://hitpayapp.com/ph/pricing (HitPay PH, accessed 2026-12-16)
S27. https://www.thairath.co.th/money/tech_innovation/tech_companies/2847848 (Thairath, 2025-03-18)
S28. https://www.omise.co/pricing/thailand (Omise, undated, accessed 2026-12-16)
S29. https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/thailand (Omise Docs, updated 2026-06-25; Thai version same date)
S30. https://docs.omise.co/en/how-do-i-enable-live-account/thailand (Omise Docs, updated 2026-02-26)
S31. https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/malaysia (Omise Docs, updated 2026-06-25)
S32. https://www.airwallex.com/docs/connected-accounts/onboarding/kyc-and-onboarding/native-api/individual-kyc-requirements/sg (Airwallex Docs, undated, accessed 2026-12-16)
S33. https://help.airwallex.com/hc/en-gb/articles/900001757106 (Airwallex Help, undated; mentions 2026-06-12 conversion)
S34. https://www.thestar.com.my/business/business-news/2026/04/01/airwallex-secures-regulatory-approval-to-expand-payment-services-in-malaysia (The Star, 2026-04-01; search snippet) and https://www.businesswire.com/news/home/20251211162600/en/ (Business Wire, 2025-12-11; search snippet)
S34b. https://www.airwallex.com/my/pricing (Airwallex MY, accessed 2026-12-16)
S35. https://www.airwallex.com/sg/pricing (Airwallex SG, accessed 2026-12-16)
S36. https://www.adyen.com/pricing (Adyen, accessed 2026-12-16)
S37. https://www.omise.co/pricing/singapore (Omise, accessed 2026-12-16)
S38. https://www.omise.co/pricing/malaysia (Omise, accessed 2026-12-16)
S39. https://docs.omise.co/recipients-api (Omise Docs, undated, © 2024)
S40. https://history.paypal.com/ph/webapps/mpp/merchant-fees (PayPal PH, last updated 2026-10-28)
S41. https://history.paypal.com/sg/webapps/mpp/merchant-fees (PayPal SG, last updated 2026-10-28)
S42. https://history.paypal.com/my/webapps/mpp/merchant-fees (PayPal MY, last updated 2026-10-28)
S43. https://history.paypal.com/id/webapps/mpp/merchant-fees (PayPal ID, last updated 2026-10-28)
S44. https://history.paypal.com/th/webapps/mpp/merchant-fees (PayPal TH, page says last updated 2021-08-30)
S44b. https://history.paypal.com/vn/webapps/mpp/merchant-fees (PayPal VN, last updated 2026-05-28)
S45. https://docs.xendit.co/reserves (Xendit Docs; search snippet, accessed 2026-12-16)
S46. https://www.trustpilot.com/review/xendit.co (Trustpilot, accessed 2026-12-16; reviews 2025-2026)
S47. https://www.trustpilot.com/review/hitpayapp.com (Trustpilot, accessed 2026-12-16)
S48. https://www.trustpilot.com/review/airwallex.com (Trustpilot, accessed 2026-12-16)
S49. https://2c2p.com/about-us (2C2P, undated, ©2026)
S50. https://www.antom.com/news/gcash-for-business-and-antom-deepen-partnership-to-expand-how-businesses-accept-in-store-and-online-payments-for-local-and-overseas-filipino-msmes (Antom, 2026-07-06)
S51. https://global-agna.alipay.com/docs/ac/merchant_service/merchant_onboard (Antom Docs, page stamp 2026-04-22)
S52. https://www.adyen.com/press-and-media/adyen-announces-platforms-payments-solution-in-singapore-to-simplify-payments-for-local-businesses (Adyen, 2023-11-22)
S53. https://fiuu.com/payment-channels/ (Fiuu, undated, accessed 2026-12-16)
S54. https://hitpayapp.com/fiuu-alternative (HitPay competitor page, checked 2026-11-16; cites Fiuu appendix 2026-08-17 at https://booster.fiuu.com/assets/Appendix_20260817.pdf, image-only, not readable by us)
S55. https://support.easystore.co/en/article/fiuu-payment-gateway-7e14m5/ (EasyStore Help, updated 2026-08-17)
S56. https://cointelegraph.com/news/omisego-denies-acquisition-by-thailands-biggest-private-company (Cointelegraph, 2019-03; the CP Group rumour was denied)

Local-language queries used this pass:
- Thai: "Omise บุคคลธรรมดา สมัคร เอกสาร เปิดบัญชี payment gateway"; "Omise ปัญหา โอนเงินช้า ถูกระงับบัญชี pantip ร้านค้า"
- Bahasa Indonesia: "Xendit keluhan dana ditahan akun ditolak verifikasi pengalaman merchant"
- Malay: "Fiuu payment gateway caj transaksi FPX kad kredit 2026 daftar tanpa SSM"
- Vietnamese and Filipino/Tagalog: none this pass (search budget ran out). Earlier passes are in the vn-th-my-sg and id-ph notes.

---

## 4) Gaps and open questions

1. **Xendit official fee amounts** (ID, PH, TH, MY, VN): pricing pages return 403 to us, and the PH figures conflict. Ask Xendit sales for a rate card, including xenPlatform pricing and whether the USD 50 minimum applies per sub-account.
2. **xenPlatform individual sub-accounts**: confirm the documents for `INDIVIDUAL` in ID, PH and TH, which payment methods each can use, transaction limits, and whether the platform carries KYC liability.
3. **Stripe Malaysia**: are individuals or non-SSM sellers accepted, and is Connect available for MY platforms (MY was missing from the requirements map)?
4. **HitPay**: resolve the conflict between its docs (registered only) and its blog (sole traders). Ask HitPay support for each country.
5. **Omise TH individuals**: the two official pages conflict. Also the 30-business-day review time.
6. **Airwallex**: which countries besides SG support individual connected accounts; platform fee split; direct-account eligibility for sole proprietors in MY.
7. **Fiuu**: official rate card (the appendix PDF is image-only), and individual eligibility straight from Fiuu.
8. **2C2P / Antom**: SMB pricing and any platform product; licence list per country.
9. **Licences**: check Xendit, Stripe, Omise, Fiuu and PayPal against regulator registers (BI, BSP, BNM, BOT, MAS, SBV).
10. **User complaints**: no SEA-specific complaint data for Stripe, PayPal, Omise or Fiuu. Vietnamese and Filipino searches still to do.
11. **Merchant of record and regulatory exposure** for a builder that collects and then pays out (pay-out model): needs legal review in each country.
12. **iPay88 (NTT Data), AsiaPay, DOKU (ID+MY)**: these may have real SMB traction regionally but were not covered this pass.
