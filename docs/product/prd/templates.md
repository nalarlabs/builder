# PRD: Templates and themes

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) section 5.1 (row "Templates": 5 starter themes) and the "template switch" part of section 6.3. Behaviour details stay in [`editor-spec.md`](../../design/editor-spec.md) 10.9 and [`store-themes.md`](../../design/store-themes.md) sections 6 and 8; this file changes only what the findings support.

## Founder decisions (2026-12-22): template framework and gallery

These replace anything below that conflicts.

- **Template = style (colours, fonts, shapes) + a layout for each section.** A seller can change one section's layout and keep everything else.
- **Gallery works like a theme store.** Our own original designs, all free.
- **24 templates at launch:** 8 seller types x 3. Replaces "5 starter themes" and closes open question 2.
- **Where it opens:** "Change template" in the editor, and "See all" after onboarding's 3 suggestions. Replaces "gallery only under Change template".
- **"Use this template" saves a draft.** The live store changes only on Publish.
- **Products, text and photos are kept** when switching. Layouts, colours, fonts and shapes come from the new template ("Keep my colours" keeps the colours).
- **Later:** paid templates, outside designers.
- Study and rules: [`layout-study/`](../../design/layout-study/).

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 2 and 8. Open question 1 is closed (template colours by default).

**V1**
- Try = Apply. (1)
- Try shows the template's **real colours**, with a **"Keep my colours"** switch. (2)
- A try changes nothing (no draft, no Publish count). (6)
- Sample text makes **no promises** (no "same day", "handmade", reply times). (7)
- Template gallery opens from "Change template" and from "See all" after onboarding (updated 2026-12-22).
- Cards show the seller's name and products. (4)
- Phone try is full screen with Stop / Next / Use. (5)
- Summary names sections that changed. (3)

**Later**
- Paid templates; outside designers. (Electronics and pre-order templates moved into the 24, 2026-12-22.)

## Problem

Sellers cannot judge a template before they commit to it.
1. **"Try" does not show the template.** The seller's own colours win, so a try changes only fonts and corners while the card promises pink, navy or orange. Applying can then look different from the try.
2. **Template cards don't show the seller's store**, only a colour strip and "Aa". On the phone the sheet covers the preview.
3. **No template fits some sellers** (gadgets, phone cases, resellers, pre-order food), and the sample copy makes promises the seller doesn't keep ("same-day delivery", "from our family kitchen", "handmade by artisans", "replies within an hour").

Result: most personas kept the current template by default instead of choosing one, and several would not publish the sample copy.

## Evidence

