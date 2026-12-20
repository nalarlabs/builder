# Payments partnership notes (gap research)

Accessed 2026-12-19. Scope: only gaps left by `docs/research/payments.md` (sections 2.1, 2.2, 3, 4.2). Facts are labelled; **Interpretation** marks my reading. "Unverified" = not confirmed on a primary page. About 12 fetches/searches used. Several vendor docs pages were thin, so many cells stay unverified. Do not treat blanks as "no".

## 1. Partner sub-account products

| Partner | Individuals as sub-accounts? | KYC | Fee to seller | Fee to platform | Payout speed | Refund / dispute | Recurring billing | Confidence |
|---|---|---|---|---|---|---|---|---|
| **Xendit xenPlatform** (ID, TH) | Unverified. Docs page says sub-accounts can be "merchants, partners, sellers, vendors" but gives no eligibility rules [X1]. Earlier research: API lists INDIVIDUAL for ID, TH (conflict, see payments.md 2.2) | Two routes: platform submits the sub-merchant's details and documents, or sends an invitation link and the owner completes KYC. Managed sub-accounts must accept the invitation email first [X1][X2][X3] | Transaction fees are deducted from the sub-account (managed and owned) [X3] | Charged per active sub-account plus a fee on transfers between accounts; volume and feature based; amounts "on the website", not found. Earlier snippet: ~IDR 25,000 per active sub-account per month (unverified) [X3] | Pay out to sub-account bank accounts; timing not stated [X1] | Merchant stays liable for chargebacks, reversals and refunds under Xendit's general pricing policy; chargeback fee from 1 Oct 2026 even if the merchant wins. Not confirmed for xenPlatform specifically [X3] | Not checked | Low-medium |
| **DOKU Sub-Account v2** (ID) | Not stated [D2] | Three types. v2 docs: KYC/KYB liability on the Merchant (platform) for Default and Standard types, on DOKU for the Partner type (registered via DOKU Partner API). An older doc says Platform for Standard. Conflict, confirm [D1] | Not stated. Worked example deducts a IDR 5,000 gateway fee at settlement [D2] | Not stated | Funds sit in a system-managed pending balance until settlement; transfers to bank via BI-FAST or online; gap "can span more than a day" [D1][D2] | Debit Cancel reverses a debit fully or partially; status 04 = Refunded; customer-payment refund detail not given [D2] | Not stated | Low |
| **Midtrans** (ID) | n/a: no platform or split product found; processing for unregistered sub-merchants is prohibited (payments.md 2.3). Not re-checked this pass | Per seller, own account | QRIS 0.7% (payments.md) | none | Withdrawal after 3+ business days (payments.md) | Not researched | Not researched | Medium (older) |
| **Stripe Connect TH** | Not stated on the pricing page [S1]. payments.md says Individual type exists for TH (GR-S11) | Not researched this pass | PromptPay rate not on this page (payments.md: 1.65%) | "You handle pricing": THB 60 per monthly active account (payouts sent that month) plus 0.25% + THB 15 per payout, billed monthly. "Stripe handles pricing": no platform fee [S1] | "Standard payout schedule" for PromptPay [S2] | Direct charges: the connected account bears fees, refunds and chargebacks; Stripe covers loss liability for those accounts per the page [S1]. PromptPay has no standard disputes [S2] | PromptPay: no saved method, no auto-charge; subscriptions only via `send_invoice` (customer pays each invoice) [S2] | High on fees, low on KYC |
| **Omise / Opn** (TH) | Conditional (payments.md) | Not researched | PromptPay 1.65% (payments.md) | Recipients/Transfers API; charge object has a `platform_fee` field; split and settlement detail not found [O1] | Not found | Refund API: per-charge, QR and PromptPay charges are refundable, partial flag exists [O1] | Not researched | Low |
| **2C2P** | Not researched; payments.md says business registration or sales-led | - | - | - | - | - | - | Not covered |

