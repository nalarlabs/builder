# PRD: Editor (selecting, editing text, colours, sections)

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) section 6.3 "Edit the store" (US-ED-1, US-ED-2, AC-ED-1, AC-ED-2) and the editor rules in [editor-spec.md](../../design/editor-spec.md) sections 3–5. Adding sections on a phone is covered by phone editing (PHN-1), not here. Nothing here changes the Decisions log.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 7 and 8. Open question 2 is closed for V1 (second tap; single tap tested in interviews).

**V1**
- Phone: tap selects the item; **second tap edits**; typing replaces. (1)
- Sheets open small (peek) and **never cover the item** being edited. (1)
- Plain save state next to Publish; try never changes the count. (2)
- Named swatches with a one-line hint; reason line instead of disabled custom colour. (3 — Should)
- FAQ "Already on this page" and "FAQ 2". (4 — Should)
- "Store header" label. (5 — Should)

**Later**
- Single-tap typing (if interviews show it).
- Button link targets.

## Problem

On a phone, owners can't see what they are editing. Tapping a button or a line of text selects the whole section and opens a settings sheet that covers about 60% of the screen, often including the text itself. The way to type straight onto the page is hidden behind a small "Edit text" chip that most owners did not understand. Ning gave up on the very first task.

Smaller problems on any device:
- The number on the Publish button is never explained.
- It is not clear what the colour swatches change, or why custom colour is greyed out.
- Adding a FAQ section twice makes a silent copy.
- The store's own "Menu" button is taken for the app menu.

On a laptop, click to select plus the inspector worked first time for all 5 laptop personas. This PRD does not change the laptop flow.

## Evidence

