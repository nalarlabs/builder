# Spike Day 2: path C editor arm (2026-12-19)

Code: `spikes/editor/path-c/` (Vite + React 19, dnd-kit core 6 / sortable 10, Tiptap 3.35, Zustand 5, Immer 10 patches, Zod 4 via the shared schemas). Tests: `path-c/test/*.mjs`.

## Delivery (Day-2 rule: select, drag, inline text, inspector, undo)
| Item | Status | Notes | Wall-clock* |
|---|---|---|---|
| Same-origin iframe canvas, 390 / 1440, device toggle | done | `renderPage` portalled into the iframe; iframe is full content height, scaled by CSS transform to fit the pane | ~1 min |
| Click select + hover/selected overlay with name tag | done | overlay lives in the parent; iframe listeners (same origin) report clicks/hover | ~1 min |
| Drag reorder, mouse + touch + keyboard | done | list handles and a grip on the selected section on the canvas; drop line on canvas | ~2 min |
| Inline text, Tiptap 3, en + th | done | click a text field of the selected section; one undo step per typing burst | ~1 min |
| Inspector from Zod `.meta()` | done (partial on arrays) | label/control from meta; nested LText and link arrays edited; no add/remove for array items, image is a plain path input | ~1 min |
| Undo/redo with Immer patches | done | inverse patches; Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z, Ctrl+Y; covers reorder, text, inspector | ~0.5 min |
| Debug, tests, screenshots | | iframe pointer events during drag, test scripts | ~2 min |

*Measured agent wall-clock (timestamps in the session log): 5.7 min start to end, of which the first scaffold + code was written in one pass. This is **not comparable to human hours**: an agent writes the code fast. A rough human estimate for the same scope, from the glue size, is **10 to 14 hours** (unverified guess). Use the glue-code line count and the "what was hard" list as the real signal.

## Glue code
`wc -l path-c/src`: **344 lines of TS/TSX** (App 47, Canvas 137, Inspector 51, SectionList 27, inline 25, store 51, labels 2, main 4) plus 28 lines CSS. Excludes shared, config, tests (about 160 lines).

## Same output (editor canvas vs Astro storefront)
Playwright, DPR 1, tall viewport so lazy images load, nothing selected, mouse away. Storefront clipped to the `.store` height; canvas = screenshot of the iframe element.
| Width | Differing pixels (pixelmatch 0.1) | Size |
|---|---|---|
| 390 | **0.000%** | 390x2920 both |
| 1440 | **0.000%** | 1440x2784 both |

Files: `pathc-storefront-*.png`, `pathc-canvas-*.png`, `pathc-diff-*.png`. Why identical: same `renderPage`, same CSS, and the editor chrome (overlay, outlines) is in the parent document, not in the iframe. Caveats: the iframe must be exactly 390 / 1440 CSS px wide (media queries use the iframe width, which is why the iframe is scaled, not resized); a 1 px rounding difference in the height needs `round`; the only things added inside the iframe are `data-field` attributes, a class on the selected section, and hint CSS that applies to the selected section only. Dev server, not a production build of the editor.

## Touch drag (emulated, not a real device)
`test/touch.mjs`: Playwright `devices['Pixel 7']` (hasTouch, mobile UA), `Input.dispatchTouchEvent` touchStart, 12 touchMoves over about 200 ms, touchEnd. Result: **emulated PASS**; Header moved from first to last by dragging its handle, no long-press. Also a tap selects a section and a tap on text in the selected section opens the inline editor. Success depends on `touch-action: none` on the handles and on PointerSensor with a 5 px distance. **A real mid-range Android test is still required** (scroll vs drag conflict, Samsung/Xiaomi browsers, Gboard Thai).

## Keyboard reorder
**PASS**: focus a handle, Space, ArrowUp x2, Space moves Footer up two places (dnd-kit KeyboardSensor + `sortableKeyboardCoordinates`). It needs about 100 ms between keys (async measure), fine for people, matters for test scripts. Cmd+Z reverts it.

