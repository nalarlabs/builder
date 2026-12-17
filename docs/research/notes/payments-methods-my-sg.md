# Online payment methods: Malaysia and Singapore

Status: COMPLETE (last saved 2026-12-16; resumed after an interruption, Q3-Q6 added).
Scope: how online shoppers pay in MY and SG, national schemes, e-wallets and BNPL, how small independent sellers get paid, shopper trust, cross-border.
Related notes: `payments-gateways-vn-th-my-sg.md`, `payments-gateways-regional.md`, `payments-platform-model.md`.

## 1) Summary

- **MY: bank transfer/A2A leads online.** Worldpay GPR 2026 (2025 data): A2A 35% of e-com value, wallets 26%, credit cards 16%, debit 9%, cash/COD 8% [1][2]. 2C2P/IDC estimates DuitNow+FPX at 35% and COD at 6% (2024) [3]. Both sources are payment-industry estimates, not central-bank figures.
- **SG: cards plus wallets, with PayNow a smaller but growing share.** Worldpay 2026: cards 44%, wallets 40%, A2A ~11%, BNPL 3% [14][2b]. 2C2P/IDC: cards 73%, wallets 11%, PayNow 9% [15]. The gap comes from how Apple Pay and Google Pay are classified (Interpretation). COD is marginal.
- **MY scheme names (verified):** DuitNow (Transfer), DuitNow QR, FPX, which is being succeeded by DuitNow Online Banking/Wallets, marketed as **DuitNow Pay** (soft launch Nov 2026, full rollout targeted 2027) [11][12], and JomPAY. All are run by **PayNet**.
- **MY fee shock in 2027:** TNG eWallet and RHB end DuitNow QR MDR waivers from 1 Jan 2027 (0.25-0.6%). Merchants with QR receipts of RM4,000/month or less keep zero cost or get a full rebate [8][9].
- **SG scheme names (verified):** PayNow and PayNow Corporate (over FAST), SGQR, and **SGQR+** (limited rollout 2027) [17][23]. NETS products are NETS QR, eNETS and NETS Click. PayNow **Gen2** will bring merchant-payment rules for disputes, refunds and fraud from 2028 [23]. PayNow nicknames for retail payees were removed on 6 Jun 2026 [22].
- **Unregistered sellers:** in MY, TNG eWallet lets **individuals without SSM registration** (signing up with NRIC) and "P2P sellers" become DuitNow QR merchants inside the app [39]. In SG, a personal PayNow account works for anyone, but PayNow Corporate needs a UEN [19][21].
- **BNPL:** in MY, the **Consumer Credit Act 2025** applies, with licensing from 1 Jun 2026. SPayLater got the first licence (4 Dec 2026) [29]. Shares: SPayLater 48.9%, TikTok PayLater 26.2%, Atome 17.3%, PayLater by Grab 4.5% [30]. In SG, a voluntary code covers four accredited providers: Atome, Grab, SPayLater and ABNK [32][33]. Grab is buying 60% of Atome, with closing expected in Q3 2027 [31].
- **Leading wallets:** in MY, Touch 'n Go eWallet is dominant and MAE is the challenger [27]. In SG, Apple Pay, PayPal, ShopeePay and GrabPay lead online, and DBS PayLah! leads in-store [34].
- **Pain for independent sellers (both countries):** manual transfers plus a screenshot sent over chat invite fake receipts. Documented cases: MY 2021 (RM78k) [36]; SG Nov 2025 police case [37]. Malaysian COD complaints more than doubled in 2026, and the government is drafting an E-Commerce Bill [41][42]. **No source quantifies how many small sellers rely on manual transfers** (unverified).
- **Interpretation:** for MY, the minimum checkout is FPX/DuitNow Pay + DuitNow QR + TNG/wallets + cards, with optional COD. For SG, it is cards/Apple Pay + PayNow QR + GrabPay/ShopeePay, with optional Atome. Automatic payment confirmation (no screenshots) is the core value for sellers who now take manual transfers.

## 2) Detail by question

### Malaysia

#### Q1 Payment method shares (MY)

The two published estimates define methods differently, so both are shown. Neither is a central-bank figure: BNM and PayNet publish volumes, not e-commerce shares.

| Method | Worldpay GPR 2026 (2025 data, share of e-com value) [1][2] | 2C2P/IDC InfoBrief 2026 (2026 est., share of e-com transactions) [3] |
|---|---|---|
| Bank transfer / A2A (FPX, DuitNow Online Banking, DuitNow transfer) | 35% (2030 forecast 40%) | 35% "domestic payments (DuitNow & FPX)" |
| Digital wallets | 26% (2030 forecast 30%) | 23% |
| Credit cards | 16% | Cards total 35% |
| Debit cards | 9% | (included above) |
| Cash (incl. COD) | 8% | COD 6% (2024 figure) |
| BNPL | not shown separately (inside "Other" 5%) | 4% |
| Over-the-counter / convenience store | not shown | not shown |
| Other | 5% | ~3% unexplained |

