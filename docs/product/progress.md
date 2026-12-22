# Prototype V1: progress

Branch `prototype-v1`. Resume from here after a usage limit. Plan: [backlog.md](backlog.md). Scope: [SYNTHESIS.md](../research/synthetic-study/SYNTHESIS.md).

Defaults used for pending decisions: D1 "Who is this for?" on by default; D5 optional sections = Questions, From our buyers, Chat to order, Returns; D8 "next to your marketplace" line on.

## Waves

| Wave | Stream | Owns (files) | Backlog IDs | Status |
|---|---|---|---|---|
| 0 | Shared model (Opus) | `src/types.ts`, `src/state/store.ts`, vitest | — | Done |
| 1 | A Onboarding + content | `src/onboarding/*`, `src/data/sample.ts`, `src/i18n/onboarding.ts`, `src/themes/*.json` copy | ONB-01..08, TPL-03, TRU-02, PHN-02 data | Done (5d7546a) |
| 1 | C Buyer store | `src/storefront/**` (not `sections/hero` etc. layout), `src/i18n/storefront.ts`, `src/lib/promptpay.ts` | CHK-01..06, TRU-01, TRU-04, PAY-02/03 buyer side, DLV-03, PRD hidden/photos/From price on store, ONB-03 empty cards | Done (8652475) |
| 1 | D1 Payments, orders, plan | `src/dashboard/SetPayments.tsx`, `Orders.tsx`, `OrderDetail.tsx`, `Plan.tsx`, `Home.tsx`, `ManualOrder.tsx`, `src/lib/orders.ts`, `src/i18n/dashboard.ts` | PAY-01..11, PRC-01..07, TRU-03 | Done (e127609) |
| 2 | B Editor | `src/editor/**`, `src/i18n/editor.ts` | EDT-01..04, PHN-01..05, TPL-01/02/04, PUB-01..07 | Done (b402a9e) |
| 2 | D2 Products, delivery, settings | `src/dashboard/Products.tsx`, `ProductForm.tsx`, `SetDelivery.tsx`, `SetStore.tsx`, `Settings.tsx`, `ImportDialog.tsx`, `src/storefront/delivery.ts` | PRD-01..06, DLV-01/02/04, LNG-03, TRU-05 | Done (4cb627e) |
| 3 | E Language + interview mode | all `src/i18n/*`, `src/start/*` | LNG-01/02/04, INT-01 | Done (3b387f2) |

## Checks

- [x] `npm test` (108), `npm run build` pass
- [x] Playwright: TH 390 full, TH 1440 editor + plan, ID 390 main flows, ID 1440 dashboard
- [x] ui-reviewer, blockers fixed
- [x] 4-persona re-test → `docs/research/synthetic-study/v1-retest.md`
- [x] Interview guide updated for V1
- [x] Branch pushed; V1 preview: https://prototype-v1-builder-prototype.dika-460.workers.dev

## Log

- 2026-12-21: Wave 0 done: V1 fields on Product, PaymentSettings, Delivery, Order, Section; `restoreAndPublish`, `backToLastVersion`, `setProductHidden`; 1% platform fee on Free auto-confirmed orders; store key `proseller-prototype-v1.1`; vitest added (`npm test`).
- 2026-12-21: Wave 1 done (A, C, D1 committed). Store name before onboarding is neutral. Added `chatAskDetails` (D1 switch, owner side in SetOrdering). B (editor) and D2 (products/delivery/settings) running.
- Open follow-ups for E: demoKit bank name must be the seller's own store name; demoKit must not set a sample chat handle; leftover-English pass on all i18n; Indonesian/1440 checks.
- 2026-12-21: All build streams done. Fixed: sections now render the doc in context (template try colours, version thumbnails). Editor strings added to the language test. UI review running on `vite preview --port 4180`.
- Known gaps (not blockers): "Keep my colours" keeps colour slots, not exact hex; Bold/Link in the phone text bar are placeholders; "Review samples" opens the full product list.
- 2026-12-21: UI review fixes and 4-persona re-test done (`docs/research/synthetic-study/v1-retest.md`). Re-test bugs fixed. 110 tests, build pass.
- 2026-12-21: Preview fixed: the branch preview used the repo root (no lockfile) and wrangler needed a `previews` block. V1 preview live.

