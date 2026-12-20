# Payment partnerships

Status: **proposal for founder review** (2026-12-19). It builds on `docs/research/payments.md` and does not repeat it. New research is in `docs/strategy/notes/payments-partnership-notes.md` [PP]. **Not legal advice:** every licence point needs a local lawyer's written opinion before launch.

---

## 1. What we are: a platform of independent stores, not a marketplace

| | (1) Platform of independent stores (Shopify, LnwShop, Berdu) | (2) Our own marketplace (Shopee, Tokopedia) |
|---|---|---|
| What the buyer sees | The seller's own store, with the seller's name and address | One shopping site with many sellers |
| Who the buyer pays | **The seller** | The marketplace, which pays the seller later |
| Who owns the customer | The seller | The marketplace |
| Who brings traffic | The seller | The marketplace |
| What we earn | A monthly plan | A cut of each sale |
| Licence burden | Light: we never touch the money | Heavy: holding buyer money needs a payment licence (BI PJP in Indonesia; a Payment Systems Act licence in Thailand) (`payments.md` 3.1), plus marketplace rules |
| Fits our research? | Yes: sellers want their own channel next to the marketplace (Decisions log) | No: it competes with Shopee head-on and needs a huge budget |

**We are building (1).** Each store is its own business. The seller is the merchant: buyers pay the seller, the seller handles refunds, and the seller owns their buyer list. We provide the software.

---

## 2. Three ways buyer money can flow

| | A. Seller's own payment account | B. Sub-account under a licensed partner | C. We hold the money |
|---|---|---|---|
| In plain words | The seller signs up with a payment company (for example Omise or Midtrans) and connects it to their store | We onboard the seller inside a partner's platform. The partner holds and pays out the money; we never touch it | Buyers pay us; we pay sellers later |
| Who holds the money | The payment company, in the seller's account | The partner, in the seller's sub-account | **Us** |
| Licence for us | Low risk; still get a legal opinion per country (`payments.md` 3.1) | Low to medium; the partner holds the licence (`payments.md` 3.1) | **High**: PJP licence with IDR 500M to 15B capital in Indonesia; Thai entity plus a licence in Thailand |
| Seller's effort | Highest: the seller passes the payment company's own checks. Unregistered sellers drop out here | Lower: we start the checks for them, or send an invitation link [PP X2] | Lowest |
| Cost to us | None | Stripe TH: THB 60 per active account a month + 0.25% + THB 15 per payout if we set prices; nothing if Stripe sets prices [PP S1]. xenPlatform: about IDR 25,000 per active sub-account a month (unverified) [PP X3] | Full compliance team |
| Chargebacks and refunds | Seller | Depends on the partner. Stripe direct charges: the seller's account [PP S1]. Xendit: merchant liable in its general policy, sub-account case unconfirmed [PP X3] | Us |
| Verdict | **Launch** | **At about 1,000 stores** | **Rejected** |

### Recommendation by stage

| Stage | Thailand | Indonesia | Why |
|---|---|---|---|
| **Launch** (beta to about 1,000 stores) | A: the seller's own PromptPay QR with automatic matching through their own Omise, Stripe TH or Pay Solutions account; bank transfer and COD as fallbacks (Decisions log) | A: QRIS and virtual accounts through the seller's own Midtrans or DOKU account; COD with WhatsApp reconfirmation (Decisions log, `payments.md` 4.2) | Lowest licence risk; no fees to us |
| **About 1,000 stores** | Add B: Stripe Connect TH on "Stripe handles pricing", so we pay no per-account fee [PP S1]. xenPlatform TH as a second option if it accepts individuals | Add B: xenPlatform or DOKU Sub-Account, **only after written confirmation that individuals are accepted** [PP 1] | Removes the sign-up drop-out for unregistered sellers |
| **Later** (10,000+ stores) | Deepen B; renegotiate partner fees | Same | Still never hold money |

---

## 3. How a QR payment works on our platform

### 3a. Indonesia, QRIS through the seller's own Midtrans or DOKU account (launch)