- The Worldpay GPR 2026 shares for MY come from Antom's market guide, which cites Worldpay (undated; images uploaded around Aug 2026) [2]. Fintech News Singapore (3 Apr 2026) independently confirms wallets at 26% of e-com and 32% of POS value in 2025, and A2A forecast at 40% of online value by 2030 [1]. The Worldpay PDF itself was too large to open, so the 35/16/9/8/5 split is **verified only via Antom**.
- 2C2P is a payment gateway, and the IDC InfoBrief was commissioned by a vendor [3].
- Central-bank context: e-payment transactions rose 25% to 18.4bn in 2025, or 538 per person (2024: 432). DuitNow QR transactions doubled to 3bn (2024: 1.5bn). There are almost 3m registered DuitNow QR touchpoints, mostly small businesses [4] (BNM Annual Report 2025, via Bernama/NST, Mar 2026).
- PayNet processed 8.44bn transactions in 2025. Non-bank volumes grew 71.7% and bank volumes 30.69%. There were 681,250 new DuitNow QR acceptance points, 267,780 of them MSMEs. Cross-border QR reached 29.7m transactions (2.5x) [5].
- BNPL volume (official, Consumer Credit Commission via The Edge): 172.1m transactions worth RM14.7bn in 1H2026 (+22.5% vs 2H2025); RM6.6bn outstanding at end-June 2026 [30].
- **Not found:** an official share for FPX/DuitNow in e-commerce, or a verified COD share other than 2C2P/IDC's 6% (2024).

#### Q2 National schemes (MY)

| Scheme (current official name) | What it is | Operator | Small-merchant fees | Can an unregistered individual receive? | 2024-2026 changes |
|---|---|---|---|---|---|
| DuitNow (Transfer) | Real-time account-to-account transfer by proxy (mobile number, NRIC, passport, business registration number) or account number | PayNet (owned by BNM and banks) | Free for consumers for P2P, per PayNet | Yes: personal bank and e-wallet accounts can register a mobile/NRIC proxy. A business ID (SSM number) links to a current account (vendor guide [47], not verified on a bank site) | Fraud tools: PayNet reports ~57,700 victim accounts identified and ~RM46m in earmarked funds being returned (2025) [5] |
| DuitNow QR | National interoperable QR, static and dynamic; personal QR for P2P plus merchant QR | PayNet; acquirers (banks, e-wallets, gateways) set the MDR | MDR "varies by bank, eWallet, or acquirer" [6]. BNM's 2023 position was zero cost for micro and small businesses, with a PayNet rebate fund for MSMEs under RM4,000/month in DuitNow QR [7]. **From 1 Jan 2027:** TNG Digital ends its MDR waiver and charges 0.5%, with a full rebate if QR receipts are RM4,000/month or less [8]. RHB charges 0.25% (bank or e-wallet funded) or 0.50% (credit card) for standard merchants, zero if monthly turnover is RM4,000 or less, and 0.35%/0.60% for terminal/NFC merchants regardless of turnover [9] | **Yes via TNG:** TNG's merchant page lists "Individual Traders" (no SSM, sign up with NRIC, e.g. online sellers) and "P2P Sellers" (home-based, part-time), self-registration in the app, no set-up cost [39]. PayNet says SSM or a trading licence is generally required, but some acquirers accept home-based sellers with NRIC [40, snippet only] | DuitNow QR volume doubled in 2025 [4]; MDR waivers end in 2027 (TNG, RHB) [8][9]; MCA Youth asked BNM to clarify (10 Dec 2026) [8] |
| FPX (Financial Process Exchange), succeeded by DuitNow Online Banking/Wallets (DOBW), marketed as **DuitNow Pay** (formerly "PayNet Checkout") | Online-banking redirect checkout. DOBW is app-to-app with fewer OTPs; DuitNow Pay adds saved accounts and DuitNow AutoDebit for recurring payments | PayNet; merchants access it through an acquiring bank or a gateway (Billplz, CHIP, etc.) | Gateway pricing is about RM1-1.25 per FPX transaction at CHIP/Billplz (see the gateway notes) | No: needs a merchant account through a gateway or bank (whether gateways accept sole props or individuals is **unverified**) | A 2024 PayNet circular planned to decommission FPX by 31 Dec 2025 [10, snippet only]. But as of 12 Nov 2026, DuitNow Pay B2C is in a "controlled soft launch" with full rollout targeted for 2027, and FPX continues for B2B [11][12]. RHB is the first bank to offer DuitNow Pay, via RHB Pay (Nov 2026) [11][12] |
| JomPAY | National bill-payment network: the payer enters a Biller Code and reference in the online banking or ATM of any of 36 banks | PayNet | No joining, registration or maintenance fee; the per-transaction fee is set by the biller's bank [13] | No: "any business registered in Malaysia" [13] | None found. Interpretation: not relevant for retail checkout |

