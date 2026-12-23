# Marketplace fees used in the calculator

- Checked: **23 December 2026**, on each marketplace's own seller pages.
- For regular shops (not Mall). Tax (VAT or PPN) is already inside every rate.
- The numbers live in `src/data/fees.ts`. Change both places together, and the date in `FEES_CHECKED_ON`.
- Marketplaces change fees several times a year. **Someone must recheck at least every month.**

## Thailand

### Shopee

| Fee | Rate | Source |
|---|---|---|
| Sale fee: clothes, Muslim fashion, shoes, bags | 17.12% | [Policy, new rates from 4 Aug 2026](https://help.shopee.co.th/portal/4/article/77254), [rate table (PDF)](https://drive.google.com/file/d/1EiOQVESYZNQ6CMPBejrctqQNNl34ozMH/view) |
| Sale fee: beauty, snacks, home, phone cases and accessories | 16.05% | Same table |
| Sale fee, small shop (sales up to ฿10,000 in the last 30 days) | 15.52% fashion, 14.45% the others | Same table |
| Payment fee | 3.21% | [Payment fee](https://seller.shopee.co.th/edu/article/404) |
| Platform infrastructure fee | ฿1.07 an order; free up to 100 completed orders in the last 30 days | [Announcement](https://shopee.co.th/m/PlatformInfrastructureFee), [letter (PDF)](https://drive.google.com/file/d/1DTzoV35ZaLW-PvcVdQAL8qOC1zOg_sNb/view) |

### TikTok Shop

| Fee | Rate | Source |
|---|---|---|
| Commission: clothes, modest fashion, shoes, bags | 11.77% | [Commission](https://seller-th.tiktok.com/university/essay?knowledge_id=6837808312370945&lang=en) and its "Non Mall" PDF (updated 17 Dec 2026) |
| Commission: beauty, snacks, home, phone accessories | 10.70% | Same |
| Commerce Growth Fee | 8.03%, or 6.96% for electronics; at most ฿199 an item | [Growth fee](https://seller-th.tiktok.com/university/essay?knowledge_id=4831419884979969&lang=en) (updated 27 Nov 2026) |
| Commerce Growth Fee, small shop (sales under ฿10,000 in the last 30 days) | 7.49%, or 6.42% for electronics; same maximum | Same |
| Payment fee | 3.21% | [Payment fee](https://seller-th.tiktok.com/university/essay?knowledge_id=10011830&lang=en) |
| Platform infrastructure fee | ฿1.07 an order; free for 1 to 100 orders in the last 30 days | [Platform fee](https://seller-th.tiktok.com/university/essay?knowledge_id=4832028500215569&lang=en) (updated 22 Dec 2026) |

## Indonesia

### Shopee (Non-Star, Star and Star+)

| Fee | Rate | Source |
|---|---|---|
| Admin fee: clothes and Muslim fashion | 8.25% (socks and sportswear 10%) | [Rates by category](https://seller.shopee.co.id/edu/article/15965) (16 Nov 2026) |
| Admin fee: shoes and bags | 9% | Same |
| Admin fee: beauty | 8.25% | Same |
| Admin fee: snacks | 10% (candy and chocolate 9.5%) | Same |
| Admin fee: home supplies and decor | 10% for most (lamps 9.5%; chairs, flowers and party supplies 9%) | Same |
| Admin fee: phone cases and holders | 10% | Same |
| Order processing fee | Rp1,250 an order | [Order fee](https://seller.shopee.co.id/edu/article/25787) (15 Nov 2026) |

### TikTok Shop / Tokopedia (one seller account, one fee list)

| Fee | Rate | Source |
|---|---|---|
| Platform commission: clothes, Muslim fashion | 9.25% | [Platform commission](https://seller-id.tokopedia.com/university/essay?knowledge_id=5411650459305729&lang=en) and its PDF (from 18 May 2026) |
| Platform commission: shoes, bags, snacks, home supplies, phone accessories | 10% | Same |
| Platform commission: beauty | 9.25% for most items (some 9.5% or 10%) | Same |
| Dynamic commission | clothes, shoes, bags, home 8%; beauty 7%; snacks 6.5%; phone accessories 3%; at most Rp60,000 an item | [Dynamic commission](https://seller-id.tokopedia.com/university/essay?knowledge_id=6385751723132688&lang=en) (updated 16 Sep 2026) |
| Order processing fee | Rp1,250 an order | [Order fee](https://seller-id.tokopedia.com/university/essay?knowledge_id=2767365667784464&lang=en) (28 Apr 2026) |

## Not confirmed, so we don't guess

| What | Why | What the page does |
|---|---|---|
| **Lazada, Thailand and Indonesia** | The Thai seller centre showed a bot check, the Indonesian one did not load | The seller types their own rate |
| **Thai fee relief for small sellers** (Dec 2026 to May 2027) | The [page](https://seller.shopee.co.th/edu/article/28717) says "up to 33.3%" off, with no rate per category | Not included; the seller can type their own rate |
| **TikTok Shop / Tokopedia logistics fee** | Rp540 to Rp5,060 an order, by weight and route ([page](https://seller-id.tokopedia.com/university/essay?knowledge_id=7753828090824449&lang=en)) | The page says it is not included |
| **Ads and optional programmes** | Depends on what each seller joins | The seller types a percent; the page says so when it is 0 |

## What the estimate leaves out

- Delivery, vouchers, affiliate pay, instalments, tax held back, returns.
- Shopee and TikTok Shop charge the Thai payment fee on what the buyer pays, delivery included. We use the order total without delivery, so our number is a little low.
- Indonesia's 50% admin-fee discount for verified small sellers of local products ([page](https://seller.shopee.co.id/edu/article/28672)).
- New-seller free periods.
- The marketplaces look at the last 30 days. We use the monthly numbers the seller types.
- Fees with a maximum per item are counted as if each order has one item.

## Examples worked out by hand

Each line is rounded to whole baht or rupiah, then added. `tests/calc.test.ts` checks the same numbers.

1. **Shopee Thailand, clothes, ฿350 × 120** = ฿42,000 sales
   - 17.12% = 7,190.40 → 7,190
   - 3.21% = 1,348.20 → 1,348
   - ฿1.07 × 120 = 128.40 → 128
   - **Total ฿8,666** (20.6%)
2. **Shopee Thailand, small shop, beauty, ฿200 × 50** = ฿10,000 sales
   - 14.45% = 1,445; 3.21% = 321; platform fee 0 (under 100 orders)
   - **Total ฿1,766**
3. **TikTok Shop Thailand, bags, ฿3,000 × 200** = ฿600,000 sales
   - 11.77% = 70,620
   - 8.03% of ฿3,000 is ฿240.90, above the maximum, so ฿199 × 200 = 39,800
   - 3.21% = 19,260; ฿1.07 × 200 = 214
   - **Total ฿129,894**
4. **Shopee Indonesia, clothes, Rp120,000 × 120** = Rp14,400,000 sales
   - 8.25% = 1,188,000; Rp1,250 × 120 = 150,000
   - **Total Rp1,338,000** (9.3%)
5. **TikTok Shop / Tokopedia, beauty, Rp1,000,000 × 10** = Rp10,000,000 sales
   - 9.25% = 925,000
   - 7% of Rp1,000,000 is Rp70,000, above the maximum, so Rp60,000 × 10 = 600,000
   - Rp1,250 × 10 = 12,500
   - **Total Rp1,537,500**
6. **TikTok Shop / Tokopedia, snacks, Rp50,000 × 300, plus 5% ads** = Rp15,000,000 sales
   - 10% = 1,500,000; 6.5% = 975,000; Rp1,250 × 300 = 375,000; ads 5% = 750,000
   - **Total Rp3,600,000**
7. **Lazada, seller types 12.5%, ฿500 × 80** = ฿40,000 sales
   - **Total ฿5,000**