1. The buyer taps "Pay" in the seller's store.
2. Our server asks the **seller's** payment account (using the seller's API key, stored encrypted) to create a **dynamic QRIS** for this exact order and amount.
3. The buyer scans it with any bank or e-wallet app and confirms.
4. The payment company sends a signed **webhook** (an automatic message) to our server: "order 1042 paid, Rp185,000".
5. We check the signature, fetch the payment status again from the payment company to be sure (Omise recommends this re-check [PP O1]), and mark the order **Paid**. The seller gets a LINE or WhatsApp notice; the buyer sees a receipt.
6. **The money sits in the seller's payment account**, never in ours. Xendit settles QRIS on T+1 [PP X4]; Midtrans releases funds after 3+ business days (`payments.md`).
7. **Withdrawal:** the seller withdraws from their payment account to their bank, in the payment company's own dashboard.
8. **Refunds:** started by the seller from our order screen, which calls the payment company. QRIS refunds work only within a window and depend on the buyer's bank: Xendit allows full and partial refunds within 7 days; GoPay accepts full refunds only [PP X4]. Outside that, the seller refunds by bank transfer and marks it in our order screen.
9. **Disputes:** buyers can dispute a QRIS payment within 90 days on Xendit, and the merchant must supply evidence [PP X4]. The seller is the merchant, so the seller answers. We provide the order record.

### 3b. Thailand, PromptPay through the seller's own Omise or Stripe TH account (launch)

Same steps, with three differences:
- Stripe shows a **single-use** QR per payment. Reusing a paid QR can debit the buyer twice; Stripe credits the extra to the seller's balance and the seller refunds it outside Stripe [PP S2]. **We never show an old QR again.**
- **Refunds on Stripe PromptPay** ask the buyer for their bank account number by email. A wrong number can make the refund fail [PP S2]. Our order screen needs a "refund pending" state.
- PromptPay on Stripe has **no standard dispute process** [PP S2].

### 3c. Fallback for sellers with no payment account (launch)

The seller's own static PromptPay ID or bank account shown on the order page, plus **slip check**: the buyer uploads the transfer slip and we read it. This confirms less well than a webhook, so the order shows "Slip received, check your bank". (Slip-reading partners are not researched; to check in Phase 2.)

### 3d. Sequence diagram (seller's own account)

```mermaid
sequenceDiagram
    autonumber
    actor Buyer
    participant Store as Seller's store (our platform)
    participant PSP as Seller's payment account (Omise / Stripe TH / Midtrans / DOKU)
    participant Bank as Buyer's bank or e-wallet app
    actor Seller

    Buyer->>Store: Tap "Pay" for order 1042
    Store->>PSP: Create dynamic QR for order 1042 and amount (seller's API key)
    PSP-->>Store: QR code + payment ID
    Store-->>Buyer: Show QR (expires in 15 minutes)
    Buyer->>Bank: Scan QR and confirm
    Bank->>PSP: Pay into seller's account
    PSP-->>Store: Webhook: payment ID paid (signed)
    Store->>PSP: Re-check payment status
    PSP-->>Store: Status = paid
    Store-->>Buyer: Receipt: order 1042 paid
    Store-->>Seller: LINE / WhatsApp: order 1042 paid
    Note over PSP,Seller: Money stays in the seller's payment account. We never hold it.
    Seller->>PSP: Withdraw to own bank (in the payment company's dashboard)
```

### 3e. With a partner sub-account (about 1,000 stores)

Same flow, but step 2 uses **our platform key plus the seller's sub-account ID**, and the money lands in the seller's sub-account, held by the partner. Payouts go from the sub-account to the seller's bank on the partner's schedule. Use Stripe **direct charges**, so refunds and chargebacks sit on the seller's connected account, not on our platform balance [PP S1].

---

## 4. Partner shortlist

"Confidence" is how sure we are of the row: High means a primary page, Low means unconfirmed.

### 4a. Indonesia

| | Xendit xenPlatform | DOKU (incl. Sub-Account v2) | Midtrans |
|---|---|---|---|
| Accepts individual sellers? | Sub-accounts: unverified (docs give no eligibility rule) [PP X1]. Direct Xendit accounts refuse individuals as of 2026-12-04 (Decisions log) | DOKU Personal: yes (`payments.md` 4.2). Sub-accounts: not stated [PP D2] | Own account: yes for individuals (`payments.md` 4.2). No platform or split product found [PP 1] |
| ID checks | We submit details and documents, or send the seller an invitation link [PP X2] | Liability for checks moves with sub-account type: the platform for Default and Standard, DOKU for Partner (docs conflict) [PP D1] | Midtrans's own checks |
| Fee to seller | QRIS rate not re-checked; transaction fees come off the sub-account [PP X3] | Not stated; example deducts IDR 5,000 [PP D2] | QRIS 0.7% (`payments.md`) |
| Fee to us | About IDR 25,000 per active sub-account a month (unverified) + transfer fee [PP X3] | Not stated | None |
| Payout speed | QRIS T+1 (aggregator flow) [PP X4] | Pending balance, then BI-FAST; "can span more than a day" [PP D1] | 3+ business days (`payments.md`) |
| Recurring billing (for our own fee) | Xendit Recurring: cards, e-wallets, direct debit [BM 2] | Card tokens, BRI direct debit (detail unverified) [BM 2] | Card subscriptions, GoPay tokenization, needs enabling [BM 2] |
| Our legal obligations | Platform terms; KYC if we submit documents | KYC liability if Default or Standard type | None beyond our own terms |
| Confidence | Low to medium | Low | Medium (older data) |