#### Q3 E-wallets and BNPL (MY)

| Provider | Type | Current status (checked Dec 2026) | Source |
|---|---|---|---|
| Touch 'n Go eWallet (TNG Digital) | E-wallet | Dominant wallet. Ipsos says e-wallet usage is 81% (2026). One search snippet attributed 81% to TNG among wallet users, but the press release does not show a TNG percentage (**unverified**). TNG ends its DuitNow QR MDR waiver on 1 Jan 2027 | [27][8] |
| MAE (Maybank) | Bank wallet | Ipsos calls it the "leading challenger" that keeps gaining ground; no figure in the release | [27] |
| ShopeePay, GrabPay, Boost | E-wallets | Active. A Vodus 2026 preference survey (via search snippet): TNG 61%, bank apps 15%, ShopeePay 9%, Boost 2%, GrabPay 1% (**snippet only, not opened**) | [28] |
| SPayLater (Monee Capital Malaysia, Sea) | BNPL | **First licensed BNPL under the Consumer Credit Act 2025**, approved 4 Dec 2026; listed on the CCC register (updated 7 Dec 2026) | [29] |
| TikTok PayLater | BNPL | 26.2% share; licence status not reported | [30] |
| Atome | BNPL | 17.3% share; Grab is buying 60% for US$1.49bn, first close expected Q3 2027; licence status not reported | [30][31] |
| PayLater by Grab | BNPL | 4.5% share (fourth) | [30] |
| ShopBack PayLater | BNPL | A March 2024 report says ShopBack would discontinue PayLater in SG and MY [33]. Some 2026 HitPay pages still list it (**status unresolved**) | [33] |

- BNPL market shares (SPayLater 48.9 / TikTok 26.2 / Atome 17.3 / Grab 4.5; the top four hold ~97% of 16 providers) are from The Edge (Sep-Oct 2026). The article names no source or data period [30].
- Regulation: the Consumer Credit Act 2025 has been in force since 1 Mar 2026, with licensing from 1 Jun 2026 and a six-month transition period. Affordability checks apply above RM1,000, and late charges are limited to actual costs [30][31].
- Interpretation: for a store builder, offering BNPL in MY means offering SPayLater (mostly on Shopee), Atome or Grab through a gateway. Atome is the most likely to be available to independent merchants. Grab ownership after 2027 may change merchant terms.

#### Q4 How small sellers get paid outside marketplaces (MY)

| Method | How it works | Evidence it is used | Problems |
|---|---|---|---|
| Transfer to a personal bank account or DuitNow ID, with a screenshot over WhatsApp | Seller posts an account number or DuitNow ID; buyer transfers and sends a screenshot | A vendor guide says most social sellers still rely on manual bank transfers [47] (vendor claim, **no survey found**) | Fake or edited receipts: a Kuantan Facebook clothing seller lost ~RM78,706 to four buyers with fake transfer receipts (2021) [36]. A 2026 Bernama report (via search snippet) says fake receipts can be made with AI and set to show any bank (**snippet only**). Manual reconciliation; no order record |
| Static DuitNow QR (personal or TNG Individual/P2P merchant) | Seller shares a QR image in chat or on Instagram | 3m QR touchpoints, mostly small businesses [4]; TNG onboards non-SSM sellers [39] | Same screenshot risk; edited QR receipts reported in local media (says.com, search snippet). No link to order ID with a static QR |
| COD via couriers (J&T, Ninja Van, Pos Laju, etc.) | Courier collects cash and remits it to the seller | 6% of e-com in 2024 (2C2P/IDC) [3] | Buyers refuse parcels after dispatch, leaving sellers with shipping and return costs [41]. FMCA logged 46 COD complaints in Jan-Aug 2026 vs 18 in all of 2025. The ministry says there is no legal framework protecting COD sellers and is drafting an E-Commerce Bill [41][42]. Slow COD remittance strains cash flow (Pos Malaysia, promotional) |
| Payment links (Billplz, ToyyibPay, CHIP, Curlec) | Seller creates a link per order; buyer pays by FPX/card/wallet | Vendors market this to social sellers [47] | Per-transaction fees; KYC and registration requirements vary |

