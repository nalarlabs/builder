# Shipping research: raw notes (2026-12-19)

Raw findings, one bullet per fact, each with source and date. The finished document is `docs/research/shipping.md`.
Rule: anything marked (vendor) or (unverified) is not from a courier or government source.

## THAILAND

### Prices and market
- 3 THB per parcel increase by Flash, J&T, KEX from 2026-04-01 (fuel-linked, "temporary"). Thailand Post +3 THB from 2026-04-16, only EMS and eCo-Post. Sources: Nation Thailand 2026-03-31 https://www.nationthailand.com/business/economy/40064492 ; Sanook 2026-04-07 https://www.sanook.com/money/949267/ ; Thairath 2026-04-01 https://www.thairath.co.th/money/economics/thai_economics/2923907
- Thairath: free shipping "was never free"; predicts fewer free-shipping offers and higher minimum spends. Example: 100 orders/day x 3 THB = 9,000 THB/month. Same source.
- Retail rates (vendor blog, dated 2026-06-20, says "standard retail prices as of 2025", so add the 3 THB): https://kamnuan.vercel.app/en/blog/thailand-shipping-costs-comparison/
  - Bangkok to Bangkok, 0.5 kg / 1 kg / 2 kg: Kerry 35/45/55, Flash 25/30/40, J&T 29/35/45, Thailand Post EMS 37/47/67.
  - Bangkok to provinces, 0.5 / 1 / 2 kg: Kerry 45/55/70, Flash 30/40/55, J&T 35/45/55, EMS 42/52/72.
  - Transit: EMS to Deep South and islands 3-5 days vs 2-3 days for Kerry/Flash/J&T. Thailand Post described as the only option for some rural addresses. Flash no Sunday delivery.
- ZORT (software vendor) says Kerry via its Shipping Point starts at 26 THB for 1 kg, +350 THB at 20 kg+, +50 THB remote area (prepaid credit, volume rate). https://zortout.com/en/docs/how-to-use-kerry-shipping-services-via-shipping-point (access 2026-12-19)
- Zort Flash: tourist/island areas charge extra (30 "points"), 7-20 kg +100, 21 kg+ +200. https://zortout.com/en/docs/how-to-use-flash-express-postal-service-with-shipping-points
- Flash terms: max 50 kg and 280 cm sum of three sides. https://www.flashexpress.com/company-agreement (access 2026-12-19)
- Starting price per parcel about 25-30 THB (ShipHub via Brand Inside / Bangkok Post). https://brandinside.asia/thai-parcel-delivery-market-facing-structural-shift-2025/ (2025)

### Market share
- No percentage share found. Ranking: Thailand Post leads, then Flash, J&T, KEX (ShipHub via Bangkok Post). Market about 115 bn THB in 2024 (ShipHub est.). https://brandinside.asia/thai-parcel-delivery-market-facing-structural-shift-2025/
- Revenue (filings, Brand Inside, "2568" = 2025): J&T 39,047 m THB; SPX 25,644; Flash 25,627; Thailand Post 22,173; Lazada Express 11,529. Same link. Revenue, not share.

