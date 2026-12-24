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

---

# Phase 3, Part 1: the real app

Branch `phase3-part1` (from `main`). Resume from here after a usage limit. How it is built: [architecture.md](../engineering/architecture.md).

| Stage | What | Status |
|---|---|---|
| 1 | Foundation: project, tables, access rules, sections and templates as shared packages, CI | Done |
| 2 | Thin path: email code → onboarding → look → heading → product with photo → publish → live store | Done, proven by `tests/e2e/path.spec.ts` |
| 3 | Full editor | Done, `tests/e2e/editor.spec.ts` |
| 4 | Products and photos | Done, `tests/e2e/products.spec.ts` |
| 5 | Publish and the live store | Done, `tests/e2e/publish.spec.ts` |
| 6 | Language and quality | Edge cases done (`edge.spec.ts`); reviews and speed next |

## Choices made without asking (please check)
- Product and setting changes go live only on Publish, like the design.
- Restore brings back the old design with today's products, so prices never go back by accident.
- The store address can't change after the first publish.
- The 10 version pictures are drawn from the saved versions, not stored as image files.
- Until there is a domain, a store opens at `/s/<address>`.
- One store per seller, at most 500 products.
- The country is asked on the first onboarding question and can't change later, because prices depend on it.
- The store is created when the look is picked, so nothing half-made is saved.
- Photos are public to anyone who has their unguessable address, also before publishing.
- Starter texts talk about chat only. No cart, payment or delivery words.
- The footer says "Made with ProSeller". The name is still the working name from the prototype.
- In long texts, bold and links are possible. No other styling.

## Needs the founder
1. A sender domain for email. `RESEND_API_KEY` is set, but the test sender only reaches the Resend account's own email, so nobody else can sign in yet.
2. Done 2026-12-23: editor live at https://builder-editor.vercel.app.
3. Done 2026-12-23: stores live at https://builder-storefront.dika-460.workers.dev/s/<name>.
4. A domain for stores (`STORE_ROOT_DOMAIN`) and the store app's address (`STOREFRONT_URL`).
5. Not needed for now: the editor serves the photos at `/media`.
6. Done 2026-12-23: the live stores have their own read-only database login and a Hyperdrive link. The live version still uses the **development** database and photo bucket; make production ones before real sellers.
7. Later: SMS and WhatsApp code provider, a Cloudflare token to clear one store's cache.
8. A test on real phones, and one native read of the Thai and Indonesian words.
9. Add these names to `.env.example` (the assistant is not allowed to open files that start with `.env`): `RESEND_API_KEY`, `EMAIL_FROM`, `STOREFRONT_URL`, `MEDIA_BASE_URL`, `STORE_ROOT_DOMAIN`, `R2_PUBLIC_URL`.

## Log
- 2026-12-23: Tables created in the shared dev database after checking it was empty of ours. Tests use a separate Postgres in Docker.
- 2026-12-23: First public test version online (editor and stores). Two shops checked on the live address: every photo, font and file loads; the first byte took about 1.1 s in a test that entered Cloudflare in Washington, most likely the four trips to the database in Singapore. Not measured from Thailand or Indonesia yet; Cloudflare's `placement` setting (running the store next to the database) is the thing to try if it is slow there. Deploys are by hand with `node scripts/live-deploy.mjs`, not on push.
- 2026-12-23: Thin path passes for one Thai and one Indonesian seller in Chrome.
- 2026-12-23: First run with the real start command, dev database and photo bucket. Two made-up shops (`tests/sellers.json`) were made, with photos, and published. Found and fixed: the store app couldn't reach Supabase from Cloudflare's runtime; the photo bucket sometimes refused an upload; the shop name was cut at 40 letters at sign-up.
- 2026-12-23: From this laptop the dev database answers in about 200 ms, so saving takes 3 to 6 seconds locally. Next to the database it should be far quicker (not measured yet). Put the editor in Vercel's Singapore region.
- 2026-12-23: Speed of store pages, production build, as a mid-range phone on slow 4G (`node tests/speed.ts <address>`), middle of three runs:

| Page | All | Script | Fonts | Biggest part shows after |
|---|---|---|---|---|
| Thai home | 289 KB | 2.7 KB | 86 KB | 0.9 s |
| Thai product | 264 KB | 2.7 KB | 86 KB | 1.0 s |
| Indonesian home | 413 KB | 2.7 KB | 65 KB | 2.0 s |
| Indonesian product | 256 KB | 2.7 KB | 65 KB | 1.0 s |
| Indonesian all products | 197 KB | 2.7 KB | 65 KB | 1.3 s |

  Limits in the docs: script 75 KB, all 1 MB, biggest part 2.5 s. All pass. Thai fonts are 6 KB over the 80 KB estimate. Measured on a laptop, so the trip to Cloudflare and the database is not in it.
- 2026-12-23: Security review done: no blockers. Fixed: a stranger could use up someone's sign-in codes; publishing had no limit (now 60 an hour, and no new version when nothing changed); faked visitor addresses outside Vercel; unanswered questions were stored in the public copy.
- Known, small, left for later: broken photo files don't count towards the upload limit; five wrong guesses by a stranger cancel a seller's current code (they ask for a new one); old versions are never removed.
- 2026-12-23: Shop-owner test and design review done. 4 blockers found, all fixed, each with a browser test (`tests/e2e/reviews.spec.ts`): a pasted tab stopped all saving; a shop without a chat contact could not be created; without a contact the shop still said "ask us in chat"; the category pictures at sign-up were far too tall.
- Also fixed: Back on a phone closes the open sheet; Back asks before unsaved product text is lost; Back during sign-up goes one question back; our starter words are filled in for the extra language; "15rb" and "45.000,-" work as prices; hidden sections are called hidden, not removed; Products shows what waits for Publish; addresses typed with capitals work; the 96 gallery pictures were taken again (`tests/template-pictures.ts`).
- Choice: "Shop by type" tiles reach buyers only with the seller's own photo, because the sample ones name goods the shop may not sell. Every tile still opens all products; real product groups come later.
- Known, small, left for later: the Done button covers the line under a heading while typing on a phone; long Thai product names are cut in the round label on the banner; some Indonesian labels are tight in the side panels at 1440.
- For the founder: the chat button says "Order via LINE" / "Pesan via WhatsApp" (from the prototype). If that promises too much for Part 1, change `sf_orderLine` and `sf_orderWa` in `packages/language/messages/store/`.