- **Unverified:** the share of independent MY sellers who use manual transfers vs gateways vs COD. No 2024-2026 survey was found.

#### Q5 Shopper trust (MY)

- IDEMIA 2026 (via Pokde, snippet only, **not opened**): 99% of Malaysians are worried about fraud when paying online, up 5 points from 2023 [44].
- Adyen Index 2026 (YouGov, n=1,031 consumers, Mar-Apr 2026): 26% have abandoned purchases over security or trust concerns; 59% say payment errors hurt their view of a business [43].
- Interpretation: FPX/DuitNow Pay and wallet checkouts feel safe because the buyer authenticates inside their own bank or wallet app, and the merchant never sees credentials. COD is the fallback for buyers who distrust an unknown seller, but it moves the risk to the seller. BNPL (Atome) and cards add chargeback or dispute protection. No MY survey links specific methods to trust in *small* stores (gap).

### Singapore

#### Q1 Payment method shares (SG)

| Method | Worldpay GPR 2026 (2025 data, share of e-com value) [14][2b] | 2C2P/IDC InfoBrief 2026 (2026 est.) [15] | Worldpay GPR 2025 (2024 data) [34] |
|---|---|---|---|
| Cards (credit + debit) | 44% (US$10.8bn); Antom split: credit 34%, debit 9% | 73% (US$8.3bn) | credit 37% |
| Digital wallets | 40% (US$10bn); 2030 forecast 45% (Antom) | 11% | 39% |
| A2A / bank transfer (PayNow) | 11% (Antom); A2A forecast 13% of e-com by 2030 (Worldpay) | 9% "domestic RTP (PayNow)" | 7% |
| BNPL | 3% | 5% | n/a |
| Cash / COD / other | 3% other | 2% (cash, COD, ATM transfer) | n/a |
| Over-the-counter / convenience store | not shown | not shown | n/a |

- Interpretation: the two sources disagree sharply on cards vs wallets. Worldpay counts Apple Pay, Google Pay and PayPal as wallets even when a card funds them, while IDC appears to classify by funding instrument. Both agree PayNow/A2A is about 9-11% of e-com value and growing (7% in 2024), BNPL is 3-5%, and COD is marginal.
- POS (Worldpay, 2025 data): cards 40%, wallets 36% [14].
- MAS (via Techwire Asia): BNPL was under 2% of total card payment value in H1 2025 [31].

#### Q2 National schemes (SG)

| Scheme (current official name) | What it is | Operator | Small-merchant fees | Can an unregistered individual receive? | 2024-2026 changes |
|---|---|---|---|---|---|
| PayNow (retail) and PayNow Corporate | Instant transfer by proxy: mobile number or NRIC/FIN for individuals, UEN for entities, plus VPA. Runs over FAST [16][19] | Scheme owned by ABS and participating banks/NFIs; clearing infrastructure (FAST, PayNow) run by Banking Computer Services (BCS), part of NETS Group [20] | Individuals: free [16]. UOB PayNow Corporate: incoming S$0.20 per transaction, **waived until 31 Dec 2028**; outgoing S$0.50 [19]. DBS page lists no collection fee [21]. Via gateways: HitPay 0.65% + S$0.30 or 0.9% under S$100; Stripe 1.3% (see gateway notes) | **Yes, technically:** individuals can receive to a personal account by mobile/NRIC [16]. PayNow Corporate needs a Singapore UEN [19][21]. HitPay content says a business accepting PayNow needs a UEN [46] (vendor; sole-proprietor treatment **unverified**) | **6 Jun 2026:** nickname feature removed for retail payees; payers now see a masked registered account name; corporate payees show the full account name; aim is to stop impersonation scams [19][22]. **18 Nov 2026:** MAS/ABS PayNow Gen2 roadmap: SGQR+ limited rollout 2027; P2M rules for disputes, refunds and fraud from 2028; deep-linking by end-2027 [17][23] |
| SGQR / SGQR+ | SGQR: one standardised QR label combining many schemes (PayNow, NETS, wallets). SGQR+: a switch so a merchant can accept all schemes through one acquirer and any app can pay any SGQR [18][23] | Co-owned by MAS and IMDA [18]; SGQR Central Repository run by BCS [20] | Set by each acquirer or scheme; MAS says fees are commercial, not regulated [24]. UOB gives 4 free SGQR labels [19]. Older NETS SGQR rates (0.5% F&B, 0.8% others) appear only in an undated EnterpriseSG snippet: **unverified for 2026** | A personal PayNow QR is possible. An SGQR merchant label needs a merchant/UEN account (**unverified** for individuals) | SGQR+ proof of concept Nov 2023 [18]; switch work has begun, limited rollout 2027, wider in 2028 [23] |
| FAST (Fast and Secure Transfers) | 24/7 real-time interbank transfer; PayNow is a proxy layer on top [16][25] | Operated by BCS (NETS Group) [20]; rules by ABS | Set by banks; UOB business outgoing S$0.50 per item [19] | Yes (any account holder) | Limit S$200,000 per transaction (since Feb 2018); banks set daily limits [25] |
| NETS (NETS QR, NETS Click, eNETS, NETS QR Online) | Bank-owned domestic debit/QR network. Online products: eNETS gateway (cards, direct debit, NETS QR), NETS Click, NETS QR Online [26] | Network for Electronic Transfers (Singapore) Pte Ltd; owned by DBS, OCBC and UOB per secondary sources (**not verified on the NETS site**) | Not published on the NETS site [26]; 2026 rates **unverified** | No published individual onboarding; merchant sign-up only [26] | None found specific to online merchants |

