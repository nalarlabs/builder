# Spike Day 3: Puck arm (2026-12-19)

**Puck version: `@puckeditor/core` 0.24.3** (latest stable on npm, released 2026-12-11; 0.24.x exists). Licence: **MIT** (package `license` field and LICENSE file). React 19.2, Vite 6, same 5 shared components, `themeToCss` tokens, Soft Glow preset. Nothing in `shared/` was changed.

## How to run
```
cd spikes/editor && npm install            # puck/ is a workspace (already in package.json)
cd puck && npm run dev                      # editor at http://127.0.0.1:3400   (copies images first)
```
Query switches: `?locale=th` start in Thai, `?advanced=0` start with "More options" off, `?preview=1` Puck's preview mode (no editor DOM in the canvas), `?render=1` Puck `<Render>` only, `?ref=1` the plain `renderPage()` reference.
Tests (dev server must run on 3400; `PUCK_URL` overrides):
```
node test/same-output.mjs     # pixel diff at 390 / 1440 -> results/day3-puck-*.png
node test/interact.mjs        # select, drag, field edit, inline edit, Thai, undo/redo
node test/touch.mjs           # Pixel 7 emulation + CDP touch drag
node test/keyboard.mjs        # keyboard reorder attempts
npx tsx test/roundtrip.ts     # Page -> Puck Data -> Page lossless check
npx tsx test/validate-edited.ts   # edited page still passes our Zod schemas
```
Ports used: 3400 (dev), 3401 (preview for the size measurement).

