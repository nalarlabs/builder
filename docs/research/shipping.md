# Shipping and delivery for small sellers: Thailand and Indonesia

Research date: 2026-12-19. Raw notes: `docs/research/notes/shipping.md`.
Labels: **Fact** = sourced. **Interpretation** = our reading. **Unverified** = not confirmed by a primary source.

## Bottom line

1. **Owner-set rates are the right MVP.** Shipping costs rose in 2026 in both countries and the "free shipping" era is ending. Sellers need to pass cost on or set thresholds. A simple zone table (fixed price, weight step, free above X) covers this. (Interpretation, based on Thairath 2026-04-01 and CNN Indonesia 2026-05-06.)
2. **Thailand: 2 zones plus an optional remote zone. Indonesia: 3 zones plus an optional remote zone.** Zones are set by the seller, not by us.
3. **Rates differ a lot by courier, but only by about 10-20 THB in Thailand per parcel.** In Indonesia, going off-Java roughly doubles to triples the per-kg price (vendor data, unverified).
4. **COD is 2-3% in Thailand and about 2-6% in Indonesia, and the number depends on the channel.** We found no reliable return-rate statistic in either country. Do not promise any COD figure in the product. Show a seller-set "COD handling fee" field instead.
5. **First aggregator: SHIPPOP in Thailand, Biteship in Indonesia.** SHIPPOP covers Flash, KEX, J&T, SPX, Thailand Post, BEST and more. Biteship has public docs, public prices and 30+ couriers. Both need a sales call to confirm multi-merchant terms. KiriminAja is the Indonesian second choice.
6. **Neither aggregator publishes a referral or partner commission.** Biteship has a "marketplace seller account" model, but billing for platforms is not published. Ask both in a partner call before any build.
7. **Biggest gap:** we found nothing on how chat sellers price shipping today, and no courier return rates. Add both to the interview kit.

## 1. How small sellers ship today

| | Thailand | Indonesia |
|---|---|---|
| Main couriers | Thailand Post, Flash, J&T, KEX (ex-Kerry), SPX, Best, Ninja Van, Lalamove/Grab for same-day | JNE, J&T, SiCepat, AnterAja, ID Express, SPX, Pos, Ninja, Gojek/Grab for same-day |
| Ranking | Thailand Post leads, then Flash, J&T, KEX (ShipHub via Bangkok Post, 2025) | On Shopee, SPX has 48.5% of seller choices and 61.5% of buyer choices (KPPU study, Katadata 2026-07-24) |
| Revenue (2025 filings) | J&T 39.0 bn THB, SPX 25.6, Flash 25.6, Thailand Post 22.2, Lazada Express 11.5 (Brand Inside) | n/a |
| Brand strength | n/a | J&T 50.9% Top Brand Index 2024 (Goodstats) |
| Seller survey | not found | J&T most used by local e-commerce sellers, JNE second (Populix via Databoks, June 2023, old) |