#### Q3 E-wallets and BNPL (SG)

| Provider | Type | Current status (checked Dec 2026) | Source |
|---|---|---|---|
| Apple Pay, Google Pay | Card-tokenising wallets | Apple Pay 24% of respondents' top wallet online (survey cited 2025) | [34] |
| PayPal | Wallet | 20% online (same survey) | [34] |
| ShopeePay, GrabPay | Super-app wallets | 18% each online (same survey) | [34] |
| DBS PayLah! | Bank wallet | 25% in-store; also reported at 26% online in a different 2025 analysis (via search snippet) | [34] |
| Singtel Dash | Wallet | Conditional sale to Western Union agreed Oct 2024; 2026 completion or shutdown **not found** | [35] |
| Atome | BNPL | Accredited under the SFA BNPL Code; Grab is buying 60% (announced 15 Sep 2026, close expected Q3 2027) | [31][33] |
| PayLater by Grab | BNPL | Accredited | [33] |
| SPayLater (Singapore) | BNPL | Accredited | [33] |
| ABNK | BNPL | Accredited | [33] |
| ShopBack PayLater | BNPL | Reported discontinued in SG and MY (Mar 2024); later vendor listings conflict (**unresolved**) | [33] |

- The four BNPL providers have been accredited under the voluntary BNPL Code of Conduct (SFA, with MAS guidance) since May 2024 [32]. Per a 2026 HitPay page (via search snippet), accreditation runs to 30 Apr 2027. SG has no BNPL law [31].
- The 2025 Fintech News article's wallet ranking comes from an unnamed survey (Thunes e-book cited); the survey date is **unverified** [34].

#### Q4 How small sellers get paid outside marketplaces (SG)

| Method | How it works | Evidence | Problems |
|---|---|---|---|
| PayNow to a personal mobile number or NRIC (or a personal PayNow QR), with a screenshot over chat | Common for Instagram, Telegram and Carousell sellers | ScamShield's Feb 2026 bulletin describes Carousell buyers being moved off-platform and asked for PayNow deposits (search snippet) | Fake PayNow screenshots: in a Nov 2025 police case a man used an edited PayNow screenshot at Suntec City, and police link him to five similar cases [37]. Police advise verifying payment before releasing goods [37]. A hawker lost S$55.50 to a fake receipt (Mothership, Jan 2025, snippet) [38]. Since Jun 2026, payers see a masked registered name, not a nickname [22] |
| PayNow Corporate / UEN QR | Registered business with a UEN | UOB/DBS products [19][21] | Needs a UEN; still a manual match to orders unless a dynamic QR is used |
| Gateway payment links or dynamic PayNow QR (HitPay, Stripe) | Per-order QR/link; automatic confirmation | Vendor pages [46] | Fees; KYC; UEN often expected [46] |
| COD | Rare | ~2% "cash, COD, ATM transfer" [15] | n/a |

- **Unverified:** the share of SG independent sellers who take manual PayNow vs gateways. No survey was found.

#### Q5 Shopper trust (SG)

- Adyen Index 2026 SG (YouGov, Mar-Apr 2026, via search snippet): 59% say a checkout payment error hurts their view of a brand (**snippet only**).
- Facts: PayNow Gen2 will add rules for disputes, refunds and fraud on merchant payments from 2028 [23]. The masked registered-name display (Jun 2026) lets buyers check who they pay [22]. BNPL providers display an accreditation trustmark [32].
- Interpretation: in SG, cards via Apple Pay or Google Pay carry chargeback protection and feel safest at an unknown store. PayNow is trusted as a rail, but buyers have no dispute route today, so a PayNow payment to a personal account at an unknown store is the riskiest for the buyer, and police warnings target exactly this pattern. A store that shows a verified business name and dynamic QR tied to an order should reduce friction. This is untested.

