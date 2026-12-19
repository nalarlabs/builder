# Team actions: human tasks after Checkpoint 1

Date: 2026-12-19. Status: drafts only. Nothing here has been sent, submitted or signed up for. A human must review each draft, fill the placeholders and send it.

**Decisions this serves:** Thailand and Indonesia together, one product with a country pack per market. Payment model (a): sellers bring their own gateway, order-linked QR with auto-confirm (PromptPay in TH, QRIS in ID), bank transfer and COD as fallbacks, we never hold funds, subscription only. Model (b) (sub-merchant platform) is the target at about 1,000 merchants [payments.md 3.4, summary.md 8].

**Placeholders:** `[Owner]`, `[Company]`, `[Your name]`, `[Title]`, `[Phone]`. Do not invent addresses. For every vendor, find the sales, partnership or support form on the official site.

**Timing key:** Phase 2 is PRD, prototype and seller interviews, before the Phase 3 build. "P2-W1" means week 1 of Phase 2.

**Citation key:** doc and section, then the source tag from that doc. Tags like [GI-S6] map to URLs in `docs/research/payments.md` (Sources) and `docs/research/notes/`. Anything the docs did not verify is marked "unverified".

---

## Summary table

| # | Task | Owner | Due | Status |
|---|---|---|---|---|
| 1.1 | Email Pay Solutions (Payso), TH | [Owner] | P2-W1 | Not started |
| 1.2 | Email Omise (Opn), TH | [Owner] | P2-W1 | Not started |
| 1.3 | Email Stripe Thailand | [Owner] | P2-W1 | Not started |
| 1.4 | Email Xendit (ID, with TH questions) | [Owner] | P2-W1 | Not started |
| 1.5 | Email Midtrans, ID (English, optional Indonesian version) | [Owner] | P2-W1 | Not started |
| 1.6 | Optional: email DOKU, ID (added by research) | [Owner] | P2-W2 | Not started |
| 2 | Shopee Open Platform partner application | [Owner] | Start P2-W1, submit by P2-W2 | Not started |
| 3 | Competitor trial sign-ups (TH and ID) | [Owner] | P2-W1 to P2-W3 | Not started |
| 4.1 | Legal brief to Thai counsel | [Owner] | Send P2-W1, answer before Phase 3 build | Not started |
| 4.2 | Legal brief to Indonesian counsel | [Owner] | Send P2-W1, answer before Phase 3 build | Not started |

---

## 1. Gateway conversations

**Why this section exists:** Payments onboarding is risk 5 in summary.md section 5. No regional gateway makes individual sign-up easy, and Decision 2 authorises conversations to get written confirmation. The answers set which gateways go in the TH and ID country packs and when model (b) can start.

**Rules for all gateway emails**
- Send from a company address. Use the team's company details only, no personal data of sellers.
- Ask for answers in writing. Save every reply in `docs/research/notes/` or a shared folder, with the date.
- Do not accept any terms or sign any agreement while only exploring. Escalate to the founders.
- Record answers in the "Gateway answers log" at the end of this section.

### 1.1 Pay Solutions (Payso), Thailand