### 4b. Thailand

| | Stripe Connect TH | Omise (Opn) | 2C2P | xenPlatform TH |
|---|---|---|---|---|
| Accepts individual sellers? | Individual account type exists (`payments.md` GR-S11) | Conditional (`payments.md`) | Registered business or sales-led (`payments.md`); platform product not researched | API lists it; unconfirmed (`payments.md` 3.2) |
| ID checks | Stripe's own; not researched this pass | Not researched | – | As Indonesia |
| Fee to seller | PromptPay 1.65% (`payments.md`) | PromptPay 1.65% (`payments.md`) | – | – |
| Fee to us | THB 60 per active account a month + 0.25% + THB 15 per payout ("you handle pricing"), or none ("Stripe handles pricing") [PP S1] | `platform_fee` field exists; amounts not found [PP O1] | – | Unverified |
| Payout speed | Standard schedule [PP S2] | Not found | – | – |
| Recurring billing (for our own fee) | Cards auto-charge; PromptPay only by invoice [BM 2] | Cards; PromptPay recurring unconfirmed [BM 2] | – | – |
| Our legal obligations | Platform agreement; direct charges keep liability with the seller [PP S1] | Not researched | – | – |
| Confidence | **High on fees**, low on checks | Low | Not covered | Low |

---

## 5. Licences and registrations we need

Plain-language summary. Confirm every row with a local lawyer.

| | Indonesia | Thailand |
|---|---|---|
| Company | A PT. If foreign-owned (PT PMA), paid-up capital is IDR 2.5bn, locked for 12 months [GTM 2]. See `legal-setup.md` | A Thai Co., Ltd. Foreign-majority companies need THB 2M capital and may need a Foreign Business Licence for services (unverified) [GTM 2] |
| Registration as a digital service | **PSE registration (Komdigi)**: required for all private electronic system operators, local and foreign. Free, through OSS (needs a business number, NIB, first). The sanction is access blocking; Komdigi warned 25 private operators in 2026 [PP P1] | No equivalent registration found |
| Payment licence | **Not needed** while we never hold money. A Bank Indonesia PJP licence is needed only if we did (`payments.md` 3.1) | **Not needed** while we never hold money, under our reading of the Payment Systems Act B.E. 2560, which licenses services such as receiving payment on behalf of others. The source does not confirm the no-funds case: get a Thai legal opinion [PP T1] |
| Data protection | PDP Law 27/2022 applies to controllers and processors. Breach deadlines and penalties not confirmed [PP PD1]. We are likely a **processor** for buyer data and a **controller** for seller data (legal reading) | PDPA in force since 2022; the controller tells the regulator within 72 hours of a breach [PP PD1] |
| Tax on our plan fees | If we bill Indonesian sellers from a foreign company, we may have to collect VAT on digital services (PMSE VAT). Unverified; ask a tax adviser | If we bill Thai sellers from abroad, Thailand's e-Service VAT may apply above THB 1.8M a year. Unverified; ask a tax adviser |

---

## 6. Fraud and trust

| Risk | What we do (our proposal) | Who is liable |
|---|---|---|
| **Scam stores** (fake shops taking QR payments) | Phone OTP sign-up; the payment company's own checks before online payments switch on; new stores capped at a daily payment limit for 30 days; "Report this store" link in every store footer; manual review of reported stores within 24 hours | The seller is the merchant. We must act on reports and can suspend a store under our terms |
| **Chargebacks** (cards) | Card payments go through the seller's own account or Stripe direct charges, so disputes land on the seller [PP S1]. Xendit charges a chargeback fee from 1 Oct 2026 even if the merchant wins [PP X3] | Seller (model A, Stripe direct charges). Unconfirmed for xenPlatform sub-accounts |
| **QR disputes and refunds** | Order record and payment ID in one place; "refund pending" state | Seller |
| **Fake COD orders** | WhatsApp or LINE reconfirmation before shipping; seller-level buyer block list; COD limit per buyer phone number | Seller bears the courier return cost |
| **Seller identity** | Thailand: national ID or company number when online payments switch on. Indonesia: KTP and NPWP at the sub-account stage, as the partner requires | Depends on DOKU sub-account type [PP D1] |
| **Account takeover** | WhatsApp OTP, passkeys, alerts when payout details change | Us, for our login security |
| **Prohibited goods** | Category list at sign-up; keyword scan on product titles | Seller; we suspend on notice |

