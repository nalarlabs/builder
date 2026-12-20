# Business model: a monthly plan priced by checkouts

Status: **proposal for founder review** (2026-12-19). Nothing here is in the CLAUDE.md Decisions log yet.
Inputs: `docs/research/payments.md` (section 3), `competitors.md`, `market.md` (table 3a-2), `tech-options.md` (7.5), `personas.md`, `interview-kit.md`, and new notes in `docs/strategy/notes/business-model-notes.md` [BM].
Figures marked "our proposal" or "our estimate" have no outside source. Exchange rates used in examples: USD 1 = THB 33.5 = IDR 16,500 (our estimate; editable in `cost-model.xlsx`).

---

## 1. The direction, and an honest check

**Your direction:** we never hold sellers' money. Buyer money goes to the seller's own payment account, or to a sub-account that a licensed partner holds. We earn a monthly platform fee that the seller pays us, priced by the number of checkouts (completed orders) per month, not a percentage of sales.

**What holds up**

| Part of the direction | Verdict | Why |
|---|---|---|
| Never hold sellers' money | **Right. Keep it.** | Holding funds needs a payment licence in both countries: a Bank Indonesia PJP licence with IDR 500M to 15B in capital, and a Thai licence under the Payment Systems Act (`payments.md` 3.1). A Tokopedia/TikTok hold of about Rp24bn from 217 sellers shows why sellers value it (`payments.md` 3.1, [PM-S-KD1]). |
| No percentage of sales | **Right. Keep it.** | LINE MyShop takes 3%, Mayar 3% on free, and Lynk.id 3 to 5% (unverified) [BM 1]. Local builders advertise 0% (`payments.md` 3.1). "No cut of your sales" is a clear message. |
| Partner sub-accounts, held by the partner | **Right, but later and only with written terms.** | Whether xenPlatform and DOKU accept individuals as sub-accounts is still unconfirmed [PP 1]. Stripe Connect TH costs THB 60 per active account a month if we set prices, or nothing if Stripe sets them [PP S1]. |
| Price by checkouts | **Workable, with four problems to design around** | See below. |

**Four problems with checkout pricing (honest)**

1. **It meters the thing we are least sure of.** We have no evidence that sellers move order volume to their own store (`market.md` 1, table 3a-3). A seller with 300 marketplace orders and 20 store orders sits in our free tier forever. **Fix:** a small free tier (15 checkouts) and a few features only paid plans get (custom domain, no badge, staff accounts), so brand sellers pay for the store itself even at low volume.
2. **Sellers can dodge the meter.** In a chat-order product, a seller can take payment by bank transfer in chat and never use our checkout. **Fix:** count only orders that use our checkout, payment link or automatic payment matching. Keep manual "record only" orders free. Set limits high enough that dodging is not worth the effort. The value we charge for is "we tell you the order is paid", so the meter sits on that value.
3. **Sellers have no habit of paying per order for a store.** Order-based pricing exists only in operations tools: Jubelio Rp150 per order, Desty Rp25 to Rp150 per order, BigSeller free to 1,500 orders, and Tradelle at 500 orders (unverified) [BM 1]. No own-store builder in either country prices this way. Indonesian sellers who use Jubelio or Desty will recognise it, but Thai sellers may not. **Fix:** test the price card in the 30 interviews (question 21 in `interview-kit.md`) with tier limits, not only a flat price.
4. **Collecting our fee is harder than it looks.** PromptPay cannot auto-charge a subscription on Stripe. Only a monthly invoice paid by hand works [BM 2][PP S2]. Monthly manual payment means some sellers forget and churn. **Fix:** card or e-wallet auto-pay where possible, an annual prepay discount, and a gentle grace period (section 6).

**Two smaller points**

- **Name.** In Thai and Indonesian marketplace talk, "platform fee" and "biaya layanan" mean a percentage cut. Call ours a **monthly plan** (แพ็กเกจรายเดือน / paket bulanan) so it is not confused with marketplace fees (our proposal).
- **WhatsApp costs money per message.** A utility template message costs about USD 0.026 in Indonesia (third-party rate card, unverified) [GTM 3]. At 2 messages per order, a Pro seller with 600 checkouts would cost us about USD 31 a month, more than the plan price. **Automated WhatsApp messages cannot be unlimited in any plan.** Make chat automation a paid add-on with a message quota. Free buyer-to-seller chat via a wa.me or LINE link costs us nothing.