Interpretation: Stripe is the only partner here with public, citable platform pricing in Thailand. xenPlatform and DOKU need a sales answer (already queued in `team-actions.md` section 1).

## 2. How dynamic QRIS and PromptPay work through a gateway

| Item | QRIS via Xendit [X4] | PromptPay via Stripe [S2] | PromptPay via Omise [O1] |
|---|---|---|---|
| Who creates the QR | Gateway returns a QR for the order at checkout. The page does not say who generates it (unverified); the code is described as reusable | Stripe displays a single-use QR for the PaymentIntent | Charge starts as pending; QR shown for the charge |
| Customer action | Scan in bank or e-wallet app, confirm | Scan, authorise in bank app | Scan with phone |
| Confirmation | Instant processing (webhook not described on that page) | Immediate; webhook events not listed on that page but the standard PaymentIntent flow applies (**Interpretation**) | `charge.complete` webhook after authorisation; docs conflict on mapping; Omise advises re-fetching the charge by ID before trusting the payload |
| Expiry, limits | 48 h default, settable; IDR 1 to 10,000,000 | THB 10 to 999,999.99 | Not found |
| Settlement | T+1 business day (aggregator flow) | Standard payout schedule | Not found |
| Refunds | Full, partial and multiple partials, valid 7 days; issuer-dependent (GoPay full only; CIMB no full refund within 24 h) | Full and partial. For QR displayed in your page, Stripe emails the buyer to ask for their bank account number; wrong number can fail the refund. Hosted-redirect refunds are asynchronous | API refund supported; flags show partial refund support |
| Disputes | Buyers can dispute within 90 days; merchant must supply evidence | No standard dispute process | Not found |
| Trap | - | Reusing a paid QR can debit the buyer twice; Stripe credits the extra to your balance and the seller must refund outside Stripe | - |

Interpretation: refunds exist on both rails but are slower and more manual than cards (buyer bank details, issuer rules). Our order screen needs a "refund pending" state.

## 3. Licences for a SaaS that does not hold funds

| Topic | Finding | Source |
|---|---|---|
| ID PSE registration | Komdigi position: all private electronic system operators, domestic and foreign, must register (Permenkominfo 5/2020 arts. 2 and 4). Registration through OSS (needs an NIB first) and the Komdigi PSE portal, at no charge per Komdigi. Sanction in practice: access blocking; Komdigi sent warnings to 25 private PSEs in 2026. Processing time: not found. Deadlines in the press conflict (22 Sep 2026 vs a later date); check the official notice | [P1] |
| ID PJP (Bank Indonesia) | Not re-researched. Per payments.md only needed if we hold funds (capital IDR 500m-15bn) | payments.md 3.1 |
| TH Payment Systems Act B.E. 2560 | A licence from the Minister of Finance (BoT recommending) is needed for services such as receiving payment on behalf of others and payment facilitation. A pure SaaS that never takes or moves buyer funds "may" fall outside; the source does not confirm it. Needs a Thai legal opinion | [T1] |
| TH Foreign Business Act | **Not found** in this pass. Unverified. Needs counsel (software and SaaS treatment, foreign ownership of the Thai entity) | - |
| TH PDPA | Fully enforceable since 1 Jun 2022. Applies to controllers and processors. Controller must notify the PDPC within 72 hours of learning of a breach; processor must notify the controller without undue delay. Criminal, civil and administrative penalties | [PD1] |
| ID PDP Law 27/2022 | Enacted Oct 2022; obligations extend to processors. Breach-notification deadline, penalty amounts and end of the transition period **not confirmed** | [PD1] |

Interpretation: for buyer data we are likely a processor for the seller (controller) but a controller for seller data; this needs a data-processing agreement template in both countries. Source for that split: none (legal reading).

## 4. Fraud and liability under sub-account models

