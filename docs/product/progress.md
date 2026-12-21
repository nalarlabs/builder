# Prototype V1: progress

Branch `prototype-v1`. Resume from here after a usage limit. Plan: [backlog.md](backlog.md). Scope: [SYNTHESIS.md](../research/synthetic-study/SYNTHESIS.md).

Defaults used for pending decisions: D1 "Who is this for?" on by default; D5 optional sections = Questions, From our buyers, Chat to order, Returns; D8 "next to your marketplace" line on.

## Waves

| Wave | Stream | Owns (files) | Backlog IDs | Status |
|---|---|---|---|---|
| 0 | Shared model (Opus) | `src/types.ts`, `src/state/store.ts`, vitest | — | Done |
| 1 | A Onboarding + content | `src/onboarding/*`, `src/data/sample.ts`, `src/i18n/onboarding.ts`, `src/themes/*.json` copy | ONB-01..08, TPL-03, TRU-02, PHN-02 data | Pending |
| 1 | C Buyer store | `src/storefront/**` (not `sections/hero` etc. layout), `src/i18n/storefront.ts`, `src/lib/promptpay.ts` | CHK-01..06, TRU-01, TRU-04, PAY-02/03 buyer side, DLV-03, PRD hidden/photos/From price on store, ONB-03 empty cards | Pending |
| 1 | D1 Payments, orders, plan | `src/dashboard/SetPayments.tsx`, `Orders.tsx`, `OrderDetail.tsx`, `Plan.tsx`, `Home.tsx`, `ManualOrder.tsx`, `src/lib/orders.ts`, `src/i18n/dashboard.ts` | PAY-01..11, PRC-01..07, TRU-03 | Pending |
| 2 | B Editor | `src/editor/**`, `src/i18n/editor.ts` | EDT-01..04, PHN-01..05, TPL-01/02/04, PUB-01..07 | Pending |
| 2 | D2 Products, delivery, settings | `src/dashboard/Products.tsx`, `ProductForm.tsx`, `SetDelivery.tsx`, `SetStore.tsx`, `Settings.tsx`, `ImportDialog.tsx`, `src/storefront/delivery.ts` | PRD-01..06, DLV-01/02/04, LNG-03, TRU-05 | Pending |
| 3 | E Language + interview mode | all `src/i18n/*`, `src/start/*` | LNG-01/02/04, INT-01 | Pending |

## Checks

- [ ] `npm test`, `npm run build` pass
- [ ] Playwright 1440 / 390, TH and ID
- [ ] ui-reviewer, blockers fixed
- [ ] 4-persona re-test → `docs/research/synthetic-study/v1-retest.md`
- [ ] Interview guide updated for V1
- [ ] Branch pushed; preview link recorded

## Log

- 2026-12-21: Wave 0 done: V1 fields on Product, PaymentSettings, Delivery, Order, Section; `restoreAndPublish`, `backToLastVersion`, `setProductHidden`; 1% platform fee on Free auto-confirmed orders; store key `proseller-prototype-v1.1`; vitest added (`npm test`).