**Verdict:** the direction is sound. Change the free tier to be small, count only checkouts we confirm, price chat automation separately, and test the tiers in the interviews before Phase 3.

---

## 2. What counts as a checkout

**Definition (our proposal):** a checkout is an order that a buyer completes through the seller's store, a chat-order link, or a payment link we create, **counted once, in the month it is confirmed.**

| Case | Counted? | When |
|---|---|---|
| Paid online (QRIS, PromptPay, card, e-wallet, virtual account) | Yes | When the payment partner confirms payment (webhook) |
| Bank transfer matched to the order (slip check or automatic matching) | Yes | When matched |
| COD order | Yes | When the seller or buyer confirms it (WhatsApp or LINE reconfirmation), not when delivered. Delivery data arrives late and is unreliable |
| COD refused or returned | Credited back | Seller marks it "returned"; next month's count drops by one. Capped at 20% of COD checkouts a month to stop abuse (our proposal) |
| Cancelled before shipping, within 7 days | Not counted (credited back) | |
| Unpaid order that expires | No | |
| Abandoned cart | No | |
| Manual "record only" order (seller types in a chat order, no link, no payment matching) | **No, free** | Keeps orders in one place for later omnichannel work |
| Manual order where the seller sends our payment QR or link | Yes | When paid |
| Test orders in preview mode | No | |
| Refund after payment | Still counted | The checkout and payment happened; refunds are rare on QR |

**Why count at confirmation and not delivery:** confirmation is the moment we create value ("this order is paid" or "this COD buyer is real"). Delivery happens in the courier's system, often days later.

---

## 3. Tiers (our proposal, to test in interviews)

| Plan | Checkouts a month | Thailand | Indonesia | About USD | What else you get |
|---|---|---|---|---|---|
| **Free** | up to 15 | ฿0 | Rp0 | 0 | Store on our subdomain, small "made with" badge, QR and COD checkout, chat-order link |
| **Starter** | up to 150 | ฿390 | Rp149,000 | 11.6 / 9.0 | Custom domain, no badge, automatic payment matching, 1 staff account |
| **Pro** | up to 600 | ฿890 | Rp349,000 | 26.6 / 21.2 | Premium templates included, 3 staff accounts, discount codes |
| **Growth** | up to 2,000 | ฿1,890 | Rp749,000 | 56.4 / 45.4 | 10 staff accounts, priority support |
| Above Growth | each extra checkout | ฿0.90 | Rp300 | 0.027 / 0.018 | |

Why these prices:
- **Starter at ฿390 / Rp149,000** matches the willingness-to-pay threshold already set in the interview kit (M3: ฿390 in Thailand, about Rp150,000 in Indonesia) (`interview-kit.md` 2a).
- **Thailand reference prices:** LnwShop ฿290 to ฿890 list, Page365 ฿799 to ฿5,999, Shopify ฿690 to ฿790 (`competitors.md`).
- **Indonesia reference prices:** Berdu Rp75k to Rp795k, OrderOnline Rp149k to Rp499k, Mayar Business Rp349k, Shopify Rp389k to Rp445k (`competitors.md`).
- **Tier limits** follow personas: Ning has 30 to 150 orders a month across all channels (Starter), Ploy a few hundred (Pro), Khun Pete hundreds to thousands (Growth) (`personas.md`). Only part of those orders will go through our store, so most paying sellers start on Starter.
- **Annual prepay:** pay 10 months, get 12 (our proposal). LnwShop already prices annual prepay below list (`competitors.md`).

### 3a. Overage rule

- **We never stop a checkout.** A store that passes its limit keeps selling.
- **Extra checkouts cost ฿3 / Rp1,000 each, but a month never costs more than the next plan up.** Example: a Starter seller with 200 checkouts pays ฿390 + 50 × ฿3 = ฿540, less than Pro at ฿890. At 317 checkouts the bill reaches ฿890 and stops rising.
- **After two months over the limit in a row,** we suggest the next plan with one tap. We do not upgrade without the seller's yes (our proposal; auto-upgrade surprised users in Take App and Wix reviews, `competitors.md`).
- **Free plan over 15:** the store stays online. Checkouts 16 and up show a "Upgrade to keep payment matching" banner to the seller; buyers can still order by chat.

### 3b. How a seller sees their usage

- A **usage bar** on the dashboard home: "112 of 150 checkouts this month", with the reset date.
- A LINE or WhatsApp message at 80% and 100%, written plainly: "You have 30 checkouts left this month. Extra ones cost ฿3 each, never more than ฿890 in total."
- A monthly statement listing each counted checkout, with credits for returns and cancellations.
- The order list marks which orders counted and which were free records.

