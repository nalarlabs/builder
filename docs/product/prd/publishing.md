# PRD: Publishing — getting back from a bad publish

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) section 6.6 (Publish, AC-PUB-1 to AC-PUB-5) and AC-ED-2 (phone can publish and undo), plus [editor-spec.md](../../design/editor-spec.md) 10.1, 10.4 and 10.5 and [flows.md](../../design/flows.md) Flow E. It does not replace them; it closes the gaps the study found.

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 4 and 5. Open questions 1, 2 and 3 are closed.

**V1**
- Versions on the phone, 2 taps from the Publish sheet and the ⋯ menu. (1)
- **One-step "Restore and publish"** with a preview and a confirm. Replaces the two-step restore and the restore bar in item 3.
- Phone Publish sheet has **"Back to last version"** (same preview + confirm). Not time-limited.
- Undo after publish re-enables Publish; status says what buyers see. (2)
- Versions show when, who, what changed and a thumbnail; **thumbnails for the last 10 publishes**. (4)
- Sample warning names the items with "Review" link. (5)
- One live/draft state everywhere; past-tense times; Publish pinned; sheets close on X / Esc. (7)
- Copy store link + "Link copied". (6 — Should)

**Later**
- Thumbnails beyond the last 10.

## Problem

Publishing itself works: all 12 personas published in one tap and understood the success screen. Going back does not. On a phone there is no visible way into Version history, so the Decisions log's answer to a bad publish ("restore any version and publish again") cannot be reached. Worse, Undo after a publish fixes the draft but leaves Publish greyed out, so the owner thinks the store is fixed while buyers still see the mistake. On a laptop, restore works but is easy to half-finish, and versions are hard to tell apart.

## Evidence