Facts and caveats:
- No market share percentage for Thailand was found. Revenue is not share. (Brand Inside 2025: https://brandinside.asia/thai-parcel-delivery-market-facing-structural-shift-2025/)
- The Indonesian shares are for **Shopee orders**, which are shaped by Shopee's own algorithm (KPPU is investigating it). They do not show what a seller picks for chat orders. (https://katadata.co.id/digital/e-commerce/6a6322b0bd7f5/kajian-kppu-algoritma-shopee-pengaruhi-pilihan-kurir-jnt-kehilangan-peluang)
- Own-channel (chat) courier mix: **no source found in either country.** Gap.

## 2. Typical prices for a small parcel

**Thailand** (vendor blog dated 2026-06-20, rates "as of 2025"; add about 3 THB for the April 2026 surcharge). https://kamnuan.vercel.app/en/blog/thailand-shipping-costs-comparison/

| 1 kg, THB | Kerry/KEX | Flash | J&T | Thailand Post EMS |
|---|---|---|---|---|
| Bangkok to Bangkok | 45 | 30 | 35 | 47 |
| Bangkok to provinces | 55 | 40 | 45 | 52 |

- Fact: Flash, J&T and KEX raised every parcel by 3 THB from 2026-04-01. Thailand Post added 3 THB on EMS and eCo-Post from 2026-04-16. Both described as temporary. (Nation Thailand 2026-03-31; Sanook 2026-04-07)
- Fact: ZORT says Kerry starts at 26 THB for 1 kg through its volume account, with +50 THB for remote areas and +350 THB from 20 kg. This shows a platform account can be much cheaper than retail. (https://zortout.com/en/docs/how-to-use-kerry-shipping-services-via-shipping-point, accessed 2026-12-19)
- Fact: island and tourist areas carry extra charges on Flash through ZORT. (ZORT Flash page)
- Pickup vs drop-off price difference: **not found.** Gap.

**Indonesia** (no official rate table was reachable; one vendor guide, AI-drafted, dated 2026-03-23, **unverified**). https://sellershipment.pages.dev/id-en/best-courier-ecommerce/best-courier-service-indonesia

| Rp per kg, regular service | JNE REG | SiCepat REG | J&T EZ | AnterAja |
|---|---|---|---|---|
| Jakarta to Bandung (same island) | 9,000 | 8,000 | 7,500 | 7,000 |
| Jakarta to Surabaya (same island) | 11,000 | 9,500 | 9,000 | 8,500 |
| Jakarta to Medan | 22,000 | 19,000 | 18,000 | n/a |
| Jakarta to Makassar | 25,000 | 22,000 | 21,000 | n/a |
| Jakarta to Balikpapan | 27,000 | 24,000 | 23,000 | n/a |

- Interpretation: inside Java, 1 kg is about Rp 7,000-11,000. Off-island is about 2-3 times that. Eastern Indonesia (Papua, Maluku) was **not found** and is likely higher. Gap.
- Fact: TikTok Shop's new seller logistics fee for Jakarta starts at Rp 690/kg, Rp 4,350 per 5 kg, and instant/same-day is flat Rp 2,020. This is the platform fee to the seller, not a courier tariff. (CNN Indonesia 2026-05-06)
- Fact: one Grab Instant example, 4.2 km in Jakarta, Rp 18,500 (Biteship page, undated). Gojek and Grab per-km tariffs were not found.
- Interpretation: prices change often, so the product must never hard-code a courier rate.

## 3. COD

| | Thailand | Indonesia |
|---|---|---|
| Couriers with COD | Kerry/KEX, Flash, J&T, Thailand Post, SHIPPOP COD | JNE, J&T, SiCepat, AnterAja, ID Express, SAP, TIKI (Biteship) |
| Fee | Kerry 3%, Flash 3%, J&T 2.5%, Thailand Post 2% (vendor, 2026-06-20). Other sources: Flash 2.5% (ZORT), Kerry 2.14% (ZORT), KEX 2.4% and J&T 2.5% (ShipAny), SHIPPOP "from 2%" | Biteship table: JNE/J&T/SiCepat 4%, 5% or 6% depending on payout speed, min Rp 2,000; vendor guide says 2-3%; KiriminAja sample 3%, min Rp 2,500 |
| Limits | Kerry max 100,000 THB; Flash, J&T, TH Post max 50,000 THB (vendor) | Biteship: JNE/J&T Rp 25,000-5,000,000; SiCepat up to Rp 2,500,000 |
| Cash to seller | 1-2 days (Kerry, Flash), 1-3 (J&T), 5-7 (Thailand Post) per vendor. ShipAny says courier payout up to 7 days, ShipAny pays T+1 after receipt | Biteship windows of 3, 5 or 7 days, faster window costs more. KiriminAja claims same-day to balance and 50% advance at pickup (press, 2025-07-19). Sellers complain of 3-7 days |
| Returns | Flash covers return freight in most cases (Flash "Happy Return" terms). Kerry says no extra charge on returned COD (verify). Seller loses outbound freight if buyer refuses (Legardy, BigSeller) | SiCepat free returns, JNE COD charges 100% of return freight (Biteship summary, not official) |
| Return rate | **not found** | **not found** |

Sources: kamnuan (above); ZORT https://zortout.com/en/docs/how-to-register-and-ship-cash-on-delivery-cod-packages-via-flash-express; ShipAny https://shipany.io/?p=1441; SHIPPOP https://www.shippop.com/en; Biteship help https://help.biteship.com/hc/en-id/articles/8021867261721 (read via search snippet only, page blocked); Biteship COD page https://biteship.com/en/solutions/cash-on-delivery; KiriminAja https://www.industry.co.id/read/143378/komitmen-kiriminaja-dukung-pertumbuhan-seller-online-jamin-pencairan-saldo-cod-cepat-di-hari-yang-sama; Legardy https://legardy.com/free-qna/639. All accessed 2026-12-19.

Interpretation: the COD fee is not one number. It depends on whether the seller uses the courier directly or through an aggregator, and on payout speed. COD refusal is a known seller pain in Thailand. Our product principle (an order-linked QR with auto confirmation, COD as a labelled fallback) fits: show the COD fee as a seller-set field and tell the owner to confirm by chat before shipping.

## 4. Buyer expectations and how marketplace subsidies shape them

- **Thailand, fact:** Thairath (2026-04-01) says free shipping "was never free", platforms, couriers and sellers all paid for it. It expects fewer free-shipping codes and higher minimum spends. Shopee TH sales fees rose on 2026-04-07, 2026-06-01 and 2026-08-04, and Mall maximum is now 19.26% incl. VAT (Brand Inside, Matichon). Thansettakij reports programme fees (Free Shipping Xtra, Coins Cashback) of about 5.35-7.49% (date unclear, unverified for 2026).
- **Indonesia, fact:** from 2026-05-02 Shopee's optional Gratis Ongkir XTRA fee is 1-8% of price by category plus Rp 40,000 per product for regular size (2.5-9.5% plus Rp 60,000 oversize). TikTok Shop began charging sellers a logistics fee from 2026-05-01. (CNN Indonesia 2026-05-06.) Asperindo says free-shipping promos put 40-70% of the promo cost on couriers (Katadata 2026-07-24).
- **Interpretation:** buyers on marketplaces are used to free or heavily discounted shipping, but sellers are now paying more for it. An own store can say "free shipping above X" and still protect margin. This is a selling point for the own store (no programme fee) and the reason the free-above threshold must be a first-class MVP setting.
- **How chat sellers charge shipping today:** no source found for either country. Search snippets suggest sellers in Indonesia check ongkir in a courier app and paste it to the buyer (voi.id, unverified). Gap, ask in interviews.

## 5. Aggregators with APIs

### Thailand

| | SHIPPOP | ShipAny | Shipnity / iShip |
|---|---|---|---|
| Status | Active site (accessed 2026-12-19). WordPress plugin looks unmaintained | Active, HK-origin, lists TH COD for KEX and J&T | Apps exist. Details unverified |
| Couriers | Thailand Post, KEX, DHL, SPX, Flash, BEST, J&T, EMS, UPS, SF, Aramex | KEX, J&T confirmed in COD terms | Conflicting lists |
| COD | Yes, from 2%, real-time balance | Yes: KEX 2.4%, J&T 2.5%, payout T+1 after courier pays | unverified |
| Price | Per-business special rates, no account fee, statement billing | Not found | Not found |
| API | Check price, create shipment, labels, tracking; plugins; docs and Postman linked, not read | Shopify app, API unverified | unverified |
| Webhooks | Plugin changelog mentions webhook notices, API webhooks unverified | unverified | unverified |
| Partner programme | None published. Franchise drop-off only | None found | None found |
| Individual sellers | Can sign up. Identity and bank details needed for COD. Page says "designed for high-volume" | unverified | unverified |

Sources: https://www.shippop.com/en ; https://www.shippop.com/en/business ; https://www.shippop.com/en/terms ; https://shipany.io/?p=1441 ; https://www.cipher.co.th/en/supported-shopify-shipping-apps (all accessed 2026-12-19).

Direct courier APIs: Flash Express open API docs not found publicly. Kerry has an EasyShip platform for sellers. Both are unverified for third-party platforms.

### Indonesia

| | Biteship | KiriminAja | Shipper | Everpro | RajaOngkir / Shipdeo |
|---|---|---|---|---|---|
| Status | Active, plans priced 2026 | Active, press 2025-07 | Active, Shopify app 2025-07-08 | Active, API by request | Active |
| Couriers | 30+ (JNE, J&T, SiCepat, AnterAja, SPX, Ninja, ID Express, Pos, Gojek, Grab, Lalamove...) | 15+ (JNE, J&T, SiCepat, Pos...) | Multi (list not read) | Multi (list via API) | Multi |
| COD | Yes, fee in rates response, 3/5/7-day payout windows | Yes, sample fee 3% min Rp 2,500, claims same-day payout and 50% advance | Yes (docs) | Yes (is_cod, cod_price) | RajaOngkir flags COD per courier |
| Price | Starter Rp 0 (100 shipments, 3 couriers), Grow Rp 149,000/mo, Scale Rp 999,000/mo, Plus custom. API extra: Rp 5/rate check, Rp 10/tracking, Rp 2/map beyond quota | No fee to users (help centre, not confirmed for API). Instant API tiered by volume | Not published | Not published | Not read |
| Rate check API | Yes | Yes (shipping_price) | Yes | Yes | Yes |
| Label and pickup | Yes (orders API) | Yes | Yes | Yes | Yes |
| Tracking webhooks | Yes | unverified | Yes (docs) | Yes (callbacks) | Shipdeo yes |
| Partner / multi-merchant | "Marketplace seller account": each seller picks couriers and origins, white-label pattern; billing for platforms not published. Courier discounts and BYOK only on Plus | None found | None found; third-party rating "thin" | By contact | unverified |
| Onboarding individuals | Self-serve dashboard | Account approval, then sandbox key | unverified | Contact needed | unverified |

Sources: https://biteship.com/en/pricing ; https://biteship.com/en/shipping-rates ; https://biteship.com/en/solutions/marketplaces ; https://biteship.com/llms.txt ; https://developer.kiriminaja.com/docs/order/express ; https://www.industry.co.id/read/143378/... ; https://logistics-docs.shipper.id/docs/getting-started ; https://providers.apievangelist.com/providers/shipper/ (score dated 2026-07-27) ; https://developer.everpro.id ; https://rajaongkir.com/docs/delivery-order-api/getting_started/3pl ; https://apps.shopify.com/shipdeo-dev (all accessed 2026-12-19).

## 6. How competitors handle shipping settings

| Product | Model | Source |
|---|---|---|
| Shopify (TH, ID) | Flat rate, free above amount, weight/price tiers, or live carrier rates via apps. Local apps: Biteship, KiriminAja, Shipper (ID); Flash Express, iShip, ShipAny (TH) | https://help.shopify.com/th/manual/shipping ; app store pages |
| makewebeasy (TH) | Owner picks real courier cost, cost plus markup, or a fixed fee (example 50 THB per order). Flash and EMS via prepaid credit | https://www.makewebeasy.com/en/blog/manual-4/custom-shipping-system/ ; https://www.makewebeasy.com/en/blog/?p=18065 |
| easystore | Zones with several methods, rates by weight, handling fee, free-shipping minimum | https://support.easystore.co/en/article/shipping-methods-based-on-weight-lyhhat |
| ZORT (TH, ERP) | Kerry and Flash via prepaid "shipping points" credit | zortout.com docs above |
| Page365 (TH) | BEST Express partnership "from 15 THB" campaign. Settings not found | https://www.thaipr.net/?p=3322810 |
| Biteship plugin for WooCommerce (ID) | Live rates at checkout, seller can add subsidy or markup | https://wordpress.org/plugins/biteship-shipping/ |
| LnwShop, Berdu, OrderOnline | Help pages not found by search | Gap, check manually |

Interpretation: every builder offers both modes. Owner-set rates come first for small sellers, live courier rates come later. A **markup/subsidy** control on live rates is a common pattern, so design the rate model so a "courier rate plus or minus X" rule can be added later without changing the data.

## 7. Recommendation

### MVP owner-set rate model (both countries)

One shipping profile per store with these fields:
- Zones (see below), each with: price for first kg, price per extra kg (optional), delivery estimate text.
- Free shipping above an order amount, per zone or global (off by default, prompt text suggests a starting amount).
- Optional "pickup in person" and "chat to arrange" methods.
- COD handling fee field (off by default). TBD: depends on business-model and checkout decisions.
- Remote or island surcharge (off by default).
- Weight comes from the product, with a default weight per product.
- Show estimated delivery as seller-written text, not a promise.

Defaults below are **interpretation** based on the sourced retail ranges above plus the 3 THB or Rp surcharges. They are starting suggestions the seller edits. Validate in the 15 interviews per country.

**Thailand zones**

| Zone | Covers | Suggested default (1 kg) | Basis |
|---|---|---|---|
| A. Bangkok and vicinity | Bangkok, Nonthaburi, Pathum Thani, Samut Prakan, Samut Sakhon, Nakhon Pathom (our grouping, not a courier definition) | 40 THB | Retail 30-47 THB + 3 |
| B. Rest of Thailand | All other provinces | 60 THB | Retail 40-55 THB + 3, buffer |
| C. Islands and remote (optional) | Seller picks provinces | Zone B + 30 THB | ZORT shows +30 to +50 THB surcharges |

Suggested free-above prompt: 1,000 THB. (Pure suggestion, no source for what buyers expect.)

**Indonesia zones**

| Zone | Covers | Suggested default (1 kg) | Basis |
|---|---|---|---|
| A. Same city | Seller's own city | Rp 10,000 | Anteraja same-city Rp 5,500, vendor guide, plus margin |
| B. Same island | Rest of the seller's island (e.g. Java) | Rp 15,000 | Vendor guide Rp 7,000-11,000, plus buffer |
| C. Other islands | All other islands | Rp 30,000 | Vendor guide Rp 18,000-27,000 |
| D. Remote (optional) | Papua, Maluku, NTT, seller picks | Seller sets | No data found |

Suggested free-above prompt: Rp 200,000. (Suggestion only.)

Zone C needs more care in Indonesia because "same island" depends on where the seller ships from. Setup should ask for the origin city first.

### Aggregator order ("should-have", after MVP)

| Country | First | Why | Second |
|---|---|---|---|
| Thailand | **SHIPPOP** | Only Thai aggregator found that lists Flash, KEX, J&T, SPX, Thailand Post and BEST with API and COD in one place | ShipAny or direct Flash/KEX partner deals (unverified) |
| Indonesia | **Biteship** | Public API docs, public prices, 30+ couriers, COD in the rate response, webhooks, a marketplace-seller model that matches our multi-store shape | KiriminAja (fast COD payout claim, sandbox) |

Open questions for the first call with each (put in the partner list):
1. Can one platform account serve many small stores, each with separate COD balances and statements?
2. Is there a referral or revenue-share programme?
3. Can individual (non-registered) sellers onboard?
4. How are courier discounts passed to our sellers (volume pooled or per seller)?
5. Webhook format and retry rules.

Interpretation: do not build the aggregator before the interviews show that sellers want courier booking. The owner-set model will already remove the main manual step (typing ongkir by hand).

## Interview questions to add (both countries)
1. Which courier do you use for chat orders and why?
2. How do you work out shipping for a chat buyer today? Fixed, by weight, look up each time?
3. Do you give free shipping? Above what amount?
4. What share of your COD orders get refused or returned? What does a return cost you?
5. How long do COD funds take to reach you?
6. Do you pick up, or drop off at a branch?

## Sources (all accessed 2026-12-19 unless noted)
Thailand
- Nation Thailand, 2026-03-31: https://www.nationthailand.com/business/economy/40064492
- Sanook, 2026-04-07: https://www.sanook.com/money/949267/
- Thairath, 2026-04-01: https://www.thairath.co.th/money/economics/thai_economics/2923907
- kamnuan (vendor), 2026-06-20: https://kamnuan.vercel.app/en/blog/thailand-shipping-costs-comparison/
- Brand Inside, 2025: https://brandinside.asia/thai-parcel-delivery-market-facing-structural-shift-2025/
- SHIPPOP: https://www.shippop.com/en , /en/business , /en/terms
- ShipAny COD agreement: https://shipany.io/?p=1441
- ZORT: https://zortout.com/en/docs/how-to-use-kerry-shipping-services-via-shipping-point ; https://zortout.com/en/docs/how-to-use-flash-express-postal-service-with-shipping-points ; https://zortout.com/en/docs/how-to-register-and-ship-cash-on-delivery-cod-packages-via-flash-express
- Flash terms: https://www.flashexpress.com/company-agreement ; https://www.flashexpress.com/pact/freight-insurance-agreement/
- Legardy (lawyer Q&A): https://legardy.com/free-qna/639
- Shopee TH fees: https://brandinside.asia/shopee-thailand-adjusts-seller-fees-up-to-19-26/ ; https://www.matichon.co.th/economy/news_5701505 ; https://www.thansettakij.com/general-news/660467
- Competitors: https://www.makewebeasy.com/en/blog/manual-4/custom-shipping-system/ ; https://support.easystore.co/en/article/shipping-methods-based-on-weight-lyhhat ; https://help.shopify.com/th/manual/shipping ; https://www.thaipr.net/?p=3322810
- Shipnity/iShip: https://www.cipher.co.th/en/supported-shopify-shipping-apps ; https://apps.shopify.com/iship

Indonesia
- Katadata (KPPU), 2026-07-24: https://katadata.co.id/digital/e-commerce/6a6322b0bd7f5/kajian-kppu-algoritma-shopee-pengaruhi-pilihan-kurir-jnt-kehilangan-peluang
- Bisnis (KPPU), 2026-07-23: https://ekonomi.bisnis.com/read/20260723/12/1990340/kppu-intervensi-algoritma-e-commerce-ekosistem-logistik-raup-rp147-triliun
- Goodstats Top Brand 2024: https://data.goodstats.id/statistic/jt-express-jadi-jasa-kurir-terbaik-2024-indeksnya-mencapai-5090-NIvO8
- Databoks (Populix, 2023): https://databoks.katadata.co.id/e-commerce/statistik/7030b821a4e64f8/ini-layanan-ekspedisi-yang-banyak-digunakan-penjual-e-commerce-lokal
- Mojok (J&T on Shopee), 2025: https://mojok.co/terminal/?p=327109
- SellerShipment vendor guide, 2026-03-23: https://sellershipment.pages.dev/id-en/best-courier-ecommerce/best-courier-service-indonesia
- CNN Indonesia, 2026-05-06: https://www.cnnindonesia.com/ekonomi/20260506182503-92-1355891/tiktok-shop-bebankan-ongkir-ke-penjual-per-1-mei
- Bisnis on Shopee XTRA fee, 2026-04-11: https://teknologi.bisnis.com/read/20260411/84/1965892/seller-shopee-bakal-dibebani-biaya-opsional-gratis-ongkir-ekstra-per-2-mei-2026
- Biteship: https://biteship.com/en/pricing ; /en/shipping-rates ; /en/solutions/cash-on-delivery ; /en/solutions/marketplaces ; /llms.txt ; https://help.biteship.com/hc/en-id/articles/8021867261721 ; https://wordpress.org/plugins/biteship-shipping/
- KiriminAja: https://developer.kiriminaja.com/docs/order/express ; https://www.industry.co.id/read/143378/komitmen-kiriminaja-dukung-pertumbuhan-seller-online-jamin-pencairan-saldo-cod-cepat-di-hari-yang-sama (2025-07-19)
- Shipper: https://logistics-docs.shipper.id/docs/getting-started ; https://apps.shopify.com/shipper-logistic-aggregator ; https://providers.apievangelist.com/providers/shipper/
- Everpro: https://developer.everpro.id
- RajaOngkir: https://rajaongkir.com/docs/delivery-order-api/getting_started/3pl ; Shipdeo: https://apps.shopify.com/shipdeo-dev
- BPS 2025-12-30 (not read in full): https://www.bps.go.id/id/publication/2025/12/30/500a0e25600532dccc733cc0/statistik-pergudangan-ekspedisi-dan-kurir-2024-2025.html

## Gaps
- No official rate tables for any courier in either country. Thai prices are from a vendor blog, Indonesian prices from one AI-drafted vendor guide. Treat all as ranges.
- No Thai courier market share percentage. Indonesian shares are for Shopee only.
- No data on courier choice or shipping pricing for own-channel chat orders.
- No COD refusal or return-rate statistics (TH or ID). No pickup vs drop-off price difference.
- No Gojek/Grab same-day tariffs. No Eastern Indonesia rates.
- Biteship COD fee table read only through a search snippet (help page blocked). KiriminAja API pages did not load. SHIPPOP developer docs not read.
- Partner or referral programmes: not published for any aggregator. Need calls.
- Competitor settings for LnwShop, Page365, Berdu, OrderOnline not found.
- Not opened (blocked or skipped): Tirto "end of cheap ongkir era", Bisnis idEA 2026-05-11, Bisnis seller COD complaints 2026-04-15, voi.id seller pain article.
- Pantip, Kaskus, Facebook group posts: searches returned few usable threads. Needs manual or interview work.
