# Editor spike: result and recommendation

**Date:** 2026-12-19. **Plan:** `docs/research/tech-options.md` section 10. **Detail:** `day1.md` (shared core, storefronts, OpenNext), `day2-path-c.md` (our own editor), `day3-puck.md` (Puck 0.24.3).

## Bottom line

1. **Keep path C (our own editor core).** It delivered all five Day-2 items (select, drag, inline text, inspector, undo). It also passed the one rule Puck failed: drag by touch without a long-press. Puck worked quickly, but its touch drag needs a 200 ms hold and it has no keyboard reorder. Fixing either means patching Puck's drag layer.
2. **Use Astro (or a minimal renderer) for the storefront, not Next.js.** Next.js passed the 100 KiB JavaScript limit by only 0.6 KiB, with no fonts, analytics or chat widget yet, and missed the 75 KiB target. Astro shipped 0 KiB and scored better on Lighthouse. The shared renderer works in both, with pixel-identical output.
3. **Still open:** a real mid-range Android phone test (touch drag, Thai keyboard) for both editors. Every touch and Thai result here is emulated.

## Pass/fail on every rule in section 10

| Check | Pass rule | Path C | Puck | Storefront | Evidence |
|---|---|---|---|---|---|
| Storefront JavaScript (product grid page) | ≤ 100 KiB compressed; target 75 KiB | – | – | **Next.js: pass, barely** (99.4 KiB gzip, 84.3 KiB brotli; misses target). **Astro: pass** (0 KiB) | day1.md |
| Storefront total first load | ≤ 1 MB; LCP image ≤ 150 KB | – | – | **Pass** both (Next 312 KiB, Astro 210 KiB; LCP image 118 KB). Lighthouse mobile: Next 97 / LCP 2.63 s; Astro 99 / LCP 1.96 s | day1.md |
| Same output in canvas and live site | Screenshots at 390 and 1440 match | **Pass**: 0.000% pixels differ | **Pass**: 0.000% (edit and preview mode); Puck adds wrapper elements in edit mode but no visible change | Next vs Astro: 0.000% | day2, day3 |
| Touch drag on Android Chrome | Reorder without long-press | **Pass (emulated)**: Pixel 7 profile, real touch events, no hold | **Fail (emulated)**: needs a ≥200 ms hold; hard-coded in Puck's sensor setup | – | day2, day3 |
| OpenNext on Workers | Tag revalidation purges only one store | – | – | **Pass, locally only** (`wrangler dev`, simulated R2 + KV). Not deployed: no Cloudflare account | day1.md |
| Path C build speed | Day 2 delivers select, drag, inline text, inspector, undo; if not and Puck does, choose Puck | **Pass**: all five done (inspector arrays can't add/remove items yet) | Also delivered all five | – | day2, day3 |
| Next.js vs Astro | If Next misses 100 KiB and Astro passes, use Astro | – | – | **Not triggered on paper** (Next passes by 0.6 KiB). We recommend treating it as triggered (see Bottom line 2) | day1.md |

**Not run:** deploys to Vercel and Cloudflare (no accounts); a real Android phone; a real Thai keyboard (input was simulated with CDP / `insertText`); real web fonts and photos on the storefront (synthetic images and fallback fonts, so the byte totals will rise a little).

## Effort and code

| | Path C | Puck |
|---|---|---|
| Glue code written | 344 lines TS/TSX + 28 CSS | 143 lines |
| Built-in extras | none | undo, viewport switch, outline, add-section UI |
| Editor bundle | not measured | ~295 KiB gzip + 95 KiB lazy |
| Keyboard reorder | yes | no |
| Hours | Not comparable: both arms were built by an AI agent in minutes. The agents' own human estimates (unverified) are 10–14 h for path C and 1–1.5 days for Puck. Treat these as noise, not evidence |

## What this means for Phase 3

- **Path C's real cost is the long tail** that Puck gives for free: the add-section UI, nested layouts, copy/paste, the layers panel, accessibility. We already designed most of these in `docs/design/editor-spec.md`, and the prototype in `prototype/` shows them working in the browser. Budget for them.
- **Design the renderer–editor contract first.** Path C found text by matching DOM text. Each section must instead mark its editable fields (as the prototype's `<Txt data-field>` does), or in-place editing silently breaks. Sticky and fixed elements inside a full-height iframe need rules too.
- **Puck stays the fallback**, on the same schema and renderer (its adapter round-trips our page JSON losslessly), if path C slips badly in Phase 3.
- **Storefront:** Astro (or a small custom renderer) on Workers. Since Astro pages are static or server-rendered, the OpenNext question becomes how we purge per store on Cloudflare, which still needs a real-account test.

## Decisions for the founder

1. Confirm **path C** for the editor (recommended), with Puck as the documented fallback.
2. Confirm **Astro (or a minimal renderer) for the storefront** instead of Next.js (recommended). The editor and dashboard stay on Next.js on Vercel.
3. Approve a **one-hour real-device test** (a mid-range Android phone such as a 2023 Samsung A-series, plus a Thai keyboard) before Phase 3 starts. Run `path-c` and `puck` over local Wi-Fi.