### Q6 Cross-border notes (seller-relevant only)
- MY-SG cross-border QR (DuitNow QR to NETS QR) has been live since 31 Mar 2023 [45]. It covers in-person and QR payments, not card-not-present e-commerce checkout.
- PayNow is linked with PromptPay (TH, Apr 2021), UPI (IN) and DuitNow (MY), per ABS [16]. These are P2P remittance links, not merchant checkout.
- PayNet: cross-border QR transactions reached 29.7m in 2025 (2.5x) [5]. DuitNow is interoperable with schemes in SG, TH, ID, China and Cambodia, and an India link was signed in Feb 2026 (search snippet).
- MAS (Nov 2026): SG will connect to more regional QR networks so local merchants can receive payments from tourists [23].
- Interpretation: for an online store selling MY to SG (or the reverse), these links do not replace a gateway. A buyer in SG still needs card or PayNow acceptance through a gateway licensed in the seller's country.

### Local-language queries used (this session)
- Malay: "penipuan resit palsu DuitNow transfer peniaga online screenshot pembayaran palsu"; "DuitNow QR peniaga tanpa SSM daftar merchant TNG eWallet Maybank QRPay individu"; "peniaga online pembayaran COD pos laju J&T Malaysia 2026 pelanggan tolak bungkusan kerugian"; "Malaysia sellers DuitNow transfer bayar terus akaun peribadi pelanggan hantar resit WhatsApp kedai online tanpa payment gateway".
- Chinese (SG): "新加坡 PayNow 假截图 骗局 卖家 2026".
- Queries from the interrupted earlier run were not logged.