### COD
- kamnuan (vendor, 2026-06-20): Kerry 3% min 15 THB, max 100,000 THB, 1-2 business days; Flash 3% min 15, max 50,000, 1-2 days; J&T 2.5% min 10, max 50,000, 1-3 days; Thailand Post 2% min 20, max 50,000, 5-7 days.
- Conflicts: ZORT says Flash COD fee 2.5% (https://zortout.com/en/docs/how-to-register-and-ship-cash-on-delivery-cod-packages-via-flash-express); ZORT says Kerry COD 2.14% via Shipping Point; ShipAny agreement says 2.4% KEX, 2.5% J&T and remit T+1 after courier pays, courier payout up to T+7 (https://shipany.io/?p=1441); SHIPPOP says COD fees "start at 2%" (https://www.shippop.com/en). So COD is 2-3% and differs by channel. Treat as range.
- Flash: must register COD in the Flash app first. Flash "Happy Return" doc: Flash covers return fees in most cases (exceptions: recipient says received, prohibited goods, sender cancels). https://www.flashexpress.com/pact/freight-insurance-agreement/ . Kerry COD page: new COD charges sender only on successful delivery and no extra charge for returned parcels (reported by search tool; confirm) https://th.kerryexpress.com/en/services/cod
- COD refusal: sellers pay both ways (Legardy, BigSeller). No Thai return-rate statistic found. GAP. Legal: civil matter, not police (Legardy lawyer view). https://legardy.com/free-qna/639

### Marketplace shipping subsidy
- Shopee TH fees rose in 2026: from 2026-04-07, 2026-06-01, 2026-08-04 (Mall max 19.26% incl VAT). Thansettakij: programme fee (Free Shipping Xtra, Coins Cashback) about 5.35-7.49% (date unclear). https://brandinside.asia/shopee-thailand-adjusts-seller-fees-up-to-19-26/ ; https://www.matichon.co.th/economy/news_5701505 ; https://www.thansettakij.com/general-news/660467
- Shopee free-shipping programme older example: min 149 THB, 30 THB subsidy (BigSeller 2022, old). https://www.bigseller.com/blog/articleDetails/182/free-shipping-shopee.htm

### Aggregators
- SHIPPOP: couriers Thailand Post, KEX, DHL, SPX, Flash, BEST, J&T, EMS, UPS, SF, Aramex. API: price check, create shipment, labels, tracking; plugins WooCommerce, Magento, widget. COD from 2%, real-time COD balance. Special rates by volume, no account fee, statement billing, credit terms by agreement. No partner programme described. "Designed for high-volume businesses". Sources https://www.shippop.com/en ; https://www.shippop.com/en/business (access 2026-12-19). Terms require identity verification and bank details for COD (https://www.shippop.com/en/terms). WordPress plugin may be unmaintained (WP.org plugin page). Public API docs not read: GAP.
- ShipAny (HK-origin): COD agreement lists KEX and J&T (TH). Shopify app. https://shipany.io/?p=1441 . TH coverage beyond that unverified.
- Shipnity: carrier list conflicts across sources (Kerry/Flash/TH Post/J&T vs Kerry/TH Post/DHL). No pricing. Unverified. https://www.cipher.co.th/en/supported-shopify-shipping-apps
- iShip: Shopify app exists, carriers and API unverified. https://apps.shopify.com/iship
- ZORT (ERP): Kerry/Flash via "Shipping Points" prepaid credit; makewebeasy: Flash/EMS via prepaid credit.
- Flash Express open API docs not found publicly (GAP). Tracking API only via AfterShip.

### Competitors
- LnwShop: no help doc found in search (GAP, check manually).
- Page365: partnership with BEST Express, "ship from 15 THB" campaign (https://www.thaipr.net/?p=3322810). Shipping settings not found (GAP).
- makewebeasy: owner picks real courier cost, cost plus markup, or fixed fee (e.g. 50 THB per order) https://www.makewebeasy.com/en/blog/manual-4/custom-shipping-system/ ; Flash/EMS via prepaid credit https://www.makewebeasy.com/en/blog/?p=18065
- easystore: shipping by zone and weight, free shipping minimum. https://support.easystore.co/en/article/shipping-methods-based-on-weight-lyhhat
- Shopify: flat, carrier-calculated, free over amount, per-weight. https://help.shopify.com/th/manual/shipping

## INDONESIA

### Share
- KPPU study: SPX 48.5% by seller choice, 61.5% by buyer choice on Shopee (Katadata 2026-07-24 https://katadata.co.id/digital/e-commerce/6a6322b0bd7f5/kajian-kppu-algoritma-shopee-pengaruhi-pilihan-kurir-jnt-kehilangan-peluang ; Bisnis 2026-07-23 https://ekonomi.bisnis.com/read/20260723/12/1990340/kppu-intervensi-algoritma-e-commerce-ekosistem-logistik-raup-rp147-triliun). Earlier Katadata snippet: SPX ~48%, J&T 33%, JNE 13.5% of seller picks. Asperindo: free-shipping promos put 40-70% of promo cost on couriers.
- Populix (Jun 2023, old): J&T most used by local e-commerce sellers, JNE second. https://databoks.katadata.co.id/e-commerce/statistik/7030b821a4e64f8/ini-layanan-ekspedisi-yang-banyak-digunakan-penjual-e-commerce-lokal
- Top Brand Index 2024: J&T 50.90% (12,000 respondents, 15 cities). https://data.goodstats.id/statistic/jt-express-jadi-jasa-kurir-terbaik-2024-indeksnya-mencapai-5090-NIvO8
- J&T Standard Eco left Shopee Apr 2025. https://mojok.co/terminal/?p=327109
- BPS "Statistik Pergudangan, Ekspedisi, dan Kurir 2024/2025" published 2025-12-30 (not read in full). https://www.bps.go.id/id/publication/2025/12/30/500a0e25600532dccc733cc0/statistik-pergudangan-ekspedisi-dan-kurir-2024-2025.html

### Prices
- Official rate tables not found. Only vendor guide SellerShipment (2026-03-23, AI-drafted, vendor): per kg REG-type: JKT-SBY JNE REG 11,000, SiCepat REG 9,500, J&T EZ 9,000, Anteraja 8,500, ID Express 9,000; JKT-BDG 7,000-9,000; JKT-Medan 18,000-22,000; JKT-Makassar 21,000-25,000; JKT-Balikpapan 23,000-27,000. Anteraja same-city Jakarta 5,500. https://sellershipment.pages.dev/id-en/best-courier-ecommerce/best-courier-service-indonesia
- Harga.web.id (low authority, June 2025): JNE REG Bandung-Malang 1 kg 26,500; Banjarmasin 60,000 vs 52,000 earlier. Not reliable.
- TikTok Shop Jakarta seller logistics fee: standard from Rp690/kg to Rp4,350 for 5 kg; instant/same-day flat Rp2,020 (CNN Indonesia 2026-05-06). Not a courier rate. https://www.cnnindonesia.com/ekonomi/20260506182503-92-1355891/tiktok-shop-bebankan-ongkir-ke-penjual-per-1-mei
- Grab Instant 4.2 km Melawai-Thamrin Rp18,500 (Biteship example, undated) https://biteship.com/en/solutions/instant-same-day
- Gojek/Grab same-day per-km: not found. GAP.

### COD
- Biteship help (via search snippet; page 403 to fetch): JNE/J&T COD fee options 4/5/6% by disbursement window, min Rp2,000, COD value Rp25,000-5,000,000; SiCepat 4/5/6%, min Rp2,000, max Rp2.5m; SAP 3-5%; SiCepat free returns, JNE COD returns charged 100% of return freight. https://help.biteship.com/hc/en-id/articles/8021867261721 (snippet, access 2026-12-19)
- Biteship API: COD windows 7, 5 or 3 days; response has cash_on_delivery_fee; on-hold balance until order completes. https://biteship.com/en/solutions/cash-on-delivery
- Vendor guide (SellerShipment) says 2-3% flat. CONFLICTS with Biteship 4-6%. Reason probably aggregator vs direct contract, and faster payout. Unverified which is current.
- KiriminAja docs: example config cod_fee 3%, min Rp2,500 ("agreed before integration"); WooCommerce plugin COD Rp10,000-3,000,000. https://developer.kiriminaja.com/docs/order/express
- KiriminAja claim: COD to active balance same day as delivery; "COD Advance" 50% at pickup (press, 2025-07-19). https://www.industry.co.id/read/143378/...
- Sellers complain COD funds take 3-7 days (search tool summary; Bisnis 2026-04-15 "Seller keluhkan sistem COD" https://teknologi.bisnis.com/read/20260415/84/1966710/seller-e-commerce-keluhkan-sistem-cod-shopee-tiktok-shop-cs-yang-berantakan , not opened)
- No return-rate statistic found. GAP.

### Marketplace subsidy shift (important for buyer expectation)
- Shopee Gratis Ongkir XTRA fee changed 2026-05-02: regular-size 1-8% by category + Rp40,000 per product; oversize 2.5-9.5% + Rp60,000 (CNN Indonesia 2026-05-06, above; Bisnis 2026-04-11 https://teknologi.bisnis.com/read/20260411/84/1965892/...).
- TikTok Shop charges sellers a logistics fee from 2026-05-01 (above). idEA says logistics cost rises are due to operating cost and subsidy cuts (Bisnis 2026-05-11, not opened). Tirto "end of cheap ongkir era" (not opened, 403).

### Aggregators
- Biteship: 30+ couriers (29 listed on rate page: JNE, J&T, SiCepat, TIKI, Ninja, IdExpress, AnterAja, Grab, Gojek, SAP, JDL, Paxel, Deliveree, Lion Parcel, RPX, Wahana, Pos, Lalamove, Rara, DHL, TLX, FedEx, JET, Alfatrex, Borzo, MrSpeedy, Sentral Cargo, Insankargo, Dash; SPX mentioned). Plans Starter Rp0, Grow Rp149,000/mo, Scale Rp999,000/mo, Plus custom; API fees Rp5 rates, Rp10 tracking, Rp2 maps beyond quota; Starter 100 shipments, 3 couriers. Shopify/Woo plugin; Plus gets courier discounts and BYOK. Docs: rates, orders, tracking, couriers, maps, webhooks. Marketplace solution page: per-seller seller account, per-seller couriers and origins, white-label pattern; billing for platforms not shown. https://biteship.com/en/pricing ; https://biteship.com/en/shipping-rates ; https://biteship.com/llms.txt ; https://biteship.com/en/solutions/marketplaces (access 2026-12-19)
- KiriminAja: 15+ couriers (JNE, J&T, SiCepat, Pos...), 200-370k users (conflicting), sandbox, API key after account approval, instant delivery API priced by volume tiers, says no service fee to users (help centre, unconfirmed for API). Shopify app, WP plugin. https://developer.kiriminaja.com ; https://apps.shopify.com/kiriminaja
- Shipper: API v3 (rates, COD order, labels, pickup, tracking, webhooks), Shopify app (2025-07-08), fulfillment with OMS links. Third-party rating "thin" 32/100 (2026-07-27). No public API price or partner terms found. https://logistics-docs.shipper.id/docs/getting-started ; https://apps.shopify.com/shipper-logistic-aggregator
- Everpro: Open API needs client_key from Everpro contact; rates by category, bulk, labels, COD (is_cod, cod_price), callbacks. https://developer.everpro.id
- RajaOngkir (Komerce): rate API plus delivery order API, per-courier COD flag. https://rajaongkir.com/docs/delivery-order-api/getting_started/3pl
- Shipdeo: aggregator with auth, order, webhook; Shopify app. https://apps.shopify.com/shipdeo-dev
- Autokirim, APIkurir: exist (JawaPos 2026-07-13 https://www.jawapos.com/ekonomi/2607130280/langkah-autokirim-hadirkan-api-ekspedisi-indonesia-dukung-e-commerce-dan-umkm). Not assessed.

### Competitors
- Berdu / OrderOnline: no shipping settings docs found. GAP.
- Biteship WooCommerce plugin: live rates at checkout, seller can add subsidy/markup. https://wordpress.org/plugins/biteship-shipping/
- WooCommerce Indonesian plugins mostly live rates (JNE, J&T, SiCepat...). https://wordpress.org/plugins/woocommerce-jne/

### Chat-seller behaviour
- Pain: sellers open two phone windows to check ongkir then paste to buyer (voi.id, article 102164, not fetched, 403). Treat as unverified snippet.
- No source on how chat sellers price shipping in either country. GAP; needs interview questions.
