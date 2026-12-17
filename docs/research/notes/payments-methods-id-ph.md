# Online payment methods: Indonesia and the Philippines

Research date: 2026-12-16. Status: complete for this pass (WebSearch budget ran out near the end, so some trust and cross-border items are thinner; see Gaps).

## 1) Summary

1. **Indonesia: wallets and bank transfer lead e-commerce by value.** Worldpay GPR 2026 (2025 data, via secondary sources) gives digital wallets 42%, A2A/bank transfer 34%, cash/COD 13%, cards 5%, BNPL 3% [S2][S3][S15].
2. **Small Indonesian e-commerce businesses are very different.** BPS Statistik E-Commerce 2024, as reported by GoodStats, gives cash/COD 74.79%, bank transfer 16.61%, e-wallet 5.92%, QRIS 2.10%, cards 0.58% [S44]. Interpretation: Worldpay's value figures are dominated by marketplace checkout. Small independent sellers still live on COD and manual transfer. That is our target user.
3. **Indonesian national schemes (verified on bi.go.id):** QRIS, BI-FAST, and bank virtual accounts. Virtual accounts are a bank and gateway product, not a national scheme.
   - QRIS MDR from 1 Oct 2026: 0% up to Rp500k for micro (UMI) merchants, and 0% up to Rp100k for all merchant tiers; 0.3% or 0.7% above those amounts [S7][S8].
   - BI-FAST: sender fee max Rp2,500 [S10].
4. **Philippines: COD is still the highest in SEA.** Worldpay 2025 gives wallets 41%, cash/COD 23%, A2A 13%, credit cards 11%, debit 7% [S20][S23]. Xendit 2026 independently gives COD about 23% and expects the PH to stay above 20% in 2027 [S21][S22].
5. **Philippine scheme names changed in 2026 (verified on bsp.gov.ph).**
   - **QR Ph** now means person-to-merchant only.
   - Person-to-person QR codes are now **"InstaPay QR"** (rebrand FAQ "as of 29 July 2026") [S29][S30].
   - **InstaPay:** real-time, max ₱50,000 per transaction, free to receive [S29a].
   - **PESONet:** batch, same-day, no scheme limit [S29a].
   - New services: InstaPay for Business (₱500k, business disbursements only) [S38] and Direct Debit PH (Jul 2026) [S32].
6. **Philippine merchant fees are in flux.**
   - Circular 1238 / M-2026-025 (17 Jun 2026) say small merchants should not be charged for receiving digital payments, and they lift the InstaPay/PESONet fee moratorium [S34][S35].
   - PayMongo's public price for QR Ph is still 1.34% + VAT [S53]. How the zero-fee rule reaches gateway customers is **unverified**.
7. **Wallet leaders.**
   - Indonesia: ShopeePay dominates online use (68% "most used online"), then GoPay 17%, DANA 10%, OVO 2% (Ipsos, Feb 2026) [S39]. A Grab-GoTo deal was reported stalled as of Mar 2026 (**unverified**) [S55].
   - Philippines: GCash (39.1M MAU in 2025; parent Mynt listed on the PSE 20 Oct 2026) [S41][S42], then Maya (now a digital bank).
8. **BNPL.** Indonesia's OJK PADK 2/2026 limits PayLater to borrowers aged 18+ (or married) earning Rp3M+ per month, from 1 Jul 2026. Multifinance BNPL financing was Rp13.62T in Jul 2026 [S40]. In the Philippines: BillEase, SPayLater, Home Credit, Atome, GGives (the GGives status is not checked).
9. **How small sellers get paid off-marketplace.**
   - The common pattern is transfer to a personal account or e-wallet, then a screenshot sent over chat, or COD through couriers.
   - Bank Indonesia (Nov 2026), BCA, GCash and others all publish warnings about **fake transfer receipts** [S18][S26][S45]. This is evidence that the practice is widespread. Its share is **unverified**.
   - COD causes refused orders: Lincah.id says about 25% of its COD transactions involve "iseng" (prank or non-serious) buyers [S49].
10. **Trust.** Buyers of unknown stores choose COD for safety (ID and PH sources). Wallets win on promos and perceived security [S39][S48][S49]. Interpretation: the builder should offer COD plus gateway-confirmed QR (QRIS / QR Ph) and wallet checkout with **automatic payment confirmation**. That replaces screenshots and gives buyers a branded, recognised payment page.

## 2) Detail by question

### Indonesia

#### ID-Q1 Payment-method shares (e-commerce)

**Consumer, value-weighted.** Worldpay / Global Payments "Global Payments Report 2026" (GPR 2026, released April 2026). The primary PDF exceeded the fetch size limit. These figures come from three secondary sources that agree with each other and were **not checked against the PDF** [S1][S2][S3][S15].