## Other checks (`test/functional.mjs`, 15 asserts, all pass)
Select by click; inline edit en and th (Thai typed with the keyboard); typing burst = 1 undo step; undo/redo of text; inspector text and select; mouse drag in list; canvas grip drag; undo of reorder. Emulated Thai IME composition (`test/ime.mjs`, CDP `imeSetComposition` + `insertText`) into Tiptap inside the iframe: final text `สวัสดี` stored in `th`, en untouched. This is a CDP simulation, not a real Thai keyboard.

## What was hard / rough edges
1. **The shared renderer has no field hooks.** To find the DOM element of a text field I match element text to the LText value (`annotate` in Canvas.tsx). Works, but breaks with duplicate texts, nav items, alt text. A real renderer must emit `data-field="heading"` (and a path). Cheap to fix, but it is a contract to design.
2. **Iframe swallows pointer events.** Dragging over the iframe stopped parent pointermove (first failure). Fix: `pointer-events:none` on the iframe while dragging.
3. **Tiptap inside an iframe** worked, with care: `injectCSS:false` (its style tag goes to the parent document), a custom `text*` document, mounted in a clone of the original tag so typography matches, original hidden. Not tested: paste, drag-drop of text, selection handles on iOS, undo conflicts (Tiptap history is off; our undo closes the editor first).
4. **Overlay alignment**: avoided scroll problems by making the iframe full height and letting the parent pane scroll; overlay and iframe sit in one scaled stage. Cost: `100vh`/sticky/fixed elements in a store (sticky header, floating chat button) will not behave as on the live site. Needs a plan (e.g. render those in a viewport-sized frame).
5. Scaled iframe: pointer coordinates are fine, but dnd-kit modifiers assume no scale, so the canvas grip computes its drop slot itself (about 12 lines).
6. Validation guardrail: `edit()` rejects any change that fails the section's Zod schema, so a bad number cannot crash `renderPage` (which parses and throws).
7. Phone layout of the editor is only a stacked fallback (canvas, list, inspector) and defaults to the desktop canvas; the product says phone is edit-only, not designed here.

## Not done / out of scope
Add/remove sections, array item add/remove, image upload/picker, per-field links, autosave, multi-page, collaborative undo, section-level duplicate/delete, canvas drag by keyboard (list only), Playwright run against a production build, real device test.

## Three biggest risks
1. **Renderer-to-editor contract**: field annotation, sticky/fixed/vh elements, and scale-to-fit all live in glue we own. Every new section type must emit field metadata or inline editing silently disappears. Design this contract before the Phase 3 build.
2. **Touch and IME on real Android**: only emulated. Drag works by pointer events plus `touch-action:none`; scrolling the page by touching handles, Gboard Thai composition inside a contenteditable inside an iframe, and Tiptap/ProseMirror quirks on Android are unproven.
3. **Scope that Puck gives for free**: nested/slot layouts, add-section UI, copy/paste, multi-select, a11y of the layer panel. This arm covers only the 5 Day-2 items in 344 lines; the long tail is the real cost of path C.

## How to run
```
cd spikes/editor && npm install            # path-c is a workspace
cd path-c && npm run dev                    # http://127.0.0.1:3300 (copies images to public/img first)
# same-output test needs the Astro build: cd ../storefront-astro && npm run build && npx astro preview --port 3310 --host 127.0.0.1
node test/functional.mjs                    # select, edit, inspector, drag, keyboard, undo
node test/same-output.mjs                   # 390 / 1440 diff vs Astro on 3310
node test/touch.mjs                         # Pixel 7 emulated touch drag
node test/ime.mjs                           # emulated Thai IME
```
Ports: 3300 (editor), 3310 (Astro preview for the diff). Added `path-c` to the workspaces in `spikes/editor/package.json`.