## What was built (`puck/src`, 3 files)
- `adapter.tsx`: (a) `toPuckField` reads each Zod field's `.meta()` and `def.type` and emits a Puck field: text, textarea, select (options from meta), number (min/max from Zod), array (nav/links), custom (image); per-locale text (`LText`) becomes a Puck `object` field that shows **only the active language**, with `contentEditable: true` for inline editing. (b) `pageToData` / `dataToPage`: section id goes to `props.id`, all other props are untouched, so the conversion is the identity on props. (c) `buildConfig(locale, advanced)`: each component's `render` calls the shared `sectionRegistry[type].render(props, {locale})`; root render supplies `.store`, the theme CSS and `lang`.
- `ImageField.tsx`: custom Puck field (preset picker + URL).
- `main.tsx`: `<Puck>` with viewports 390 / 1440, a header EN/TH switch and a "More options" toggle through the `headerActions` override, plus the `?render`, `?ref`, `?preview` test routes.
- Our schema stays the source of truth: adding a section or field only needs the Zod schema and `.meta()`. Round trip: **lossless** for `productGridPage` and `store-b` (deep equal, passes `PageSchema` and every section's Zod schema). After Puck edits (drag, field edit, inline edit, Thai edits) the page read back through `dataToPage` still parses with our schemas.

**Glue code lines (puck/src, my code only): 143 raw lines (adapter.tsx 81, ImageField.tsx 14, main.tsx 48); 138 excluding blank and comment-only lines.**
Test scripts (`puck/test`) are not counted.

## Hours (wall-clock, agent time; a human would need far longer, see note)
| Task | Time |
|---|---|
| Read docs and Puck d.ts/CHANGELOG, install, API discovery | 0:01 |
| Adapter (Zod meta to fields, Page/Data, render) and first render in the iframe | 0:02 (first render worked unchanged) |
| Same-output harness, debugging a capture artefact | 0:03 |
| Interaction tests (select, drag, fields, inline, undo, Thai), selector debugging | 0:06 |
| Touch, keyboard, phone layout, More-options toggle | 0:03 |
| Round-trip, size measurement, write-up | 0:03 |
| **Total** | **about 0:18 wall-clock** (23:04 to 23:22) |

Note: these are machine minutes with the Puck docs shipped as d.ts and source in `node_modules`. A person new to Puck should plan roughly 1 to 1.5 days for the same scope (my estimate, unverified). The useful signal is that **no part of the Day-3 scope needed a workaround in Puck itself**; the time went into tests.

## Delivery table (Day-3 checks: select, drag, inline text, inspector, undo)
| Feature | Status | Time | Notes |
|---|---|---|---|
| Select (click in canvas, overlay, outline) | **Done** | 0:01 | Click selects, blue outline + action bar (duplicate, delete); breadcrumb in the right panel; Outline panel as layers |
| Drag to reorder | **Done** (mouse) | 0:02 | dnd-kit based; works in the canvas and in Outline. Starts from non-text areas; over editable text, hover makes the text editable instead |
| Inline text | **Done** | 0:02 | `contentEditable: true` on text/textarea fields, also on our nested `{en, th}`; edit goes to the right language. Plain text only. Need to hover first (edit switches on at hover) |
| Inspector (fields from Zod `.meta()`) | **Done** | 0:03 | Generated for all 5 sections |
| Undo / redo | **Done** | 0:00 (built in) | Covers reorder, inspector edits and inline edits (see below) |
| Viewport switcher 390 / 1440 | **Done** | 0:00 | Built in; also zoom |
| Locale editing (EN/TH) | **Done** (own UI) | 0:01 | Header switch rebuilds the config; data and undo history survive the switch |
| Keyboard reorder | **Not done** | 0:01 | Not supported (see below) |
| Touch drag without long-press | **Not done** | 0:03 | Long-press 200 ms is built in (see below) |
| Simple / More options split | **Partial** | 0:01 | Hides fields via `visible`; own toggle, not grouped |
| Phone-size editing | **Partial** | 0:00 | Puck has a mobile layout; usable but cramped |

## Test results

### Same output (canvas vs live site)
Method: the Puck canvas iframe is captured at its real width (browser window made wider and taller than the page, so the iframe is not scaled or clipped; **an earlier run with a short window gave 8.8% only because the iframe scrolls internally and unpainted content was white**, not a real difference). `.store` element screenshot, lazy images forced eager, animations off, `diff.mjs` (pixelmatch threshold 0.1).

| Pair | 390 px | 1440 px |
|---|---|---|
| Puck canvas, edit mode vs `renderPage()` reference | **0.000%** | **0.000%** |
| Puck canvas, edit mode vs Day-1 Next.js storefront | **0.000%** (2920 px tall both) | **0.000%** pixels on the overlap; heights 2785 vs 2784 (the Day-1 page is 1 px shorter; the same 1 px gap exists between the reference and Day-1, so it is not Puck) |
| Puck canvas, Puck preview mode vs reference | 0.000% | 0.000% |
| Puck `<Render>` (no editor) vs reference | 0.000% | 0.000% |
| reference vs Day-1 Next.js | 0.000% | 0.000% (1 px height) |

Puck **does inject DOM** in edit mode: one `DropZone` div (`data-puck-dropzone`), a `div[data-puck-component][data-puck-dnd]` wrapper (`position:relative`) around each section, and a `<span contenteditable data-puck-overlay-portal>` inside every inline-editable text (15 on this page). None changes layout or pixels here. In **Puck's preview mode** (`ui={{previewMode:"interactive"}}`, the toggle in the Puck UI) all of it disappears (0 wrappers, 0 spans, `h1` contains plain text), so a clean screenshot is possible. Caveat for real use: the extra `div` wrappers would affect any CSS that relies on `section + section` selectors or direct-child rules; our CSS does not. Outline and hover styles are drawn by Puck in the iframe and are not in the page's pixels.
Files: `results/day3-puck-canvas-{edit,preview}-{390,1440}.png`, `day3-puck-ref-*.png`, `day3-puck-render-*.png`, `day3-puck-diff-*.png`.

### Touch drag (Android Chrome), emulated only
Playwright `devices['Pixel 7']` (412x839, hasTouch, mobile UA) plus CDP `Input.dispatchTouchEvent` (real pointer-type touch events reach the iframe; verified by event counts).
| Gesture | Result |
|---|---|
| Swipe or drag starting on a section, **no hold** (0 ms) | **No reorder**; the canvas scrolls. Same in Outline |
| Same after tap-selecting the section first | No reorder |
| **Long-press 300 ms** then drag, canvas | Reorders |
| Long-press 300 ms then drag, Outline | Reorders |
| Hold 600 ms, canvas | Reorders |

**Result: fails the "no long-press" criterion.** The cause is in Puck's own code: `use-sensors` sets touch activation to `Delay {value: 200, tolerance: 10}`; it is not exposed as an option in 0.24.3 (the `dnd` prop only has `disableAutoScroll`, `disableOutlineDrag`, `enableDragHandle`, `behavior`). Changing it means patching or forking. A drag handle (`dnd={{enableDragHandle:true}}`) was not tested. **This is emulation; a real mid-range Android test is still needed** (scroll vs drag arbitration, the on-screen keyboard, and Chrome's own 'touch-action' handling differ on hardware). Screenshots: `day3-puck-phone-editor.png`, `-phone-fields.png`, `-phone-after-touch.png`.

### Keyboard reorder
**Not possible.** Focused an Outline item and a canvas component (`tabindex=0 role=button`) and tried Space/Enter + ArrowDown, Alt/Ctrl/Shift+Arrow, plain Arrow: order never changed. The source configures `PointerSensor` only (no `KeyboardSensor`). Side effect found: with a section selected, **Delete removes it** (keyboard shortcut works, so a stray key press can delete a section; undo restores it).