All from [findings.md, Editor](../../research/synthetic-study/findings.md#editor). The 12 personas are role-played, not real sellers.

- **EDT-1, painful, TH 3 / ID 4: all 7 phone personas** (jay, ning, noi, dewi, fajar, rina, sekar). The sheet covers the thing being edited. The text field sits below the fold inside the sheet. The "Edit text" chip is unclear and shows as an unstyled box. See [ning](../../research/synthetic-study/sessions/ning.md) (Editor task 1: 3 tries, past her give-up point) and [dewi](../../research/synthetic-study/sessions/dewi.md): "I expected to type right on the text, like Instagram or Canva."
- **EDT-2, minor, TH 4 / ID 5.** "Publish (5)" is unexplained, and it goes up while an owner is only *trying* a template. [sekar](../../research/synthetic-study/sessions/sekar.md) could not tell whether edits were live.
- **EDT-3, minor, TH 4 / ID 3.** The 4 swatches have no labels or English labels. "Brand" recolours only the text card (rina, sekar). The dark swatch also turned the button orange (ning). Custom colour is disabled with no reason (nat, pete, ploy, sekar).
- **EDT-4, minor, TH 3 / ID 1** (ploy, pete, nat, nadia). A second FAQ is added with no warning, and the sections list then shows two identical "FAQ" rows.
- **EDT-5, minor, TH 2 / ID 2** (ning, noi, fajar, rina). The store header's "Menu" button is read as the app's settings menu.
- Weak, 2 personas (ploy, hendra): owners can change a button's text but not where it links.
- Prototype bugs listed under the Editor in findings.md are not product decisions. They are fixed under "What to build" only where they cause EDT-1.

## What to build

### 1. Phone: tap text, type on the page (EDT-1)
- A tap on a text item (heading, paragraph, button label) **selects that item, not the section**. This matches editor-spec 3.1, "selects the block under the pointer".
- The action bar under the selection shows a clear, labelled **Edit text** button in the owner's language (TH "แก้ข้อความ", ID "Ubah teks"), styled like the other action-bar buttons, at least 44px tall.
- A **second tap on an already-selected text item also starts text editing**, the same as a second click on a laptop.
- While editing text, the settings sheet is closed and the keyboard plus a slim formatting bar (Done, Bold, Link) sit under the text. This is in editor-spec 3.4 but did not work in the prototype.
- When text editing starts, the existing text is fully selected, so typing replaces it. A tap places the cursor instead.
- When an item is first selected, the sheet opens at **peek height only (about 25%)**, and the canvas scrolls so the selected item stays fully visible above the sheet. The sheet never opens at half or full height by itself.
- After Done, the sheet does not reopen by itself. The owner sees the result on the page.

### 2. Explain the Publish count (EDT-2)
- Next to the Publish button, show the save state in plain words: "Saved, not live yet" or "All changes live".
- Tooltip, or on a phone a tap on the count: "5 changes waiting. Your store changes only when you press Publish."
- **Trying a template does not add to the count.** The count goes up only when the owner applies the template.

### 3. Colour choices say what they do (EDT-3)
- Each swatch has a name in the store's editor language, such as "Light", "Soft", "Brand" and "Dark", plus a one-line hint: "Changes the background, text and buttons of this section."
- A swatch changes the whole section it is applied to. If a section is split into parts that each take a scheme (for example the hero's text card), the picker says which part it applies to.
- Where custom colour is not offered (phone, per the Decisions log), show one line of reason in place of a greyed-out control: "Make your own colours on a computer: Style → Colours → Make my own." Do not show a disabled control with no reason.

### 4. No silent duplicates (EDT-4)
- In the add-section picker, FAQ shows "Already on this page", like Chat to order does now. It can still be added.
- When a section type is on the page more than once, the sections list numbers the rows: "FAQ", "FAQ 2".

### 5. Store menu vs app menu (EDT-5)
- On the canvas, label the store's header in the sections list and on the selection chip as "Store header (logo and menu)", never "Menu" alone.
- The app's own settings and language entry is a distinct icon with a label in the editor's top bar, away from the store header.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-EDT-1 | At 390px, tapping a button label in the hero selects the button item (breadcrumb shows "Hero › Button"), not the hero section | [e2e] 390px |
| AC-EDT-2 | At 390px, from the home page, an owner changes a button label in at most 2 taps plus typing, and the label stays visible on screen the whole time | [e2e] 390px + 5-person hallway test |
| AC-EDT-3 | Starting text editing selects all existing text; typing "Order now" on "Shop now" gives exactly "Order now" | [e2e] 390px, real Android Chrome and iOS Safari |
| AC-EDT-4 | While text editing is on, no settings sheet is open; after Done the sheet stays closed | [e2e] 390px |
| AC-EDT-5 | On selection the sheet opens at peek (≤ 30% of viewport height) and the selected item's bounding box is fully above the sheet | [e2e] 390px, 360px |
| AC-EDT-6 | The "Edit text" action is labelled in th / id / en, uses the action-bar button style, and is ≥ 44 × 44px | [e2e] + visual check |
| AC-EDT-7 | Next to Publish, the state reads "All changes live" when draft equals live, and "Saved, not live yet" otherwise; the count has an explanation on hover (laptop) and tap (phone) | [e2e] 1440px, 390px |
| AC-EDT-8 | Trying a template and then leaving try mode leaves the Publish count unchanged | [e2e] |
| AC-EDT-9 | Every colour swatch has a visible name in the editor language; no swatch label is English when the editor language is th or id | [e2e] th, id |
| AC-EDT-10 | Applying a swatch to a section changes that section's background, text and buttons together, and the result passes the contrast guardrail | [unit] + [e2e] |
| AC-EDT-11 | No disabled colour control appears without a visible reason line | [e2e] 390px, 1440px |
| AC-EDT-12 | Opening the add-section picker on a page that has an FAQ shows "Already on this page" on FAQ; adding it anyway lists "FAQ 2" in the sections list | [e2e] 1440px |
| AC-EDT-13 | The store header is never labelled "Menu" alone in the editor UI; the app settings entry has a visible text label | [e2e] th, id, en |

The laptop flow must keep passing AC-ED-1 (editor-spec 16).

## What we're not doing

- **Adding sections on a phone.** It stays edit only, per the Decisions log. The missing explanation is PHN-1, handled with phone editing.
- **Custom colour on a phone.** It stays presets only, per editor-spec 4 and the Decisions log. We only explain where custom colour is.
- **Free positioning or per-item colours.** Guardrail G1 stays: colours come from section schemes.
- **Changing the laptop select + inspector flow.** It worked for all 5 laptop personas.
- **Button link targets.** Only 2 personas raised this, and editor-spec already lists "edit button labels and links". Check it in real interviews before adding work.
- **Fixing prototype-only bugs** (first-run tip overlap, footer "Questions" link with no FAQ, swatches cut off at 390px). Log them for the prototype. They are not product scope.

## Open questions

1. **Does append-instead-of-replace happen on real phones?** It may be a test-harness select-all issue (findings caveat). Check it on a real Android phone before sizing.
2. **Should a single tap on text go straight into typing**, Canva and Instagram style, with no Edit text step? editor-spec chose an explicit "Edit text" to avoid the Canva mode error. Our proposal (a second tap also edits) is a middle path. **Founder decision**, to test in the real interviews.
3. **Should "Make my own" colours stay laptop-only?** 4 personas wanted custom colour. The decision stands, but if real sellers ask for it on the phone it becomes a phone-editing scope question. **Founder decision**, only if the real interviews confirm the demand.
4. Swatch names: are fixed names ("Light / Soft / Brand / Dark") clearer than names taken from each template's palette? Test both in the real interviews.

## Rough effort

**M.** Most of it is copy, labels and counter logic (S). The real work is making phone selection go down to the item level, scroll the canvas and keep the sheet at peek height on real devices. That needs device testing on mid-range Android and iOS.