---

## 7. First-call questions for each partner

`docs/research/team-actions.md` section 1 already has the draft emails for Xendit, DOKU and Stripe. These questions add what the new research left open.

**Xendit (xenPlatform, ID and TH)**
1. Can unregistered individuals (KTP only in Indonesia; Thai ID only in Thailand) be sub-accounts? Which documents?
2. What is the monthly fee per active sub-account, and the fee per transfer between accounts?
3. Who carries chargebacks and the new chargeback fee on a sub-account payment: the platform or the sub-account?
4. QRIS rate and payout time for sub-accounts. Can a sub-account withdraw to any bank?
5. Is there a referral or revenue share for platforms?

**DOKU (Sub-Account v2)**
1. Which sub-account type (Default, Standard, Partner) puts identity checks on DOKU instead of us?
2. Can individuals with only a KTP be sub-accounts? Can DOKU Personal accounts connect to our platform instead?
3. Fees to the seller and to us; settlement time to the seller's bank.
4. Can we charge our own plan fee through DOKU recurring?

**Midtrans**
1. Is there any platform, split or sub-merchant product now?
2. Can GoPay tokenization and the subscription API be switched on for our own plan billing? Cost?
3. Do API keys from individual seller accounts allow automatic QRIS confirmation by webhook?

**Stripe (Thailand)**
1. Confirm the "Stripe handles pricing" option for Connect in Thailand: no per-account fee to us, and what sellers pay.
2. Are Thai individuals with a national ID accepted as connected accounts? Which checks?
3. Can our own plan be billed by PromptPay with reminders, and by card auto-charge?

**Omise (Opn)**
1. Does the Recipients/Transfers API or `platform_fee` allow a platform model in Thailand? Fees?
2. Can PromptPay be used with the Schedule API for recurring charges?
3. Individual sellers: accepted on direct accounts? Which documents?

**2C2P**
1. Do you have a platform or sub-merchant product in Thailand for small sellers, including individuals?

### 7a. Draft partnership email (not sent)

> **Subject:** Platform partnership: own-store builder for small sellers in Thailand and Indonesia
>
> Hello [Name],
>
> We are [Company], building a store builder for small online sellers in Thailand and Indonesia. Sellers make their own store next to their marketplace shops and take orders through LINE and WhatsApp. Buyers pay the seller directly; we never hold funds. We charge sellers a flat monthly plan.
>
> We plan to launch a closed beta in [month] with about [50] sellers per country and expect about [1,000] stores within [12] months of launch. We would like to offer [Partner] as a recommended payment option and, later, to onboard sellers through [xenPlatform / Sub-Account / Connect].
>
> Could we have a 30-minute call to cover:
> 1. Whether unregistered individual sellers can join as [sub-accounts / connected accounts], and the checks needed.
> 2. Fees for sellers and for us as the platform.
> 3. Settlement time, refunds and who carries chargebacks.
> 4. Recurring billing for our own plan fee.
> 5. Any partner or referral programme.
>
> Thank you,
> [Name], [Role], [Company]

---

## 8. Sources

- [PP] `docs/strategy/notes/payments-partnership-notes.md` (2026-12-19). Keys: [PP X1] https://docs.xendit.co/docs/xenplatform-overview ; [PP X2] https://docs.xendit.co/docs/sub-accounts.md ; [PP X3] https://docs.xendit.co/docs/xenplatform-fees and https://help.xendit.co/hc/en-us/articles/59516240127129-Xendit-Pricing-Policy (search summaries); [PP X4] https://docs.xendit.co/docs/qr-codes ; [PP D1][PP D2] https://developers.doku.com/wallet-as-a-service/sub-account/sub-account-v2 ; [PP S1] https://stripe.com/en-th/connect/pricing ; [PP S2] https://docs.stripe.com/payments/promptpay.md ; [PP O1] https://docs.omise.co/promptpay , https://docs.omise.co/charges-api ; [PP P1] https://xpnd.co.id/guides/pse-registration-foreign-digital-companies-2026/ ; [PP T1] https://www.tilleke.com/insights/thailand-new-payment-systems-act ; [PP PD1] https://www.tilleke.com/insights/thailand-pdpc-notification-on-data-breaches/7/ . All accessed 2026-12-19.
- [BM 2] `docs/strategy/notes/business-model-notes.md` section 2.
- [GTM 2] `docs/strategy/notes/gtm-and-costs-notes.md` section 2.
- `docs/research/payments.md` codes (GR-S11, PM-S-KD1 and others) as listed there.
- Tax rows (PMSE VAT, Thai e-Service VAT): from general knowledge, **unverified**.