### Undo / redo
All pass with the header buttons (and history survives the EN/TH switch):
- Reorder: undo restores, redo reapplies.
- Inspector field edit: undo restores the previous text, redo reapplies; canvas and data match.
- Inline text edit on the canvas: undo restores, redo reapplies.
- Thai edit: undo reverts only the last Thai edit.
Not tested: keyboard shortcut (Cmd/Ctrl+Z) focus rules; whether very fast typing is merged into one history step (each test used one burst).

### Thai input
- Field input (`insertText`) and inline canvas edit both work; Thai goes to `text.th`, English untouched. Edited page still validates with our Zod schemas. Screenshot `day3-puck-thai.png`.
- Limit of the test: Playwright `insertText` is not a real IME (Thai keyboards are not composition-heavy, but vowel/tone mark stacking is) so a manual check on a Thai keyboard and the Android on-screen keyboard is still needed. `contenteditable="plaintext-only"` is used for inline text.
- With a missing `th` value, the object field shows an empty input and the canvas falls back to English; there is no "translate" affordance (our own UI would be needed).

### Per-locale editing
Config is rebuilt per locale (`buildConfig(locale)`): only the active language is shown in the inspector and edited inline, the canvas renders that language. Puck accepts a new `config` prop without a remount, history and selection are kept. Cost: the config is rebuilt on every switch.

## Size and licence
- Licence: **MIT** (`@puckeditor/core` 0.24.3). Puck Cloud (pages, auth, AI) is an optional paid product; the editor is not tied to it.
- Production build (Vite, our adapter, zod, shared components, Puck CSS): editor page loads **1 JS file, 1,027,112 B raw = 301,587 B gzip-9 (294.5 KiB)** plus **CSS 99,600 B raw / about 14.4 KiB gzip** (the measurement tool printed 17,087 B for CSS on load = 16.7 KiB), images excluded. Lazy chunks not loaded in this session: 304 KB raw / 94.6 KiB gzip (likely rich text) and a few small ones. The editor page is not subject to the 100 KiB storefront budget, but it is about 3x the Day-1 Next storefront JS.
- Storefront side: Puck's `<Render>` is not needed in production (we render with our own `renderPage`), so nothing of Puck ships to stores.

## What we could not make simple (limits versus our own editor)
1. **Touch drag needs a 200 ms long-press, and there is no keyboard reorder.** Both are hard-coded in the DnD sensor setup (touch: `Delay 200`; sensors: `PointerSensor` only). Our principle 6 and accessibility both need changes inside Puck (fork or patch-package), and the Puck 0.24 to 0.25 canary line shows the DnD layer is still moving.
2. **Puck's chrome and structure is a Figma-like admin, not ours.** We kept the default UI. To get our design system, simple Blocks / Outline / Fields navigation, a Simple vs More options split, picture-tile layout pickers (variant select is a dropdown; tiles need a custom field per control), friendly labels such as "Colour scheme / Layout" grouped by task, and hiding unwanted features (delete shortcut, duplicate, the drawer with raw component names, "Page > title" root field), we must override via `overrides`, `fieldTransforms` and CSS on class names that carry hashes (`_Layer-clickable_onfgu_29`), which can change per release. "More options" worked only as a flat show/hide of fields, not as a grouped section.
3. **Guardrails stay in our code, and Puck cannot express them.** Puck has no knowledge of our rules (allowed section types per page, header first / footer last, max sections, colour scheme per section limited by the theme, contrast auto-fix). Everything is allowed by default: any section can be dragged anywhere, deleted by key (Delete), duplicated. We would add `permissions`, `resolveData` and validation on `onChange`. Inline text is plain text only in our schema (the richtext field exists but is a different data shape, `RichText`, not our `LText`).

Other limits seen:
- Editing on a phone works (bottom sheet with Blocks / Outline / Fields; canvas shrinks to about a third of the screen, action bar overlaps content), but the product decision is "phone = edit only", which Puck cannot enforce (no add-section lock without permissions).
- Inline editing starts on hover and needs a text cursor placed by click; on touch there is no hover, so first tap selects, second tap edits (not tested on a device).
- Nested objects in fields give each text a collapsible label "Heading > English" (two levels, more clutter than a flat field); flattening needs custom fields.
- Every component is wrapped by Puck divs in edit mode (no pixel effect here).
- `@puckeditor/core` is large (about 295 KiB gzip for the editor page).

## Decision input for the section 10 rule
"Path C build speed: if Day 2 delivers select, drag, inline text, inspector and undo, and Puck is not clearly better, keep path C." Puck delivered **select, drag (mouse), inline text, inspector and undo in about 18 wall-clock minutes with 143 lines of glue**, with 0.000% pixel difference. It **fails** the touch-without-long-press check and keyboard reorder, both fixable only by patching Puck. Compare with Day 2 (`results/day2*` for path C) when both arms are known; this file does not make the decision.
