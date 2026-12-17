# Tech stack, multi-tenancy and hosting costs (SEA store builder)

Status: complete as of 2026-12-16 (resumed after an interruption; earlier facts kept, new facts added). Hypothesis under test: Next.js + Supabase + Vercel. Not legal advice (Q5).

## 1) Summary
- **The hypothesis works technically but is not the cheapest at scale.** Estimate: Next.js + Vercel Pro + Supabase Pro costs about $129/month at 100 stores, $706 at 1,000 and $8,100-9,000 at 10,000. Next.js on Cloudflare Workers (OpenNext) + Supabase + R2 costs about $60, $242 and $780-1,660 (the ranges reflect AWS SES vs Resend for email). The gap comes mostly from Vercel's CDN bandwidth and requests once usage passes the top Flat Rate tier (150M requests), plus on-the-fly image optimization (Q6).
- **Recommended shape (Interpretation):** split the product into two apps. The **editor/dashboard** is a Next.js (React) app, low traffic, fine on Vercel. The **published storefront** is a lean renderer with static/ISR HTML, minimal JavaScript, pre-generated image variants and edge caching. It can run on Cloudflare Workers, or on Vercel until about 1,000 stores. Keep data in plain Postgres (Supabase, Singapore) and S3-compatible storage so we can move later.
- **SEA regions:** Supabase, Neon and Vercel compute offer only Singapore in SEA. AWS has Singapore, Jakarta, Malaysia and Thailand, plus a Hanoi Local Zone (GA 2026-06-19). Cloudflare's edge runs in 20+ SEA cities, including Jakarta, Bangkok, KL, Manila, Hanoi and HCMC [S6][S8][S10][S11][S12][S13].
- **Custom domains:** Vercel Pro has no per-domain fee (soft limit 100,000 per project) and automatic TLS. Cloudflare for SaaS includes 100 hostnames, then charges $0.10/hostname/month (about $290/month at 3,000 custom domains). Caddy on-demand TLS is free but self-operated [S4][S5][S15][S36].
- **Performance budget for mid-range Android on 4G:** keep storefront JavaScript at or below about 75-100 KB compressed (Russell 2024 markup-heavy budget; total page 1.4 MiB for a 3 s target). Thai and Vietnamese webfonts are small when served as Google-style unicode-range subsets: Thai about 9 KB, Vietnamese about 5 KB per weight in WOFF2 (measured) [S38][S39].
- **Image optimization is the cost trap.** At 10,000 stores (Estimate: 10M transformations/month): Supabase image transforms about $10,000/month ($5 per 1,000 origin images), Cloudflare Images about $5,000, Vercel about $1,000-1,200, and pre-generating variants at upload into R2 under $100 [S7][S9][S18].
- **Data residency:** Singapore hosting is workable for ID, MY, TH and PH (transfer safeguards, not localization). Vietnam is the one market with a localization trigger: enforcement-driven for offshore firms, but possibly direct for an onshore Vietnamese entity. Indonesia's GR 33/2026 transfer rules apply from 2027-01-16 [S28-S35].
- **Phone login:** SMS OTP through Twilio is expensive in ID ($0.44/SMS), MY ($0.34) and VN ($0.29). WhatsApp authentication templates cost $0.011-0.025 per message. Local aggregators are cheaper (PH Semaphore PHP 0.56/text; ID VerifyNow from Rp 690) [S25][S27][S40][S41]. Supabase Auth supports WhatsApp OTP only via Twilio. Better Auth lets us plug in any provider.
- **i18n:** next-intl (Next.js) or Paraglide (compiled, tree-shaken; good for a lean storefront). Use Intl.NumberFormat, but override IDR to 0 decimals: the default output is "Rp1.234.567,50" (tested) [S14].
- **Transactional email:** Resend Pro $20 for 50k emails and Scale $1,150 for 2.5M; AWS SES $0.10 per 1,000. At 10,000 stores (about 2M emails a month), SES saves about $950/month [S42][S43].

## 2) Detail by question

### Q1 Stack comparison and SEA regions

SEA compute / data regions by provider (facts):

| Provider | SEA compute or DB regions | SEA edge / PoP cities | Source |
|---|---|---|---|
| Vercel | sin1 (Singapore) only, 1 of 19 compute regions. Functions default to iad1 (US) unless changed | 126 PoPs in 94 cities worldwide; city list not published per country | [S6] |
| Supabase | ap-southeast-1 (Singapore) only in SEA | Storage CDN, cities not checked | [S8] |
| Neon | aws-ap-southeast-1 (Singapore), the only APAC region with all products | n/a | [S10] |
| Cloudflare Workers | Runs in every Cloudflare data center (no region choice needed for stateless code) | 330+ cities worldwide. SEA: Singapore; Jakarta, Denpasar, Malang, Yogyakarta (ID); Bangkok, Chiang Mai, Surat Thani (TH); Kuala Lumpur, Johor Bahru, Kuching (MY); Manila, Cebu, Cagayan de Oro, Tarlac City (PH); Hanoi, Ho Chi Minh City, Da Nang (VN); plus Brunei, Phnom Penh, Vientiane | [S11] |
| AWS | ap-southeast-1 Singapore (default on), ap-southeast-3 Jakarta, ap-southeast-5 Malaysia, ap-southeast-7 Thailand (all three opt-in). Hanoi Local Zone ap-southeast-1-han-1a GA 2026-06-19 (EC2, EBS, S3 One Zone-IA, ECS/EKS, ALB). No full Philippines or Vietnam region | CloudFront (not checked per city) | [S12][S13] |

Ecosystem health (facts, fetched 2026-12-16 from GitHub API and npm API):

| Project | GitHub stars | Last push | License | npm downloads (2026-11-15 to 2026-12-14) |
|---|---|---|---|---|
| next (vercel/next.js) | 144,040 | 2026-12-16 | MIT | 393,442,388 |
| astro (withastro/astro) | 64,626 | 2026-12-15 | (API says NOASSERTION; repo is MIT per its own README, unverified here) | 55,378,073 |
| @opennextjs/cloudflare | 1,927 | 2026-12-11 (v1.21.0) | MIT | 10,946,437 |
| @supabase/supabase-js (supabase/supabase) | 116,016 | 2026-12-16 | Apache-2.0 | 287,576,032 |
| better-auth | 31,109 | 2026-12-16 | MIT | 89,138,160 |
| next-auth / Auth.js | 28,388 | 2026-07-22 | ISC | 38,681,721 |
| caddy | 80,150 | 2026-12-02 | Apache-2.0 | n/a |

OpenNext Cloudflare adapter: at least 100 commits since 2026-06-16 (API page cap reached), releases 1.20.19 (2026-11-25), 1.20.20 (2026-12-04), 1.21.0 (2026-12-11) [S14].


Stack options compared (facts from the tables above and from Q2, Q6 and Q7; ratings are Interpretation):

