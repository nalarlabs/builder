# Business model research notes (gap-filling)

Date: 2026-12-19. Scope: only gaps not in `competitors.md`, `market.md`, `payments.md`, `tech-options.md`. Sources came from search-result summaries. Only the Shopify help page was fetched directly. Every item not confirmed on a primary page is marked "unverified". Interpretations are labelled.

## 1. Pricing gaps (competitors)

| Tool | What we found | Status |
|---|---|---|
| Sirclo Store | One article says the lowest subscription was Rp99,000/month (year not stated). A separate product, SWIFT Hub, starts at Rp375,000/month incl. 11% VAT. No current small-seller list price found. `competitors.md` already says SIRCLO moved to enterprise. | Unverified. https://swifthub.sirclo.com/pricing (2026-12-19); https://frontum.co.uk/hosted-ecommerce-platforms/sirclo-store (2026-12-19) |
| Tellsell | No pricing found in search at all. | Not found. Check the official site or LINE OA by hand. |
| Lynk.id | Basic: 5% fee, Rp5,000 per withdrawal. Pro: 3%, no withdrawal fee, about Rp99,000/month (annual billing). Platform fee is added to the buyer's bill. | Unverified. Third party (quasa.io, 2026), no official page. https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan (2026-12-19); https://en.dailysocial.id/post/what-is-link-id (2026-12-19, possibly old) |
| Order-count pricing in SEA | Already in `competitors.md`: Jubelio Rp150/order (Store free), BigSeller free up to 1,500 orders/month. These are the only order-count models found. A new search found no other SEA example. | Existing repo data. |
| Tradelle (TH order tool) | Starter US$32.50/month, 500 orders shipped/month, 3 shops. Order-capped tiers exist for ops tools. Limits and overage rules not published in the snippet. | Unverified. https://www.tradelle.io/th/pricing/ (2026-12-19) |

Interpretation: checkout-count tiers are rare for own-store builders in SEA. They are common in ops/ERP tools (Jubelio, BigSeller, Tradelle). That differentiates us, but it also means sellers have no mental model for it. Test it in the interviews. None of the pages found published overage rules.

## 2. Collecting OUR subscription without holding seller money

Key point (interpretation): we would be a normal merchant of a gateway, charging our own customers (the sellers). This is separate from seller payments, so our own gateway account is fine. This is not "holding seller money".

| Provider | Methods for recurring | Fees found | Notes |
|---|---|---|---|
| Xendit (ID, PH) | Cards, e-wallets, direct debit (ID: e-wallets, cards, direct debit). Retry settings, backup payment method, plan can deactivate after all retries fail. | Rp2,500 per active plan per month (ID); 0.7% next to direct debit and BRI 1.90% / Mandiri Rp4,500 (snippet layout ambiguous). Card rate for ID not found. Prices exclude VAT except QRIS and ShopeePay. | Unverified fee mapping. Use the official calculator. Registered businesses only for direct accounts (see CLAUDE.md log, 2026-12-04). https://www.xendit.co/en/products/recurring/ (403 on direct fetch, via search 2026-12-19); https://www.xendit.co/en/pricing (2026-12-19); https://docs.xendit.co/recurring (2026-12-19) |
| Midtrans (ID) | Card subscription (one-click) and GoPay tokenization. Subscription API auto-deducts on a schedule. The seller must link GoPay once. Linking breaks if the user changes phone number. | Not found. | Needs enabling by the Midtrans team (sales contact). https://docs.midtrans.com/reference/gopay-tokenization-1 ; https://docs.midtrans.com/reference/create-subscription (2026-12-19) |
| DOKU (ID) | Card tokenization (CVV only after first pay), BRI direct-debit token with optional recurring (needs bank OTP once). | Not found. | Recurring varies by channel. Details unverified. https://www.doku.com/API ; https://dashboard.doku.com/docs/docs/jokul-direct/direct-debit/bri-direct-debit-guide (2026-12-19) |
| Stripe TH | Billing, Invoicing and Checkout available in Thailand. PromptPay works for subscriptions and invoices only with `send_invoice` collection (customer pays each invoice; no auto-charge). Cards can auto-charge. | Not found. Check the Stripe TH pricing page. | https://stripe.com/en-at/newsroom/news/thailand ; https://docs.stripe.com/payments/promptpay (2026-12-19) |
| Omise / Opn (TH) | Cards listed for Thailand. PromptPay docs describe one-time QR charges only. Schedule API with PromptPay: not confirmed. A third-party doc mentions "Thai-market quirks" in the Schedule API. | Not found. | Unverified. https://docs.omise.co/promptpay/thailand ; https://docs.omise.co/payment-methods/thailand (2026-12-19) |

