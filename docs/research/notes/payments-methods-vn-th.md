# Online payment methods: Vietnam and Thailand

Research notes, 2026-12-16. Status: COMPLETE (first pass). Scope: how online shoppers pay, and how small merchants without marketplaces get paid, in Vietnam (VN) and Thailand (TH).

## 1) Summary

1. **Both countries run on free, real-time bank-to-bank QR.** Under Worldpay/Global Payments Report (GPR) 2026 data for 2025, account-to-account (A2A) transfer is 44% of TH e-commerce value [T6] and 28% of VN e-commerce value [V2]. Wallets are 25% in TH [T6] and 38% in VN [V2]. COD is 15% in TH [T6] and 16% in VN [V1]. Cards together are about 13% in TH [T2] and 16% in VN [V2]. BNPL is about 1-2% in both [T6][V2].
2. **Verified scheme names.** VN: "NAPAS FastFund 247" (Chuyển nhanh NAPAS 247), "NAPAS FastFund 247 with VietQR", the merchant product "VIETQRPay" and the cross-border "VIETQRGlobal". All are operated by NAPAS [V9][V10][V6]. TH: "PromptPay" (operated by National ITMX, NITMX, under BOT) and the "Thai QR Payment" standard (EMVCo-based) [T3][T5]. In Feb 2026 PromptPay became the first "systemically important retail payment system", which brings fees under BOT oversight [T10].
3. **Individuals can receive money in both countries with no business registration.** A VN personal bank account generates a VietQR for free [V9][V7]. In TH, PromptPay links to a national ID or phone number, and transfers up to THB 5,000 are free [T3].
4. **Regulators in both countries are pushing sellers toward merchant (registered) QR.** VN: SBV is steering P2P QR to P2M "VIETQRPay" [V5][V7], and from 2026 household businesses must declare every account that receives sales money to the tax office [V12]. TH: banks must report accounts with 3,000 or more incoming transfers a year, or 400 or more transfers totalling over THB 2M, to the Revenue Department [T16]. Anti-mule rules were tightened in Aug 2025 (**unverified** detail) [T21].
5. **The biggest seller pain in both countries is fake transfer receipts.** Buyers send a screenshot, and slips are forged with apps or AI. Governments and banks tell sellers to check the actual balance before shipping [V16][T14][T15]. Auto-confirmation tools exist: payOS and SePay in VN [V11][V20], SlipOK and EasySlip in TH [T22].
6. **COD is the trust default for unknown stores**, and it is shrinking (TH 15% to 11% by 2030 [T6]; VN 16% to 12% [V2]). TH has regulated COD since 3 Oct 2024: buyers can inspect or refuse goods, and couriers hold COD money 5 days before paying the seller [T8][T9].
7. **Leading wallets.** VN: MoMo leads, with ZaloPay, ShopeePay and Viettel Money. GrabPay by Moca has shut down [V13]. TH: TrueMoney leads; LINE Pay (formerly Rabbit LINE Pay) still operates in 2026, and ShopeePay is also active [T11][T12].
8. **BNPL is not a must-have for SMB checkout in either country.** TH will license BNPL providers from about Jan 2027 [T17, secondary]. In VN, Atome has exited and Fundiin, Kredivo and Home PayLater remain [V14].
9. **Gateway cost versus free QR.** A TH gateway charges 1.65% (+VAT) for PromptPay versus 3.65% for cards [T13]. Bank merchant QR is free for individuals at some banks (**unverified**, snippets only) [T18][T19].
10. **Interpretation (product):** the main checkout feature for both countries is a dynamic national QR (VietQR / PromptPay) carrying the order amount and reference, with automatic payment confirmation into the seller's own account. It should sit next to COD and one leading wallet (MoMo / TrueMoney), with cards via a gateway as optional.

## 2) Detail by question

### Vietnam

#### VN Q1. Online payment methods and shares

E-commerce payment mix as a share of e-commerce transaction value, 2025 (Worldpay / Global Payments Report data).

| Method | 2025 share | 2030 forecast | Source / note |
|---|---|---|---|
| Digital wallets (MoMo, ZaloPay, ShopeePay, Viettel Money...) | 38% | 38% | [V2] Antom market page, attributed to Worldpay (edition not named). Conflict: [V1] cites 38% as the 2030 wallet forecast. Airwallex (Apr 2026, search snippet) gives 36.12% for 2025, base unclear. Treat 2025 as "about 36-38%" |
| Bank transfer / account-to-account (incl. VietQR, NAPAS 247) | 28% | 35% | [V2] |
| Cash on delivery (COD) | 16% | 12% | [V1] fintechnews.sg on GPR 2026 (Apr 2026) and [V2] agree on 16% |
| Credit cards | 12% | 10% | [V2] |
| Debit cards | 4% | 4% | [V2] |
| Other (incl. BNPL, prepaid) | 2% | 2% | [V2]; BNPL not broken out |
| Virtual accounts | not reported separately | | Used by gateways (SePay "VA per order"), but no share published [V20] |
| Over-the-counter / convenience store | not reported | | No source found; **unverified** |
| National QR as a separate line | not reported | | VietQR sits inside "bank transfer" in Worldpay's split (Interpretation) |