| Option | Editor | Storefront | Data | Custom domains | SEA fit | Cost at 10k stores (Q6, Estimate) | Main risk |
|---|---|---|---|---|---|---|---|
| A. Hypothesis: Next.js on Vercel + Supabase | Next.js App Router | Next.js ISR on Vercel CDN, functions in sin1 | Supabase Postgres, Auth and Storage (Singapore) | Vercel domains API, no per-domain fee | Good: Singapore compute; Vercel's SEA PoP cities are not published | About $8,100-9,000/month | Bandwidth and request costs above the 150M-request Flat Rate tier; Flat Rate fair use excludes media-heavy bandwidth [S2] |
| B. Next.js on Cloudflare Workers (OpenNext) + Supabase or Neon + R2 | Same Next.js code | Workers run in every Cloudflare PoP; HTML cached at edge; images in R2 | Supabase or Neon in Singapore (Hyperdrive or a pooler to reach it) | Cloudflare for SaaS, $0.10/hostname after 100 | Best edge coverage (Jakarta, Bangkok, KL, Manila, Hanoi, HCMC…) | About $780-1,660/month | OpenNext is an adapter (v1.21.0, about 1.9k stars, about 11M npm downloads a month); some Next.js features lag; Workers runtime limits |
| C. Split: React/Next editor (Vercel or Workers) + Astro (islands) storefront on Cloudflare | Next.js | Astro static or SSR with islands: near-zero JS by default | Same | Cloudflare for SaaS | Same as B | Similar to B | Two frameworks; the WYSIWYG preview must render the same section components in both. Mitigate by writing sections as framework-light components (e.g., React rendered to HTML on the server, with islands only for cart, gallery and variant picker) |
| D. Self-hosted on AWS (Singapore or Jakarta): containers + RDS + S3 + CloudFront, Caddy for TLS | Any | Any | RDS Postgres in-country possible (Jakarta, Malaysia, Thailand) | Caddy on-demand TLS (free) or CloudFront + ACM | The only option with in-country regions for ID/MY/TH and a Hanoi Local Zone | Not priced here (AWS pricing pages not fetched); likely cheapest per unit but needs DevOps time | Operations burden for a small team; we own abuse protection and certificate rate limits |

Interpretation: A is the fastest way to start. B keeps the same codebase and removes the bandwidth cliff. C gives the best storefront performance but costs more engineering. D should be kept as a portability target (for Vietnam or Indonesia localization), not as the starting point. Supabase is reasonable for both A and B, but avoid its image transformations at scale (Q3/Q6).

### Q2 Multi-tenant routing and custom domains

