# Go-to-market: the first 100 paying sellers in each country

Status: **proposal for founder review** (2026-12-19). Inputs: `docs/research/personas.md`, `interview-kit.md` (3d, 3e), `competitors.md`, `market.md`, and `docs/strategy/notes/gtm-and-costs-notes.md` [GTM]. Targets and costs are **our proposals** unless a source is given; there is no outside benchmark for most of them. The cost model (`cost-model.xlsx`) uses the same numbers, so change them there.

---

## 1. Who we target first

| | Thailand | Indonesia |
|---|---|---|
| First target | **Ploy**: own-label brand on Shopee, Lazada and TikTok Shop, a few hundred orders a month, repeat buyers on LINE (`personas.md`) | **Sekar**: own-label brand selling on Shopee, TikTok Shop and Instagram, with buyers on WhatsApp (`personas.md`) |
| Second | **Ning**: stall or shophouse seller, 30 to 150 orders a month, sells through LINE chat | **Bu Rina**: home-based reseller with WhatsApp groups of repeat buyers |
| Later | Khun Pete: larger reseller above the fee-relief caps | Growing resellers with staff |
| Why this order | Brands care about how the store looks and already want an own channel; they are the most likely to pay (`market.md` 4) | Same |
| Not first | Micro and casual sellers: protected by fee relief and low order values (`market.md` 4) | Same |

---

## 2. Where they gather

Member counts were **not found** for any Thai or Indonesian seller group [GTM 4]; filling that gap needs a manual search in Facebook and LINE.

| Channel | Thailand | Indonesia | What we do there |
|---|---|---|---|
| Seller communities on Facebook | Thai e-commerce operators group, about 8,000 to 9,000 members (`market.md` table 3a-3, [72]) | Seller-run groups such as "Jago Jualan di Shopee" (size not stated) [GTM 4] | Answer fee questions; share the fee calculator; never spam |
| Chat communities | LINE OpenChat seller groups (sizes unknown) | Telegram and WhatsApp seller communities (sizes unknown) | Ask admins for a 20-minute live Q&A |
| Marketplace seller programmes | Shopee and TikTok Shop seller groups (official; we cannot advertise inside them) | Same | Listen for pain; recruit interviewees (`interview-kit.md` 3d) |
| Seller coaches and course creators | Thai e-commerce coaches on YouTube and TikTok | "Kelas jualan online" coaches, UMKM trainers | Affiliate deal (section 4) |
| Agencies | Small Shopify and LnwShop agencies | Small store-setup agencies | Partner pricing for client stores |
| Payment and courier partners | Omise, Stripe TH, SHIPPOP | Midtrans, DOKU, Xendit, Biteship, KiriminAja | Directory listing, joint webinar; Biteship has a platform partner page [BM 3] |
| Government and associations | Thai e-commerce trade association (the group behind the fee survey) | UMKM programmes | Talks at member events |

---

## 3. Our hooks

1. **Fee calculator** (free, no sign-up): "Your Shopee fees on 150 orders: ฿6,900 to ฿9,000 a month. Your own store: ฿390." It uses the take rates from `market.md` table 3a-2 and works as a waitlist sign-up.
2. **Store from your Shopee shop in 5 minutes.** The seller exports their product list from Shopee Seller Centre (or links their shop if the Shopee Open Platform allows it for our app) and we build the store with their photos and prices. **Unverified:** whether third-party apps can use the Shopee Open Platform in Thailand and Indonesia, and what Shopee's terms say about it. Never scrape.
3. **"Paid" in one place.** Every QR payment matched to its order automatically, which is the pain sellers named (Decisions log).
4. **No cut of your sales**, unlike LINE MyShop (3%), Mayar (3% on free) and Lynk.id (3 to 5%, unverified) (`competitors.md`, [BM 1]).

---

## 4. The first 100 paying sellers per country

| Source | Sellers (per country) | How | Cost per paying seller (our estimate) |
|---|---|---|---|
| Design partners from the 15 interviews | 8 | Sellers who say yes to the prototype session (M5 in `interview-kit.md`) | about USD 50 (incentive ฿500 / Rp150,000 plus staff time) |
| Waitlist and closed beta | 30 | Fee calculator sign-ups; 50 beta stores per country | about USD 30 |
| Communities | 20 | Helpful posts, live Q&As with group admins | about USD 50 |
| Coaches and course creators | 15 | 20% of plan revenue for 12 months for each seller they bring | about USD 40 to 60 |
| Referrals | 10 | One free month for both sellers | about USD 35 |
| Payment and courier partners | 10 | Joint webinar, directory listing | about USD 30 |
| Local-language content | 7 | TikTok and YouTube how-tos, blog | about USD 40 |
| **Total** | **100** | | |

### 4a. Founding seller offer (our proposal)