---

# Template gallery: progress

Branch `template-gallery` (from `prototype-v1`), merged into `prototype-v1` on 2026-12-22 after the founder's ok. Resume from here after a usage limit.
Founder, 2026-12-22 night: don't wait for "go" between stages; agents check each stage; no live deploy until the founder says ok; write a brief with a preview link.

Preview (this branch): https://template-gallery-builder-prototype.dika-460.workers.dev

| Stage | What | Status |
|---|---|---|
| 1 | Hero test: 11 shops, 5 heroes → `docs/design/layout-study/hero.md` | Done (65671dd) |
| 2 | Full study: 104 shops visited, 92 usable → `sites.md`, `sites/`, `patterns.md` | Done (6f5581a) |
| 3 | Framework + 24 templates → `docs/design/template-framework.md`, `docs/design/themes/` | Done (0581085) |
| 4 | Gallery, live demo, Layout picker, onboarding "Pick a look", all 24 templates | Done: design review and shop-owner test finished, all blockers and should-fix items fixed. Founder's ok given 2026-12-22 |

## How it works
- Design data: `prototype/scripts/templates.mjs` → `build-templates.mjs` (JSON files) → `template-tables.mjs` (tables in the framework doc) → `template-pictures.mjs <url>` (gallery pictures). Run in that order after a change.
- Switching: `prototype/src/editor/templates.ts` (`planTemplate`). It changes the look, never the content.
- Test bench: `#/lab?theme=jelly&sec=hero&v=cover&lang=th&cat=food&n=1&long=1&gap=1&photo=none&page=product`.
- Live demo page used by the gallery: `#/demo?theme=jelly&with=examples`.
- Study tools: `spikes/layout-study/` (`capture.cjs`, `shoot.cjs`, `count.cjs`). `phone-photos.cjs` draws the stand-in photos: computer-made, not real shops' photos.

## Log
- 2026-12-22: Study done. Aesop and BLP Beauty blocked us: skipped, not worked around. No shop used only phone photos.
- 2026-12-22: Checked 24 templates at 390 and 1440 in Thai and Indonesian with long names, no photos and 1 product. Contrast measured on 1,618 texts.
- 2026-12-22: Bugs found and fixed: the editor's styles stretched the "previous photo" button over the whole product page (also in V1); promo bar landed mid-page in templates without one; a section the seller hid came back with the next template; pale outline buttons; huge empty photo block on a new shop.
- 2026-12-22: Originality check: all 24 fine. Corner Shop redesigned because it looked like Sunday Market.
- 2026-12-22: Design review and shop-owner test. Two blockers fixed: restoring an old version kept today's look; the browser's Back button in the gallery left the editor for the sign-up questions. Also fixed: product page in the editor with no products, long words widening the cart, hero shelf different in editor and live, phone toolbar covering the hero, made-up sample reviews removed.
- 2026-12-22: Added: upload your own hero photo and logo; a sixth product layout "Colour block" (`campaign`), not used by a template yet.
- 2026-12-22: Final check: 144 pictures of the 24 templates without layout problems, 1,533 texts readable, 136 tests pass. Not tested: real phones, Safari.
- 2026-12-22: Founder said ok to merge and deploy. Screens now open in English (they opened in Thai); the store itself still follows the country. Browsers that saved the old Thai default switch to English once.
- Known limits: demo photos are computer-made; one product card and one product page layout apply to the whole shop; Footer "Simple" hides the shop description; "Side by side" promo shows only the first message on phones; shelf and one-product heroes hide the banner photo (kept, not deleted).