Caveat: I could not open the GPR 2026 PDFs (each over the 10 MB fetch limit; tried 2026-12-16). The full VN split comes from a payments vendor page (Antom, undated, images dated Aug 2026) that cites "Worldpay". COD at 16% is corroborated by [V1].

Other datapoints (different bases, not comparable to the table):
- TGM Research, Vietnam E-Commerce Insights 2025 (consumer survey, N about 1,120-1,142, published 23 Jun 2025): COD is still the top preferred method, at 35% of respondents. 49% used BNPL in the past year (17% in 2022), but only 4% have chosen it at checkout [V3]. Interpretation: "used BNPL once" does not mean "pays with BNPL"; BNPL's value share stays tiny.
- VECOM EBI 2026 (enterprise survey, reported 29 May 2026): 91% of businesses accept internet-banking transfer, and 85% still accept cash [V4].
- SBV via VnEconomy (first nine months of 2025, year on year): QR transactions rose 61.63% by volume and 150.67% by value; cashless transactions rose 43.32% by volume [V5].
- NAPAS (20 Jan 2026), 2025 figures: system volume +24%, value +8%; NAPAS 247 instant transfers +27% by volume; online payments +25% by volume; ATM withdrawals -29% by volume [V6].
- VnEconomy (24 Nov 2025): NAPAS processes about 15 million VietQR transfers a day, nearly half of its roughly 35 million daily transactions. Most QR growth came from personal VietQR transfers [V7].

Interpretation: a Vietnamese checkout needs three things. First, VietQR bank transfer, the fastest-growing rail. Second, COD, still about one in six online dong. Third, at least MoMo among wallets. Cards are a minority (16% combined).

#### VN Q2. National schemes: VietQR and NAPAS 247 (official names verified on napas.com.vn)

| Item | NAPAS 247 (official EN name: "NAPAS FastFund 247"; VN: "Chuyển nhanh NAPAS 247") | VietQR (P2P transfer QR: "NAPAS FastFund 247 with VietQR") | VIETQRPay (merchant QR payment) | VIETQRGlobal |
|---|---|---|---|---|
| What it is | Real-time 24/7 interbank transfer by account, card, phone number, e-wallet or mobile-money account [V9] | Scan a QR to push a NAPAS 247 transfer to an account at any member bank. Follows the EMVCo QR and SBV basic QR standards; per-transaction limit under VND 500 million [V9] | Merchant QR payment: each transaction is tied to order info and amount, and supports reconciliation, refunds, cancellations and disputes [V10][V7] | Cross-border QR acceptance for foreign visitors [V6][V10] |
| Operator | NAPAS (National Payment Corporation of Vietnam), under SBV oversight [V9] | NAPAS + over 50 member banks [V9] | NAPAS, via banks and partners (e.g., KiotViet partnership signed 5 Aug 2026; KiotViet has 300,000+ merchants) [V10] | NAPAS [V6] |
| Fee to small merchant | Many banks charge nothing for transfers; personal transfers are described as fully free [V7] | Free to receive into a personal account [V7][V5] | Not free: providers charge a value-based fee. No published MDR found. Some banks offer it free, which industry calls distortive [V5][V7]. Exact MDR: **unverified** | n/a for e-commerce |
| Can a person without a registered business receive? | Yes, any bank account holder | Yes: any personal bank account can generate a VietQR [V9]. Third-party tools (payOS, SePay) let individuals auto-confirm VietQR payments into their own account with only a national ID [V11][V20] | Designed for merchants: Circular 15/2024/TT-NHNN requires contracts among the issuing bank, payment bank and merchant [V7]. For individuals, likely no (Interpretation) | n/a |
| 2024-2026 changes | 2025: NAPAS 247 volume +27% [V6] | 2025: the dominant growth driver [V7]. Claim of about 90 million mobile-banking accounts scanning VietQR by Oct 2025 is a search snippet only (**unverified**) | Launched early 2025 [V7]. SBV is steering the market from P2P to P2M (merchant) QR. A Nov 2025 SBV-backed conference called the shift inevitable and asked for a roadmap that avoids disrupting merchants [V5][V7]. Experts call for rules to stop merchants using personal accounts to avoid QRPay [V7] | Connected with Thailand, Laos and Cambodia; China link completed 2025; Singapore and South Korea planned for 2026 [V6] |

Related tax change (fact; verify with counsel): from 2026, household and individual businesses must declare to the tax authority every bank account and e-wallet they use to receive sales money (Circular 18/2026/TT-BTC, form 01/BK-STK). The deadline for active households with revenue up to VND 500 million a year was 20 Apr 2026. Personal accounts are allowed only if they are in the name of the household business or its owner [V12].

Interpretation: today a Vietnamese micro-seller can take VietQR into a personal account for free, and that is the norm. Policy (the SBV P2M push and tax declaration of receiving accounts) is moving toward merchant QR with order data and a fee. A store builder should support both: free personal VietQR with automatic confirmation now, and VIETQRPay or gateway QR once the seller registers.

#### VN Q3. E-wallets and BNPL (status checked)