| Method | 2025 share of e-com value | 2030 projection | Source |
|---|---|---|---|
| Digital wallets | 42% | 43% | [S2][S3][S15] |
| A2A / bank transfer (incl. VA, BI-FAST) | 34% | 38% | [S2][S3][S15] |
| Cash / COD | 13% | 10% | [S2][S3] |
| Credit cards | 5% (Antom text also says ~7%; We Are Social/Databoks: cards 8%) | 4% | [S2][S3][S15] |
| BNPL / PayLater | 3% | 3% | [S2][S3][S15] |
| Other | 3% | 2% | [S2][S3] |

**Business side: BPS, Statistik E-Commerce 2024 (released 28 Nov 2025; 2024 data).** Figures via GoodStats (2025-12-13). The BPS page returned 403 [S44].

| Method | Share (2024) |
|---|---|
| Cash / COD | 74.79% |
| Bank transfer | 16.61% |
| E-wallet | 5.92% |
| QRIS | 2.10% |
| Cards / e-money | 0.58% |

- The unit is not stated on the GoodStats page. It is probably the share of e-commerce businesses by their most-used payment method. Treat it as **unverified measure**.
- BPS 2023 (via search snippet): cash 75.19%, transfer 17.44%, e-wallet 6%; 4,011 business samples [S44].
- Fortune IDN (2023-11-03) cites an earlier BPS figure of 83.11% COD [S50].

**Other surveys:**
- **Jakpat, "Indonesia E-commerce Trends 1st Semester 2025"** (n=1,931; fieldwork 23-27 May 2025; multi-select preferred methods) [S48]:

  | Method | Share of respondents |
  |---|---|
  | E-wallet | 75% |
  | COD | 64% |
  | Mobile banking | 44% |
  | PayLater | 26% |
  | ATM transfer | 19% |

- **Xendit + Cube "Ecommerce Payments Momentum Report 2026"** (released 2026-10-15; 1,000 Indonesian respondents plus Xendit data) [S4][S5]:
  - E-wallets were used in about 60% of purchases and bank transfer in about 52% (overlapping shares).
  - 51% abandoned a purchase because their preferred method was missing.
  - QRIS on Xendit grew 142% from Jan 2025 to Apr 2026.
  - Discounts and cashback are the top reason to switch method.
- **IDC for 2C2P (2026)**, a conflicting estimate: domestic payments 34%, wallets 30%, cards 27%, BNPL 6%, cash and other 3% [S16].
- **Virtual-account share** on its own: **unverified**.

Interpretation:
- The two views do not conflict once you separate them. Marketplaces (with ShopeePay and SPayLater built in) drive the value-weighted wallet share.
- The long tail of small online businesses (millions of social and WhatsApp sellers) still mostly takes COD or a bank transfer.
- A website builder for SMBs must handle both: COD and transfer for today's habits, QRIS and wallets for the trend.

#### ID-Q2 National schemes

| Scheme | What it is | Operator / regulator | Merchant fee | Can an individual receive? | 2024-2026 changes |
|---|---|---|---|---|---|
| **QRIS** (Quick Response Code Indonesian Standard) | National QR standard, launched 17 Aug 2019, mandatory from 31 Dec 2019. Max Rp10M per transaction. Remote payment via a shared QR image or invoice is an official use case [S6] | Bank Indonesia sets the standard. Licensed payment providers (PJP) onboard merchants and issue the merchant ID and QR [S6] | From **1 Oct 2026**: micro (UMI) 0% up to Rp500k, 0.3% above. All other merchant tiers 0% up to Rp100k, 0.7% above. The MDR may not be surcharged to the buyer [S7][S8][S17] | Yes, through any PJP after KYC. BI's page lists no company requirement [S6]. GoPay Merchant targets "social sellers" with QRIS [S46]. Midtrans reportedly accepts individuals with a KTP (**unverified**) [S11] | Dec 2024: micro 0% ceiling raised to Rp500k (snippet) [S9]. 17 Aug 2026: Kartu Kredit Indonesia launched as a QRIS funding source [S8]. Oct 2026: 0% extended to all tiers up to Rp100k [S8]. QRIS Tap (NFC) and QRIS Antarnegara exist [S6] |
| **BI-FAST** | Real-time 24/7 retail interbank transfer, with phone or email aliases [S10][S12] | Bank Indonesia; banks are participants | Sender pays max Rp2,500. Limit Rp250M per transaction (banks may set lower) [S10]. New features (Request for Payment, Direct Debit, Bulk Credit) from Dec 2024, promoted in Jan 2026 [S12] | Yes, to any personal bank account | Q4 2025: 1,358.65M transactions, +30.44% yoy [S12]. Jul 2026: 546M transactions, +31.62% yoy [S13] |
| **Bank virtual accounts (VA)** | A unique account number per order or customer, paid via ATM, mobile or internet banking, with automatic reconciliation | Banks; resold by gateways (Midtrans, Xendit, DOKU…) | Flat fee per payment, e.g. Midtrans Rp4,000 + VAT [S14] | Only through a gateway account | No regulatory change found |