## 3) Sources
1. Fintech News Singapore, "Southeast Asia Payment Methods in 2026" (summarises Worldpay GPR 2026), https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/ (3 Apr 2026, updated 15 Apr 2026)
2. Antom (Ant International), "Payment methods in Malaysia", https://www.antom.com/guides/markets/malaysia (undated, accessed 2026-12-16; cites Worldpay)
2b. Antom, "Payment methods in Singapore", https://www.antom.com/guides/markets/singapore (undated, accessed 2026-12-16; cites Worldpay)
3. 2C2P blog, "Malaysia payment methods" (cites 2C2P/IDC InfoBrief 2026), https://2c2p.com/blog/malaysia-payment-methods (30 Jul 2026)
4. BNM Annual Report 2025 via Bernama https://www.bernama.com/en/news.php?id=2539210 and NST https://www.nst.com.my/amp/business/corporate/2026/03/1407140/bank-negara-malaysias-e-payment-transactions-jump-25pct-184bil (Mar 2026); primary https://www.bnm.gov.my/publications/ar2025/ch1e (403 to fetcher)
5. PayNet press release, "8.44 Billion Transactions Processed in 2025", https://paynet.my/about-us/media-centre/press-release/8-44-billion-transactions-processed-in-2025-as-digital-payments-become-malaysians-preferred-way-to-pay.html (22 Apr 2026)
6. PayNet, DuitNow QR business page, https://paynet.my/business-solutions/duitnow-qr.html (undated, accessed 2026-12-16)
7. PayNet circular, DuitNow QR Rebate Fund submission requirements, https://circulars.portal.paynet.my/-/submission-requirements-for-duitnow-qr-dnqr-rebate-fund-mechanism (search snippet; not opened) and BNM 2023 statement (search snippet)
8. Malaysiakini, "MCA Youth wants Bank Negara to clarify TNG's new MDR policy", https://www.malaysiakini.com/news/916269-mca-youth-wants-bank-negara-to-clarify-tngs-new-merchant-discount-rate-policy (10 Dec 2026)
9. RHB Bank, "Revision of DuitNow QR MDR Effective 1 January 2027", https://www.rhbgroup.com/-/media/Files/others/highlights/announcements/h20261203-1.pdf (7 Dec 2026)
10. PayNet circular PRD-CSE-CIR-2024-0001, https://circulars.portal.paynet.my/circulars/-/asset_publisher/gbbd/content/prd-cse-cir-2024-0001 (2024; 403 to fetcher, search snippet only)
11. The Paypers, "RHB enables DuitNow Pay acceptance for merchants through RHB Pay", https://thepaypers.com/payments/news/rhb-enables-duitnow-pay-acceptance-for-merchants-through-rhb-pay (12 Nov 2026)
12. SoyaCincau, "RHB Bank first to offer DuitNow Pay", https://soyacincau.com/2026/11/12/rhb-bank-first-to-offer-duitnow-pay/ (12 Nov 2026)
13. PayNet, JomPAY business page, https://paynet.my/business-solutions/jompay.html (undated, accessed 2026-12-16)
14. TechNode Global, "Asia remains world's most wallet-led region as A2A payments accelerate: Worldpay", https://technode.global/2026/04/01/asia-remains-worlds-most-wallet-led-region-as-a2a-payments-accelerate-worldpay/ (1 Apr 2026)
15. 2C2P blog, "Singapore payment methods" (cites 2C2P/IDC InfoBrief 2026), https://2c2p.com/blog/singapore-payment-methods (9 Jun 2026)
16. Association of Banks in Singapore, PayNow, https://www.abs.org.sg/consumer-banking/pay-now (undated; latest item 18 Nov 2026; accessed 2026-12-16)
17. MAS, "MAS and ABS Chart Instant Payments Enhancements with PayNow Generation 2 Study", https://www.mas.gov.sg/news/media-releases/2026/mas-and-abs-chart-instant-payments-enhancements-with-paynow-generation-2-study (25 Jun 2026)
18. MAS, SGQR page, https://www.mas.gov.sg/development/e-payments/sgqr (last updated 7 Nov 2024)
19. UOB, PayNow Corporate, https://www.uob.com.sg/business/transact/payments/paynow-corporate.page (undated, accessed 2026-12-16)
20. NETS Group home, https://www.nets.com.sg/ (undated, accessed 2026-12-16)
21. DBS, PayNow Corporate / SGQR, https://www.dbs.com.sg/corporate/paynow-sgqr (undated, accessed 2026-12-16)
22. MustShareNews, "PayNow to remove nickname feature from 6 June", https://mustsharenews.com/paynow-remove-nickname/ (29 Apr 2026); ABS notice PDF https://www.abs.org.sg/docs/library/paynow-nickname-feature-to-cease-from-6-june-2026-to-strengthen-protection-against-impersonation-scams57db166f-f8ab-455c-bc17-c7e0b69b377c.pdf (2026; not text-readable)
23. MAS, "MAS and ABS Set Out PayNow Generation 2 Implementation Roadmap", https://www.mas.gov.sg/news/media-releases/2026/mas-and-abs-set-out-paynow-generation-2-implementation-roadmap (18 Nov 2026)
24. Retail Insight Network (GlobalData) via Yahoo Finance, "Singapore payment fees push retailers towards QR adoption", https://finance.yahoo.com/economy/policy/articles/singapore-payment-fees-push-retailers-085518498.html (9 Apr 2026)
25. ABS FAST FAQ, https://abs.org.sg/docs/library/fast-faq---23-jul-2026.pdf (23 Jul 2026; search snippet) and MAS letter on FAST limit https://www.mas.gov.sg/news/letters-to-editor/2023/response-to-letter-to-review-daily-fast-limit-as-cheque-use-declines (2023)
26. NETS for business, https://www.nets.com.sg/nets/for-business (undated, accessed 2026-12-16)
27. Ipsos Malaysia, "E-wallet Landscape in 2026" press release, https://www.ipsos.com/en-my/ipsos-press-release-e-wallet-landscape-2026 (7 Aug 2026)
28. Vodus, "Malaysia payment trends: cash, cards and e-wallets", https://vodus.com/article/malaysia-payment-trends-cash-cards-and-ewallets (Aug 2026; search snippet only, not opened)
29. TechNode Global, "SPayLater Malaysia first BNPL license", https://technode.global/2026/12/09/spaylater-malaysia-first-bnpl-license/ (9 Dec 2026)
30. The Edge Malaysia, "Cover Story 2: Malaysia's BNPL industry gets guard rails as outstanding balance reaches RM6.6 bil", https://theedgemalaysia.com/node/819894 (The Edge Malaysia Weekly, 28 Sep-4 Oct 2026)
31. Techwire Asia, "Grab-Atome acquisition: what it means for BNPL users", https://techwireasia.com/2026/09/grab-atome-acquisition-bnpl-users/ (17 Sep 2026)
32. MAS, written reply to parliamentary question on BNPL Code non-compliance, https://www.mas.gov.sg/news/parliamentary-replies/2025/written-reply-to-parliamentary-question-on-reports-of-non-compliance-with-bnpl-code-of-conduct (4 Feb 2025)
33. The Independent SG, "BNPL trustmark awarded to ABNK, Atome, Grab and SeaMoney", https://theindependent.sg/bnpl-trustmark-awarded-to-abnk-atome-grab-and-seamoney/ (2024; 403 to fetcher, search snippet); NTU Business, "5 BNPL players to get accredited in April after minor shake-up", https://www.ntu.edu.sg/business/news-events/news/story-detail/5-buy-now-pay-later-players-to-get-accredited-in-april-after-minor-shake-up-in-industry (29 Mar 2024; search snippet, ShopBack exit)
34. Fintech News Singapore, "Digital wallets overtake credit cards as top e-commerce payment method in Singapore", https://fintechnews.sg/112214/payments/digital-wallets-overtake-credit-cards-as-top-e-commerce-payment-method-in-singapore/ (6 Jun 2025; Worldpay GPR 2025, 2024 data)
35. The Paypers, "Singtel and Western Union reach conditional agreement on Dash sale", https://thepaypers.com/payments/news/singtel-and-western-union-reach-conditional-agreement-on-dash-sale (Oct 2024; search snippet)
36. Sinar Harian, "Peniaga dalam talian rugi RM 78,706 ditipu pelanggan", https://www.sinarharian.com.my/article/150682/BERITA/Semasa/Peniaga-dalam-talian-rugi-RM-78706-ditipu-pelanggan (18 Jul 2021)
37. Singapore Police Force, "Man to be charged for cheating", https://www.police.gov.sg/media-hub/news/2025/11/20251102_man_to_be_charged_for_cheating (2 Nov 2025)
38. Mothership, "PayNow scam hawker East Coast", https://mothership.sg/2025/01/paynow-scam-hawker-east-coast/ (Jan 2025; search snippet)
39. Touch 'n Go Digital, "Be a merchant", https://h5-web.tngdigital.com.my/merchant/be-a-merchant (undated; T&C dated Aug 2021; accessed 2026-12-16)
40. PayNet Knowledge Base, "How do merchants onboard to DuitNow QR", https://knowledgebase.paynet.my/hc/en-us/articles/49583136924441-How-do-merchants-onboard-to-DuitNow-QR (undated; 403 to fetcher, search snippet)
41. The Star, "More bane than boon for sellers", https://www.thestar.com.my/news/nation/2026/11/10/more-bane-than-boon-for-sellers (10 Nov 2026)
42. The Star, "New Bill proposed to protect COD sellers", https://www.thestar.com.my/news/nation/2026/11/10/new-bill-proposed-to-protect-cod-sellers (10 Nov 2026)
43. Adyen, "Adyen Index Malaysia 2026" press release, https://www.adyen.com/press-and-media/adyen-index-my-2026 (21 Jul 2026)
44. Pokde, "IDEMIA Secure Transactions 2026 Survey Shows 99% Of Malaysians Worried About Online Payment Fraud", https://pokde.net/system/service/finance/idemia-malaysia-fraud-survey (2026; search snippet, not opened)
45. MAS, "Launch of Cross-border QR Code Payments Connectivity between Singapore and Malaysia", https://www.mas.gov.sg/news/media-releases/2023/launch-of-cross-border-qr-code-payments-connectivity-between-singapore-and-malaysia (31 Mar 2023; search result)
46. HitPay, "PayNow QR code setup Singapore", https://hitpayapp.com/blog/paynow-qr-code-setup-singapore (undated vendor blog; search snippet)
47. Curlec (Razorpay), "Payment Links Guide for Malaysian Sellers on Social Media", https://curlec.com/blog/payment-links-guide-for-malaysian-sellers-on-social-media/ (undated vendor blog; search snippet)