| Provider | Type | Status (as of latest source) | Source |
|---|---|---|---|
| MoMo | E-wallet (+ "Ví Trả Sau" postpaid via credit institutions such as TPBank) | Operating; described as the largest and most popular wallet [V13]. A GPR 2025 survey figure (cited by 55% online) is a search snippet only: **unverified** | [V13], [V15] |
| ZaloPay (VNG) | E-wallet; Lotte Finance BNPL integrated in the app | Operating; lost over VND 1 trillion in 2023 [V13] | [V13], [V14] |
| ShopeePay | E-wallet | Operating (named among leaders in [V1]); share **unverified** | [V1] |
| Viettel Money, VNPT Money | Telco wallet / mobile money | Operating; share **unverified**. payOS cites 4M mobile-money accounts reachable via VietQR [V11] | [V11] |
| VNPAY (VNPAY-QR, gateway) | QR acquirer / gateway | Operating; MDR via banks not public | none |
| Moca (GrabPay by Moca) | E-wallet | **Shut down** by Grab (reported Nov 2024; exact date not in source) | [V13] |
| Licensed wallets | n/a | 49 licensed digital-wallet operators as of 2025 | [V1] |
| Fundiin | BNPL | Operating; partnered with CIMB Vietnam (Feb 2025) and CIC | [V14] |
| Kredivo | BNPL | Operating | [V14] |
| Home PayLater (Home Credit) | BNPL | Operating | [V14] |
| SPayLater (Shopee, with TPBank, VPBank) | BNPL, marketplace-only | Operating | [V14] |
| MWG PayLater (Cake/VPBank + Thế Giới Di Động) | BNPL, retailer | Launched 30 Jun 2025 | [V14] |
| Atome | BNPL | **Exited Vietnam** (suspended from May 2023, per VNBA citing Tech in Asia; search snippet, not opened) | search only |
| Market | n/a | 15 active BNPL platforms by 2024 (FiinGroup) | [V14] |

Interpretation: wallets are losing ground to bank apps that scan VietQR ([V13] expert view; VietQR growth [V7]). For a small store, VietQR covers most "transfer" buyers, and MoMo is the one wallet worth a dedicated button. BNPL is not a must-have for SMB checkout.

#### VN Q4. How small independent sellers get paid outside marketplaces

Facts:
- The default is a bank transfer to the seller's account, often a personal one, frequently by VietQR. Shops often have customers pay into employees' personal accounts. This erases the commercial trail and complicates complaints, reconciliation and tax [V5].
- Buyers who pay by personal QR transfer bear all the risk if something goes wrong; there is no intermediary for refunds [V5][V7].
- COD remains a large share: 16% of e-commerce value [V1]. TGM finds COD the most preferred method (35%) [V3]. A Ministry of Industry and Trade note that COD invites fake orders and refusals is a search snippet; the page was not opened (**unverified**).
- Fake transfer receipts ("bill chuyển khoản giả"): social-media groups sell forged bank receipts for tens to hundreds of thousands of dong. The scam runs "buyer sends screenshot, seller ships"; the advice is to check the actual balance before shipping [V16][V17]. December 2026 warnings also mention fake payment QR codes and forged transfer documents (cafef, search snippet, **unverified**).
- Tools that solve this already exist:
  - payOS (Casso) confirms VietQR payments straight into the user's own bank account. Individuals can register with just a national ID (CCCD), no business licence. Free tier: 1,000 transactions a year; BIDV promo is free until 31 Dec 2026 [V11].
  - SePay's WooCommerce plugin auto-confirms transfers in about 5-10 seconds. It supports 30+ banks and personal or business accounts, offers a virtual account per order, and has 2,000+ active installs [V20].
- How common: no national share of "transfer + screenshot" orders was found. Proxies: 91% of businesses accept bank transfer [V4], and personal VietQR drives most QR growth [V7]. Exact prevalence among micro-sellers: **unverified**.

Interpretation: the real pain is not "can I receive money" (free and universal). It is "did the money really arrive, and for which order". Auto-matching dynamic VietQR (amount + order code in the transfer memo, confirmed by a bank webhook) is the single highest-value checkout feature for VN.

#### VN Q5. Shopper trust

- 58% of consumers worry about the reputation of the website, app or seller (EBI 2026) [V18].
- Top purchase factors: product quality, reputation of the website or app, and product variety [V4].
- TGM: COD reassures first-time buyers [V3].
- Personal QR transfer gives buyers no dispute channel [V5]; merchant VIETQRPay adds complaint handling [V7].