- QRIS scale, June 2026: 65.77M users and 44.86M merchants (96.68% MSMEs). H1 2026: 12.55B transactions worth Rp1.12 quadrillion, value +93.92% yoy [S8].

Gateway fees, Midtrans (accessed 2026-12-16) [S14]:

| Method | Fee |
|---|---|
| VA | Rp4,000 |
| QRIS | 0.7% |
| GoPay, ShopeePay | 2% |
| DANA, OVO | 1.5% |
| Cards | 2.9% + Rp2,000 |
| Alfamart / Indomaret (over the counter) | Rp5,000 |
| Akulaku | 1.7% |
| Kredivo | 2% |

Interpretation:
- A gateway's 0.7% QRIS fee is above BI's 0% micro tier.
- One option: let a micro seller connect their own QRIS merchant account (e.g. GoPay Merchant, a bank's merchant app) to keep the 0% MDR. Automatic confirmation then needs that provider's API or notification hook, which is **unverified** for most providers.

#### ID-Q3 E-wallets and BNPL (status as of Dec 2026)

| Provider | Type | Owner / status | Evidence |
|---|---|---|---|
| ShopeePay | Wallet | Sea Group. Leads on every Ipsos 2026 indicator: used in last 3 months 91%; most used for online transactions 68% | [S39] |
| GoPay | Wallet | GoTo. Last 3 months 67%; online 17%. GoPay Merchant offers "Tagih via QRIS" payment requests over chat (Jun 2026). Grab-GoTo deal reported stalled as of Mar 2026 (**unverified**) | [S39][S46][S55] |
| DANA | Wallet | Independent (ownership not re-verified). Last 3 months 67%; online 10% | [S39] |
| OVO | Wallet | Grab-linked (not re-verified). Last 3 months 44%; online 2% | [S39] |
| LinkAja | Wallet | State-linked. 2026 status not checked: **unverified** | n/a |
| Kredivo, Akulaku, Indodana, SPayLater, GoPayLater, Atome | BNPL | Active per gateway pricing pages (Midtrans lists Akulaku and Kredivo) [S14]. OJK PADK 2/2026: borrowers 18+ or married, gross income at least Rp3M/month, max 3 finance companies; repayment-to-income cap 40% (2027-28) and 30% (2029+); effective by 1 Jul 2026 [S40] | [S14][S40] |

- Multifinance BNPL: financing Rp13.62T in Jul 2026 (+54.65% yoy), gross NPF 3.03% [S40]. Bank BNPL is not included.
- Ipsos press release (23 Feb 2026) [S39]:
  - Favourite promos are free admin fees (79%), cashback (71%) and discounts (66%).
  - ShopeePay rated most secure by 55%.
  - Sample size is not stated in the press release.

Interpretation: OJK's income floor shrinks the BNPL pool for low-income buyers. BNPL is a "nice to have" for an SMB builder in Indonesia, not core (3% of value).

#### ID-Q4 How small independent sellers get paid

**Patterns observed (facts):**
- **Manual transfer plus screenshot.**
  - Bank Indonesia's Nov 2026 explainer warns that a payment proof on a phone is "just an image". It can be edited or AI-generated, or be an old transaction.
  - BI's advice: enable notifications, use a soundbox, check account statements and reference numbers, and release goods only when the funds are visible [S45].
  - BCA (2025-04-09) describes the same fake-receipt scam and recommends checking the account statement (mutasi) [S18]. OCBC, Mandiri, Katadata and CNBC (2025) publish similar items (not opened) [S19].
- **COD via courier.**
  - The BPS business survey shows cash/COD for about 75% of e-commerce businesses (2024) [S44].
  - Lincah.id (a logistics aggregator, Sep 2025) says over 90% of the transactions it sees use COD and about 25% involve "iseng" (prank or non-serious) buyers, causing returns that hurt small sellers. Methodology not given [S49].
  - Fortune IDN (2023): risks are failed deliveries, refusal after opening, and cash-flow delay while the courier remits [S50].
- **Payment requests over chat.** GoPay Merchant's "Tagih via QRIS" (Jun 2026) sends a dynamic QRIS or link over WhatsApp or Instagram. It explicitly targets social sellers and replaces "share account number, ask for proof, check manually" [S46].

**Problems:** fake receipts, manual reconciliation (checking statements), COD refusals and return costs, and delayed COD remittance.

Interpretation: the gap for a builder is **automatic, order-linked payment confirmation** (dynamic QRIS / VA / wallet via a gateway, with a webhook marking the order paid), plus COD with risk controls (COD limits, order reconfirmation over WhatsApp). The share of sellers using manual transfer is **unverified** (BPS 16.61% bank transfer is the best proxy).

#### ID-Q5 Shopper trust

- **COD** is chosen for a sense of safety (pay after receiving) and because some buyers lack bank or wallet access [S49]. Jakpat 2025: 64% of respondents list COD among their preferred methods; reasons include simplicity and not needing a bank account or app [S48].
- **E-wallets:** choice is driven by promos and perceived security (Ipsos 2026) [S39].
- Interpretation:
  - A small unknown store can raise trust by showing familiar payment brands (QRIS logo, GoPay/DANA/ShopeePay, bank VA) on a gateway-hosted page that confirms payment automatically, and by offering COD.
  - The marketplace benchmark is escrow. "Rekber" (rekening bersama, third-party escrow) is known in Indonesian social commerce, but no source was found in this pass (**unverified**).

#### ID-Q6 Cross-border

- BI's QRIS page describes **QRIS Antarnegara**: travellers pay abroad, and foreign visitors pay Indonesian merchants by scanning QRIS with participating home apps, with local-currency settlement emphasised. **Partner countries are not listed on the page** [S6].
- Interpretation: this matters to sellers only for tourist-facing or diaspora buyers. Not a priority for a domestic SMB store. The partner list (commonly reported as Malaysia, Thailand, Singapore, Japan) is **unverified** in this pass.

### Philippines

#### PH-Q1 Payment-method shares

| Method | Worldpay GPR 2026, 2025 share of e-com value | 2030 projection | Source |
|---|---|---|---|
| Digital wallets | 41% | 44% | [S20][S23] |
| Cash / COD | 23% | 18% | [S20]; Xendit 2026 also about 23% [S21][S22] |
| Bank transfer / A2A | 13% | 22% | [S20][S23] |
| Credit cards | 11% | 8% | [S20] |
| Debit cards | 7% | 4% | [S20] |
| Other | 5% | 5% | [S20] |

- Worldpay POS 2025: cash 42%, wallets 29%, A2A 7% [S23][S1].
- Xendit + Cube 2026 (1,000 Filipinos plus Xendit data) [S21][S22]:
  - COD is about 23% of e-com value, the highest of six SEA markets.
  - About 12% say they will stick to cash regardless.
  - QR Ph + InstaPay nearly tripled from Jan 2025 to Apr 2026; GCash grew about 3%.
  - 41% abandon a purchase if their preferred method is missing.
  - Discounts and cashback are the top reason to switch away from cash.
- Conflicting estimates:
  - IDC for 2C2P: wallets 28%, domestic 24%, cash and other 22%, cards 21%, BNPL 5% [S24].
  - Cloud Ecommerce via Unbox.ph: GCash 38%, Maya 16%, ShopeePay 10%, cards 25%, COD 11% [S25].
- BSP: digital payments were 57.4% of retail payment volume in 2024; target 70% by 2028 [S23].

#### PH-Q2 National schemes (QR Ph, InstaPay, PESONet)

Official naming, verified on bsp.gov.ph [S29][S30][S31]:
- **QR Ph** is now the brand **only for person-to-merchant (P2M)** payments.
- Person-to-person QR codes are **"InstaPay QR"** (formerly "QR Ph P2P").
- Both remain under the QR Ph technical standard, and interoperability is unchanged.
- BSP's reason: consumers paid merchants with P2P QR codes and incurred transfer fees [S30].

| Scheme | What it is | Operator / regulator | Merchant fee (small merchants) | Can an individual receive? | 2024-2026 changes |
|---|---|---|---|---|---|
| **QR Ph** (P2M) | National EMVCo-based QR standard (Nov 2019). P2M pilot 30 Apr 2021, full launch 12 Oct 2021. Adoption mandatory under BSP Circular 1055. Settles over InstaPay [S31] | Industry body Philippine Payments Management, Inc. (PPMI) under BSP oversight [S31]. InstaPay/PESONet clearing operators merged into Payment(s) Network of the Philippines Inc. (PNPI) from 1 Jun 2026 (news; exact name **unverified**) [S32][S33] | BSP FAQ (2021): payers pay nothing; providers "may or may not charge reasonable fees" to merchants [S31]. Circular 1238 + M-2026-025 (17 Jun 2026): small merchants should not be charged for receiving digital payments [S34]. PayMongo says it is effective 4 Jul 2026, with a micro test of up to ₱250k monthly gross receipts (secondary, **unverified**) [S35]. PayMongo's public rate is still QR Ph 1.34% + VAT [S53] | P2M is designed for MSMEs "or even informal businesses" [S31]. Circular 1238 allows low-risk micro and informal merchants to onboard with a national ID or any valid ID [S36]. Any individual can receive via **InstaPay QR** to a personal bank or e-wallet account, but BSP now steers merchant payments to QR Ph [S30] | 29 Jul 2026: formal rebrand [S30]. May 2026: M-2026-017 on sub-merchant data and QR misuse (secondary) [S35]. QR Ph to June 2026: 2.53B transactions, ₱1.14T (PNPI via GMA) [S32]. Alipay+ is enabled on QR Ph for foreign wallets [S52] |
| **InstaPay** | Real-time 24/7 low-value EFT between participating banks and e-money issuers. **Max ₱50,000 per transaction**; the receiver is not charged and gets the full amount [S29a] | PPMI under BSP; settled in PhilPaSS [S29a] | The sender's institution sets the fee; receiving is free [S29a]. Jul 2026: GCash and Maya cut the fee from ₱15 to ₱10; BPI waives InstaPay/PESONet fees (news snippets) [S37] | Yes: individuals, businesses, government [S29a] | M-2026-025 lifted the 2021 fee moratorium; fees must be cost-based [S34]. 29 Jul 2026: InstaPay Cash-In launched [S32]. InstaPay for Business: ₱500k per transaction, business/corporate senders only, for B2C/B2B **disbursements**; 6 participants as of 19 Nov 2026 [S38] |
| **PESONet** | Batch EFT, same-day credit, **no scheme limit**, banking days [S29a] | PPMI under BSP; clearing by PCHC, now within PNPI (news) [S32][S33] | Sender fee set by the bank [S29a] | Yes | 29 Jul 2026: **Direct Debit PH** (recurring mandates; pilots BDO, BPI, RCBC, Chinabank) [S32] |

PayMongo public pricing (VAT-exclusive, accessed 2026-12-16) [S53]:

| Method | Fee |
|---|---|
| QR Ph | 1.34% (2.23% with instant settlement) |
| GCash | 2.23% |
| Maya | 1.79% |
| GrabPay | 1.96% |
| ShopeePay | 1.70% |
| Cards (local) | 3.125% + ₱13.39 |
| Direct online banking | 0.71% or ₱13.39 |
| BillEase | 1.34% |

Interpretation:
- The merchant-grade rail for a builder is **dynamic QR Ph through a gateway**, with an order-specific amount and a webhook confirmation.
- Whether micro sellers can get it free under Circular 1238 depends on gateway implementation (**unverified**). Watch this: it could make QR Ph the cheapest default.

#### PH-Q3 E-wallets and BNPL (status as of Dec 2026)

| Provider | Type | Status | Evidence |
|---|---|---|---|
| GCash | Wallet | Mynt (Globe/Ayala/Ant). 39.1M MAU in 2025, about 90M registered, ₱17.0T payments GTV 2025 [S41]. Listed on the PSE 20 Oct 2026 as "GCASH" [S42]. Claims 5.6M merchants and social sellers incl. 3.2M MSMEs as of 31 Mar 2026 (investor page 401; snippet only, **unverified**) [S54] | [S41][S42][S54] |
| Maya | Wallet + digital bank | Active; Maya Bank about 10.7M bank customers end-2025 (search snippet, **unverified**) | snippet only |
| ShopeePay, GrabPay | Wallets | Active: listed on PayMongo pricing [S53]; ShopeePay is an InstaPay Cash-In participant [S32] | [S53][S32] |
| BillEase | BNPL | Active. Targets 50% loan growth in 2026 after a rural-bank acquisition (snippet) [S56]. Also on PayMongo and in Maya Business via QR Ph [S43][S53] | [S43][S53][S56] |
| SPayLater, Home Credit, Atome | BNPL | Active per fintechnews.ph (Jan 2026) [S43] | [S43] |
| GGives (GCash), Maya Easy Credit | BNPL / credit | Not checked in this pass: **unverified** | n/a |

#### PH-Q4 How small independent sellers get paid

- **Personal GCash/Maya or InstaPay QR, with a screenshot as proof, is common.**
  - BSP's own rebrand FAQ says people were paying merchants with P2P QR codes [S30].
  - Fake GCash receipt templates were sold on Facebook; GCash advises checking the reference number (Unbox.ph, 2024-07-19) [S26]. A 2024 arrest involved a fake receipt for over ₱157,000 of clothing (snippet) [S27].
  - Quishing: GCash says it blocked over 4,900 fraudulent merchants (sponsored, 2026) [S28]. GCash warned of fake stores and payment links on 14 Dec 2026 (snippet) [S58].
- **COD via couriers, with bogus buyers.** NinjaVan (2023) describes fake identities and addresses on COD orders, refusals and false non-delivery claims. Advice: prepayment, COD caps and buyer verification [S51].
- **Scam scale:** PNP-ACG recorded 743 online-selling scam incidents from Jan to Oct 2026, the top cybercrime category [S47].
- Interpretation:
  - Fraud runs both ways. Sellers get fake receipts and bogus COD buyers. Buyers fear prepaying unknown sellers by GCash.
  - A store with gateway-verified QR Ph/wallet checkout and order-status messages addresses both sides.

#### PH-Q5 Shopper trust

- About 23% of PH e-commerce value is still COD; 12% of consumers will not leave cash; cashback and discounts are the top switching lever (Xendit 2026) [S21][S22].
- A 2023 survey (300 respondents, ABS-CBN) reportedly found 71% prefer COD because they distrust the product. Search snippet only, 403 on fetch: **unverified, 2023**.
- An ABS-CBN expert (2023) advised buyers to choose COD over prepaying via GCash or Maya (snippet) [S57].
- Interpretation: COD must be offered for unknown small stores in the PH. Digital options should look official (QR Ph merchant logo, branded GCash/Maya checkout), not a personal QR in a chat.

#### PH-Q6 Cross-border

- PPMI and Alipay+ enabled Alipay+ wallets to pay any QR Ph merchant [S52]. Merchant settlement currency is not stated.
- InstaPay is PHP-only and domestic [S29a].
- Interpretation: relevant only to tourist-facing sellers. Regional QR links for the PH (e.g. Project Nexus) are **unverified** in this pass.

## 3) Sources

S1. https://fintechnews.sg/128337/e-commerce/southeast-asia-payment-methods-2026-global-payments-report/ (Fintech News Singapore, 2026-04-03, updated 2026-04-15)
S2. https://www.antom.com/us/guides/markets/indonesia (Antom, undated; accessed 2026-12-16)
S3. https://gazetinternational.com/digital-wallets-overtake-cash-and-cards-in-indonesias-e-commerce-market/ (Gazet International, 2026-07-17)
S4. https://www.akurat.co/keuangan/900390/60-persen-pembelian-konsumen-ri-pakai-dompet-digital-siapa-pemain-utamanya (Akurat, 2026-10-21), reporting the Xendit + Cube report. The primary PDF returned 403.
S5. https://investortrust.id/market/119428/missing-payment-options-cost-online-merchants-sales-as-51-of-indonesian-shoppers-abandon-carts (Investortrust, Oct 2026; snippet)
S6. https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx (Bank Indonesia, undated; accessed 2026-12-16)
S7. https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-QRIS.aspx (Bank Indonesia, 2026-10-13)
S8. https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2815926.aspx (Bank Indonesia, 2026-08-17)
S9. https://ekonomi.bisnis.com/read/20241016/9/1808129/mulai-1-desember-2024-transaksi-qris-maksimal-rp500000-bebas-biaya-di-pedagang-kecil (Bisnis.com, 2024-10-16; snippet)
S10. https://www.ocbc.id/id/article/2026/12/01/biaya-transfer-bi-fast (OCBC Indonesia, 2026-12-02)
S11. Midtrans individual registration (KTP): search summary only; **unverified**
S12. https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-penggunaan-fitur-bifast.aspx (Bank Indonesia, 2026-01-27); https://www.cnbcindonesia.com/tech/20260219121738-37-712091/bi-fast-punya-3-fitur-baru-begini-cara-pakainya (CNBC Indonesia, 2026-02-19)
S13. https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2816226.aspx (Bank Indonesia, 2026-08-19)
S14. https://midtrans.com/id/pricing (Midtrans, undated, accessed 2026-12-16)
S15. https://databoks.katadata.co.id/en/technology-telecommunications/statistics/6b00136df30fa/e-wallets-primary-payment-method-for-indonesian-e-commerce-consumers-in-2025 (Katadata Databoks, 2026-11-20)
S16. https://2c2p.com/blog/indonesia-payment-methods (2C2P, 2026-05-26)
S17. https://www.cnbcindonesia.com/market/20260113082606-17-701822/pakai-qris-ada-biaya-admin-ini-penjelasan-bi (CNBC Indonesia, 2026-01-13)
S18. https://www.bca.co.id/id/informasi/awas-modus/2025/04/09/09/32/awas-modus-bukti-transfer-palsu-ini-tips-keamanannya (BCA, 2025-04-09)
S19. Search results, not opened: OCBC 2025-09-19; Bank Mandiri undated; Katadata undated; CNBC Indonesia 2025-07-29 (URLs in the earlier draft: ocbc.id/.../waspada-modus-bukti-transfer-palsu...; bankmandiri.co.id/en/waspada-modus-bukti-transfer-palsu...; katadata.co.id/info/6b1237b76a7c2/...; cnbcindonesia.com/tech/20250729151855-37-653243/...)
S20. https://www.antom.com/us/guides/markets/philippines (Antom, undated, accessed 2026-12-16)
S21. https://tribune.net.ph/2026/10/20/cash-on-delivery-still-dominates-phl-online-shopping (Daily Tribune, 2026-10-21)
S22. https://context.ph/2026/10/15/cash-still-accounts-for-a-fourth-of-ph-e-commerce-sales/ (Context.ph, 2026-10-15)
S23. https://coingeek.com/digital-payments-rise-but-cash-still-leads-in-the-philippines/ (CoinGeek, 2026-04-10)
S24. https://2c2p.com/blog/philippines-payment-methods (2C2P, 2026-06-19)
S25. https://unbox.ph/news/gcash-ecommerce-2026/ (Unbox.ph, 2026-04-06)
S26. https://unbox.ph/news/fake-gcash-receipts/ (Unbox.ph, 2024-07-19)
S27. https://pop.inquirer.net/365264/ (Inquirer POP, date not confirmed); https://mb.com.ph/2024/9/3/cops-arrest-woman-who-duped-online-seller-via-fake-receipt (Manila Bulletin, 2024-09-03; 403)
S28. https://www.philstar.com/banking/2026/04/23/2523046/gcash-upholds-zero-tolerance-quishing-scam-blocks-fake-illegal-sites (Philstar, sponsored, 2026)
S29. https://www.bsp.gov.ph/SitePages/PaymentsAndSettlements/PaymentsAndSettlements.aspx (BSP, accessed 2026-12-16)
S29a. https://www.bsp.gov.ph/PaymentAndSettlement/FAQ_Instapay.pdf (BSP InstaPay FAQ sheet, undated, accessed 2026-12-16)
S30. https://www.bsp.gov.ph/Media_And_Research/Primers%20Faqs/FAQs-QR-Ph-Rebranding.pdf (BSP, as of 2026-07-29)
S31. https://www.bsp.gov.ph/Media_and_Research/Primers%20Faqs/QR_Ph_P2M_FAQs.pdf (BSP, Oct 2021)
S32. https://www.gmanetwork.com/news/money/economy/996620/bsp-ppmi-roll-out-direct-debit-ph-expand-instapay/story/ (GMA News, 2026-07-29)
S33. https://mb.com.ph/2026/06/02/philippines-unifies-digital-banking-with-instapay-pesonet-operators-merger (Manila Bulletin, 2026-06-02; 403, snippet only)
S34. https://www.gmanetwork.com/news/money/economy/991913/bsp-rolls-out-rules-for-lower-digital-transfer-fees-free-payments-for-small-merchants/story/ (GMA News, 2026-06-18)
S35. https://www.paymongo.com/blog/bsp-updates-2026 (PayMongo, 2026-08-05)
S36. https://www.philstar.com/entertainment/2026/06/23/2537065/bsp-wants-more-informal-sellers-accept-digital-payments (Philstar, 2026-06-23)
S37. Snippets: https://mb.com.ph/2026/07/05/gcash-slashes-bank-transfer-fee-to-10 (2026-07-05); https://mb.com.ph/2026/06/29/bpi-to-waive-instapay-pesonet-fees-permanently-starting-july-1 (2026-06-29)
S38. https://www.bsp.gov.ph/Media_And_Research/Primers%20Faqs/FAQs-InstaPay-for-Business.pdf (BSP, as of 2026-11-19)
S39. https://www.ipsos.com/sites/default/files/ct/news/documents/2026-03/Press%20Release%20IPSOS%20Research%20%28Digital%20Wallet%202026%29%20%2823%20Feb%202026%29%20%281%29.pdf (Ipsos Indonesia, 2026-02-23)
S40. https://keuangan.kontan.co.id/news/ojk-implementasi-ketentuan-analisis-kelayakan-calon-debitur-bnpl-berjalan-baik (Kontan, 2026-09-15)
S41. https://mynt.com.ph/newsroom/gcash-parent-mynt-submits-sec-registration-statement-pse-listing-application-for-proposed-ipo (Mynt, 2026-06-27)
S42. https://www.gmanetwork.com/news/money/companies/1002054/gcash-rallies-40m-users-ahead-of-mynt-s-ipo/story/ (GMA News, 2026-09-11)
S43. https://fintechnews.ph/top-bnpl-philippines/ (Fintech News Philippines, updated 2026-01-07)
S44. https://data.goodstats.id/statistic/metode-pembayaran-tunai-dominasi-transaksi-e-commerce-2024-smjEM (GoodStats, 2025-12-13, citing BPS Statistik E-Commerce 2024, released 2025-11-28: https://www.bps.go.id/id/publication/2025/11/28/647323224ecc656c2933571b/statistik-e-commerce-2024.html, 403 on fetch). 2023 figures from a search snippet of https://data.goodstats.id/statistic/mayoritas-e-commerce-indonesia-masih-andalkan-pembayaran-tunai-DEFen
S45. https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx (Bank Indonesia, 2026-11-11, updated 2026-11-19)
S46. https://www.jpnn.com/news/gopay-merchant-hadirkan-fitur-tagih-via-qris-penjual-kini-makin-praktis-terima-pembayaran (JPNN, 2026-06-11)
S47. https://tribune.net.ph/2026/11/25/online-selling-scams-top-pnp-cybercrime-list (Daily Tribune, 2026-11-25)
S48. https://data.goodstats.id/statistic/64-publik-ri-pilih-cod-untuk-belanja-online-PXZsk (GoodStats, 2025-08-09, citing Jakpat)
S49. https://www.metrotvnews.com/read/NgxCDwpR-90-transaksi-di-pakai-sistem-cod-tapi-banyak-yang-iseng (Metro TV News, 2025-09-05)
S50. https://www.fortuneidn.com/finance/penjual-perlu-tahu-ini-4-tips-aman-bertransaksi-cod-saat-harbolnas-00-4vfn9-fv931h (Fortune IDN, 2023-11-03)
S51. https://blog.ninjavan.co/en-ph/how-to-avoid-bogus-buyers/ (Ninja Van PH, 2023-10-04)
S52. https://www.sunstar.com.ph/davao/ppmi-alipay-expand-qr-ph-connecting-filipino-businesses-with-global-consumers (SunStar, date not captured; accessed 2026-12-16)
S53. https://www.paymongo.com/pricing (PayMongo, undated, accessed 2026-12-16)
S54. https://mynt.com.ph/investor-relations/investment-case (Mynt; 401 on fetch; search snippet only)
S55. Search snippets on Grab-GoTo (Stocktwits/Bloomberg, Mar 2026; AK&M, Jan 2026); not opened
S56. https://mb.com.ph/2025/11/20/billease-eyes-50-loan-growth-in-2026-following-rural-bank-acquisition (Manila Bulletin, 2025-11-20; snippet)
S57. https://www.abs-cbn.com/news/11/25/23/expert-only-shop-on-legit-sites-to-prevent-scams-choose-cod (ABS-CBN, 2023-11-25; snippet); https://abs-cbn.com/life/05/04/23/survey-pinoys-prefer-cod-when-online-shopping (ABS-CBN, 2023-05-04; 403)
S58. https://insiderph.com/gcash-warns-of-holiday-scams-as-online-shopping-and-payments-rise (InsiderPH, 2026-12-14; snippet)

### Local-language queries used (this session)

- Bahasa Indonesia:
  - "OJK aturan paylater 2026 usia minimal penghasilan Rp3 juta BNPL Kredivo Akulaku"
  - "dompet digital paling banyak digunakan 2026 survei GoPay DANA OVO ShopeePay pangsa pengguna"
  - "BPS Statistik eCommerce 2025 metode pembayaran usaha e-commerce transfer bank tunai COD dompet digital persen"
  - "BPS survei e-commerce usaha menerima pembayaran COD persen transfer dompet digital"
  - "BPS statistik e-commerce 2024 media penjualan pesan instan media sosial marketplace persen usaha"
  - "penjual online Instagram WhatsApp pembayaran transfer manual konfirmasi bukti transfer repot cek mutasi UMKM 2025 2026"
  - "survei alasan konsumen memilih COD takut penipuan kepercayaan toko online 2025 2026 persen"
- Filipino/Taglish: "bogus buyer COD online seller lugi GCash bayad muna Facebook seller reklamo 2025 2026"
- Earlier interrupted session: queries were not logged. Its Bahasa sources (S7, S9, S10, S12, S17, S18, S19) show Indonesian-language searches on QRIS MDR, BI-FAST fees and "bukti transfer palsu".

## 4) Gaps and open questions

- The WebSearch budget ran out (shared limit). Trust and cross-border sections rely on fewer sources, and **Filipino-language coverage is thin** (one query).
- Worldpay GPR 2026 figures are via secondary sources; the PDF was not opened.
- The **unit of the BPS 2024 payment split** (share of businesses vs transactions) is not confirmed. The BPS site returned 403.
- The text of **BSP Circular 1238** was not opened. Still to confirm: the micro-merchant threshold (₱250k/month per PayMongo), the effective date, and whether it applies to gateway (PayMongo/Xendit) QR Ph fees, since PayMongo still lists 1.34%.
- Not checked in this pass:
  - Merchant onboarding for unregistered individuals (no DTI/BIR) at PayMongo, Xendit PH and Maya Business.
  - The same for Indonesian gateways (KTP-only).
- Not verified: QRIS Antarnegara partner list; Project Nexus / ASEAN links for QR Ph; Maya user numbers; GGives status; LinkAja status; DANA/OVO ownership changes in 2026.
- No national figure exists for "transfer plus screenshot" social selling in either country. A short seller survey or interviews would fill this.