---

## 4. Compared with what sellers pay today

### 4a. Against the marketplace, same orders

Marketplace take rates are the illustrative figures for a small non-Mall fashion seller on Shopee (`market.md` table 3a-2, Estimates). Our cost adds the seller's own payment fee (PromptPay 1.65% on Stripe or Omise; QRIS 0.7% on Midtrans, `payments.md`).

| | Thailand (฿300 order) | Indonesia (Rp100,000 order) |
|---|---|---|
| Marketplace take per order | 15.3% during the rollback to about 20% mandatory, about ฿46 to ฿60 | about 21% before ads, about Rp21,000 |
| 150 orders on the marketplace | ฿6,900 to ฿9,000 a month | Rp3,150,000 a month |
| 150 checkouts on our Starter plan | ฿390 plan + ฿743 PromptPay fees (1.65%) = **฿1,133** | Rp149,000 plan + Rp105,000 QRIS fees (0.7%) = **Rp254,000** |
| Our plan per order | ฿2.60 (0.9% of the order) | Rp993 (1.0%) |
| Saving vs marketplace | about ฿5,800 to ฿7,900 a month | about Rp2,900,000 a month |

**Fair warning on this comparison:** the marketplace also brings buyers, runs ads, and handles trust. Our store brings no traffic. The saving is real only for orders the seller already has, such as repeat buyers and chat buyers. That is why we sell it as "your own store next to the marketplace" (Decisions log).

### 4b. Against other tools

| Tool | Country | Price | Pricing basis | Source |
|---|---|---|---|---|
| LINE MyShop | TH | Free + 3% on payments | % of sales | `competitors.md` [V40] |
| LnwShop | TH | ฿290 to ฿890 list (฿242 to ฿742 annual) | Flat | [V28] |
| Page365 | TH | ฿799 to ฿5,999 | Flat | [V31] |
| Tellsell | TH | Not found | – | [BM 1] |
| Tradelle | TH | USD 32.50 for 500 orders | Order-capped | [BM 1], unverified |
| Mayar | ID | Free + 3% on physical goods; Business Rp349k | % or flat | [I9] |
| Lynk.id | ID | Free + 5% + Rp5,000 per withdrawal; Pro about Rp99k + 3% | % of sales | [BM 1], unverified |
| Desty | ID | Store free; omnichannel Rp25 to Rp150 per order | Per order | [I7a] |
| Jubelio | ID | Rp150 per order; Store free | Per order | [I12] |
| Berdu | ID | Rp75k to Rp795k | Flat | [I2] |
| OrderOnline | ID | Rp149k to Rp499k + 1 to 3% on e-payments | Flat + % | [I4] |
| Sirclo | ID | No current small-seller price (moved to enterprise) | – | [BM 1] |
| Orderla | MY (reference) | RM30 to RM100 | Flat | [M17] |
| Shopify Basic | both | ฿690 to ฿790; Rp389k to Rp445k, plus 2% on third-party gateways | Flat + % | [G3-8][PM-S-SH1] |
| Wix | both | USD 17 to 159; no Wix Payments in SEA | Flat | [G15] |

**Where we sit:** priced like the local flat-fee builders at the low end, with no cut of sales, and cheaper than Shopify, which adds 2% on third-party gateway orders.

---

## 5. Extra revenue that never touches seller money

| Source | How it works | Price (our proposal) | Confidence |
|---|---|---|---|
| Chat automation add-on | Automated order updates and COD reconfirmation on WhatsApp or LINE, with a message quota. No plan includes automated messages, because each WhatsApp message costs us money | Thailand: ฿149 a month for 500 LINE messages. Indonesia: Rp99,000 a month for 150 WhatsApp messages (150 × about USD 0.026 = about Rp65,000 of cost) | Medium. WhatsApp utility about USD 0.026 per message in Indonesia (third party, unverified) [GTM 3]; LINE OA Pro ฿1,780 for 35,000 messages, about ฿0.05 each [GTM 3]. A first draft at Rp49,000 for 300 messages lost money in the cost model |
| Premium templates | One-off purchase, or included from Pro | ฿990 / Rp349,000 | Low; no local benchmark |
| Shipping labels | Book couriers and print labels through an aggregator | Free to the seller at first; possible referral commission from Biteship (ID) or SHIPPOP (TH) | Low. Biteship has a platform partner page, no rates published; nothing found for SHIPPOP or KiriminAja [BM 3] |
| Custom domain resale | Buy a domain in the editor | Cost + small margin | Not researched [BM 3] |
| Payment partner referral | Partner pays us for sellers we bring | Unknown; negotiated | Low. No public rates for Xendit, Midtrans, Omise or Stripe [BM 3] |