- Xendit: merchant liable for chargebacks, reversals and refunds; chargeback fee from 1 Oct 2026 [X3]. Whether the platform or the sub-account carries it in xenPlatform is unverified.
- Stripe direct charges: connected account carries refunds and chargebacks; Stripe states it covers loss liability for these accounts [S1]. Marketplace-style (platform) charges sit on the platform per payments.md (PM-S-ST5), so choose direct charges. PromptPay itself has no dispute path [S2].
- DOKU: KYC/KYB liability moves with sub-account type (see table) [D1].
- Typical sub-merchant KYC: Xendit lets the platform submit details and documents on the seller's behalf or invite the seller [X2]. Documents list for individuals not found.

## 5. Decision-relevant findings

1. Stripe TH is the only partner with public platform pricing: THB 60 per active account per month plus 0.25% + THB 15 per payout (or Stripe sets pricing and charges us nothing) [S1].
2. Individual sub-account acceptance is still unconfirmed for xenPlatform (ID, TH) and DOKU; written answers are still the gating item.
3. xenPlatform and DOKU did not publish their platform fee amounts on pages I could read.
4. PromptPay subscriptions cannot auto-charge on Stripe; a PromptPay platform fee must be an invoice the seller pays each month [S2]. This matters for collecting our subscription fee.
5. QRIS and PromptPay refunds are possible but depend on issuer or buyer bank details, so refund flow is semi-manual.
6. QRIS settles T+1 on Xendit; Midtrans holds 3+ days (older).
7. Indonesia PSE registration applies to us as a foreign or local SaaS and is free; blocking is the sanction. Budget a registration task before launch.
8. Thai Payment Systems Act exposure for a no-funds SaaS is plausible-low but unconfirmed; the Foreign Business Act question is unanswered.

## Sources

- [X1] https://docs.xendit.co/docs/xenplatform-overview (2026-12-19)
- [X2] https://docs.xendit.co/docs/sub-accounts.md (2026-12-19)
- [X3] Search results incl. https://docs.xendit.co/docs/xenplatform-fees and https://help.xendit.co/hc/en-us/articles/59516240127129-Xendit-Pricing-Policy (search summary only, pages not opened; 2026-12-19)
- [X4] https://docs.xendit.co/docs/qr-codes (2026-12-19)
- [D1] DOKU search summary: https://developers.doku.com/wallet-as-a-service/sub-account/sub-account-v2 and https://changelog.doku.com/july-2026/sub-account-v2-collect-and-route (2026-12-19)
- [D2] https://developers.doku.com/wallet-as-a-service/sub-account/sub-account-v2 (2026-12-19)
- [S1] https://stripe.com/en-th/connect/pricing (2026-12-19)
- [S2] https://docs.stripe.com/payments/promptpay.md (2026-12-19)
- [O1] Search summary: https://docs.omise.co/promptpay, https://docs.omise.co/api-webhooks, https://docs.omise.co/charges-api, https://docs.omise.co/th/refunds-api (pages not opened; 2026-12-19)
- [P1] Search summary: https://xpnd.co.id/guides/pse-registration-foreign-digital-companies-2026/, https://infopublik.id/kategori/siaran-pers/989544/siaran-pers-perketat-pengawasan-komdigi-minta-25-pse-lingkup-privat-penuhi-kewajiban-pendaftaran (secondary; pages not opened; 2026-12-19)
- [T1] Search summary: https://www.tilleke.com/insights/thailand-new-payment-systems-act (pages not opened; 2026-12-19)
- [PD1] Search summary: https://www.tilleke.com/insights/thailand-pdpc-notification-on-data-breaches/7/, https://www.aseanbriefing.com/news/navigating-data-protection-laws-in-asean-6-a-guide-for-foreign-investors/ (pages not opened; 2026-12-19)

Not covered (budget): Midtrans platform product re-check, 2C2P platform product, Thai Foreign Business Act, ID PDP breach rules, PSE processing time.