Interpretation, per country:
- Thailand: card auto-charge via Stripe Billing or Omise is the only true automatic option confirmed. PromptPay is a monthly QR invoice the seller must pay by hand. Plan for manual invoices by LINE message, and a card option for sellers who want auto-pay.
- Indonesia: Xendit has the broadest recurring set (cards, e-wallets, direct debit). Midtrans GoPay linking works but needs account enablement. A QRIS invoice each month is manual, with the same dunning problem as PromptPay.
- Prepaid credit top-up is not researched in a gateway doc. It avoids failed charges but is more friction (interpretation).

## 3. Referral and partner commissions

| Item | Finding | Status |
|---|---|---|
| Biteship (ID courier aggregator) | Has a partner page for software houses and platforms. Lists sirclo, 82cart, anchanto, vodjo as partners. No commission or payout rate stated. | Commission unverified. https://biteship.com/en/kolaborasi (2026-12-19) |
| KiriminAja, SHIPPOP (TH) | Nothing found in search. | Not found. Ask them directly. |
| Xendit / Midtrans / Omise / Stripe referral | Nothing found in search results on public partner or referral rates. | Not found. Likely by negotiation. |
| Custom-domain resale | Not researched (no source found in budget). | Not covered. |

Interpretation: do not put partner commissions into the base financial model. Treat them as upside until a partner confirms a rate.

## 4. Dunning and grace period

Shopify (the reference):
- Store freezes if a bill stays unpaid past its due date. Expired card, no payment method or low funds are the common causes. Customers cannot see a frozen store, and the admin is locked. https://help.shopify.com/en/manual/your-account/frozen-store (fetched 2026-12-19).
- Shopify support says it grants no extensions or grace periods. Unpaid fees 60 days after suspension can lead to termination. A store frozen over 30 days must pick a plan again on reactivation. https://help.shopify.com/en/manual/your-account/manage-billing/billing-extensions (via search 2026-12-19).
- Retry counts and timing: only community posts (disagree: about 3 to 8 retries, 2 to 4 weeks). Unverified. https://community.shopify.com/t/how-many-times-does-shopify-retry-billing-before-freezing-an-account/232331
- Xendit can auto-retry and deactivate a plan after all attempts fail (see section 2).

Interpretation for us: Shopify's hard freeze takes the store offline, which is risky for sellers who rely on it for sales. A softer rule is a better fit for small sellers: remind by LINE/WhatsApp, 7 to 14 day grace with the store online, then read-only editor, then unpublish only after about 30 days, keeping data for 60+ days. This is our proposal, not a researched industry standard.

## Most decision-relevant findings
1. Checkout-count pricing exists only in ops tools (Jubelio Rp150/order, BigSeller free to 1,500 orders, Tradelle 500-order cap), not in own-store builders.
2. Lynk.id is about 3% to 5% plus fees (unverified, third party), so "no cut of sales" stays a real differentiator.
3. Stripe PromptPay cannot auto-charge subscriptions. It works only as a send-invoice QR the customer pays manually.
4. For Thailand, plan card auto-charge plus a manual PromptPay invoice. Omise PromptPay recurring is unconfirmed.
5. Xendit recurring covers cards, e-wallets and direct debit in ID, at about Rp2,500 per plan per month plus method fees (unverified mapping).
6. Midtrans GoPay linking and DOKU tokenization exist but need account enablement by the provider.
7. No public referral commission found for gateways or couriers. Biteship has a partner page without rates. Keep partner revenue at zero in the base case.
8. Shopify freezes with no grace period. We can be gentler.
9. Sirclo and Tellsell current small-seller prices could not be found. Do not cite them as current.