From [findings.md, Templates and themes](../../research/synthetic-study/findings.md#templates-and-themes):
- **TPL-1 · painful · TH 4 / ID 3** (ploy, ning, pete, nat · hendra, rina, sekar): try shows almost no change; for ploy "Try" looked rose and "Apply" turned the store navy ([ploy](../../research/synthetic-study/sessions/ploy.md)); hendra's green hero stayed green on Warm Kitchen "and no message told me that" ([hendra](../../research/synthetic-study/sessions/hendra.md)). Dewi was the exception: she liked a font-only change.
- **TPL-2 · painful · TH 2 / ID 3** (pete, jay · dewi, fajar, hendra): no template fits; sample copy promises same-day delivery to a weekly pre-order shop ([fajar](../../research/synthetic-study/sessions/fajar.md)), "family kitchen" to a reseller ([jay](../../research/synthetic-study/sessions/jay.md)). Overlaps **ONB-1** (store built at onboarding looks like someone else's shop, TH 6 / ID 4) and **ONB-4** (no phone accessories or electronics category).
- **TPL-3 · minor · TH 2 / ID 2** (ploy, ning · nadia, sekar): cards show colour chips, not the seller's store; on the phone the sheet hides the preview (see **EDT-1**, all 7 phone personas). Onboarding step 6 previews show another shop's name and products (all 12, onboarding prototype bug).
- **What worked:** the try banner ("You are trying X. Nothing is saved." + Stop trying) made 8 personas feel safe (dewi, fajar, hendra, nadia, noi, ning, rina, sekar). Keep it.
- **Prototype bugs:** trying a template raised the Publish counter (pete, hendra, fajar); closing the sheet during a try reopened another sheet (fajar); "Use this template" clipped (hendra); "2 sections changed layout" without naming them (sekar, noi).

## What to build

1. **Try = Apply.** A try shows exactly what "Use this template" will produce. No hidden difference.
2. **Template colours by default in a try, with a "Keep my colours" switch.** The try shows the template's own palette. A switch in the try banner, "Keep my colours", re-renders with the seller's palette. Whatever the seller sees when they press "Use this template" is what gets applied. (Today `store-themes.md` 8 always keeps the owner's palette; this makes that a visible choice.)
3. **Say what was kept and what changed.** If the seller has colour choices on single sections, the banner says so in one line: "Your hero keeps the green you picked." After applying, the summary names the sections: "Hero and Gallery changed layout because…".
4. **Cards and onboarding previews show the seller's store**: their store name, their first products or category sample photos, in their store language (as `editor-spec.md` 10.9 already intends; the prototype did not do it).
5. **Phone try is full screen.** On 390px, "Try" closes the sheet and shows the whole store with a bottom bar: Stop trying · Next template · Use this template.
6. **A try changes nothing.** No draft change, no Publish counter change, until "Use this template".
7. **Sample copy makes no promises.** Sample text never states delivery times, reply speed, how or by whom things are made, or guarantees. Where the template needs such a line, fill it from the seller's settings (delivery time from Delivery rates, chat app from the country pack) or show a marked placeholder ("Write how fast you ship") that the Publish check flags if left unchanged.
8. **Cover the missing categories.** Add an "Electronics and accessories" starter template (already listed as a coverage gap in `store-themes.md` 6.1 and 7) and a pre-order copy variant for the food template ("Order by [day], we deliver [day]"). Reseller copy: a neutral "Curated by [store name]" line instead of maker claims.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-TPL-1 | For every starter template and both colour settings, the rendered store after "Use this template" matches the try render pixel for pixel at 1440px and 390px | [visual] |
| AC-TPL-2 | A try shows the template's own palette by default; turning on "Keep my colours" re-renders with the seller's palette in under 1 s | [e2e] |
| AC-TPL-3 | When any section keeps a seller-set colour, the try banner names it in one line | [e2e] |
| AC-TPL-4 | Trying any number of templates, then "Stop trying", leaves the draft, undo history and Publish counter unchanged | [e2e] |
| AC-TPL-5 | Template cards and onboarding style previews show the seller's store name and their products (or category samples) in the store language; no other shop's name appears | [e2e] |
| AC-TPL-6 | At 390px, "Try" shows the full store with the bottom bar; "Next template" moves to the next try without reopening the sheet | [e2e] 390px |
| AC-TPL-7 | The post-apply summary names every section whose layout changed | [e2e] |
| AC-TPL-8 | No template's sample copy, in th, id or en, contains a delivery time, reply time, maker or origin claim, or guarantee unless it comes from the seller's settings (copy rule added to the QA checklist, `store-themes.md` 5.8) | [manual] review |
| AC-TPL-9 | A placeholder promise line left unchanged appears in the Publish check as "Check this before you publish" (warning, not a block) | [e2e] |
| AC-TPL-10 | An "Electronics and accessories" template passes the same theme checklist as the other starter themes, including Thai sample text | [manual] |

Test with real sellers: at least 6 of 8 per country pick a template on purpose (not "keep current by default") and say the try matched the result.

## What we're not doing

- No custom colour entry beyond what is already planned (palettes first, custom second stays as decided).
- No per-template AI-written copy for each seller; fixed sample copy plus settings fields only.
- No paid templates and no outside designers now (updated 2026-12-22; the gallery itself is in scope).
- Not changing what a template switch keeps or resets (`store-themes.md` 8), except making the palette choice visible.
- Not fixing onboarding sample products and reviews here; that belongs to the onboarding PRD (ONB-1).

## Open questions

1. **Default for colours in a try:** template colours (proposed: makes the try mean something for 7 of 12) or the seller's colours (Dewi's preference, and today's spec)? Founder decision.
2. **Closed 2026-12-22: 24 templates, 3 per seller type.** Was: **Starter set:** add "Electronics and accessories" as a 6th starter theme, or replace one? `store-themes.md` section 10 already asks whether `modest-elegant` stays or becomes mom and baby. Founder decision; MVP scope says 5.
3. Do sellers judge templates by product pages, not only Home? Hendra asked how bulky items show. Check in real interviews.
4. Is a pre-order copy variant enough, or do pre-order sellers need a "PO closes [day]" field that also drives checkout and delivery? Depends on the checkout and delivery PRDs.

## Rough effort

**M.** Try = Apply and the palette switch reuse the existing renderer and theme schema; the real work is rendering cards with the seller's content, the phone full-screen try, a copy review in three languages, and one new theme.