Interpretation: for an unknown small store in VN, COD is the trust default. Other trust signals: a named payee (VietQR shows the account holder's name before the buyer confirms), visible reviews, a Zalo contact and a .vn domain. Offering COD alongside QR likely lifts first-order conversion. Offering QR with auto-confirmation and an order code reduces the seller's fake-receipt risk.

#### VN Q6. Cross-border notes

- VIETQRGlobal links with Thailand, Laos and Cambodia; the China link was completed in 2025; Singapore and South Korea are planned for 2026 [V6]. Chinese consumers cannot pay a Vietnamese merchant's personal account directly [V5].
- Interpretation: this matters for in-store tourist spending, not for a domestic online store. Low priority for v1.

### Thailand

#### TH Q1. Online payment methods and shares

E-commerce payment mix as a share of e-commerce transaction value, 2025 (Global Payments Report 2026, 11th edition; Worldpay is now part of Global Payments).

| Method | 2025 share | 2030 forecast | Source / note |
|---|---|---|---|
| Bank transfer / A2A (incl. PromptPay, Thai QR, mobile banking) | 44% | 49% | [T6] The Nation on GPR 2026 (10 Nov 2026); [T1] and [T2] agree |
| Digital wallets (TrueMoney, ShopeePay, LINE Pay...) | 25% | 27% | [T6][T2] |
| Cash on delivery (COD) | 15% | 11% | [T6][T2]; [T1] says Thailand's COD share is among the highest globally |
| Credit cards | 10% | 9% | [T6][T2] |
| Debit cards | 3% | 2% | [T2] |
| BNPL | about 1% | n/a | [T6] |
| Other | about 2% incl. BNPL | 2% | [T2] |
| National QR as a separate line | not reported | | Thai QR / PromptPay sits inside A2A (Interpretation) |
| Over-the-counter / convenience store (e.g., 7-Eleven counter) | not reported | | **unverified** |
| Virtual accounts | not reported | | Not a common Thai concept; banks use "bill payment" references instead (Interpretation, **unverified**) |

Context: Thai online shopping was worth USD 35 billion in 2025 and is forecast at USD 60 billion by 2030. A2A is 43% of in-store value; cash fell to 30% of in-store value in 2025, from 68% in 2019 [T6].

Consumer survey (different base, older): YouGov, July 2023, n=2,028 Thai adults (published 29 Sep 2023) [T7]. Methods used by online shoppers: e-wallets 50%, COD 49%, mobile banking about 39%, PromptPay 33%, cards under 20%. COD is higher outside Bangkok (South 57%, North 55%, Bangkok region 47%). Label: 2023 data.

Interpretation: Thailand is the most "bank QR first" market of the two. A Thai checkout without PromptPay QR is not viable. COD still matters for provincial buyers.

#### TH Q2. National schemes: PromptPay and Thai QR Payment (verified on bot.or.th)

| Item | PromptPay (พร้อมเพย์) | Thai QR Payment standard |
|---|---|---|
| What it is | Payment infrastructure, launched 2016, for sending and receiving money by citizen ID, mobile number or bank account via digital channels [T3][T4]. Business variants: "PromptPay for Corporate", "PayAlert" (request to pay), "MyPromptQR" (customer-presented QR, ISO 20022, aimed at larger businesses) [T3]. "PromptBiz" connects invoices, payments and receipts for businesses [T4] | BOT-led single QR standard so any banking app can pay any merchant; small vendors receive straight into their deposit accounts [T4]. Based on EMVCo QR specs (BOT QR policy document, search snippet). Bank merchant QR uses "Tag 30" (bill-payment QR with merchant reference) per Bangkok Bank API docs (search snippet, **unverified**) |
| Operator | National ITMX (NITMX) [T5], under BOT supervision. Since 21 Feb 2026 PromptPay has been the first designated "systemically important retail payment system" (SIRPS), with stricter governance, 2-hour recovery targets, and fee structures that must follow BOT rules and be approved by the Payment Strategy Forum [T10] | Standard set by BOT with banks; each bank issues merchant QR |
| Fee to small merchant | Official fee table: free up to THB 5,000 per transaction; under THB 2 for 5,000-30,000; under THB 5 for 30,000-100,000; under THB 10 above that. Most banks have waived digital transfer fees since 2018 [T3] | Bank merchant QR (search snippets, pages not opened, **unverified**): Bangkok Bank lists 0.35% or THB 5 per transaction for juristic merchants, and free for individual merchants "until further notice" [T18]. SCB QR API: Thai QR fee waived to 31 Dec 2026, then per BOT notice [T19]. KBank K SHOP: 0% Thai QR with a waiver note to 31 Dec 2024, otherwise 0.35% or THB 5 [T20]. Via a gateway: Omise charges 1.65% + 7% VAT per PromptPay transaction [T13] |
| Can a person without a registered business receive? | Yes: individuals link their ID card or phone number to a bank account [T3]. 82.50 million individual vs 0.41 million business registrations (May 2026) [T5] | Yes for bank "individual merchant" QR products (e.g., Bangkok Bank individual merchants [T18], **unverified**). Gateway eligibility for individuals is not stated on the Omise pricing page [T13] |
| Scale and 2024-2026 changes | 77 million registrations and about 61 million transfers a day (BOT article, May 2024) [T4]. 82.91 million registrations; 2.38 billion transactions in May 2026 (+15% YoY); THB 4.45 trillion in value; peak 68.51 million on 1 May 2026 [T5]. SIRPS designation, Feb 2026 [T10] | Cross-border QR links with 8 countries as of May 2024 [T4]; inbound cross-border QR THB 1.51 billion in May 2026 (+382% YoY), mostly from China [T5] |

Related tax rule (fact, verify with counsel): under the "e-Payment" law, banks must report a person whose incoming deposits or transfers at one bank reach 3,000 or more a year, or 400 or more with a total above THB 2 million. Counts are combined across a person's accounts at the same bank, per calendar year [T16]. Being reported does not by itself mean extra tax [T16].

Related anti-fraud rules (**unverified**, search snippets only): BOT technology-crime standards took effect 8 Aug 2025. Daily transfer limits (THB 50,000 reported for some customer groups) and joint liability of banks and platforms under a 2025 emergency decree are reported [T21]. Possible impact on sellers whose personal accounts show unusual inflows: not verified.

Interpretation: as in VN, personal PromptPay is free and universal. The policy direction is mild (tax reporting thresholds, anti-mule controls), not a forced P2M migration like VN. A builder can safely support personal PromptPay QR for micro-sellers and a bank or gateway merchant QR for registered shops.

#### TH Q3. E-wallets and BNPL (status checked)

| Provider | Type | Status | Source |
|---|---|---|---|
| TrueMoney Wallet (Ascend Money) | E-wallet; "Pay Next" credit | Operating; most widely used wallet. 53% market share and 17M+ active users (fintechnews citing a vendor; treat as **secondary**) | [T11] |
| LINE Pay (Thailand), formerly Rabbit LINE Pay | E-wallet | Operating in 2026: issued a notice of a THB 50 inactive-account fee charged 6 Aug 2026 [T12]. Japan LINE Pay closed (Apr 2025), Thailand not affected (search snippets). Estimated 25% share is uncited in [T11]: **unverified** | [T12], [T11] |
| ShopeePay | E-wallet | Operating; closed to foreign users from 2025 [T11] | [T11] |
| K PLUS and other bank apps | Bank app (not a wallet) | Operating; 17M active users (secondary) [T11]. Pays via Thai QR | [T11] |
| GrabPay | E-wallet | Operating | [T11] |
| Atome | BNPL | Operating; gateway fee 6% [T13] | [T13] |
| SPayLater (Shopee), Lazada PayLater, K PAY LATER (KBank), PayLater by Grab, TikTok Pay Later, TrueMoney Pay Next | BNPL | Named as active in Stripe and Thai news (search snippets; **unverified** individually) | search only |
| Kredivo (TH) | BNPL | Status **unverified** | none |
| Regulation | n/a | BOT plans a BNPL licence; target effective date about 1-13 Jan 2027. Proposed cap 15% or 20% (sources disagree); existing providers get a transition window (law-firm alerts, not opened; **unverified details**) | [T17] |

Interpretation: TrueMoney is the one wallet worth a dedicated button in TH. ShopeePay and LINE Pay are optional via a gateway. BNPL is about 1% of online spend [T6], so skip it for v1.

#### TH Q4. How small independent sellers get paid outside marketplaces

Facts:
- Common flow: the buyer scans the seller's PromptPay QR (personal or shop) or transfers to the seller's account, then sends the slip ("สลิป") over chat. Sellers receive alerts by LINE Connect or SMS and check the balance [T14].
- Fake slips: DES warned in 2022 that programs for generating fake slips are sold, and that real slips can be edited with phone apps [T15]. Krungsri (undated, 2024 or later) says AI tools now produce convincing slips in minutes. Its advice: scan the slip's QR in a bank app, check that payee, amount and time match, and rely on bank alerts rather than the image. High-volume shops should use a system connected to a payment gateway or a slip-verification API [T14]. SCB warns of an overpayment-refund scam that uses fake slips (search snippet; page returned 403).
- Slip-verification services exist: SlipOK (sold via AIS online-seller package: THB 350 for 500 slips a month, per search snippet; **unverified**) and EasySlip (API with duplicate-check and amount-match) [T22].
- COD: since 3 Oct 2024 COD couriers must hold collected money 5 days before paying the seller. Buyers can open and inspect the parcel, refuse non-matching goods, or claim a refund within 5 days; couriers must refund within 15 days if the claim is verified [T8][T9]. One online seller quoted by Thai PBS reports about 10% of her COD orders returned, mostly due to change of mind (anecdote) [T9].
- ETDA 1212 complaints center: 35,358 online complaints in 2024; 42.56% about online purchases (goods not as described or not received) (Thansettakij, search snippet, **unverified**).
- How common transfer + slip is: no seller-level survey found. YouGov 2023: 39% of online shoppers use mobile banking and 33% PromptPay [T7]. Prevalence among independent sellers: **unverified**.

Interpretation: the same gap as VN. Money arrives free into a personal account, but the seller cannot trust the screenshot and must reconcile by hand. COD now carries a 5-day cash delay and refund exposure, which makes prepaid QR more attractive to sellers if buyers trust the store. A builder that generates a dynamic PromptPay QR per order and auto-confirms payment has clear value. The route can be bank QR API, gateway (1.65%) or slip-verification API.

#### TH Q5. Shopper trust

- COD is the preferred method for many provincial shoppers (YouGov 2023: South 57%, North 55%) [T7]. Regulated COD gives buyers an inspection and refund right [T8][T9].
- Not-as-described and non-delivery are the top online complaint type (ETDA 1212, 2024; snippet, **unverified**).
- No 2024-2026 survey found on which method makes Thai shoppers trust an unknown store: **unverified**.

Interpretation: for an unknown Thai store, COD (now with legal inspection rights) is the trust anchor. A PromptPay QR that shows a business or shop name, rather than a personal name, plus LINE OA contact and reviews, likely helps prepaid conversion. Cards via a known gateway add buyer protection (chargebacks) but are only about 13% of value [T2].

#### TH Q6. Cross-border notes

- Thai QR is linked with 8 countries (Japan, Cambodia, Vietnam, Malaysia, Indonesia, Singapore, Hong Kong, Laos) as of May 2024, plus the PromptPay-PayNow transfer link with Singapore [T4]. Inbound cross-border QR reached THB 1.51 billion in May 2026, about 60% of it from China [T5].
- Interpretation: these links mainly serve in-store tourist spending. They are relevant to a seller only for tourist-facing businesses. Low priority for a domestic online store builder.

## 3) Sources

Vietnam
- V1. Fintech News Singapore, "Southeast Asia Payment Methods in 2026: Everything You Need to Know" (on Global Payments Report 2026), 3 Apr 2026 (updated 15 Apr 2026). https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/
- V2. Antom (Ant International), "Payment methods in Vietnam" market guide, undated (image paths dated 2026/08/10), accessed 2026-12-16. https://www.antom.com/us/guides/markets/vietnam
- V3. TGM Research, "Vietnam e-commerce payment shift 2025", 23 Jun 2025 (updated 28 Oct 2026). https://tgmresearch.com/vietnam-ecommerce-payment-shift-2025.html
- V4. Đại biểu Nhân dân, "90% người tiêu dùng Việt mua sắm trực tuyến" (VECOM EBI 2026), 29 May 2026. https://daibieunhandan.vn/90-nguoi-tieu-dung-viet-mua-sam-truc-tuyen-10418563.html
- V5. VnEconomy (EN), "Shift towards merchant-based QR payments", 19 Dec 2025. https://en.vneconomy.vn/shift-towards-merchant-based-qr-payments.htm
- V6. NAPAS, "NAPAS successfully holds the 2026 task deployment conference", 20 Jan 2026. https://en.napas.com.vn/napas-successfully-holds-the-2026-task-deployment-conference-18426031710042133.htm
- V7. VnEconomy, "Từ chuyển khoản cá nhân đến thanh toán thương mại chuẩn quốc gia", Tạp chí Kinh tế Việt Nam issue 47-2025, 24 Nov 2025. https://vneconomy.vn/tu-chuyen-khoan-ca-nhan-den-thanh-toan-thuong-mai-chuan-quoc-gia.htm
- V8. Antom Knowledge, "Most popular payment methods in Vietnam", undated, accessed 2026-12-16 (not used for numbers). https://knowledge.antom.com/most-popular-payment-methods-in-vietnam
- V9. NAPAS, "NAPAS FastFund 247 with VietQR code service", undated (footer 2022), accessed 2026-12-16. https://en.napas.com.vn/napas-fastfund-247-with-vietqr-code-service
- V10. NAPAS, "NAPAS and KiotViet partner to expand the VietQR payment ecosystem", 5 Aug 2026. https://en.napas.com.vn/napas-and-kiotviet-partner-to-expand-the-vietqr-payment-ecosystem-184260820095404275.htm
- V11. payOS (Công ty TNHH Casso) homepage, undated (latest news 10 Dec 2026), accessed 2026-12-16. https://payos.vn/
- V12. VietNamNet, "Cơ quan thuế lưu ý thời hạn hộ kinh doanh phải thông báo số tài khoản nhận tiền", 10 Mar 2026. https://vietnamnet.vn/co-quan-thue-luu-y-thoi-han-ho-kinh-doanh-phai-thong-bao-so-tai-khoan-nhan-tien-2496157.html
- V13. The Investor, "E-wallets get thin as banking apps prosper in Vietnam", 22 Nov 2024. https://theinvestor.vn/e-wallets-get-thin-as-banking-apps-prosper-in-vietnam-d13450.html
- V14. Vietnam Investment Review, "Vietnam's BNPL market set for changes amid intensifying competition", 3 Jul 2025. https://vir.com.vn/vietnams-bnpl-market-set-for-changes-amid-intensifying-competition-131836.html
- V15. Worldpay, Global Payments Report 2025 PDF (not opened; too large). https://offers.worldpayglobal.com/rs/850-JOA-856/images/GPR25.pdf
- V16. LuatVietnam, "Nở rộ chiêu lừa làm giả bill chuyển khoản", 11 Apr 2023. https://luatvietnam.vn/linh-vuc-khac/lam-gia-bill-chuyen-khoan-883-93678-article.html
- V17. 24hStore, "Dính bẫy làm giả biên lai chuyển tiền, hàng loạt nạn nhân mất trắng", Jan 2026 (per search snippet; not opened). https://24hstore.vn/cong-nghe/dinh-bay-lam-gia-bien-lai-chuyen-tien-hang-loat-nan-nhan-mat-trang-n6807
- V18. VietnamPlus, "Tên miền quốc gia .vn góp phần xây dựng niềm tin số thời thương mại điện tử" (EBI 2026), 10 Aug 2026 (cited from earlier project note country-vn.md). https://www.vietnamplus.vn/ten-mien-quoc-gia-vn-gop-phan-xay-dung-niem-tin-so-thoi-thuong-mai-dien-tu-post1129197.vnp
- V19. Airwallex, "Các phương thức thanh toán phổ biến tại Việt Nam 2026", Apr 2026 (search snippet only; wallets 36.12% of 2025 payments). https://www.airwallex.com/vn/blog/cac-phuong-thuc-thanh-toan-pho-bien-tai-viet-nam-2026
- V20. WordPress.org, "SePay Gateway" plugin page, updated Nov 2026 (changelog 23 Oct 2026), accessed 2026-12-16. https://wordpress.org/plugins/sepay-gateway/

Thailand
- T1. Fintech News Singapore, "Southeast Asia Payment Methods in 2026" (on GPR 2026), 3 Apr 2026 (updated 15 Apr 2026). https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/
- T2. Antom (Ant International), "Payment methods in Thailand" market guide, undated (image paths dated 2026/08/10), accessed 2026-12-16. https://www.antom.com/us/guides/markets/thailand
- T3. Bank of Thailand, "PromptPay" page (EN), undated (footer 2023), accessed 2026-12-16. https://www.bot.or.th/en/financial-innovation/digital-finance/digital-payment/promptpay.html
- T4. Bank of Thailand (article by Pornpen Sodsrichai), "รวม Prompt.. Digital Payment ที่ต้องมี", 14 May 2024. https://www.bot.or.th/th/research-and-publications/articles-and-publications/articles/article-2024may14.html
- T5. The Nation, "Thailand's PromptPay boom powers a borderless digital baht" (NITMX data for May 2026), 25 Jun 2026. https://nationthailand.com/business/tech/40067858
- T6. The Nation, "Thailand Ranks Third Worldwide for In-Store Payment Apps as PromptPay Drives Boom" (on GPR 2026), 10 Nov 2026. https://www.nationthailand.com/business/banking-finance/40073328
- T7. YouGov, "Online shopping in Thailand: which payment methods are most popular", 29 Sep 2023 (fieldwork Jul 2023, n=2,028). https://yougov.com/articles/47446-online-shopping-in-thailand-which-payment-methods-are-most-popular
- T8. Tilleke & Gibbins, "Thailand regulates cash-on-delivery logistics services", 9 Jul 2024. https://www.tilleke.com/insights/thailand-regulates-cash-on-delivery-logistics-services/4/
- T9. Thai PBS, "ปฏิเสธรับของ! มาตรการส่งดี ช่วยนักชอปออนไลน์ไม่จำใจจ่ายเงิน", 6 Oct 2024. https://www.thaipbs.or.th/news/content/344996
- T10. Tilleke & Gibbins, "Thailand introduces systemically important payment system framework, starting with PromptPay", 27 Feb 2026. https://www.tilleke.com/insights/thailand-introduces-systemically-important-payment-system-framework-starting-with-promptpay/27/
- T11. Fintech News Singapore, "Top e-wallets in Thailand 2025", 7 Jan 2026. https://fintechnews.sg/112757/e-wallets/top-e-wallets-in-thailand-2025/
- T12. LINE Today (LINE Pay Thailand notice), 50-baht inactive-account fee for 2026, 5 Jul 2026. https://today.line.me/th/v3/article/PGepz8r
- T13. Omise, "Pricing: Thailand", undated (copyright 2013-2026), accessed 2026-12-16. https://www.omise.co/pricing/thailand
- T14. Krungsri (Bank of Ayudhya), "สลิปปลอมเนียนขึ้นทุกวัน...", undated, accessed 2026-12-16. https://www.krungsri.com/th/plearn-plearn/lifestyle/living/how-to-check-fake-slip
- T15. InfoQuest, "ดีอีเอสเตือนแม่ค้าออนไลน์ระวังสลิปปลอม แนะเช็คยอดโอนก่อนส่งสินค้า", 31 Jul 2022. https://www.infoquest.co.th/?p=221031
- T16. Finnomena, "ภาษี e-Payment เงินโอนเข้าบัญชีกี่ครั้ง สรรพากรถึงจะตรวจสอบ?", 15 Jul 2025. https://www.finnomena.com/finspace/e-payment-tax
- T17. Baker McKenzie, "Thailand: BOT updates BNPL and car/motorcycle leasing rules", Dec 2026 (fetch blocked by HTTP 429; search snippet only). https://www.bakermckenzie.com/en/insight/publications/2026/12/thailand-bot-updates-bnpl-and-car-motorcycle-leasing-rules . Also Chambers / Tilleke BNPL alerts (search snippets only).
- T18. Bangkok Bank, "Payments on EDC / QR PromptPay merchant fees", undated (fetch timed out; search snippet only). https://www.bangkokbank.com/th/fragments/accordions/business-banking/manage-my-business/merchant-services/payments-on-edc
- T19. SCB, "Payment gateway / QR API" merchant page, undated (HTTP 403; search snippet only). https://www.scb.co.th/th/personal-banking/payment/for-merchant/payment-gateway.html
- T20. Kasikornbank, "วิธีการสมัคร K SHOP", undated (fetch returned empty; search snippet only). https://www.kasikornbank.com/th/business/sme/digital-banking/kshop/applying/Pages/index.aspx
- T21. Thairath / DroidSans / InfoQuest on BOT anti-scam standards effective 8 Aug 2025 (search snippets only; BOT news 19 Aug 2025 not opened). https://www.bot.or.th/th/news-and-media/news/news-20250819.html
- T22. AIS, "SlipOK" online-seller package page, undated, accessed 2026-12-16 (pricing not visible in fetched text; price from search snippet). https://www.ais.th/consumers/package/postpaid/rsme/slip-ok ; EasySlip API docs https://document.easyslip.com/th/v1/verify/bank/payload

## 4) Gaps and open questions

1. **GPR 2026 primary PDF not opened** (over 10 MB). VN shares rely on Antom + fintechnews. The VN wallet 2025 figure (38% vs 36%, and whether 38% is the 2030 forecast) is unresolved. TH shares are corroborated by The Nation's reporting of GPR 2026 [T6].
2. **Merchant MDR for VIETQRPay (VN) and bank Thai QR (TH)** is not confirmed on an official page; TH bank pages blocked fetching. Need a direct check of Bangkok Bank, SCB and KBank fee pages and NAPAS/VNPAY merchant tariffs.
3. **Whether individuals (no business registration) can use bank QR APIs with webhooks** in TH (SCB QR API, KBank) and gateways (Omise individual accounts) is **unverified**.
4. **Prevalence of "transfer + screenshot" among independent sellers**: no survey in either country. A seller survey or interviews in the beachhead are needed.
5. **Over-the-counter / convenience-store payment** (TH 7-Eleven Counter Service; VN) shares: none found.
6. **TH consumer survey 2024-2026** on payment methods and trust (ETDA IUB) not found; the YouGov 2023 data is dated.
7. **TH BNPL regulation**: final text and dates (expected late Dec 2026, effective Jan 2027) to be confirmed on bot.or.th.
8. **TH anti-mule measures (Aug 2025)**: impact on sellers receiving many small transfers into personal accounts is **unverified**.
9. **VN MOIT data on COD refusals / fake orders** and VN 2026 fake-QR warnings: snippets only.
10. The SCB fee waiver reportedly ends 31 Dec 2026 [T19]; check in Jan 2027 whether Thai QR merchant fees change under the new SIRPS fee oversight [T10].

## Local-language queries used

Vietnamese:
- "báo cáo thanh toán toàn cầu Worldpay 2026 Việt Nam ví điện tử chuyển khoản COD thương mại điện tử tỷ trọng"
- "EBI 2026 VECOM phương thức thanh toán người tiêu dùng COD tiền mặt chuyển khoản ví điện tử tỷ lệ"
- "Sách trắng thương mại điện tử Việt Nam 2025 phương thức thanh toán tiền mặt khi nhận hàng tỷ lệ người mua"
- "VECOM EBI 2026 thanh toán chuyển khoản 91% tiền mặt 85% ví điện tử thẻ doanh nghiệp"
- "napas.com.vn VietQR dịch vụ chuyển nhanh NAPAS 247 giới thiệu"
- "hộ kinh doanh tài khoản cá nhân nhận tiền bán hàng thông báo cơ quan thuế 2026 quy định mới"
- "lừa đảo bill chuyển khoản giả shop online người bán mất hàng 2025 2026"
- "BNPL Việt Nam 2025 2026 Fundiin Kredivo Atome rút khỏi thị trường mua trước trả sau"
- "SePay bảng giá xác nhận chuyển khoản tự động cá nhân webhook ngân hàng"
- "phí MDR thanh toán QR merchant VNPAY-QR VietQRPay phí cho người bán nhỏ lẻ 2025"
- "VIETQRPay NAPAS là gì thanh toán QR merchant khác chuyển khoản VietQR 2025"
- "Global Payments Report 2026 Việt Nam ví điện tử 38% chuyển khoản thương mại điện tử Worldpay"
- "\"Global Payments\" báo cáo 2026 Việt Nam thanh toán trực tuyến ví điện tử chiếm tỷ trọng COD 16%"

Thai:
- "site:bot.or.th PromptPay พร้อมเพย์ Thai QR Payment"
- "แม่มณี K SHOP ค่าธรรมเนียม รับเงิน QR ร้านค้า ฟรี บัญชีบุคคล 2025"
- "สลิปปลอม ร้านค้าออนไลน์ โอนเงิน ตรวจสอบสลิป 2025 2026"
- "กฎหมาย e-Payment ธนาคารรายงานสรรพากร ฝากเงิน 3,000 ครั้ง 400 ครั้ง 2 ล้านบาท แม่ค้าออนไลน์ บัญชีส่วนตัว"
- "ค่าธรรมเนียม MDR Thai QR Payment ร้านค้า SME 0% ธนาคาร 2568"
- "ประกาศ สคบ. ขนส่ง เก็บเงินปลายทาง COD พักเงิน 5 วัน มีผลบังคับใช้"
- "ตรวจสอบสลิป API ร้านค้าออนไลน์ SlipOK EasySlip ราคา ยืนยันการโอนอัตโนมัติ"
- "ธปท. มาตรการ บัญชีม้า จำกัดวงเงินโอน สแกนใบหน้า 50,000 บาท 2568 ร้านค้าออนไลน์ บัญชีบุคคล"
- "LINE Pay Thailand 2026 ยุติบริการ หรือ ทรูมันนี่ วอลเล็ท ผู้ใช้ 2026"
- "มาตรฐาน Thai QR Code Payment สมาคมธนาคารไทย Tag 30 Tag 29 พร้อมเพย์ ร้านค้า"
- "ETDA ผลสำรวจพฤติกรรมผู้ใช้อินเทอร์เน็ต 2567 2568 ช่องทางชำระเงิน ซื้อสินค้าออนไลน์ โอนเงิน เก็บเงินปลายทาง ร้อยละ"
