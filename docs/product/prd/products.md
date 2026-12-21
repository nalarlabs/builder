# PRD: Products (hide, photos, options, prices, import)

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines section 6.4 "Add and edit products" of the [main PRD](../prd.md) (AC-PRD-1 to AC-PRD-9) and Flow C in [`flows.md`](../../design/flows.md#4-flow-c-add-and-edit-products). Nothing here replaces those criteria; it adds to them. New IDs use the prefix `AC-PRD-H`, `-P`, `-O`, `-V`, `-I`.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 13 and 15. Open questions 1, 2 and 3 are closed.

**V1**
- **Show / Hide switch** on each product and list row; save as hidden; Delete offers Hide. (1–3)
- **Up to 9 photos** from the phone gallery or computer; reorder. (4)
- **"Hide when sold out"** option, **off** by default. Sold out stays visible otherwise.
- Owner products never get a stock photo; placeholder instead. (4)
- Stock switch: no silent 0; whole row toggles. (7)
- "From ฿" price; option "Add" button and category shortcuts. (5, 6 — Should)

**Later**
- Marketplace import (one-time file or sync). (open q. 1)
- Import with variant columns. (8)

## Problem

Owners can add a product easily, but they cannot take one off the store without deleting it, they cannot show their own photos (a prototype limit, but a deal breaker for brands), options are fiddly beyond size S/M/L, variant prices look wrong on the list and the store card, and bulk import does not fit sellers whose catalogue lives on a marketplace or who sell variants.

## Evidence

All from the [findings](../../research/synthetic-study/findings.md#products). Role-played personas, not real sellers.

- **PRD-1 · painful · TH 6 / ID 6.** No hide, pause or draft; only a red Delete or the stock-0 "sold out" trick. Nat, hendra and sekar gave up; pete called it not possible. Jay and noi are happy with "sold out"; hendra, nat, sekar, dewi and fajar want a real hide because they restock or rotate items. Sekar: "like Shopee's 'Tidak aktif'" ([sekar](../../research/synthetic-study/sessions/sekar.md)); hendra: "Hapus is too scary with 7 staff" ([hendra](../../research/synthetic-study/sessions/hendra.md)).
- **PRD-2 · blocker for brand sellers · TH 3 / ID 3.** No photo upload; the pre-picked stock photo is often wrong. Nat: "Without upload on day one I would not move my real store" ([nat](../../research/synthetic-study/sessions/nat.md)). Dewi expects to pick from the phone gallery ([dewi](../../research/synthetic-study/sessions/dewi.md)).
- **PRD-3 · minor · TH 3 / ID 4.** Option values add only on Enter (hint cut off at 390px); the only shortcut is Size S/M/L; helper mentions only size or colour ([fajar](../../research/synthetic-study/sessions/fajar.md), [rina](../../research/synthetic-study/sessions/rina.md)).
- **PRD-4 · minor · TH 3 / ID 1.** Variant products show one price, not "from ฿120" ([noi](../../research/synthetic-study/sessions/noi.md)); variant prices copy the base price with no prompt.
- **PRD-5 · painful for large sellers · TH 2 / ID 3.** Spreadsheet import found and liked, but sellers expected to pull from Shopee / TikTok Shop / Lazada / Tokopedia and need variant, SKU and weight columns ([hendra](../../research/synthetic-study/sessions/hendra.md), [sekar](../../research/synthetic-study/sessions/sekar.md)). Fajar keeps one row per flavour and wants rows grouped by name. Low-tech personas did not understand the word "spreadsheet".
- Prototype bugs that point at real rules: turning on stock tracking sets every variant to 0 (fajar, pete); tapping the switch label does not toggle it (4 personas).

## What to build

1. **Show / Hide switch on every product** (PRD-1). One switch at the top of the product form and on each list row: "On the store" / "Hidden". Hidden products keep photos, variants and stock, do not appear on the store, in search or in the product grid, and cannot be ordered. Separate from stock: "Sold out" stays as today (stock 0, still visible). The list shows a "Hidden" tag and a filter "Hidden".
2. **Save as hidden** (PRD-1). A new product can be saved hidden, so an owner can prepare it before showing it. This is the "draft" nat and hendra asked for; there is no separate draft-of-changes for a live product.
3. **Delete asks first and offers Hide** (PRD-1). Delete opens a short confirm: "Delete for good? You can hide it instead." with Hide as the main button.
4. **Photo upload from phone gallery and computer at launch** (PRD-2), as already in AC-PRD-4. Several photos per product, reorder by drag. Owner-added products get no pre-picked stock photo; they show a neutral placeholder until a photo is added. Stock photos stay only on sample products.
5. **Easier options** (PRD-3). An "Add" button next to the value field (Enter still works). Shortcuts by store category, for example Size, Colour, Flavour, Scent, Model. Helper text: "For example size, colour, flavour or model."
6. **"From" price** (PRD-4). When variant prices differ, the product list, product grid card and product page before choosing show "From ฿120" (Thai) / "Mulai Rp15.000" (Indonesian). When options are first added, each variant price starts as the base price and the row says "Same as base price, change if needed".
7. **Stock switch fixes.** Turning on stock tracking asks for a number per variant and does not save a variant at 0 without the owner typing 0. The whole switch row, label included, toggles it.
8. **Import that fits how sellers keep lists** (PRD-5). Name the button in plain words in each language ("Import from Excel or Google Sheets", not "spreadsheet"). Optional columns for option name, option value, SKU and weight; rows with the same product name become one product with variants, shown as such in the preview before saving. Template sample matches the store category.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-PRD-H1 | Each product has a status On the store / Hidden; switching it changes the live store at once with no Publish (as AC-PRD-8) | [e2e] |
| AC-PRD-H2 | A hidden product does not appear on any store page, grid, search or sitemap; its product URL shows "This product is not available" and offers the store home; it cannot be added to a cart or a chat order | [e2e] |
| AC-PRD-H3 | Hiding and showing again keeps name, photos, variants, prices and stock unchanged | [int] |
| AC-PRD-H4 | A new product can be saved as Hidden; the product list can be filtered to Hidden | [e2e] |
| AC-PRD-H5 | Delete always shows a confirm with Hide offered as the main choice | [e2e] |
| AC-PRD-H6 | In a moderated test, at least 8 of 10 owners hide a product without help within 30 seconds | usability |
| AC-PRD-P1 | On a 390px phone, the owner can add photos from the gallery or camera; on a laptop, by file pick or drag | [e2e] |
| AC-PRD-P2 | A product the owner creates has no stock photo; with no photo it shows a neutral placeholder on the store | [e2e] |
| AC-PRD-O1 | An option value is added by Enter or by a visible "Add" button; the hint is fully visible at 390px | [e2e] |
| AC-PRD-O2 | Option shortcuts match the store category (fashion and modest wear: Size, Colour; food: Flavour, Size; beauty: Scent, Size; home: Size, Colour, Model) | [unit] |
| AC-PRD-V1 | If variant prices differ, list, grid card and product page (before a choice) show "From" + lowest price, in the store locale format | [unit] |
| AC-PRD-V2 | After a variant is chosen, the cart, checkout and order use that variant's price | [e2e] |
| AC-PRD-V3 | Turning on stock tracking leaves each variant empty and asks for a number; saving with an empty stock field shows a plain error, not 0 | [e2e] |
| AC-PRD-I1 | The import button and template use no English loan word in the Thai and Indonesian UI (checked against the glossary) | review |
| AC-PRD-I2 | Import accepts optional columns option name, option value, SKU, weight; rows with the same product name merge into one product with variants, shown in the preview before confirm | [e2e] |
| AC-PRD-I3 | All of AC-PRD-6 still holds (template in store language, preview, plain row errors, nothing saved before confirm, up to 1,000 rows) | [e2e] |

## What we're not doing

- **Marketplace stock or order sync.** Product 2 (omnichannel), as in the main PRD non-goals. Hendra's 3,000 marketplace orders stay out of scope.
- **Connecting to marketplace accounts** to pull products. See Open questions for a one-time file import.
- **Draft of changes to a live product** (edit now, go live later). Hide covers "not ready yet"; product changes still go live at once (AC-PRD-8).
- **Scheduled hide / pre-order close dates** (fajar's "PO closes Wednesday"). One persona; note for the interviews.
- **Cost price, categories, dimensions, weight per variant** in the form. Weak (1–2 personas: pete, hendra).
- **Bulk edit or bulk delete** of products.

## Open questions

1. **One-time import from marketplace export files (founder decision).** Dewi, sekar, pete, jay and hendra expected "import from Shopee". Accepting the Excel file a seller can download from a marketplace seller centre is a one-time copy, not sync, so it does not break the decision "omnichannel later". But it adds scope per marketplace. In MVP, after launch, or not at all? Unverified: which fields each marketplace export contains and whether photos come with it.
2. **Photo limit per product and size.** Dewi compared with "up to 9" on Shopee (persona claim, unverified). Pick a number that fits storage cost on R2.
3. **Does "sold out" hide itself after a while?** Jay and noi want sold-out items visible; the others hide by hand. Keep both separate (as proposed) or add an option "Hide when sold out"?
4. **Chat orders for hidden products.** If a buyer sends an old chat-order link to a hidden product, should the owner still be able to create the order by hand? Proposed: yes, owner side only.
5. **What to ask real sellers:** how often they hide vs delete vs leave sold out; where their product list lives (marketplace, Excel, chat catalogue); whether they would publish with no own photos for a first week.

## Rough effort

**M overall.** Hide/show, "From" price, option and stock fixes are each S (a status field and render rules); import with variant columns is M; photo upload is already planned work in AC-PRD-4. A marketplace file import, if the founder adds it, is L on its own (one parser per marketplace, kept up to date).