- [ ] **Send email to Pay Solutions** | Owner: [Owner] | Due: P2-W1
- **Why:** Payso is the Thai gateway the research found most open to individuals ("yes with channel limits") [payments.md 2.1, GV-13: https://payso.co/en/service-eligibility-policy]. PromptPay 1.35% (min THB 5), cards 2.95-3.00%, weekly T+7 settlement [payments.md 2.3, GV-12: https://payso.co/en/pricing]. Its document PDFs were not read, and webhook details are unverified [summary.md 9]. Closes risk 5 (payments onboarding).
- **Contact:** find the sales or partnership form or address on the official site. Official domain in the research: payso.co.
- **Language:** English. A Thai version may land better with a Thai sales team. Ask a Thai-speaking teammate to translate before sending.

**Draft email**

> Subject: Partnership question: PromptPay dynamic QR for sellers on our store builder
>
> Hello Pay Solutions team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Thailand and Indonesia who now sell on Shopee, Lazada and TikTok Shop. Each seller will connect their own payment gateway account to their own store. We will never hold or move seller funds.
>
> We read your pricing and eligibility pages. Before we plan an integration, could you answer these questions in writing?
>
> 1. **Individual sellers.** Can an individual seller who is not a registered company or shop be approved? Which payment channels are open to them (PromptPay, cards, others), and which are limited? What documents are needed, and how long does approval take?
> 2. **Dynamic PromptPay QR.** Does your API create a PromptPay QR per order, with the amount and our order reference? Do you send a webhook when it is paid? Can we verify the webhook signature?
> 3. **Fees.** Please confirm the current fees: PromptPay (we saw 1.35%, minimum THB 5), cards, any monthly or setup fee, refund and chargeback fees.
> 4. **Settlement.** When does money reach the seller (we saw weekly, T+7)? Is a faster option available, and what does it cost?
> 5. **Platform connection.** Can a software platform like ours let each seller connect their own Pay Solutions account, with OAuth or by pasting API keys? Is there a plugin or partner integration route?
> 6. **Partner or referral programme.** Do you have one for software platforms that bring merchants to you? What are the terms?
> 7. **Sandbox.** Can we get a test account to build the integration?
>
> We would like a short call if that is easier. A reply in Thai is also fine.
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### 1.2 Omise (Opn Payments), Thailand

- [ ] **Send email to Omise** | Owner: [Owner] | Due: P2-W1
- **Why:** Omise's two official pages conflict. The live-account page asks an individual for ID card, selfie and passbook [payments.md 2.1, GR-S30: https://docs.omise.co/en/how-do-i-enable-live-account/thailand], but the legal-entity list omits individuals [GR-S29: https://docs.omise.co/what-documents-are-required-for-each-type-of-Legal-Entity/thailand]. PromptPay 1.65%, cards up to 3.65%, payout THB 20 [GR-S28: https://www.omise.co/pricing/thailand]. Its platform tool is Recipients/Transfers only [GR-S39]. Closes risk 5.
- **Contact:** find the sales or partnership form or address on the official site. Official domain in the research: omise.co (the research also names Opn).
- **Language:** English. A Thai version may land better.

**Draft email**

> Subject: Can individual sellers be approved? PromptPay QR with webhooks for our store builder
>
> Hello Omise (Opn) team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Thailand and Indonesia. Each seller will use their own Omise account inside their own store. We will not hold funds.
>
> Your public pages seem to disagree on individuals. The "enable live account" page for Thailand lists an ID card, selfie and bank passbook for an individual. The "documents required for each type of legal entity" page does not list individuals. Please clarify in writing:
>
> 1. **Individual sellers.** Can an unregistered individual (not a company, not a registered shop) get a live account in Thailand? If yes, which payment channels are open to them? If not, what is the smallest entity type accepted (for example a registered sole proprietor)?
> 2. **Dynamic PromptPay QR.** Does the API create a PromptPay QR per order with amount and reference? Which webhook event confirms payment? Is it signed?
> 3. **Fees.** Please confirm PromptPay (we saw 1.65%), cards (up to 3.65%), the payout fee (THB 20), and any monthly fee.
> 4. **Settlement.** What are the settlement times for PromptPay and cards?
> 5. **Platform connection.** Can a software platform let sellers connect their own Omise accounts (OAuth or API keys)? We saw that your platform tools are Recipients and Transfers. Is there something else for connecting existing merchants?
> 6. **Partner or referral programme.** Is there one, and what are the terms?
> 7. **Sandbox.** Can we use test mode to build the integration?
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### 1.3 Stripe Thailand

- [ ] **Send message to Stripe Thailand sales or Stripe Connect sales** | Owner: [Owner] | Due: P2-W1
- **Why:** Stripe TH lists an "Individual" account type [payments.md 2.1, GR-S11: https://docs.stripe.com/_endpoint/get-requirement-selections-for-platform-country?platformCountry=SG]. PromptPay 1.65%, cards 3.65% + THB 10 [GR-S18: https://stripe.com/th/pricing]. Stripe Connect TH is the model (b) route to test at about 1,000 merchants. Under "Stripe handles pricing" the platform pays THB 60 per active account per month plus 0.25% of payouts (payments.md 3.1, GR-S18). Whether Stripe really accepts unregistered individuals in practice is unverified.
- **Contact:** find the sales form on the official Thailand site. Official domain in the research: stripe.com/th.
- **Language:** English. A Thai version may land better.

**Draft email**

> Subject: Stripe Thailand and Stripe Connect for a store builder serving individual sellers
>
> Hello Stripe team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Thailand and Indonesia. We plan two stages:
>
> - **Stage 1 (now):** each seller connects their own Stripe account to their store. We never hold funds.
> - **Stage 2 (at about 1,000 merchants):** we may become a Stripe Connect platform and onboard sellers ourselves.
>
> Please answer in writing:
>
> 1. **Individuals in Thailand.** Stripe's documentation lists an "individual" business type for Thailand. In practice, can an individual who has no company or shop registration get a live account? Which documents are needed? Which payment methods are enabled for them (PromptPay, cards)?
> 2. **PromptPay.** Can we create a PromptPay QR per order with amount and metadata, and confirm payment by webhook? Any limits for new or individual accounts?
> 3. **Fees.** Please confirm PromptPay (we saw 1.65%) and cards (3.65% + THB 10), and any extra fee for non-card methods.
> 4. **Settlement.** What are the payout timings for a new Thai account?
> 5. **Stage 1: connect existing accounts.** What is the recommended way for a platform to let sellers link their own existing Stripe accounts (Connect OAuth or Standard accounts)? Does a platform pay anything for this?
> 6. **Stage 2: Stripe Connect in Thailand.** Is Connect available to a platform in Thailand? Can we onboard individual sub-merchants as Express or Custom accounts? What are the fees (we saw THB 60 per active account per month plus 0.25% of payouts, under "Stripe handles pricing")? Who carries refund, dispute and negative-balance risk under direct charges?
> 7. **Entity.** Our company is [Company]. Does the platform need to be a Thai entity for Connect? Please state the requirement.
> 8. **Partner or referral programme.** Is there one for software platforms?
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### 1.4 Xendit (Indonesia first; Thailand questions included)

- [ ] **Send email to Xendit sales or partnerships** | Owner: [Owner] | Due: P2-W1
- **Why:** Xendit direct accounts refuse individuals in Indonesia as of 2026-12-04 [payments.md 2.1, GI-S6: https://docs.xendit.co/docs/indonesia-business-documents.md]. Thai direct accounts are also a "no" (snippet only) [GV-25: https://help.xendit.co/hc/en-us/articles/60834562399001-How-do-I-migrate-from-GB-Prime-to-a-Xendit-account]. xenPlatform is the model (b) route, but the research found **conflicting docs**: the sub-account API doc (2026-07-09) allows INDIVIDUAL in ID, PH and TH, not MY or VN [GR-S9: https://docs.xendit.co/apidocs/create-account-v3.md], while two help-centre notes say xenPlatform excludes individuals in TH and MY [GV-25][GV-28] (payments.md 2.2). Official pricing returned 403, so fees are unverified. Reviewers report rejections after months of integration (1.7/5 on 18 Trustpilot reviews) [GR-S46]. Closes risk 5.
- **Contact:** find the sales or partnership form or address on the official site. Official domain in the research: xendit.co.
- **Language:** English is fine.

**Draft email**

> Subject: xenPlatform for a store builder: individual sub-accounts and QRIS (Indonesia, later Thailand)
>
> Hello Xendit team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Indonesia and Thailand. Our sellers are mostly micro and small businesses, many without a company registration.
>
> We read your documents and found conflicting statements, so we would like written answers.
>
> **A. Direct accounts.** Your Indonesia business-documents page (updated 2026-12-04) says individuals are not accepted for direct accounts.
> 1. Please confirm this. What is the smallest registered type accepted (for example CV, UD, or an individual with NIB)? Which documents are required, and how long does approval take?
>
> **B. xenPlatform sub-accounts.** The Create Account v3 API doc (2026-07-09) lists INDIVIDUAL as a business type for Indonesia, the Philippines and Thailand. A help-centre article suggests xenPlatform excludes individuals in Thailand and Malaysia.
> 2. Can a platform onboard **individual** sub-merchants (no company) in Indonesia today? In Thailand? Please state which of the two statements is correct.
> 3. What KYC is done by Xendit and what by us? What are the limits for individual sub-accounts?
> 4. What do xenPlatform and sub-accounts cost (we saw about IDR 25,000 per active sub-account per month, from a snippet, unverified)? Is there a minimum monthly fee (we saw USD 50 from month 2 in your docs)?
> 5. Who carries refund, chargeback and fraud liability: the platform or the sub-account?
> 6. Does our company ([Company], registered in [Country]) need a local entity to be a platform in Indonesia or Thailand?
>
> **C. QRIS and webhooks.**
> 7. Can we create a dynamic QRIS per order with the order reference, and receive a signed webhook when paid? Which QRIS fee applies (we saw 0.7% on other gateways, and Bank Indonesia has a 0% tier for micro merchants up to IDR 500,000)? Can a micro seller keep the 0% tier through Xendit?
> 8. What are the settlement times for QRIS, virtual accounts and e-wallets?
>
> **D. Phase 1 model: sellers bring their own account.**
> 9. Can sellers who already have a Xendit account connect it to our platform (API keys or OAuth) with no platform fee?
> 10. Do you have a partner or referral programme for software platforms? What are the terms and rates?
>
> **E. Thailand.**
> 11. Are Thai merchants accepted, and does PromptPay support dynamic QR with webhooks? Which merchant types?
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### 1.5 Midtrans (Indonesia)

- [ ] **Send email to Midtrans** | Owner: [Owner] | Due: P2-W1
- **Why:** Midtrans accepts KTP alone for bank transfer, GoPay and QRIS, but cards need NPWP, and the docs page conflicts [payments.md 2.1, GI-S3: https://docs.midtrans.com/docs/what-are-the-legal-documents-required-for-midtrans-account-registration, GI-S5: https://midtrans.com/passport]. Midtrans **prohibits processing for unregistered sub-merchants** [payments.md 2.3, GI-S43: https://docs.midtrans.com/docs/can-all-types-of-businesses-accept-payments-through-midtrans, 2026-06-04], and has no platform product. So we must confirm that a seller using their own Midtrans account inside our store builder is fine. QRIS 0.7%, VA IDR 4,000, GoPay and ShopeePay 2%, cards 2.9% + IDR 2,000 [GI-S2: https://midtrans.com/id/pricing]. Withdrawal only for transactions settled 3+ business days earlier [GI-S4].
- **Contact:** find the sales or support form or address on the official site. Official domain in the research: midtrans.com.
- **Language:** English is fine. An optional Indonesian version follows the English one.

**Draft email (English)**

> Subject: Is it allowed for sellers to use their own Midtrans account inside a store builder?
>
> Hello Midtrans team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Indonesia. Each seller will connect their **own** Midtrans account (using their own server and client keys) to their own store. We will never hold seller funds, never open accounts for sellers, and never process payments on a seller's behalf.
>
> We read that Midtrans does not allow processing for unregistered sub-merchants. We want to be sure our model is allowed. Please answer in writing:
>
> 1. **Our model.** Is it allowed for a seller to use their own Midtrans account inside a third-party store builder like ours? Is any registration, approval or agreement needed from us as the software provider?
> 2. **Individual sellers.** Your documentation says a KTP alone is enough for bank transfer, GoPay and QRIS, and that cards need an NPWP. Other pages differ. What exactly can an individual with only a KTP activate today? What is the review time?
> 3. **Dynamic QRIS and webhooks.** Can we create a dynamic QRIS per order with the order ID, and receive a signed HTTP notification when it is paid? Does this work for individual accounts?
> 4. **Fees.** Please confirm the current rates: QRIS (we saw 0.7%), virtual account (IDR 4,000), GoPay and ShopeePay (2%), cards (2.9% + IDR 2,000). Is there a monthly fee?
> 5. **Settlement.** What are the settlement times by method? We saw that withdrawal is possible only for transactions settled 3 or more business days earlier. Please confirm.
> 6. **Plugin or partner listing.** Is there a partner or plugin programme for platforms that integrate Midtrans for many merchants? Is there a referral arrangement?
> 7. **Micro QRIS tier.** For merchants under Bank Indonesia's 0% micro QRIS tier (up to IDR 500,000), does Midtrans pass this through?
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

**Optional Indonesian version (Bahasa Indonesia)**

> Subjek: Apakah penjual boleh memakai akun Midtrans sendiri di dalam pembuat toko online?
>
> Halo tim Midtrans,
>
> Saya [Your name], [Title] di [Company]. Kami membangun pembuat website toko online untuk penjual kecil di Indonesia. Setiap penjual akan menghubungkan akun Midtrans **miliknya sendiri** (dengan server key dan client key sendiri) ke tokonya sendiri. Kami tidak akan memegang dana penjual, tidak membuka akun untuk penjual, dan tidak memproses pembayaran atas nama penjual.
>
> Kami membaca bahwa Midtrans melarang pemrosesan untuk sub-merchant yang belum terdaftar. Kami ingin memastikan model kami diizinkan. Mohon jawab secara tertulis:
>
> 1. **Model kami.** Apakah boleh penjual memakai akun Midtrans sendiri di dalam pembuat toko pihak ketiga seperti kami? Apakah kami sebagai penyedia perangkat lunak perlu mendaftar, mendapat persetujuan atau menandatangani perjanjian?
> 2. **Penjual perorangan.** Dokumentasi menyebut KTP saja cukup untuk transfer bank, GoPay dan QRIS, sedangkan kartu perlu NPWP. Halaman lain berbeda. Apa yang persisnya bisa diaktifkan perorangan dengan KTP saja? Berapa lama proses review?
> 3. **QRIS dinamis dan webhook.** Apakah kami bisa membuat QRIS dinamis per pesanan dengan order ID dan menerima notifikasi HTTP bertanda tangan saat dibayar? Apakah ini berlaku untuk akun perorangan?
> 4. **Biaya.** Mohon konfirmasi tarif terkini: QRIS (kami lihat 0,7%), virtual account (Rp4.000), GoPay dan ShopeePay (2%), kartu (2,9% + Rp2.000). Apakah ada biaya bulanan?
> 5. **Settlement.** Berapa waktu settlement per metode? Kami lihat penarikan dana hanya untuk transaksi yang sudah settle 3 hari kerja atau lebih. Mohon konfirmasi.
> 6. **Program partner atau plugin.** Apakah ada program partner untuk platform yang mengintegrasikan Midtrans untuk banyak merchant? Apakah ada skema referral?
> 7. **QRIS mikro.** Untuk merchant dalam tier QRIS 0% Bank Indonesia (sampai Rp500.000), apakah Midtrans meneruskannya?
>
> Terima kasih,
> [Your name], [Title], [Company], [Phone]

*(Have an Indonesian speaker review this text before sending.)*

### 1.6 Optional: DOKU (Indonesia)

> **Added by research: payments.md names DOKU Personal as the most individual-friendly Indonesian gateway.** The founders did not ask for this email. Send only if the founders agree.

- [ ] **Optional: send email to DOKU** | Owner: [Owner] | Due: P2-W2
- **Why:** DOKU Personal accepts individuals with KTP, selfie and a business-proof photo, capped at 5 transactions or IDR 1M before verification, citizens only [payments.md 2.1, GI-S12: https://docs.doku.com/get-started/activate-business/business-account]. QRIS 0.7% (0% + IDR 1,000 up to IDR 100k from 2026-11-01), VA IDR 4,000, cards 2.8% + IDR 2,000 [GI-S11: https://www.doku.com/en-us/pricing]. QRIS settles T+1, cards T+2-3 [GI-S13]. DOKU Sub-Account v2 and Split Settlement exist, but KYC rules and fees are not stated and individual sub-merchant acceptance is unverified [payments.md 3.2, GI-S14, GI-S15]. It is also the third ID option for model (b).
- **Contact:** find the sales or partnership form or address on the official site. Official domain in the research: doku.com.
- **Language:** English is fine.

**Draft email**

> Subject: DOKU Personal and Sub-Account for sellers using a store builder in Indonesia
>
> Hello DOKU team,
>
> I am [Your name], [Title] at [Company]. We are building a website builder for small online sellers in Indonesia. Sellers will connect their own DOKU account to their own store. We will not hold funds.
>
> 1. **DOKU Personal.** Your docs say individuals can transact before verification, up to 5 transactions or IDR 1,000,000. After verification, what are the limits and what documents are needed? Is a business-proof photo enough for a seller with no NIB or NPWP? Can a seller use DOKU Personal with dynamic QRIS and virtual accounts through the API?
> 2. **Dynamic QRIS and webhooks.** Can we create a dynamic QRIS per order with our order reference and get a signed notification when paid, on DOKU Personal accounts?
> 3. **Fees.** Please confirm QRIS (0.7%, and the change from 2026-11-01: 0% + IDR 1,000 up to IDR 100,000), virtual account (IDR 4,000), cards (2.8% + IDR 2,000), and any monthly fee.
> 4. **Settlement.** Please confirm QRIS T+1 and cards T+2 to T+3.
> 5. **Connect sellers' own accounts.** What is the recommended way for a platform to let sellers connect their own DOKU accounts (API keys or OAuth)?
> 6. **Sub-Account v2 and Split Settlement.** We may later onboard sellers ourselves. Can individuals be sub-accounts? What KYC, limits and fees apply? Who carries chargeback and fraud liability?
> 7. **Partner or referral programme.** Is there one for software platforms?
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### Gateway answers log (fill in as replies arrive)

| Gateway | Date sent | Date answered | Individuals OK? (channels) | Dynamic QR + webhook | Fees confirmed | Settlement | Seller-connect route | Partner terms | Decision |
|---|---|---|---|---|---|---|---|---|---|
| Pay Solutions | | | | | | | | | |
| Omise | | | | | | | | | |
| Stripe TH | | | | | | | | | |
| Xendit | | | | | | | | | |
| Midtrans | | | | | | | | | |
| DOKU (optional) | | | | | | | | | |

---

## 2. Shopee Open Platform partner application

- [ ] **Prepare and submit the Shopee Open Platform partner application** | Owner: [Owner] | Due: start P2-W1, submit by P2-W2
- **Why:** The first success moment is importing a seller's Shopee catalog [summary.md 6 and 8, Decision 4(4)]. Platform dependency is risk 4: Shopee API access needs partner approval and per-shop authorization, and regional seller-eligibility thresholds and ISV approval steps are **unverified**. The official guide at open.shopee.com could not be fetched, and the only sources are third-party integrator pages [summary.md 5 and 9, S59: https://pkg.go.dev/github.com/ultramcu/go-shopee]. Approval is not guaranteed.

**Steps**

1. **Read the official docs first.** Open the Shopee Open Platform site (open.shopee.com is the address named in summary.md S59; check it is the official one) and read the partner registration guide, app types and terms. Note anything about regions, minimum seller counts and ISV (independent software vendor) rules. Do not accept terms yet.
2. **Create the account with a team identity**, not a personal one. Leave the password and any verification code to the person doing the registration.
3. **Prepare these items:**
   - Company details: legal name, country of registration, registration number, address, website, a contact person's work email and phone.
   - App name and short description. Suggested use case: "Catalog import for sellers' own stores. A seller authorises us, and we read their product list (titles, descriptions, images, prices, variants, stock) to create the same products in their own online store. We do not manage orders, chat or ads."
   - Scope requested: read-only product endpoints at first. Ask for order and stock sync only later, with a separate justification.
   - Data use and privacy statement: what we read, why, where it is stored (Singapore, per the tech stack in summary.md 8), retention, deletion on request, no sale of data, no use to compete with the seller on Shopee.
   - Regions: **Thailand and Indonesia** (the two beachhead countries).
   - Screenshots or a short mock of the import flow (from the Phase 2 prototype, when ready).
   - Privacy policy and terms URLs, with [Company] as the operator.
4. **Submit the application** and note the date, reference number and contact for follow-up.
5. **Record in `docs/research/notes/` or the team log:** date, steps taken, what was asked, review time quoted, the answer, the regions approved, rate limits, per-seller authorization flow, and any seller minimums.
6. **Settle the open question** (ISV eligibility for TH and ID) and update summary.md section 9 once the answer is known.
7. **Fallback:** build **CSV and Excel import** as the MVP baseline in any case [summary.md 5, risk 4 mitigation]. Sellers export from Shopee Seller Centre and upload. Test the export format with 2 to 3 real sellers during interviews.

---

## 3. Competitor trial sign-ups

- [ ] **Run hands-on trials of the tools below** | Owner: [Owner] | Due: P2-W1 to P2-W3 (complete before the pitch and the Phase 2 prototype review)
- **Why:** "Nobody has a guardrailed editor" rests on official pages and app listings, not hands-on testing. Editors at LnwShop, Desty, EasyStore and others are untested [summary.md 9; competitors.md section 6 notes]. Trials are needed before the claim goes into a pitch. They also feed the interview risk "5+ of 15 already use LINE MyShop, Tellsell or LnwShop" [summary.md 2].

**Rules**
- Use a **team test identity** (a shared company email, not a founder's personal one).
- **Do not enter real payment details** and do not pay for a plan. Use free tiers or free trials only. If a card is required to start, stop and ask the founders.
- **Read each tool's terms before accepting.** Note anything about data ownership, auto-renewal and cancellation, and fees on sales.
- Do not upload real seller data or copyrighted brand assets. Use made-up products.
- Delete test stores at the end if the tool allows it, and record the date.

**Tools to trial**

| Country | Tool | Why trial it (research) | Price seen (verify on sign-up) | Source |
|---|---|---|---|---|
| TH | LnwShop | 911,313 shops claimed; visual editor and themes, editor type unverified; free plan needs staff activation | THB 242-742 annual prepay | competitors.md V28, V29: https://www.lnwshop.com/pricing |
| TH | Tellsell | New LINE-first store builder; no pricing recorded in the docs, so check on sign-up (unverified) | unverified | market.md [142]; summary.md 9 |
| TH | LINE MyShop | Free, 3.21% payment fee, form-based, no templates; where Thai buyers chat | Free + 3.21% | summary.md S18: https://lineforbusiness.com/th/service/myshop |
| ID and TH | Desty (Mekari) | Free "no coding" store; editor type unverified; omnichannel from Rp25 per order | Store free | competitors.md I7, I7a: https://desty.mekari.com/harga |
| MY, SG, PH (reference) | EasyStore | Only entry plan with marketplace sync; deepest SEA localization | MY RM249 | competitors.md M1: https://www.easystore.co/en-my/pricing |
| ID | Berdu | Cheapest local entry; 14-day trial; product caps | Rp75-795k | competitors.md I2: https://berdu.id/harga |
| ID | Scalev | Ad-driven sellers; funnel builder, HTML mode; prices unverified | unverified | competitors.md I6: https://scalev.id/plan |
| ID | OrderOnline.id | Dated, 50-product cap; activity weak since 2024 (status unverified) | Rp149-499k | competitors.md I4: https://orderonline.id/harga |
| ID | Mayar | Free plan with 3% on physical goods; payment depth; not a store designer | Free; Business Rp349k | competitors.md I9: https://mayar.id/pricing |

*Optional later:* Page365 (TH) and Shopify trial for the phone-editor benchmark [summary.md 4, S45]. Not required now.

**Test script (use for each tool; allow about 60 to 90 minutes)**

1. **Sign-up.** Time from landing page to a published empty store. Note forms, staff activation, trial limits, language.
2. **Build a 5-product store.** Make up 5 products (name, price, 2 images, one with variants). Time it. Count the clicks to add a product and to change the theme. Note the template quality.
3. **Edit on a phone.** Repeat 3 edits on a real phone (change a headline, swap an image, reorder products). Is there an app or does the mobile web work? Note what was impossible.
4. **Try to break the layout.** Paste a very long product name, upload a huge and a tiny image, choose clashing colours, remove a required section, view at 390 px. Note whether guardrails stopped it.
5. **Check undo.** Make 5 changes, undo them one by one, then publish and try to go back to a previous version.
6. **Check chat ordering.** Can a shopper send a cart to LINE (TH) or WhatsApp (ID)? How does the order arrive?
7. **Check payment setup and QR.** Find the payment settings. Which gateways, PromptPay or QRIS options, COD and bank transfer exist? Is there a dynamic QR per order with auto-confirm, or manual slip upload? Stop before entering any real account or card details.
8. **Check marketplace import.** Does it import Shopee, Lazada or TikTok products? On which plan?
9. **Check price.** Record the plan that gives a usable store, the fee on sales, setup fees, and how cancellation works. Note the terms you read before accepting.
10. **Rate and screenshot.** Take screenshots at desktop and mobile (390 px). Score 1 to 5 on the template below.

**Results template (copy one per tool)**

```
Tool:                     Country:                 Date:        Tester: [Owner]
Plan tested / price:
Terms read? (Y/N)  Notable terms (renewal, data, fees on sales):
Sign-up time:             Staff activation needed? (Y/N)
Time to build 5 products: Clicks to add a product:
Editor type (section-based / free canvas / form-only / theme settings):
Phone editing (none / limited / good):         Notes:
Layout broken? How:       Guardrails present? (Y/N)
Undo / version restore:   (none / basic / good)
Chat ordering (LINE / WhatsApp):
Payments: gateways | dynamic QR + auto-confirm? | COD | bank transfer
Marketplace import: (none / CSV / API)   Plan needed:
Design quality (1-5):     Ease for a non-technical owner (1-5):
What they do better than our plan:
What we do better:
Screenshots saved at:
Verdict on our gap claims (confirmed / partly / wrong):
```

---

## 4. Legal opinion: Thailand and Indonesia

**Why this section exists:** Decision 2 says to commission a short legal opinion on the BYO-gateway position for Thailand first, then Indonesia, before launch [summary.md 8]. Only Singapore has a written exclusion for platforms that do not hold funds; in the other five countries, the "low licensing exposure" of model (a) is an Interpretation with no explicit exemption [payments.md 3.1, PM-S-SG2]. Thai legal points (Foreign Business Act, data protection, platform notification) are **unverified** [summary.md 9, market.md section 4]. Indonesia has PSE registration for own stores with checkout (a law-firm claim, enforcement unverified) [summary.md 5 risk 8, S20: https://smartlegal.id/perizinan-berusaha/2026/05/18/tren-tinggalkan-marketplace-bikin-toko-sendiri-wajib-daftar-pse-website/] and GR 33/2026 applies from 2027-01-16 [tech-options.md section on data transfer, source 71: https://www.roedl.com/en/insights/major-data-privacy-development-indonesia-enacts-implementing-regulation-for-the-pdp-law-gr33-2026/].

**Steps for both countries**
1. [ ] Shortlist 2 to 3 local firms per country. Ask the founders and local contacts for referrals. Prefer firms with fintech, e-commerce and tech-startup experience. Do not pick a firm the research quoted as a source of claims without noting the conflict (Smartlegal.id sells PSE registration services).
2. [ ] Send the brief below. Ask for a fixed-fee quote for a short written opinion, and for a call.
3. [ ] Check for conflicts of interest and confidentiality terms before sharing details. Do not share seller personal data.
4. [ ] Log the answers and update `docs/research/payments.md` section 6 and `docs/research/summary.md` section 9.

### 4.1 Thailand: draft brief to local counsel

- [ ] **Send legal brief to Thai counsel** | Owner: [Owner] | Due: send P2-W1; opinion needed before the Phase 3 build and before launch
- **Contact:** the firm's intake form or partner address, found on its official site.

**Draft email**

> Subject: Request for a short legal opinion and fee quote: SaaS store builder, Thailand
>
> Dear [Counsel],
>
> I am [Your name], [Title] at [Company], a company incorporated in [Country]. We are launching a subscription website builder in Thailand for small online sellers who also sell on Shopee, Lazada and TikTok Shop. Please see the facts, then our questions.
>
> **Facts**
> - Sellers build an online store with our software and publish it on their own domain or on ours.
> - Sellers **connect their own payment gateway account** (for example Pay Solutions, Omise or Stripe) to their store. Buyers pay through the seller's gateway. We never hold, receive, route or pay out any money.
> - We show an order-linked PromptPay QR that the gateway or a slip-check service confirms. We also support bank transfer and cash on delivery, which are handled directly between seller and buyer.
> - We earn a flat monthly subscription from the seller. We take no share of sales. We may receive a referral fee from a gateway later (not decided).
> - Orders can be sent to the seller through LINE.
> - Data: seller and buyer data is stored in Singapore.
> - Later stage (about 1,000 merchants): we may onboard sellers as sub-merchants of a licensed provider (for example Stripe Connect).
> - We may or may not set up a Thai entity. We want your view.
>
> **Questions**
> 1. **Payment licensing.** Does our BYO-gateway, never-hold-funds model fall outside Thai payment-service licensing and e-payment rules (Bank of Thailand and the Payment Systems Act)? Does showing a PromptPay QR and confirming payment by a third party's webhook change this? Would receiving a gateway referral fee change it? What changes at the later sub-merchant stage?
> 2. **Foreign business rules.** Does the Foreign Business Act apply to a foreign company that sells SaaS subscriptions to Thai businesses with no Thai entity? What if we hire local staff or use a Thai partner? Is a licence or a Thai entity needed?
> 3. **Platform and e-commerce notifications.** Is any registration or notification needed for a digital platform service provider or for the stores on it (including the e-commerce registration with the Department of Business Development)? Who is responsible for the seller's registration: the seller, or us?
> 4. **Data protection.** Under the PDPA (B.E. 2562), what are our duties as processor for sellers' customer data, and as controller for seller account data? Is storing data in Singapore allowed, and what contract terms (prescribed SCCs) do we need with sellers and sub-processors? Do we need a Thai representative or DPO?
> 5. **Tax on a foreign subscription.** Does Thai VAT on electronic services apply to our subscription, and must we register for VAT? Are there withholding-tax issues for Thai customers paying a foreign company? Are there any invoicing rules?
> 6. **Consumer protection.** What duties does a store builder have under Thai consumer-protection and e-commerce rules: seller identity display, return rights, cash-on-delivery rules (we saw a 5-day courier hold and refund rights), reviews and advertising? What must we build into the product versus put in our terms?
> 7. **Terms.** Please flag any clauses you would require in our seller terms and privacy policy (liability, data processing, prohibited goods).
> 8. **Anything else** you would expect a foreign SaaS provider to check before launching in Thailand.
>
> **What we need:** a short written opinion (about 5 to 8 pages) with plain-language conclusions and risk ratings. Please send a fixed-fee quote, the expected timeline, and the names and seniority of the people who would work on it. We would like a call first, if possible.
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

### 4.2 Indonesia: draft brief to local counsel

- [ ] **Send legal brief to Indonesian counsel** | Owner: [Owner] | Due: send P2-W1; opinion needed before the Phase 3 build and before launch
- **Contact:** the firm's intake form or partner address, found on its official site.
- **Note:** GR 33/2026 applies from **2027-01-16**, so timing is tight. Ask for this item first.

**Draft email**

> Subject: Request for a short legal opinion and fee quote: SaaS store builder, Indonesia
>
> Dear [Counsel],
>
> I am [Your name], [Title] at [Company], a company incorporated in [Country]. We are launching a subscription website builder in Indonesia for small online sellers who also sell on Shopee, Tokopedia and TikTok Shop.
>
> **Facts**
> - Sellers build an online store with our software and publish it on their own domain or ours. Many are individuals without a company.
> - Sellers **connect their own payment gateway account** (for example Xendit, Midtrans or DOKU) to their store. Buyers pay through the seller's gateway (QRIS, virtual account, e-wallet). We never hold, receive, route or pay out money.
> - We also support manual bank transfer and cash on delivery.
> - We earn a flat monthly subscription from the seller and take no share of sales. We may receive a gateway referral fee later (not decided).
> - Orders can be sent to the seller through WhatsApp.
> - Data: seller and buyer data is stored in Singapore.
> - Later stage (about 1,000 merchants): we may onboard sellers as sub-accounts of a licensed provider (for example xenPlatform or DOKU Sub-Account).
> - We may or may not set up an Indonesian entity (PT PMA). We want your view.
>
> **Questions**
> 1. **Payment licensing.** Does our BYO-gateway, never-hold-funds model fall outside Bank Indonesia payment-service rules (PJP licensing) and OJK rules? Do we need any "supporting provider" registration (we saw PBI 10/2025, fit unverified)? Do dynamic QRIS display or a gateway referral fee change this? What changes at the later sub-account stage?
> 2. **Foreign SaaS operating rules.** Do we need an Indonesian entity or licence (including foreign-ownership limits and the business-licensing system) to sell SaaS subscriptions to Indonesian businesses?
> 3. **PSE registration.** A law-firm article (Smartlegal.id, 2026-05-18) says own online stores with checkout must register as an electronic system operator (PSE). Is that correct? Who must register: the seller, us as a platform, or both? Is a foreign PSE private scope registration required for us? What are the deadlines and the penalties (blocking)?
> 4. **Data protection.** Under the PDP Law (Law 27/2022) and GR 33/2026 (applies from 2027-01-16), what are our duties as processor for sellers' customer data and controller for seller account data? Is storing data in Singapore allowed? What transfer mechanism applies (adequacy list, SCC-style clauses), and is the adequacy list issued yet? Is data localisation needed for a private, non-financial platform?
> 5. **Tax on a foreign subscription.** Do we have to collect and remit VAT on electronic services (PMSE) as a foreign provider? What are the registration and invoicing steps, and is there a threshold? Are there withholding-tax issues for Indonesian customers?
> 6. **Consumer protection.** What duties does a store builder have under Indonesian consumer-protection and e-commerce rules (PP 80/2019 and related): seller identity display, return rights, cash-on-delivery, complaint handling? What must the product enforce versus the terms?
> 7. **Platform notification.** Are there any other notification or registration rules for e-commerce platform providers or for stores hosted on them (including a trade ministry notification)?
> 8. **Terms.** Please flag any clauses you would require in our seller terms and privacy policy.
>
> **What we need:** a short written opinion (about 5 to 8 pages, English with an Indonesian summary if needed) with plain conclusions and risk ratings. Please send a fixed-fee quote, the timeline, and the names and seniority of the people who would work on it. We would like a call first, if possible.
>
> Thank you,
> [Your name], [Title], [Company], [Phone]

**Note on the legal items inside these briefs.** Names like PBI 10/2025, PP 80/2019 and the Thai statutes are named here as pointers for counsel. Of these, only PBI 10/2025 (unverified fit) and GR 33/2026 come from the research. PP 80/2019 is not in the research and should be treated as **unverified**; counsel should confirm the correct rule.

---

## Tracking

- Review this file at each weekly check-in during Phase 2. Update the summary table status (Not started / Sent / Answered / Done).
- Anything that changes a decision (an individual sub-merchant refusal, no Shopee ISV access, a licensing red flag) must go to the founders and into the Decisions log in CLAUDE.md.
