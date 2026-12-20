# Spike Day 1: shared core, storefront size, OpenNext (2026-12-19)

Time spent: about 2.5 h wall-clock (estimate, including one interrupted session). Machine: macOS, Node 22, Chromium headless shell 161 from Playwright.

## What was built
- `shared/`: Zod 4 `ThemeSchema` + `softGlowBeauty` preset parsed from `docs/design/themes/soft-glow-beauty.json` (validated at import); `themeToCss` (tokens to CSS variables, one class per colour scheme); 5 sections (header, hero, product grid, image with text, footer) each with a Zod schema whose fields carry `.meta({label, control, options})`; EN/TH per-locale text (`LText`, `tr`); `Page` type; pure server `renderPage(page, theme, locale)` (no hooks, no client JS); 8-product fixture and WebP images made with sharp (hero 121,112 B = 118 KB; LCP element).
- `storefront-next/`: Next 15 App Router, React Server Components only, zero client components. Routes `/`, `/th`, `/s/[store]` (two fixture stores, tag-cached), `/api/revalidate`.
- `storefront-astro/`: Astro 5, same React components, no `client:*` directive (nothing hydrated).
- `scripts/`: `measure.mjs`, `lh.mjs`, `screens.mjs`, `diff.mjs`, `copy-img.mjs`.
- Simplifications: fonts are the CSS fallback stack (web fonts not loaded; add about 9 KB per Thai weight later). Images are synthetic (gradient + film grain tuned to look like photo file sizes), not real photos.

## Measured numbers (product-grid page, 8 products, 390 px viewport)
How: `scripts/measure.mjs` loads the page in Chromium, records every response; JS/CSS/HTML are re-compressed locally (gzip level 9, brotli default q11) so the result does not depend on server settings; images are raw bytes (already compressed). Lighthouse: `scripts/lh.mjs`, lighthouse 12.8 default mobile config (Moto G emulation, simulated slow 4G, 4x CPU slowdown), median of 3 runs, served by `next start` / `astro preview`.

| Metric | Next.js 15 (RSC only) | Astro 5 |
|---|---|---|
| Client JS files | 4 | 0 |
| Client JS raw | 350,955 B | 0 |
| Client JS gzip | 101,790 B = **99.4 KiB** | **0** |
| Client JS brotli | 86,365 B = **84.3 KiB** | **0** |
| HTML gzip / brotli | 5,000 / 4,198 B (includes RSC payload) | 2,675 / 2,209 B |
| Total first load, gzip-equivalent (all 10 images incl. lazy) | 319,396 B (312 KiB) | 215,281 B (210 KiB) |
| Total first load, brotli-equivalent | 303,172 B | 214,815 B |
| Total raw | 587,441 B | 220,898 B |
| LCP element / image size | hero.webp, 121,112 B (118 KB) | same |
| Lighthouse performance score | 97 | 99 |
| LCP (simulated mobile) | 2,630 ms | 1,955 ms |
| TBT | 0 ms | 0 ms |
| FCP | 633 ms | 613 ms |
| CLS | 0 | 0 |
| Lighthouse total byte weight | 327,166 B | 220,145 B |
| Lighthouse JS transferred | 103,973 B | 0 |

Note: Next ships the React runtime for the App Router (two shared chunks, 45.7 + 54.2 KB gzip) even with no client components.

## Pass/fail (Day 1 rules of tech-options.md section 10)
| Rule | Result | Evidence |
|---|---|---|
| Storefront JS at or below 100 KiB compressed, target 75 KiB | **Next: PASS on the limit (99.4 KiB gzip, 84.3 KiB brotli) with only 0.6 KiB headroom; FAIL on the 75 KiB target. Astro: PASS (0 KiB)** | measure.mjs |
| Total first load at or below 1 MB; LCP image at or below 150 KB | **PASS** both (312 KiB / 210 KiB; LCP image 118 KB). Caveat: synthetic images | measure.mjs |
| OpenNext on Workers: tag revalidation purges only one store's pages | **PASS locally** (see below). Not run on real Cloudflare | wrangler dev |
| Next.js vs Astro rule: if Next misses 100 KiB and Astro passes, use Astro | **Not triggered strictly** (Next is 99.4 KiB gzip, just under). But it is within 1% of the limit with zero interactivity and no fonts/analytics/chat widget yet, so any added client code breaks it. Astro (or a minimal renderer) is 99 vs 97 in Lighthouse and 0.7 s faster LCP. Recommendation: treat the rule as effectively triggered for the storefront; keep the shared renderer framework-neutral (it already is) | measure + Lighthouse |
| Same output canvas vs live site (part 1) | Tooling done; Next vs Astro full-page screenshots are pixel-identical (0.000% differing at 390 and 1440 px). Editor-canvas comparison is for Day 2/3 | screens.mjs, diff.mjs |
| Vercel deploy | **Not run** (no account) | |
| Cloudflare deploy | **Not run** (no account); local `wrangler dev` only | |

## OpenNext on Cloudflare Workers (local)
- `@opennextjs/cloudflare` 1.21.2, wrangler 4.176. Build worked first try. Config: R2 incremental cache + KV tag cache + memory queue (simulated by miniflare locally; bindings in `wrangler.jsonc`, `open-next.config.ts`). Run `npx opennextjs-cloudflare build && npx opennextjs-cloudflare populateCache local` then `npx wrangler dev --local`.
- First attempt with `static-assets-incremental-cache` failed the test: pages were re-rendered on every request, so it cannot hold ISR pages. R2 + KV works.
- Test: `/s/store-a` and `/s/store-b` (statically generated, data read through `unstable_cache` tagged `store-<id>`; the page prints its render timestamp). Both served from cache with stable timestamps. `POST /api/revalidate?store=store-a` (calls `revalidateTag`): store-a re-rendered (new timestamp, stable after), **store-b timestamp unchanged**. Same result on plain `next start`. So revalidation is scoped per store when each store's data carries its own tag. (Tag name is `store-store-a` because the fixture id already starts with "store-"; cosmetic.)
- Worker size: `wrangler deploy --dry-run` = 4,515 KiB total, 929 KiB gzip (under the 3 MiB free / 10 MiB paid limits).
- Not tested: real R2/KV latency and consistency across regions, custom domains for many stores (Cloudflare for SaaS), cache purge cost at scale, multi-region tag-cache propagation. The KV tag cache is eventually consistent; a D1 or Durable Object tag cache may be needed for instant purge.

## Not run, with reasons
- Vercel and Cloudflare deployments: no accounts.
- Real-photo images and web fonts: not part of Day 1; will change LCP/total slightly.
- Real mid-range Android device: Day 3.

## Issues hit
- Astro depends on zod 3, hoisted to the monorepo root, so shared code got `z.enum(...).meta is not a function` in the Astro build. Fixed with a vite alias to zod 4 in `astro.config.mjs`. In production keep one zod major per workspace (or import from `zod/v4`).
- sharp flat gradients compress to about 1 KB, so grain was added to make image sizes realistic.