All from [findings.md, Publishing](../../research/synthetic-study/findings.md#publishing).

- **PUB-1 · blocker on phone · TH 3 / ID 4.** None of the 7 phone personas (jay, ning, noi, dewi, fajar, rina, sekar) found version history; all 5 laptop personas did. Undo after publish left Publish disabled and the live store wrong ([fajar](../../research/synthetic-study/sessions/fajar.md): "I would think it is fixed"; [dewi](../../research/synthetic-study/sessions/dewi.md): "I tried about 4 places, then gave up").
- **PUB-2 · painful · TH 3 / ID 2.** Restore is two steps with the second step only in a toast; versions show only a timestamp; Pete (4 staff) wants to know who published; Restore with one version gave no feedback ([nat](../../research/synthetic-study/sessions/nat.md), [pete](../../research/synthetic-study/sessions/pete.md), [ploy](../../research/synthetic-study/sessions/ploy.md), [hendra](../../research/synthetic-study/sessions/hendra.md), [nadia](../../research/synthetic-study/sessions/nadia.md)).
- **PUB-3 · minor · TH 5 / ID 6.** "Still 3 sample products" warning neither names them nor links to a fix; personas published samples anyway. Ties to ONB-1.
- **PUB-4 · minor · TH 2 / ID 2.** Store link hard to find after the success sheet closes; Copy gives no confirmation ([ning](../../research/synthetic-study/sessions/ning.md), [rina](../../research/synthetic-study/sessions/rina.md)).
- **Prototype bugs** (same section): preview says "not published yet" right after publishing; "Published in 9 minutes" reads as future; phone Publish button below the fold in the sheet; X and Escape don't always close the success sheet.
- Conflict noted in [findings.md, Conflicts with the Decisions log](../../research/synthetic-study/findings.md#conflicts-with-the-decisions-log): the "no time-limited Undo publish" decision may stand, but on the phone it currently leaves no way back.

## What to build

1. **Version history on the phone.** A clearly labelled entry ("Versions" / "ประวัติ" / "Riwayat") in three places: the phone Publish sheet, a ⋯ menu in the phone top bar, and the dashboard store-link card. Same panel as the laptop (editor-spec 10.4), full-screen sheet on phone. Viewing and restoring are allowed on the phone (they are not "adding sections", so edit-only still holds).
2. **Undo after publish re-enables Publish** (already in editor-spec 10.1; the prototype is wrong). Whenever the draft differs from live, the status says it in words: "Your live store still shows the old version · Publish".
3. **Restore can't be half-done.** After Restore, a bar stays on screen (not a toast) until the owner publishes or edits further: "Restored to draft. Buyers still see the current version. [Publish now]". Restoring the version that is already live says "This is what your store shows now" instead of doing nothing.
4. **Versions you can tell apart.** Each published version shows: when (relative and in the store's date format, Thai BE year), who published (owner or staff name), a one-line change summary reused from the publish dialog ("Hero photo, 2 sections moved"), and a small phone-size thumbnail. The publish dialog gets an optional, collapsed "Name this version" field (feeds the existing "Save this version" name).
5. **Sample products warning you can act on.** The publish warning names the sample products and has one button, "Review samples", that opens the product list filtered to them. Still a warning, never a block (AC-PUB-2).
6. **Store link always one tap away.** "Copy store link" in the editor ⋯ menu and on the dashboard card; every Copy shows "Link copied".
7. **Fix the status bugs.** Preview, editor status and dashboard all read from one live/draft state; time wording is past tense ("Published 9 minutes ago" / "เผยแพร่เมื่อ 9 นาทีที่แล้ว" / "Terbit 9 menit lalu"); the phone Publish sheet keeps its Publish button pinned at the bottom; X, Escape and a tap outside close the success sheet.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-PUB-6 | At 390px, from the editor, an owner reaches Version history in at most 2 taps from (a) the Publish sheet and (b) the top bar ⋯ menu; it is also reachable from the dashboard store-link card | [e2e] 390px |
| AC-PUB-7 | After a publish, any Undo that makes draft differ from live enables Publish with the new change count and shows "Your live store still shows the old version" | [e2e] |
| AC-PUB-8 | Status shown in the editor, preview and dashboard is the same at all times; right after a publish none of them says "not published" | [e2e] |
| AC-PUB-9 | After Restore, a persistent bar with "Publish now" stays until the owner publishes or makes another change; restoring the live version shows "This is what your store shows now" | [e2e] |
| AC-PUB-10 | Each published version in the list shows time, publisher name, a one-line change summary and a thumbnail; a name entered in the publish dialog appears on that version | [e2e] |
| AC-PUB-11 | The sample-products warning lists the sample product names and "Review samples" opens the product list filtered to them; Publish stays possible | [e2e] |
| AC-PUB-12 | "Copy store link" exists in the editor ⋯ menu and dashboard card; each Copy shows "Link copied" within 300 ms | [e2e] |
| AC-PUB-13 | Publish times read in past tense in TH, ID and EN, with BE year in Thai | [unit] |
| AC-PUB-14 | At 390px the Publish button in the Publish sheet is visible without scrolling; X, Escape and tap-outside close the success sheet | [e2e] 390px |
| AC-PUB-15 | In a moderated test, at least 4 of 5 phone-first sellers undo a published mistake on the live store without help | [manual] |

## What we're not doing

- No time-limited "Undo publish" button (Decisions log, Phase 2 specs).
- No adding sections on the phone; version restore is the only new phone power.
- No scheduled publishing, approval workflows or per-page publishing.
- No version history for products, prices or settings (they go live at once; editor-spec 10.4 says Later).
- No change to the publish checks or what blocks: only "missing store contact" blocks (AC-PUB-2).

## Open questions

1. **Founder decision: one-step "Put this version back live"?** Evidence (PUB-2) says the two-step restore gets forgotten. A combined "Restore and publish" button on published versions, with a preview and confirm, is not time-limited, so it may fit the decision, but it changes Flow E ("restore, then publish"). The persistent bar (item 3) is the safe default if the answer is no.
2. **Founder decision: a "Go back to last published version" shortcut on the phone Publish sheet?** It is just restore of the previous version, not a timed undo, but it looks like the "Undo publish" the Decisions log ruled out.
3. Thumbnails: render on publish (storage and render cost per version) or show only for the last 10 publishes kept forever?
4. Should Publish ask once "Publish with sample products?" when samples remain (fajar asked for it), or is the named warning enough? Depends on the ONB-1 fix.
5. Real interviews: does a phone-first seller look for "history" at all, or do they expect Undo to fix the live store directly? This decides whether item 2 or item 1 matters more.

## Rough effort

**M.** The version model, restore and change summaries already exist in the spec; the work is new phone entry points, one shared live/draft state, the restore bar and version cards, with thumbnails the only new backend piece.