**In the cost model, partner commissions are zero** until a partner confirms a rate in writing.

---

## 6. How we collect our own fee

We bill sellers like any software company bills its customers. That is our own revenue in our own account, separate from buyer payments. It does not mean holding sellers' money (interpretation, [BM 2]).

### 6a. Options

| Method | Thailand | Indonesia | Automatic? | Cost to us | Notes |
|---|---|---|---|---|---|
| Card auto-charge | Stripe Billing or Omise | Xendit Recurring, Midtrans | Yes | Card fees (rate not found for TH; check pricing pages) | Few micro sellers use cards (interpretation) |
| E-wallet auto-debit | Not confirmed | Xendit (e-wallets), Midtrans GoPay tokenization | Yes | Xendit about Rp2,500 per active plan a month plus method fee (unverified) | Midtrans needs its team to switch it on; link breaks if the phone number changes [BM 2] |
| Bank direct debit | Not researched | Xendit, DOKU (BRI direct debit) | Yes | Unverified | Needs a one-time bank OTP |
| QR invoice each month | PromptPay via Stripe `send_invoice` | QRIS invoice | **No**, the seller pays by hand | PromptPay 1.65%, QRIS 0.7% | We send it by LINE or WhatsApp |
| Prepaid credit top-up | Possible | Possible | No | Same as QR | No failed charges, but more effort for the seller |
| Annual prepay | Yes | Yes | One payment a year | Same as QR | 2 months free; fewer payments to chase |

### 6b. Recommendation (our proposal)

- **Thailand:** PromptPay invoice each month sent by LINE as the default; card auto-pay through Stripe Billing or Omise as the option; annual prepay pushed hard.
- **Indonesia:** Xendit Recurring for e-wallet, card and direct debit auto-pay (our own company is a registered business, so Xendit's restriction on individuals does not affect us); a QRIS invoice as fallback; annual prepay.
- Model a blended collection cost of 2.5% plus USD 0.10 per paying seller a month in the cost model (our estimate).

### 6c. When a seller does not pay

Shopify freezes a store when a bill is overdue, gives no grace period, and may terminate after 60 days unpaid [BM 4]. Small sellers depend on the store for sales, so we propose a softer rule:

| Day after the due date | What happens |
|---|---|
| 0 | Invoice by LINE or WhatsApp and email; one tap to pay |
| 3, 7 | Reminders |
| 1 to 14 | **Store stays fully online.** Banner in the editor |
| 15 to 30 | Store stays online and keeps taking orders. Editor is read-only. Paid features (custom domain, automation) pause; the store falls back to our subdomain address only if the domain needs our paid TLS (to decide in Phase 3) |
| 31 | Store moves to the Free plan limits. Orders still work up to 15 checkouts |
| 90 | Data kept; seller can pay and restore everything |

We model unpaid fees at 5% of billed revenue (our estimate).

---

## 7. Sources

- [BM] `docs/strategy/notes/business-model-notes.md` (2026-12-19). Within it: [BM 1] pricing gaps (Sirclo https://swifthub.sirclo.com/pricing ; Lynk.id https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan ; Tradelle https://www.tradelle.io/th/pricing/), [BM 2] fee collection (https://docs.xendit.co/recurring ; https://docs.midtrans.com/reference/gopay-tokenization-1 ; https://docs.stripe.com/payments/promptpay ; https://docs.omise.co/promptpay/thailand), [BM 3] partner commissions (https://biteship.com/en/kolaborasi), [BM 4] Shopify frozen store (https://help.shopify.com/en/manual/your-account/frozen-store). All accessed 2026-12-19.
- [PP] `docs/strategy/notes/payments-partnership-notes.md`: [PP S1] https://stripe.com/en-th/connect/pricing ; [PP S2] https://docs.stripe.com/payments/promptpay.md (2026-12-19).
- [GTM 3] `docs/strategy/notes/gtm-and-costs-notes.md` section 3 (LINE OA and WhatsApp rates, third party, 2026-12-19).
- Bracketed codes such as [V28], [I9], [G3-8], [PM-S-SH1] are the source keys in `docs/research/competitors.md` and `payments.md`.