## 4) Gaps and open questions
1. **No survey quantifies how independent sellers get paid** (manual transfer vs QR vs gateway vs COD) in MY or SG. This is the core of our thesis. Next step: interviews or a short seller survey; check the full Ipsos E-commerce Landscape 2026 (MY) and Adyen SG 2026 reports.
2. The Worldpay GPR 2026 country splits are verified only via Antom and Fintech News; the primary PDF was not opened.
3. The **2C2P/IDC and Worldpay figures conflict for SG** (cards 73% vs 44%). Decide which taxonomy to use in planning.
4. Whether MY gateways (Billplz, ToyyibPay, CHIP) onboard individuals without SSM registration is not verified here; see the gateway notes. Maybank QRPay's eligibility rules are unverified.
5. Whether SG sole proprietors or individuals without a UEN can use HitPay or Stripe for PayNow is **unverified**; confirm with the vendors.
6. Timing of the switch from FPX to DuitNow Pay: when does B2C FPX actually stop? The 2024 circular's end-2025 date has clearly slipped.
7. The final MY DuitNow QR MDR landscape after 1 Jan 2027 (other acquirers besides TNG and RHB) and BNM's response to MCA Youth.
8. BNPL licensing of Atome, Grab and TikTok PayLater in MY after the transition period ends (around Dec 2026).
9. Status of Singtel Dash (Western Union sale) and ShopBack PayLater in 2026.
10. MY COD share of independent (non-marketplace) commerce; COD return-rate data from couriers.
11. SG NETS online MDR for small merchants (not published).