- For the **first 100 sellers per country**: 3 months of Pro free, then **30% off any plan for as long as they stay**.
- We set up their store with them (catalog import, theme, payment account) in a 45-minute call.
- In return: a monthly 20-minute feedback call for 6 months and permission to use their store as a showcase.
- The cost model applies the 30% discount to beta sellers who convert at launch.

### 4b. Paid ads: a small test only

Meta CPM is about USD 1 to 3 in Indonesia and USD 1.2 to 4 in Thailand (third-party, conflicting) [GTM 4]. We found no reliable cost per click. Our estimate is about USD 8 per sign-up, so about USD 100 per paying seller at an 8% sign-up-to-paying rate. Run USD 1,500 a month per country from launch (base case; USD 500 in the lean case and USD 4,000 in the fast case), and after 3 months keep ads only if the measured cost per paying seller is under 6 months of plan revenue.

---

## 5. Launch sequence

| When | Stage | Thailand and Indonesia (both) | Exit target |
|---|---|---|---|
| Jan to Mar 2027 | **Phase 2: interviews and design** | 15 interviews per country; waitlist page with the fee calculator in Thai and Indonesian | 300 waitlist sign-ups and 5+ design partners per country |
| Apr to Sep 2027 | **Phase 3: build** | Design partners test prototypes every month; content starts; partner calls; country leads join in Jul | 1,000 waitlist per country; 2 payment partners confirmed |
| Oct to Dec 2027 | **Closed beta** | 50 founding sellers per country, invited from the waitlist | 60% of beta stores take a checkout; 30 founding sellers per country commit to pay |
| Jan 2028 | **Public launch** | Both countries in the same month (Decisions log) | 100 paying sellers per country by end of Mar 2028 |
| 2028 to 2029 | Growth | Coaches, referrals, partners; paid ads only where they pay back | See `roadmap.md` |

Dates are for the base case in `cost-model.xlsx`; the lean case launches in Apr 2028 and the fast case in Dec 2027.

---

## 6. Funnel targets (base case, our proposal)

| Step | Target rate | Base-case volume, Thailand, launch month | Base-case volume, Indonesia, launch month |
|---|---|---|---|
| Visit landing page | – | about 9,700 | about 12,200 |
| → Sign up | 4% of visits | 387 (200 organic + 187 from ads) | 487 (300 organic + 187 from ads) |
| → Store published | 40% of sign-ups | 155 | 195 |
| → First checkout within 30 days | 50% of published | 77 | 97 |
| → Paying within 60 days | 40% of those with a checkout | 31 | 39 |
| **Sign-up to paying** | **8%** | | |

Organic sign-ups grow 7% a month in the base case. Paid-ad sign-ups are USD 1,500 a month per country ÷ USD 8 per sign-up (our estimate). Monthly churn of paying sellers: 4% (our estimate; self-serve SMB software commonly runs 3 to 7%, unverified).

---

## 7. What local competitors do that works

Evidence is thin; most competitors publish no marketing data [GTM 4].

| Competitor | What they do | Evidence |
|---|---|---|
| LnwShop (TH) | Free plan plus long history; claims 911,313 shops | `competitors.md` [V29] (vendor claim) |
| Page365 (TH) | Chat-first: builds a store from Facebook products; claims 350K+ users | [V32] (vendor claim) |
| LINE MyShop (TH) | Free, sits inside LINE where buyers already chat | [V40] |
| Mayar (ID) | Built-in affiliate feature for sellers; free plan with a 3% fee | [GTM 4], [I9] |
| Lynk.id (ID) | Creator affiliate links; sells webinars on the platform | [GTM 4] |
| Scalev (ID) | Free tier and Meta-ads tracking for ad-driven sellers; claims 100K+ | [I6] (vendor claim) |
| Take App (SG, in ID) | Free up to 50 orders a month | [M20] |
| Desty (ID) | Free store bundled with omnichannel; now part of Mekari | [I7][I42] |

**Pattern (interpretation):** a free plan, a built-in referral or affiliate feature, and being where sellers already chat. Paid acquisition is not visible for any of them.

---

## 8. Sources

- [GTM] `docs/strategy/notes/gtm-and-costs-notes.md` (2026-12-19). [GTM 4] covers seller groups (https://www.thejakartapost.com/culture/2022/01/16/online-groups-how-indonesian-digital-sellers-help-each-other-during-pandemic.html), Mayar affiliate (https://docs.mayar.id/features/affiliate), Lynk.id affiliate (https://en.dailysocial.id/post/how-to-make-an-affiliate-link-on-lynk-id), Meta CPM (https://adligator.com/blog/meta-ads-cpm-by-country-benchmarks ; https://stackmatix.com/blog/facebook-ads-cpm-by-country-2026).
- [BM 1], [BM 3]: `docs/strategy/notes/business-model-notes.md`.
- Codes [V29], [I6] and similar: source keys in `docs/research/competitors.md`. [72]: `docs/research/market.md`.