| Item | Vercel (Pro) | Cloudflare for SaaS | Source |
|---|---|---|---|
| Custom domains per project | Hobby 50; Pro "unlimited" with soft limit 100,000 per project; Enterprise soft limit 1,000,000 | 100 custom hostnames included (Free/Pro/Business), then $0.10 per hostname per month; max 50,000 on self-serve plans; Enterprise unlimited | [S4][S5][S15] |
| Wildcard subdomain (*.ourbrand.com) | All plans; needs Vercel nameservers or delegated cert validation | Our own zone can have a wildcard; wildcard *custom hostnames* (merchant's domain) Enterprise only | [S5][S15] |
| Automatic TLS | Issued and renewed automatically for verified domains | Yes (DV certs per custom hostname); custom certs Enterprise only | [S5][S15] |
| API rate limit for adding domains | 100 per hour per team (multi-tenant limits page); 120 per hour (general REST API table): docs disagree | not checked yet | [S4][S5] |
| Price for domains | No per-domain fee stated on Pro | $0.10/hostname/month after 100 | [S1][S15] |

Routing pattern (fact): Vercel's multi-tenant template resolves the tenant from the hostname in a proxy file. Next.js 16 renamed `middleware.ts` to `proxy.ts`. The proxy rewrites requests to a `/domains/[domain]` (or subdomain) route, so one deployment serves all tenants; Vercel recommends separate projects per tenant only when tenants need isolated code or infrastructure [S47]. Interpretation: use the same pattern on any host. Look up hostname to store_id in an edge-cached key-value map (Edge Config on Vercel, KV on Cloudflare), and include store_id in every cache tag so one publish invalidates only that store.

Alternatives (facts):

| Option | Price | How TLS works | Notes | Source |
|---|---|---|---|---|
| Caddy on-demand TLS (self-hosted) | Free software (Apache-2.0); you pay the servers | Certificate obtained during the first TLS handshake for an unknown hostname; must be gated by an "ask" HTTP endpoint that checks the domain belongs to a tenant. Let's Encrypt by default, ZeroSSL fallback. Internal limit 10 attempts per ACME account per 10 s; CA rate limits can block issuance for up to a week if misused | First visitor waits a few seconds; you run the edge (no global CDN unless you add one) | [S36] |
| Approximated (managed reverse proxy for custom domains) | Cloud: $50/month minimum, up to 200 domains, then $0.25/domain/month; 400 GB bandwidth included then $0.05/GB. Hybrid self-hosted $199/month + $0.10 per virtual host | Automatic TLS is the product's purpose (pricing page does not restate it) | Pricing page reviewed 2026-08-05 | [S37] |

Arithmetic for custom-domain cost at scale (Estimate; assumes 30% of stores bring their own domain, the rest use a subdomain on our wildcard):

| Stores | Custom domains (30%) | Vercel Pro | Cloudflare for SaaS | Approximated Cloud |
|---|---|---|---|---|
| 100 | 30 | $0 (within soft limit 100,000) | $0 (100 included) | $50 (minimum) |
| 1,000 | 300 | $0 | (300 - 100) x $0.10 = $20 | $50 + 100 x $0.25 = $75 |
| 10,000 | 3,000 | $0 | (3,000 - 100) x $0.10 = $290 | $50 + 2,800 x $0.25 = $750 (before volume discount up to 40%) |

Interpretation: Vercel is the cheapest for custom domains at every scale in this range (no per-domain fee), and its 100-per-hour domain-add API limit is not a constraint for stores signing up gradually. Cloudflare for SaaS adds about $0.10 per custom domain per month, small relative to other costs. Self-hosted Caddy is free but adds operational work and puts us in charge of abuse protection and certificate rate limits.

### Q3 Storefront performance on mid-range Android / 4G

**Budget (facts):** Alex Russell's "Performance Inequality Gap 2024" (published 2024-01-31; data from 2024) sizes budgets for P75 devices (Samsung Galaxy A51-class, a $350-375 phone from 2020-21) and a P75 network (7.2 Mbps down, 1.4 Mbps up, 94 ms RTT) [S38]:

| First-load target | Site type | Total (compressed) | Markup, CSS, images, fonts | JavaScript |
|---|---|---|---|---|
| 3 s | Markup-heavy | 1.4 MiB | 1.3 MiB | 75 KiB |
| 3 s | JS-heavy | 730 KiB | 365 KiB | 365 KiB |
| 5 s | Markup-heavy | 2.5 MiB | 2.4 MiB | 100 KiB |
| 5 s | JS-heavy | 1.3 MiB | 650 KiB | 650 KiB |

Shopify's theme docs note that Chrome DevTools approximates a mid-range Android phone with a 4x CPU slowdown (undated, accessed 2026-12-16; via search summary) [S44].

**Rendering strategy (Interpretation):**
- Storefront pages are content that changes only when the merchant publishes. Render them to HTML once on publish (SSG or ISR with on-demand revalidation by tag) and cache at the edge. Use dynamic rendering only for cart, checkout and stock.
- Next.js with React Server Components sends no JS for server components, but the React runtime and router still ship on every page. That makes the 75-100 KiB markup-heavy budget hard to hit with Next.js. Astro islands (option C) or a minimal custom renderer can hit it. Measure before choosing; do not assume.
- Set the storefront budget at or below 100 KiB compressed JS on product and collection pages, an LCP image at or below 150 KB, and total first load at or below 1 MB. Enforce it in CI (Lighthouse CI with mobile throttling).

**Image optimization pricing (facts):**

| Service | Pricing unit | Price | Included | Source |
|---|---|---|---|---|
| Vercel Image Optimization (Pro, sin1) | Per transformation (cache MISS or STALE) + cache reads/writes in 8 KB units + CDN transfer/requests | $0.0605 per 1K transformations; $0.52 per 1M read units; $5.20 per 1M write units (US base $0.05 / $0.40 / $4.00) | Pro: none stated beyond the $20 usage credit (Hobby: 5K transformations) | [S3][S7] |
| Cloudflare Images (transform remote images) | Per unique transformation per month (format and quality excluded from uniqueness; width counts) | $0.50 per 1,000 | 5,000 per month | [S18] |
| Supabase image transformations | Per distinct origin image transformed per month | $5 per 1,000 origin images | 100 per month on Pro | [S9] |
| Pre-generate variants at upload, store in R2 or S3 | Storage + write ops; CPU for resizing | R2 $0.0185/GB-month, Class A $4.50/1M, egress $0 | 10 GB + 1M Class A free | [S17] |

Estimate for 10,000 stores (assumptions in Q6: 200 product images per store, about 5 widths each, about 1,000 transformations per store per month):
- Vercel: 10M x $0.0605/1K = $605, plus cache writes (10M x 8 units x $5.20/1M = $416), plus cache reads (about $170). Total about $1,200.
- Cloudflare Images: (10M - 5K) x $0.50/1K ≈ $5,000.
- Supabase: 2M origin images x $5/1K ≈ $10,000.
- Pre-generated into R2: storage 800 GB of variants x $0.0185 ≈ $15, plus writes for new uploads (Estimate: 20% of images new each month, 10 variants each, 4M Class A ops ≈ $18), plus resize CPU (not priced; unverified).

Interpretation: generate AVIF + WebP variants at fixed widths (e.g., 320/480/768/1080/1600) once at upload, store them in R2/S3, and serve them with `srcset`/`sizes`. Use on-the-fly optimization only for the editor preview.

**Web fonts for Vietnamese and Thai (facts, measured 2026-12-16):** WOFF2 sizes for weight 400 from the Google Fonts CSS2 API, by unicode-range subset (Content-Length of HEAD requests to fonts.gstatic.com) [S39]:

| Family | Subset | Bytes |
|---|---|---|
| Noto Sans Thai | thai | 9,088 |
| Noto Sans Thai | latin | 10,300 |
| Be Vietnam Pro | vietnamese | 4,720 |
| Be Vietnam Pro | latin | 12,908 |
| Inter | vietnamese | 4,980 |
| Inter | latin | 23,804 |
| Inter | latin-ext | 35,056 |
| Noto Sans | vietnamese | 5,324 |
| Noto Sans | latin | 13,100 |

Interpretation: with unicode-range subsets, the browser downloads only the subsets a page uses. A Vietnamese page needs latin + vietnamese (about 18-29 KB per weight). A Thai page needs thai + latin (about 19 KB per weight). Self-host the subsetted WOFF2 files on our CDN (to avoid a third-party connection), limit each theme to 2 families x 2 weights, preload only the LCP font, and use `font-display: swap`. Every theme preset needs a font that covers Vietnamese diacritics and Thai; this is a guardrail for the template pipeline. (Licensing for self-hosting OFL fonts: unverified for each family; Noto, Inter and Be Vietnam Pro are generally OFL.)

### Q4 Localization

**Library health (facts, npm downloads 2026-11-15 to 2026-12-14; GitHub stars on 2026-12-16) [S14]:**

| Library | npm downloads/month | GitHub stars | Fit (Interpretation; feature claims from general knowledge of the libraries, not re-verified this session) |
|---|---|---|---|
| next-intl | 43,111,571 | 4,405 | Built for the Next.js App Router, including Server Components and locale routing. Default choice for the Next.js editor/dashboard |
| @inlang/paraglide-js | 5,954,306 | n/a | Compiles messages into tree-shakable functions, so only the strings a page uses are shipped. Good for a lean storefront (Astro or Next) |
| i18next + react-i18next | 163,027,224 / 120,573,507 | 8,674 (i18next) | Largest ecosystem and translation-platform integrations; heavier runtime |
| @lingui/core | 12,753,107 | 5,950 | ICU messages, compile step, small runtime; good middle ground |

**Currency and number formatting (facts, tested with `Intl.NumberFormat` in macOS JavaScriptCore on 2026-12-16; value 1234567.5):**

| Locale / currency | Default output | Default max fraction digits |
|---|---|---|
| id-ID / IDR | Rp1.234.567,50 | 2 |
| vi-VN / VND | 1.234.568 ₫ | 0 |
| th-TH / THB | ฿1,234,567.50 | 2 |
| ms-MY / MYR | RM1,234,567.50 | 2 |
| fil-PH / PHP | ₱1,234,567.50 | 2 |
| en-SG / SGD | $1,234,567.50 | 2 |

Interpretation: store money as integer minor units plus an ISO currency code. Keep a per-currency display rule table in our code: IDR is shown with 0 decimals in practice, but Intl's default is 2, so set `maximumFractionDigits: 0`. Show "S$" rather than "$" for SGD when context is ambiguous (`currencyDisplay` or a custom symbol). Output can differ slightly between ICU versions (V8, JavaScriptCore, Node), so snapshot-test the formats on both server and client to avoid hydration mismatches.

**Translated content storage patterns (Interpretation):**
- UI strings (editor and checkout chrome): message files per locale (JSON/ICU), managed in a translation platform.
- Merchant content (product titles, page sections): store a default-locale value plus a translations table keyed by (resource_type, resource_id, field, locale), or a JSONB map per field (`{"id": "...", "en": "..."}`). JSONB is simpler for the page/section document. A translations table is better for products and catalog data that omnichannel will share later. Use a fallback chain (requested locale, then store default, then first available).
- Store per-store settings: default locale, enabled locales, currency, and country (drives payment methods and tax display).
- Thai has no spaces between words. Browsers break Thai lines with built-in dictionaries, so avoid `word-break: break-all`. Use `Intl.Segmenter` for truncation, word counts and search tokenizing. Vietnamese diacritics need fonts with full coverage (Q3).

### Q5 Data protection and residency

Question: can store data (merchants' accounts, products, orders, end-customer personal data) be hosted in Singapore for merchants in ID, VN, MY, TH, PH? Not legal advice; based on law-firm summaries and official texts where noted.

| Country | Main rules | Cross-border transfer basis | Forces in-country hosting? | Source |
|---|---|---|---|---|
| Indonesia | GR (PP) 71/2019 on electronic systems; PDP Law 27/2022; implementing GR 33/2026 issued 2026-07-16, compliance deadline 2027-01-16 | PP 71/2019: private-scope operators (PSE Lingkup Privat) may store data in and/or outside Indonesia, but must keep supervision and law-enforcement access effective; public-scope operators must store in Indonesia. GR 33/2026: tiered transfer test, adequacy (country list not yet issued) then binding safeguards (SCCs/BCRs) then consent only for narrow, non-recurring cases. Further rules on SCCs expected from the new DPA | No, for a private, non-financial platform. Financial-sector data is governed separately by BI/OJK (a payment-processing role could change this) | [S28][S29] |
| Vietnam | PDP Law 91/2025/QH15 (effective 2026-01-01) + Decree 356/2025; Cybersecurity Law 116/2025/QH15 (effective 2026-07-01) + Decree 333/2026/ND-CP; Data Law (effective 2025-07-01) | Cross-border transfer impact assessment must be prepared and a copy filed with the Ministry of Public Security within 60 days of starting the transfer (not an approval, but MPS can stop a transfer). Fines up to 5% of prior-year revenue | Conditional. Onshore enterprises providing internet/value-added services that process users' personal data appear to be required to store it in Vietnam (detail unclear). Offshore enterprises (e-commerce, online payment, online applications are listed) must localize and open a branch only after a cybersecurity violation, three written MPS requests within 6 months not complied with, and a Ministerial Decision; then 12 months to comply and 24 months minimum storage | [S30][S31][S32] |
| Malaysia | PDPA 2010 as amended 2024 (in force in stages Jan-Jun 2025); Cross Border Personal Data Transfer Guidelines 2025-04-29 | Whitelist removed. Transfer allowed if destination has substantially similar law or adequate protection, or consent, contract necessity, or "reasonable precautions and due diligence" (TIA valid up to 3 years). Processors now directly bound by the Security Principle; DPO and breach notification required from June 2025 | No | [S33] |
| Thailand | PDPA B.E. 2562 (2019); PDPC notifications under Sections 28 and 29 published 2023-12-25, in force 2024-03-24 | Adequacy (PDPC can whitelist countries) or appropriate safeguards (SCCs, BCRs); consent only after informing the data subject that protection is inadequate | No localization rule found | [S34] |
| Philippines | Data Privacy Act 2012 (RA 10173); NPC Advisory 2024-01 model contractual clauses | Controller stays accountable when data is processed abroad; model clauses voluntary; no general prior-approval rule | No for private sector (localization rules found apply to government data under EO 119) | [S35] |

Interpretation: hosting in Singapore is legally workable for all five markets for a private, non-financial store builder, provided we (a) sign data-processing agreements with merchants (merchants are controllers for their customers' data; we are a processor), (b) adopt SCC-style transfer clauses with sub-processors, (c) run and document transfer impact assessments (Vietnam: file with MPS within 60 days; Malaysia: TIA), and (d) can give regulators timely access. Vietnam is the only market with a live localization trigger; the trigger for offshore companies is enforcement-driven, but if we incorporate a Vietnamese entity the onshore rule may apply. Keep the data layer portable (plain Postgres + S3-compatible storage) so a Vietnam or Jakarta deployment is possible later. AWS has Jakarta, Malaysia, Thailand regions and a Hanoi Local Zone; Supabase and Neon only offer Singapore in SEA.


Additional local-language findings (2026-12-16):
- Indonesia: GR (PP) 33/2026 was signed 2026-07-16 and applies six months later (2027-01-16) under its Article 225. Articles 160-174 govern transfers outside Indonesia, which is relevant for users of offshore cloud services. Enforcement still waits on the new PDP supervisory agency (Hukumonline; RSM Indonesia client alert 2026-09-18; Jakarta Post 2026-09-06; via search summaries, not opened) [S45]. No localization requirement for private non-financial operators was found.
- Vietnam: Decree 333/2026/ND-CP was issued and took effect on 2026-08-19. It applies to domestic and foreign businesses providing internet and value-added services in Vietnam. Those businesses must keep system logs (accounts, login times, IPs) for at least 12 months and give user information to the Ministry of Public Security within 24 hours (3 hours in emergencies). The LuatVietnam summary does not state a storage location [S46]. The E-commerce Law 2025 applies from 2026-07-01 to domestic and foreign e-commerce participants (via search summary; its data provisions were not checked) [S46].
- Thailand: the PDPC notifications under Sections 28 and 29 have applied since 2024-03-24. BCRs need PDPC approval; SCCs do not, but must follow the prescribed clauses (KPMG Thailand 2024-04; Clyde & Co 2024-01; via search summaries) [S34].
- Malaysia: amended Section 129 has been in force since 2025-04-01. The Cross-Border Personal Data Transfer Guidelines were issued 2025-04-29 (CMS; Baker McKenzie; via search summaries) [S33].

Interpretation for architecture: implement per-store data-region metadata from day 1 (all `ap-southeast-1` initially), keep the ORM free of provider-specific features, and keep 12-month access logs. The logs cover Vietnam's Decree 333 rule and are good practice anyway.

### Q6 Monthly hosting cost at 100 / 1,000 / 10,000 stores
Pricing inputs (all USD, ex-tax):

Vercel Pro [S1][S2][S3][S7]:
- $20/month per developer seat, includes $20 usage credit.
- Flat Rate CDN (default for new Pro teams since Sept 2026): included tier 1M CDN requests + 1 TB transfer; $20/mo tier 10M requests + 50 TB; $100/mo 50M + 50 TB; $300/mo 150M + 50 TB. Covers CDN requests, Fast Data Transfer, Blob data transfer. Does NOT list Fast Origin Transfer, ISR, functions or Image Optimization as covered. Fair-use excludes media-heavy delivery as the majority of bandwidth.
- Singapore (sin1) on-demand rates: Fast Data Transfer $0.16/GB; CDN requests $2.60/1M; ISR writes $5.20/1M; ISR reads $0.52/1M; Fast Origin Transfer $0.27/GB; Active CPU $0.16/h; Provisioned memory $0.0133/GB-h; Image transformations $0.0605/1K; image cache reads $0.52/1M; image cache writes $5.20/1M; Blob storage $0.025/GB; Blob simple ops $0.40/1M; Blob advanced ops $5.00/1M.
- US base: function invocations $0.60/1M; image transformations $0.05/1K.

Supabase [S9]: Pro from $25/month; includes 100,000 MAU then $0.00325/MAU; 8 GB disk then $0.125/GB; 250 GB egress then $0.09/GB; 250 GB cached egress then $0.03/GB; 100 GB storage then $0.0213/GB; image transformations 100 origin images then $5 per 1,000; 2M edge function invocations then $2/1M; $10 compute credit (covers Micro). Compute: Micro $10 (1 GB), Small $15 (2 GB), Medium $60 (4 GB), Large $110 (8 GB). Custom domain add-on $10/month. PITR $100/month per 7 days.

Cloudflare [S16][S17][S18]: Workers Paid $5/month includes 10M requests + 30M CPU-ms; then $0.30/1M requests, $0.02/1M CPU-ms; static asset requests free; no egress fees. R2: $0.0185/GB-month Standard (up from $0.015; old rate kept until 2027-03-15 for subscriptions started before 2027-01-01), Class A $4.50/1M, Class B $0.36/1M, free tier 10 GB + 1M A + 10M B, egress free. Images: 5,000 unique transformations free, then $0.50 per 1,000 unique transformations/month (format and quality excluded from uniqueness).

Neon [S19]: Launch $0.106/CU-hour, Scale $0.222/CU-hour; storage $0.35/GB-month; 500 GB egress/project then $0.09/GB; no monthly minimum; managed Better Auth included up to 1M MAU/project (paid plans).


**Cost model (Estimate). All USD per month, ex-tax, list prices from the pages above (accessed 2026-12-16).**

Assumptions (Estimate, each one a guess to validate with real data):

| Driver | Per store per month | Reasoning |
|---|---|---|
| Storefront page views | 5,000 (mean; the median for new stores is probably much lower; see the sensitivity row) | SMB store driving traffic from Instagram, TikTok and WhatsApp |
| Bytes transferred per page view | 0.5 MB average (first load at or below 1 MB budget, repeat views cached) | Q3 budget |
| CDN requests per page view | 15 (1 HTML, about 8 images, CSS/JS/fonts partly cached) | |
| HTML edge-cache hit ratio | 95%, so 5% of views trigger a server render (50 ms CPU, 0.3 s wall, 50 KB origin transfer) | ISR / on-demand revalidation |
| Editor/dashboard API calls | 4,000 (20 sessions x 200 calls; 20 ms CPU, 0.2 s wall, 5 KB each) | |
| Products / images | 50 products, 200 images; originals 400 KB each (80 MB); 20% new each month | |
| Image transformations (on-the-fly options) | 1,000 (200 images x 5 widths, re-transformed about monthly) | |
| Pre-generated variants (option B) | 10 per image (5 widths x AVIF + WebP), 40 KB average (80 MB per store) | |
| Database | 20 MB per store | |
| Auth MAU | 1.5 merchant/staff users per store; shoppers check out as guests (no auth MAU) | |
| Transactional email | 200 per store (order confirmations, shipping, merchant alerts, login) | |
| Custom domains | 30% of stores | |
| Team | 2 Vercel Pro seats ($20 each) | |

Volume totals:

| Metric | 100 stores | 1,000 stores | 10,000 stores |
|---|---|---|---|
| Page views | 0.5M | 5M | 50M |
| Transfer | 250 GB | 2.5 TB | 25 TB |
| CDN requests | 7.5M | 75M | 750M |
| Server renders (5%) | 25k | 250k | 2.5M |
| Editor API calls | 0.4M | 4M | 40M |
| Image transformations | 100k | 1M | 10M |
| Original images stored | 8 GB | 80 GB | 800 GB |
| Database | 2 GB | 20 GB | 200 GB |
| Emails | 20k | 200k | 2M |
| Custom domains | 30 | 300 | 3,000 |

**Option A: Hypothesis (Next.js on Vercel Pro, sin1 rates + Supabase Pro for DB, Auth and Storage, with Supabase as the image origin + Resend)**

| Line item | Arithmetic | 100 | 1,000 | 10,000 |
|---|---|---|---|---|
| Vercel seats | 2 x $20 | $40 | $40 | $40 |
| CDN requests + transfer | Flat Rate tier: 10M/50TB = $20; 150M/50TB = $300; 750M is above the top tier, so on-demand: 750 x $2.60 + 25,000 GB x $0.16 | $20 | $300 | $5,950 |
| Functions + ISR (invocations $0.60/1M, CPU $0.16/h, memory $0.0133/GB-h, ISR writes $5.20/1M, reads $0.52/1M, Fast Origin Transfer $0.27/GB) | e.g., 10k stores: invocations 42.5M = $25.5; CPU 34.7 h + 222 h = $41; memory 2,431 GB-h = $32; ISR writes 2.5M = $13; ISR reads 10M = $5; FOT 325 GB = $88 | $2 | $20 | $205 |
| Image Optimization | transformations x $0.0605/1K + (transformations x 8 units) x $5.20/1M + reads (10% of 8 images per view x 8 units) x $0.52/1M | $12 | $119 | $1,187 |
| Custom domains + TLS | no per-domain fee | $0 | $0 | $0 |
| Supabase Pro base (incl. $10 compute credit) | | $25 | $25 | $25 |
| Supabase compute | Micro (covered) / Medium $60-10 / Large $110-10 (may need a larger size, unverified) | $0 | $50 | $100 |
| Supabase disk | (GB - 8) x $0.125 | $0 | $1.5 | $24 |
| Supabase Storage | (GB - 100) x $0.0213 | $0 | $0 | $15 |
| Supabase egress (image origin fetches 0.4 MB x transformations + API) | (GB - 250) x $0.09: 42 GB / 425 GB / 4,250 GB | $0 | $16 | $360 |
| Supabase custom domain add-on | | $10 | $10 | $10 |
| Supabase Auth MAU | 150 / 1,500 / 15,000, within 100k | $0 | $0 | $0 |
| Transactional email (Resend) | Pro $20 (50k); Pro $35 + 100k x $0.90/1K = $125; Scale 1.5M $825 + 0.5M x $0.52/1K = $1,085 | $20 | $125 | $1,085 |
| **Total A** | | **$129** | **$706** | **$9,001** |
| Total A with AWS SES instead of Resend ($0.10/1K) | | $111 | $601 | $8,116 |

**Option B (best alternative): Next.js on Cloudflare Workers via OpenNext + Supabase Pro (DB + Auth only) + R2 with variants pre-generated at upload + Cloudflare for SaaS + Resend**

| Line item | Arithmetic | 100 | 1,000 | 10,000 |
|---|---|---|---|---|
| Workers Paid base | | $5 | $5 | $5 |
| Worker requests (HTML views + API; static assets free) | (0.9M / 9M / 90M - 10M) x $0.30/1M | $0 | $0 | $24 |
| Worker CPU (cached HTML 5 ms, render 50 ms, API 10 ms) | (7.6M / 76M / 760M CPU-ms - 30M) x $0.02/1M | $0 | $0.9 | $14.6 |
| Bandwidth / egress | Cloudflare charges $0 egress on Workers/R2 | $0 | $0 | $0 |
| R2 storage (originals + variants, 160 MB per store) | (GB - 10) x $0.0185: 16 / 160 / 1,600 GB | $0.1 | $2.8 | $29.4 |
| R2 Class A (variant + ISR-cache writes) | (0.04M / 0.69M / 6.9M - 1M) x $4.50/1M | $0 | $0 | $26.6 |
| R2 Class B (10% image cache misses + ISR-cache reads) | (0.5M / 5M / 50M - 10M) x $0.36/1M | $0 | $0 | $14.4 |
| Image resize CPU at upload (Estimate: 200 ms per variant, 400 variants per store) | 800M CPU-ms x $0.02/1M at 10k | $0 | $1.6 | $16 |
| Cloudflare for SaaS | (domains - 100) x $0.10 | $0 | $20 | $290 |
| Supabase (base + compute + disk + custom domain; egress within 250 GB) | | $35 | $86.5 | $159 |
| Transactional email (Resend) | as A | $20 | $125 | $1,085 |
| **Total B** | | **$60** | **$242** | **$1,664** |
| Total B with AWS SES | | $42 | $137 | $779 |

Sensitivity (Estimate): if stores average 1,000 page views a month instead of 5,000, Option A at 10,000 stores drops to about $3,300. It fits the $300 Flat Rate tier, but image optimization ($1,187), Supabase image-origin egress (about $355) and email ($1,085) still dominate. Option B drops to about $1,620.

Not included in either option: SMS/WhatsApp OTP (pass-through, Q7), payment-gateway fees, Supabase PITR ($100/month per 7 days, recommended from about 1,000 stores), error monitoring, logs retention (12 months for Vietnam, Q5), support tooling, and taxes (e.g., VAT on digital services).

Interpretation:
- Up to about 1,000 stores, both options cost under $1,000/month, so developer speed matters more than hosting cost. That favors starting with Next.js on Vercel for the editor.
- Two choices avoid most of the cost growth and should be made now: (1) pre-generate image variants at upload instead of on-the-fly transformation, and (2) keep the storefront renderer portable (Workers-compatible, no Vercel-only APIs). These are cheap to do early and expensive to retrofit.
- Above about 3,000-5,000 stores, either move the storefront to Cloudflare (B) or negotiate Vercel Enterprise pricing (not public).
- Email cost is a meaningful line at scale. Consider SES for bulk transactional sending and WhatsApp for order notifications (paid per Meta's rate card; not modeled).

### Q7 Auth, media storage, phone/WhatsApp OTP

Auth options:
| Option | Price | Phone OTP | WhatsApp OTP | Source |
|---|---|---|---|---|
| Supabase Auth | 50k MAU free; Pro 100k MAU then $0.00325/MAU | Yes: Twilio, Twilio Verify, MessageBird, Vonage, TextLocal (community). Default 1 OTP per 60 s; recommends CAPTCHA and rate limits to control SMS cost | Yes, via Twilio or Twilio Verify only | [S9][S20] |
| Clerk | Hobby free 50k MRU/app; Pro $25/mo ($20 annual) 50k MRU then $0.02 per MRU (50k-100k) | Pro+ only; US/Canada $0.01/SMS, international "market rate" | not stated | [S21] |
| Better Auth (OSS, MIT; joined Vercel 2026-07-07; maintains Auth.js since 2025-09) | Free library; you pay SMS provider | phone-number plugin; you implement sendOTP (bring your own provider, e.g. Twilio Verify); default 3 wrong attempts then OTP deleted; no built-in send-rate limit documented | Not built in (would call WhatsApp API from sendOTP) | [S22][S23][S24] |

SMS cost per message (Twilio list price, "current as of November 2026") [S25]:
| Country | Outbound SMS per segment |
|---|---|
| Indonesia | $0.4414 |
| Malaysia | $0.3389 |
| Vietnam | $0.2852 |
| Philippines | $0.241 |
| Singapore | $0.0591 |
| Thailand | $0.0305 |
Twilio Verify adds $0.05 per successful verification on top of channel fees [S26].

WhatsApp Cloud API authentication template, per delivered message, USD, effective 2026-10-01 (Meta rate card) [S27]:
| Market | Authentication | Authentication-International |
|---|---|---|
| Indonesia | $0.025 | $0.136 |
| Malaysia | $0.014 | $0.0418 |
| Singapore | $0.016 | n/a |
| Rest of Asia Pacific (incl. PH, TH, VN) | $0.0113 | n/a |
A new rate card takes effect 2027-01-01 (not checked).


Local SMS providers (cheaper than Twilio list prices; facts where stated):

| Provider | Country | Price | Notes | Source |
|---|---|---|---|---|
| Semaphore | Philippines | PHP 0.56 per outbound text, ex-VAT (homepage, undated). The OTP route costs 2 credits per 160-character SMS (API docs, via search summary); credit-to-peso conversion not stated | Dedicated OTP route; not rate limited | [S40] |
| VerifyNow (Message Central) | Indonesia | From Rp 690 per delivered OTP (via search summary; page not opened) | No sender-ID registration wait claimed | [S41] |
| Twilio | ID / MY / VN / PH / SG / TH | $0.4414 / $0.3389 / $0.2852 / $0.241 / $0.0591 / $0.0305 per segment, + $0.05 per Verify success | List prices, November 2026 | [S25][S26] |

Estimate (OTP cost per login, list prices): Indonesia via Twilio Verify about $0.49; via WhatsApp authentication template $0.025 (domestic rate; the business must qualify for the domestic rate, otherwise the "Authentication-International" rate of $0.136 applies). At 15,000 merchant users logging in 4 times a month by OTP, that is 60,000 OTPs: about $29,500/month via Twilio SMS at the Indonesian rate vs about $1,500 via WhatsApp. Interpretation: make WhatsApp OTP the default, with SMS as a fallback through a local aggregator. Keep sessions long (30-90 days) and use passkeys or email magic links to cut OTP volume. Add SMS-pumping protection (CAPTCHA, per-number and per-IP rate limits, country allow-list).

Media storage comparison (facts):

| Service | Storage $/GB-month | Egress | Ops pricing | SEA location | Source |
|---|---|---|---|---|---|
| Supabase Storage (Pro) | 100 GB included, then $0.0213 | 250 GB included, then $0.09/GB uncached, $0.03/GB cached | Not separately billed | Singapore (project region) | [S9] |
| Cloudflare R2 | $0.0185 Standard (old $0.015 kept to 2027-03-15 for earlier subscribers); 10 GB free | $0 | Class A $4.50/1M, Class B $0.36/1M | Location hint "APAC" (Singapore placement: unverified) | [S17] |
| Vercel Blob (sin1) | $0.025 | Blob data transfer is covered by Flat Rate CDN tiers | Simple ops $0.40/1M, advanced ops $5.00/1M | sin1 | [S2][S3] |
| AWS S3 (ap-southeast-1 / ap-southeast-3) | Not verified this session | Standard AWS internet egress applies (rates not verified) | Not verified | Singapore, Jakarta, Malaysia, Thailand | unverified |

Interpretation on auth choice: for the merchant-facing editor, Supabase Auth is the simplest if we use Supabase for the database. It supports phone OTP, but WhatsApp only via Twilio, and Twilio's Indonesian SMS rates are high. Better Auth (MIT, now backed by Vercel, also maintains Auth.js) gives full control of the OTP channel (WhatsApp Cloud API directly plus a local SMS aggregator) and keeps users in our own Postgres. That suits SEA phone-first login and later omnichannel reuse. Clerk's per-user price ($0.02/MRU above 50k) and "market rate" international SMS make it the least predictable for this market.

## 3) Sources
- [S1] Vercel, Pricing, https://vercel.com/pricing (undated, accessed 2026-12-16)
- [S2] Vercel, Flat Rate CDN, https://vercel.com/docs/pricing/flat-rate-cdn (last updated 2026-09-14)
- [S3] Vercel, Singapore (sin1) pricing, https://vercel.com/docs/pricing/regional-pricing/sin1 (last updated 2026-09-14)
- [S4] Vercel, Limits, https://vercel.com/docs/limits (last updated 2026-09-16)
- [S5] Vercel, Multi-tenant Limits, https://vercel.com/docs/platforms/multi-tenant-platforms/limits (last updated 2026-09-08)
- [S6] Vercel, Global network and regions, https://vercel.com/docs/regions (last updated 2026-08-11)
- [S7] Vercel, Image Optimization limits and pricing, https://vercel.com/docs/image-optimization/limits-and-pricing (last updated 2026-11-12)
- [S8] Supabase, Regions, https://supabase.com/docs/guides/platform/regions (undated, accessed 2026-12-16)
- [S9] Supabase, Pricing, https://supabase.com/pricing (undated, accessed 2026-12-16)
- [S10] Neon, Regions, https://neon.com/docs/introduction/regions (last updated 2026-11-21)
- [S11] Cloudflare, Global Network, https://www.cloudflare.com/network/ (undated, accessed 2026-12-16)
- [S12] AWS, AWS Regions, https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html (undated, accessed 2026-12-16)
- [S13] AWS, Local Zone Hanoi GA, https://aws.amazon.com/about-aws/whats-new/2026/06/aws-local-zones-hanoi-vietnam/ (2026-06-19)
- [S14] GitHub REST API and npm downloads API (accessed 2026-12-16)
- [S15] Cloudflare, Cloudflare for SaaS plans, https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/plans/ (modified 2026-08-14)
- [S16] Cloudflare, Workers pricing, https://developers.cloudflare.com/workers/platform/pricing/ (last updated 2026-12-08)
- [S17] Cloudflare, R2 pricing, https://developers.cloudflare.com/r2/pricing/ (last updated 2026-12-15)
- [S18] Cloudflare, Images pricing, https://developers.cloudflare.com/images/pricing/ (modified 2026-12-08)
- [S19] Neon, Pricing, https://neon.com/pricing (undated, accessed 2026-12-16)
- [S20] Supabase, Phone Login, https://supabase.com/docs/guides/auth/phone-login (undated, accessed 2026-12-16)
- [S21] Clerk, Pricing, https://clerk.com/pricing (undated, accessed 2026-12-16)
- [S22] Better Auth, Phone Number plugin, https://better-auth.com/docs/plugins/phone-number (undated, accessed 2026-12-16)
- [S23] Better Auth, "Better Auth joins Vercel", https://better-auth.com/blog/better-auth-joins-vercel (2026-07-07)
- [S24] Better Auth, "Auth.js is now part of Better Auth", https://better-auth.com/blog/authjs-joins-better-auth (2025-09, per secondary sources; page not opened)
- [S25] Twilio, SMS pricing pages for ID/MY/VN/PH/SG/TH, https://www.twilio.com/en-us/sms/pricing/id (and /my, /vn, /ph, /sg, /th) ("current as of November 2026")
- [S26] Twilio, Verify pricing, https://www.twilio.com/en-us/verify/pricing (undated, accessed 2026-12-16)
- [S27] Meta, WhatsApp Business Platform pricing and USD rate card linked from it, https://developers.facebook.com/docs/whatsapp/pricing (rate card effective 2026-10-01)
- [S28] Hukumonline, "Mengenal Pokok-pokok Aturan Baru PP PSTE", https://www.hukumonline.com/berita/a/mengenal-pokok-pokok-aturan-baru-pp-pste-lt5de653d86d627/ (2019-12-03; data from 2019, rule still cited as in force by 2026 law-firm guides)
- [S29] Rödl & Partner, "Indonesia enacts implementing regulation for the PDP Law (GR 33/2026)", https://www.roedl.com/en/insights/major-data-privacy-development-indonesia-enacts-implementing-regulation-for-the-pdp-law-gr33-2026/ (2026-11-03)
- [S30] EY Vietnam, "Legal Alert: Decree No. 333/2026/ND-CP guiding the Law on Cybersecurity", https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-decree-no-333-2026-nd-cp-providing-detailed-guidance-on-a-number-of-articles-of-the-law-on-cybersecurity (2026-09-18)
- [S31] Allen & Gledhill, "Vietnam's new Cybersecurity Law to come into effect 1 July 2026", https://www.allenandgledhill.com/perspectives/articles/32082/vnkh-vietnam-s-new-cybersecurity-law-to-come-into-effect-1-july-2026 (2026-01-22)
- [S32] EY Vietnam, "Legal Alert July 2025: Personal Data Protection Law", https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-july-2025-personal-data-protection-law (2025-07; seen via search summary, page not opened) and search summaries of PwC Vietnam (2025-08-11) and Tilleke & Gibbins on Decree 356/2025 (not opened): 60-day MPS filing and 5% fine are "unverified against primary text"
- [S33] Mayer Brown, "Key amendments to Malaysia's PDPA and the launch of cross-border transfer guidelines", https://www.mayerbrown.com/en/insights/publications/2025/07/from-legislative-reform-to-practical-guidance-key-amendments-to-malaysias-pdpa-and-the-launch-of-cross-border-transfer-guidelines (2025-07-25)
- [S34] Herbert Smith Freehills Kramer, "Thailand's new legislation on cross-border transfer of personal data", https://www.hsfkramer.com/notes/data/2024-01/thailands-new-legislation-on-cross-border-transfer-of-personal-data (2024-01)
- [S35] National Privacy Commission (Philippines), NPC Advisory No. 2024-01 Contractual Clauses for Cross-Border Transfers, https://privacy.gov.ph/wp-content/uploads/2024/06/Published-NPC-Advisory-No.-2024-01-Contractual-Clauses-for-Cross-Border-Transfers_30May24.pdf (2024-05-30); NDV Law, "How do Philippine companies comply with cross-border data transfers?", https://ndvlaw.com/how-do-philippine-companies-comply-with-cross-border-data-transfers/ (undated, accessed 2026-12-16; via search summary)

- [S36] Caddy, Automatic HTTPS: On-Demand TLS, https://caddyserver.com/docs/automatic-https#on-demand-tls (undated, accessed 2026-12-16)
- [S37] Approximated, Pricing, https://approximated.app/pricing (page states it was reviewed 2026-08-05; accessed 2026-12-16)
- [S38] Alex Russell (Infrequently Noted), "The Performance Inequality Gap, 2024", https://infrequently.org/2024/01/performance-inequality-gap-2024/ (2024-01-31; data from 2024)
- [S39] Google Fonts CSS2 API (https://fonts.googleapis.com/css2?family=...) and fonts.gstatic.com WOFF2 Content-Length via HEAD requests, measured 2026-12-16 (own measurement)
- [S40] Semaphore (Sombra, Inc.), SMS Gateway Philippines, https://www.semaphore.co (undated, accessed 2026-12-16); Semaphore API docs, https://api.semaphore.co/docs (undated; OTP 2-credit detail via search summary, not opened)
- [S41] Message Central, VerifyNow pricing Indonesia, https://www.messagecentral.com/id/product/verify-now/pricing/pricing-indonesia (undated; via search summary, not opened; unverified)
- [S42] Resend, Pricing (markdown), https://resend.com/pricing.md (undated, accessed 2026-12-16)
- [S43] AWS, Amazon SES pricing, https://aws.amazon.com/ses/pricing/ (undated, accessed 2026-12-16)
- [S44] Shopify, "Improve mobile page load speed", https://shopify.dev/docs/storefronts/themes/best-practices/performance/improve-mobile-page-load-speed (undated; via search summary, not opened)
- [S45] Hukumonline, "Perdagangan Digital dan Pengaturan Aliran Data Lintas Batas", https://www.hukumonline.com/berita/a/perdagangan-digital-dan-pengaturan-aliran-data-lintas-batas-lt6ac74dbe8a3c3/ (2026; via search summary); RSM Indonesia, Client Alert PP 33/2026, https://www.rsm.global/indonesia/en/node/439 (2026-09-18; via search summary); The Jakarta Post, "New data rules could unlock cross-border data flows", https://thejakartapost.com/business/2026/09/06/new-data-rules-could-unlock-cross-border-data-flows (2026-09-06; via search summary). PwC Indonesia's GR 33/2026 page returned HTTP 403.
- [S46] LuatVietnam, "Vietnam issues new cybersecurity rules for domestic, foreign businesses", https://luatvietnam.vn/legal-updates/vietnam-issues-new-cybersecurity-rules-for-domestic-foreign-businesses-892-111845-article.html (2026-08-25)
- [S47] Vercel, Multi-tenant template / Platforms docs, https://vercel.com/docs/platforms/examples/multi-tenant-template (mid-2026, via search summary; Next.js 16 renames middleware to `proxy.ts`)
- [S48] macOS JavaScriptCore `Intl.NumberFormat` test run on 2026-12-16 (own test; output may differ by engine and ICU version)

Local-language queries used (this session and the earlier interrupted run):
- Bahasa Indonesia: "biaya hosting website toko online Indonesia server Jakarta vs Singapore latency"; "PP 33 Tahun 2026 transfer data pribadi ke luar negeri penyimpanan data"; "harga SMS OTP per pesan Indonesia provider lokal 2026 WhatsApp OTP"
- Vietnamese: "lưu trữ dữ liệu tại Việt Nam Nghị định 333/2026 doanh nghiệp nước ngoài thương mại điện tử"
- Thai: "การโอนข้อมูลส่วนบุคคลไปต่างประเทศ PDPA มาตรา 28 ประกาศคณะกรรมการ"
- Malay: "pemindahan data peribadi rentas sempadan garis panduan PDPA 2025 Malaysia"
- Filipino/Tagalog: "Semaphore SMS API presyo bawat mensahe OTP Pilipinas"
- (Hukumonline 2019 article on PP 71/2019 [S28] came from an earlier Indonesian-language search; the exact query was not recorded.)

## 4) Gaps and open questions
- **Traffic assumptions are guesses.** Pages per store, page weight, images per store and editor usage drive every cost line. Validate them with 10-20 pilot merchants or with marketplace-seller analytics before committing. A sensitivity row is in Q6.
- **Vietnam localization:** whether an onshore Vietnamese entity must store user data in Vietnam under the Cybersecurity Law 116/2025 + Decree 333/2026, and what counts as "important data" under the Data Law, needs a Vietnamese lawyer and the primary text (Công báo PDF found but not read). The 60-day MPS filing and 5% fine figures for the PDP Law are unverified against the primary text.
- **Indonesia:** the GR 33/2026 adequacy list and SCC templates are not yet issued. The PDP agency is not yet formed. Financial-data rules (BI/OJK) would apply if we process payments ourselves.
- **Vercel:** SEA PoP cities are not published. The real per-region mix of Fast Data Transfer pricing for SEA visitors is not confirmed (Singapore rates assumed). Enterprise pricing is not public. The domain-add API limit is inconsistent in the docs (100 vs 120 per hour).
- **Cloudflare:** OpenNext feature gaps vs Vercel (ISR tag revalidation, image component) not tested. R2 data placement in Singapore not confirmed. Cloudflare Images "stored images" pricing (as opposed to transformations) not checked. Hyperdrive pricing to reach Supabase not checked.
- **Supabase:** XL/2XL compute prices not collected (10k-store scenario may need them). Whether image-transformation billing counts origin images per month or cumulatively was taken from the pricing page summary and not re-verified.
- **AWS:** S3, CloudFront, RDS and data-transfer prices for Singapore and Jakarta were not fetched. Option D is not costed.
- **JavaScript budget for Next.js:** no measured baseline of a minimal Next.js 16 App Router page's JS on our target device. Build a spike and measure it against an Astro equivalent before deciding between options B and C.
- **SMS/WhatsApp:** Meta's 2027-01-01 rate card not checked. Local SMS aggregator prices for VN, TH and MY not collected. VerifyNow Indonesia price is unverified (search summary only). The Semaphore OTP credit price is unclear.
- **Exchange rate:** PHP and IDR prices were not converted with a sourced rate. Any USD conversion of them is indicative only.
- **Web search:** the earlier run hit a search budget limit before local-language searches. They were completed in this resumed run (see the query list in Sources).
