# PRD: Phone editing

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [`../prd.md`](../prd.md) section 6.3 (US-ED-2, AC-ED-2) and the "Adding sections on a phone" row in 5.3. It keeps the approved rule (phone is **edit only** at launch, Decisions log 2026-12-19) and fixes how that rule shows up on screen.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 6 and 7. Open questions 1 and 2 are closed.

**V1**
- Phone stays edit-only, except: **templates ship with hidden optional sections** (e.g. questions, reviews from buyers, chat-to-order) that the phone can switch on. (open q. 1 option b)
- **Adding items inside a section** is allowed on the phone. (2)
- "Add new sections on a computer" line + first-time tip. (1)
- Price taps point to Products. (3)
- Preview bar never covers content, labelled; editor reopens clean; 44px rows. (4)
- Text: second tap edits; sheets open small and never cover the item (see editor PRD).

**Later**
- Adding new sections on the phone.
- Custom colours on the phone.

## Problem

On a phone the owner cannot add a section, and nothing tells them. All 12 personas looked for an add button, found only arrows and eye icons, and either gave up or thought they were doing it wrong. Laptop owners are fine with "do that on a computer" if we say so. Four phone-only owners (ning, noi, rina, dewi) have no computer, so for them a missing feature with no message is a dead end: they wait for a relative or drop it.

Smaller: tapping a price in the hero gives no price field and no hint that prices live in Products. And three prototype bugs make the phone editor feel broken (covered preview bar, stale sheet on reopen, untappable sub-rows).

## Evidence

- [PHN-1](../../research/synthetic-study/findings.md#phone-editing) · painful · TH 6 / ID 6: no add-section on phone and no explanation. Quote: "It did not say 'cannot add on phone', so I thought maybe I was doing it wrong." ([ning](../../research/synthetic-study/sessions/ning.md))
  - Phone-only gave up on "add a questions section": [noi](../../research/synthetic-study/sessions/noi.md) ("wait for my son"), [rina](../../research/synthetic-study/sessions/rina.md) ("nanti tanya Nisa aja"), [dewi](../../research/synthetic-study/sessions/dewi.md) (expected a plus "like Canva"; would drop it if it needs a laptop).
  - Laptop owners accept a computer for this: [ploy](../../research/synthetic-study/sessions/ploy.md), [pete](../../research/synthetic-study/sessions/pete.md), [nadia](../../research/synthetic-study/sessions/nadia.md), [nat](../../research/synthetic-study/sessions/nat.md), [hendra](../../research/synthetic-study/sessions/hendra.md).
  - noi's store already had a questions section; she wanted to add one question but could not tap the rows.
- [PHN-2](../../research/synthetic-study/findings.md#phone-editing) · minor (partly task wording) · TH 2 / ID 1: price in the hero cannot be edited and nothing points to Products (ploy, jay, fajar).
- Prototype bugs in [findings › Phone editing](../../research/synthetic-study/findings.md#phone-editing): floating preview bar covers content, "Share preview" clipped, icons unlabelled (9 personas); editor reopens with an old sheet open (6); sub-rows (announcement lines, FAQ items) not tappable (5).

## What to build

1. **Say it where they look.** At the bottom of the Sections list on a phone, a short, non-blocking line: "Add new sections on a computer. On your phone you can change, move and hide what's here." Same line once as a first-time tip when the phone editor opens. (Extends the empty-page copy already in `docs/design/flows.md` section 3.)
2. **Add items inside a section on the phone.** Sections that hold a list (questions, announcement lines, features, reviews) get an "Add" row inside their sheet, and each item row is tappable to edit or delete. This is editing an existing section, not adding a new one, so it stays inside "edit only".
3. **Point prices to Products.** When the owner taps a price shown on the canvas (hero, product grid, product page), the sheet shows "Prices are set in Products" with a button that opens that product. Same on laptop.
4. **Phone editor hygiene** (the prototype bugs, written as requirements):
   - The preview bar never covers page content and every control in it has a text label at 390px.
   - The editor always reopens on the canvas with no sheet open, scrolled to the top.
   - Every row in the Sections list, including sub-rows, is a tap target of at least 44 px.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-PHN-1 | At 390px, the Sections list shows the "Add new sections on a computer…" line below the last section, in the editor language (TH/ID/EN) | [e2e] 390px |
| AC-PHN-2 | The first time the phone editor opens, a tip with the same message shows once; it closes on tap and does not return (still under "?") | [e2e] 390px |
| AC-PHN-3 | At 390px, in a questions section the owner can add a question, edit it and delete it, then publish; no "Add section" control exists anywhere (AC-ED-2 still holds) | [e2e] 390px |
| AC-PHN-4 | Every item row in a list section (questions, announcement lines, features, reviews) opens its edit form on tap at 390px | [e2e] 390px |
| AC-PHN-5 | Tapping a price on the canvas shows "Prices are set in Products" and a button that opens the matching product's edit screen | [e2e] 390px + 1440px |
| AC-PHN-6 | At 390px the preview bar does not overlap any storefront content (bottom padding equals bar height) and every bar control shows a visible label, none clipped | [e2e] 390px, screenshot |
| AC-PHN-7 | Closing and reopening the phone editor shows the canvas at the top with no sheet open | [e2e] 390px |
| AC-PHN-8 | All rows in the Sections list have a tap area of at least 44 × 44 px | [e2e] 390px |

## What we're not doing

- Adding new sections on a phone. The Decisions log keeps phone edit only at launch; see Open questions.
- A "send this to my computer" link. Phone-only owners have no computer, so it doesn't help the people who are stuck.
- Editing prices inside the hero or other sections. Prices stay in Products, one source of truth.
- Any change to the laptop editor beyond AC-PHN-5.

## Open questions

1. **For the founder: should phone-only owners get a way to add sections?** The evidence pushes against "edit only" for 4 of 12 personas (all phone-only, both countries). Options: (a) keep edit only and rely on the message (this PRD); (b) ship each template with a few optional sections already in place but hidden (questions, reviews, chat-order), so "add" on a phone becomes "switch on"; (c) allow a short add-section list on phone. (b) keeps the guardrails and the decision's spirit; (c) reverses the decision. Test with H11 in the real interviews first.
2. Is "add an item inside a section" on the phone inside the approved "edit only" rule? This PRD reads it as yes (it changes an existing section). Founder to confirm.
3. How many real sellers are phone-only? Unverified for every persona (`prd.md` section 4). H11 in `interview-prototype-guide.md` collects this.
4. The PHN-2 task asked for "the price text in the first section", which does not exist. Re-word the task in the real interview kit before counting PHN-2.

## Rough effort

**S** — copy, one tip, an "Add" row in list sections, a price hint, and three layout fixes; no new data or editor capability.
