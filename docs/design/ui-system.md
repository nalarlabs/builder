# Product UI System: Editor and Dashboard Components

Status: draft for founder review (Phase 2). Extends `docs/design-system.md` (source of truth). Layout names match `docs/design/editor-spec.md`.
Scope: our own product UI (editor and dashboard). The stores our users build use store themes (`docs/design/store-themes.md`), not this file.

## 1. Bottom line

- We **extend** the base design system, we do not change it. Same warm canvas, one blue primary, hairline borders, radius 8/12, no shadows except floating things.
- The editor is **denser** than the marketing site: 14px default text, 13px for labels in panels, a 4/8/12 spacing grid, 32px controls on laptop and 44px targets on touch.
- **Thai and Indonesian come first in sizing.** Labels can be 30 to 50% longer than English. Thai needs a taller line-height (1.6), and never uses uppercase or letter-spacing. Every component must survive long labels (wrap or truncate with a tooltip, never overflow).
- **Guardrails live in the components.** Color pickers show theme swatches first. Layouts are picture tiles. Sizes are S/M/L. Contrast warnings appear inline.
- **Everything is reversible and visible.** Toasts have Undo, version history is a first-class panel, and Draft/Live is always shown.
- Icons: **Lucide** (open licence). Thai UI font: **IBM Plex Sans Thai** as fallback after Inter (needs founder confirmation).
- Checkout, payment and plan screens follow the approved business model: buyers pay the seller directly, we charge a monthly plan priced by checkouts (section 37).

## 2. Foundations added for dense editor UI

### 2.1 Editor type scale

Base roles (display, heading, body) stay as in `design-system.md`. The editor adds three small roles. Editor default is body-sm (14px).

| Token | Size / line-height / weight | Use |
|---|---|---|
| `--ui-text-panel-title` | 14 / 1.43 / 600 | Panel and section headers in the inspector |
| `--ui-text-body` | 14 / 1.43 / 400 | Default text, inputs, menu items |
| `--ui-text-label` | 13 / 1.38 / 500 | Field labels, tab labels, layer names |
| `--ui-text-helper` | 12 / 1.33 / 400 | Helper text, badges, timestamps |
| `--ui-text-heading` | 22 / 1.27 / 700 | Dashboard page titles, dialog titles (rare) |

Rules:
- Minimum text size in the editor is 12px. Nothing smaller.
- Labels are always visible. No icon-only fields (Figma had to restore labels for accessibility; see `editor-ux.md` section 5).
- No uppercase labels in any language. Section headers use weight 600, not caps.

### 2.2 Thai and Indonesian adjustments

| Topic | Rule |
|---|---|
| Font stack, Latin | `Inter, system-ui, sans-serif` |
| Font stack, Thai | `Inter, 'IBM Plex Sans Thai', 'Noto Sans Thai', system-ui, sans-serif`. The browser uses Inter for Latin and falls back to the Thai family for Thai letters. **Needs founder confirmation** (IBM Plex Sans Thai has weights 400/500/600/700 and matches Inter in tone; Noto Sans Thai is the safer fallback). |
| Line-height | Thai body text: **1.6**. Thai labels and buttons: 1.5. Latin stays as in the type table. Set with `:lang(th)`. |
| Letter-spacing | **None** in Thai (`normal`). Caption tracking (+0.12px) is turned off for Thai. |
| Uppercase | Never. Thai has no case, and Indonesian caps look like shouting. |
| Word breaks | Thai has no spaces between words. Use `word-break: normal; overflow-wrap: anywhere` in narrow panels, and `lang="th"` so the browser breaks at word boundaries. |
| Text growth | Design every control for labels **+50% longer than English**. Buttons grow in width up to the container, then wrap to 2 lines. Tabs scroll or use a "More" menu, never shrink below 12px. |
| Control height | Thai tone marks need vertical room. Min control height 32px on laptop (not 28). Buttons with 2 lines grow, they do not clip. |
| Numbers and dates | Use `Intl` formatting per locale. When the UI language is Thai, dates show the Buddhist year (พ.ศ.), following `localization.md` (founder decision 2026-12-19). |
| Icon + label | Icons never carry meaning alone. Do not use icons with text inside them (they do not translate). |

### 2.3 Spacing in panels (dense grid)

Uses the 4px base. Panels use a tighter subset of the base scale.

| Token | Value | Use |
|---|---|---|
| `--ui-space-1` | 4px | Icon to label gap, badge padding |
| `--ui-space-2` | 8px | Gap between controls in a row, list item padding |
| `--ui-space-3` | 12px | Panel padding (horizontal), gap between fields |
| `--ui-space-4` | 16px | Gap between field groups, panel padding on touch |
| `--ui-space-6` | 24px | Gap between inspector sections, dialog padding |

Control sizes:

| Token | Laptop | Touch (<1280px with coarse pointer, or phone mode) |
|---|---|---|
| `--ui-control-sm` | 28px (icon buttons in dense rows only) | not used |
| `--ui-control-md` | 32px (default for buttons, inputs, selects) | 44px |
| `--ui-control-lg` | 40px (dialog primary buttons) | 48px |
| Top bar | 56px | 56px (phone: 52px) |
| Layer row | 36px | 48px |

Note: the base system says inputs are 36px tall. In the editor we use **32px on laptop** to fit the inspector (320px wide) and 36px in the dashboard and dialogs. See section 38 (deviations).

### 2.4 Icons

- Set: **Lucide** (ISC licence, free for commercial use). One stroke width (1.5px at 16px, 1.75px at 20px). Never mix sets.
- Sizes: 16px in dense rows, 20px in the top bar, action bar and bottom toolbar. 24px in empty states and the add-section menu.
- Color: icons follow the text color of their context. Primary blue only for selected or active state.
- Required icons (names for engineers): `arrow-left`, `monitor`, `smartphone`, `undo-2`, `redo-2`, `eye`, `eye-off`, `grip-vertical`, `chevron-up`, `chevron-down`, `copy`, `trash-2`, `more-horizontal`, `plus`, `search`, `image`, `type`, `link`, `bold`, `italic`, `align-left`, `align-center`, `align-right`, `history`, `check`, `alert-triangle`, `info`, `x`, `lock`.
- Every icon-only button has a tooltip and an `aria-label` in the owner's language.

### 2.5 Layers (z-index)

| Token | Value | What |
|---|---|---|
| `--ui-z-canvas` | 0 | Store render inside the device frame |
| `--ui-z-overlay` | 10 | Hover outline, selection outline, name tag, drop indicator |
| `--ui-z-actionbar` | 20 | Floating action bar, "+" insert button |
| `--ui-z-panel` | 30 | Left panel, inspector, top bar |
| `--ui-z-drawer` | 40 | Version history drawer, inspector overlay (small laptops) |
| `--ui-z-sheet` | 50 | Bottom sheet (phone) |
| `--ui-z-popover` | 60 | Menus, popovers, color picker, tooltips |
| `--ui-z-modal` | 70 | Dialogs, add-section menu, publish dialog (with scrim) |
| `--ui-z-toast` | 80 | Toasts |

### 2.6 Focus ring

- 2px solid `--color-primary` ring with 2px offset, on **every** interactive element, using `:focus-visible` only.
- On dark or blue backgrounds (primary button): ring is white inner 2px plus blue outer 2px.
- Inside the canvas: the focused element gets the selection outline style (section 2.8) plus the ring.
- Never remove the outline without a replacement.

### 2.7 Motion

| Token | Value | Use |
|---|---|---|
| `--ui-motion-fast` | 120ms ease-out | Hover color, tooltip fade |
| `--ui-motion-base` | 200ms ease | Hover, focus, panel slide, popover, disclosure ("More options") |
| `--ui-motion-sheet` | 240ms ease-out | Bottom sheet snap |
| `--ui-motion-celebrate` | 400ms spring | First publish only |

- Reorder: sections slide to their new position in 200ms.
- **Reduced motion:** when `prefers-reduced-motion: reduce`, all transitions become instant (0ms) or a simple fade (100ms). No spring, no slide.

### 2.8 State tokens and editor-only semantic colors

State colors for controls (all use tokens from the base system):

| State | Background | Border | Text |
|---|---|---|---|
| Default | `--color-surface` | `--color-border` | text 95% |
| Hover | `rgba(0,0,0,0.04)` over surface | `rgba(0,0,0,0.16)` | text 95% |
| Active (pressed) | `rgba(0,0,0,0.08)` | `rgba(0,0,0,0.16)` | text 95% |
| Selected | `--color-primary-tint` | `--color-primary` | `--color-primary` |
| Focus | as default | `--color-primary` + 2px ring | as default |
| Disabled | `rgba(0,0,0,0.04)` | `--color-border` | black at 40% (exempt from contrast rule) |
| Error | surface | `--color-danger` | text 95% (message in danger) |

Editor-only semantic tokens:

| Token | Value | Use |
|---|---|---|
| `--ui-selection` | `#0075de`, 2px solid outline | Selected section or block on the canvas |
| `--ui-selection-fill` | `rgba(0,117,222,0.06)` | Tint inside a selected text block only |
| `--ui-hover` | `rgba(0,117,222,0.5)`, 1px solid outline | Hover on canvas |
| `--ui-nametag-bg` | `#0075de` (selected) / `#ffffff` with border (hover) | Name tag at top-left of the outline |
| `--ui-drop` | `#0075de`, 3px line with 8px round end dots | Drop indicator while dragging |
| `--ui-success` | `#1a7f4b` (text), `#e8f5ee` (bg) | Saved, published, passed checks |
| `--ui-warning` | `#8a5a00` (text), `#fff4d6` (bg), border `#e89d01` | Low contrast, missing alt text, unsaved |
| `--ui-danger` | `#e32d14` (text and border), `#fdecea` (bg) | Errors, delete |
| `--ui-info` | `#0075de` text, `--color-primary-tint` bg | Tips |
| `--ui-draft` | text `#615d59`, bg `#efedeb`, dot `#e89d01` | "Draft" indicator |
| `--ui-live` | text `#1a7f4b`, bg `#e8f5ee`, dot `#1a7f4b` | "Live" indicator |
| `--ui-scrim` | `rgba(2,9,58,0.4)` | Behind modals |

Notes:
- The success green is a new color. The base system has no green. It is used **only** for status (Saved, Live), never for buttons. Added to section 12.
- Warning amber text `#8a5a00` on `#fff4d6` is about 6:1. Do not use Marigold `#ffb110` for text.
- Hover and selection outlines must be visible on any store color. The selection outline gets a 1px white inner line so it shows on dark sections too.
- Muted text: on canvas `#f6f5f4`, `#757575` is only about 4.2:1 (below AA for small text). **On canvas use `--color-text-warm` `#615d59`**; use `#757575` only on white surfaces (4.6:1).

### 2.9 Token summary

| Group | Tokens |
|---|---|
| Type | `--ui-text-panel-title`, `--ui-text-body`, `--ui-text-label`, `--ui-text-helper`, `--ui-text-heading` |
| Space | `--ui-space-1`, `-2`, `-3`, `-4`, `-6` |
| Size | `--ui-control-sm`, `-md`, `-lg`, `--ui-topbar-h`, `--ui-panel-left-w` (280px), `--ui-panel-right-w` (320px) |
| Layer | `--ui-z-canvas` ... `--ui-z-toast` |
| Motion | `--ui-motion-fast`, `-base`, `-sheet`, `-celebrate` |
| Semantic | `--ui-selection`, `--ui-hover`, `--ui-drop`, `--ui-success`, `--ui-warning`, `--ui-danger`, `--ui-info`, `--ui-draft`, `--ui-live`, `--ui-scrim` |

## 3. App shell and panels

**Purpose.** Hold the editor in one calm frame: top bar, left panel, canvas, right inspector.

**Anatomy (desktop).**

| Area | Size | Contents |
|---|---|---|
| Top bar | 56px, white, hairline bottom border (no shadow; the base system's sticky-bar shadow is for the marketing site only) | Left: back to dashboard (arrow + "Dashboard"), store name. Centre: page picker, device toggle. Right: Undo, Redo, save status, Version history, Preview, **Publish** (primary) |
| Left panel | 280px, white, hairline right border | Tabs: **Pages**, **Sections**, **Style** |
| Canvas | Fills the rest, warm canvas `#f6f5f4` around the device frame | Live store render |
| Right inspector | 320px, white, hairline left border | Selection header, Simple controls, "More options" |

**Behaviour.**
- The panels are **fixed, not floating, and not resizable at MVP** (Figma reversed floating panels; resizing adds layout bugs and Thai labels need a known width). Revisit after tests.
- Collapse: the left panel collapses to a 48px icon rail (button at its top, shortcut `[`). The inspector collapses with `]`. State is remembered.
- The inspector shows a calm empty message when nothing is selected: "Click anything on your store to edit it."
- Only **one primary button** is visible at a time: Publish.
- "Preview" hides all chrome and shows the store full screen with a floating "Back to editing" pill.

**Keyboard / a11y.** Landmarks: `banner` (top bar), `navigation` (left panel), `main` (canvas region), `complementary` (inspector). `F6` cycles between regions. Skip link: "Skip to canvas".

**Do / Don't.**
- Do keep the top bar the same on every page of the editor.
- Don't add more than 3 items on the right of the top bar before Publish; move extras into a "More" menu.

**Copy notes.** "Dashboard" not "Exit". "Publish" not "Deploy" or "Go live". Thai and Indonesian: AI draft.

## 4. Section and panel header

**Purpose.** Tell the owner what they are editing and where they are.

**Anatomy.** Left: 20px icon in a 32px tinted square. Centre: name (14/600) and a one-line helper (12px, warm text). Right: optional "Reset" text link and a "More" icon button. Below it, a **breadcrumb chip** (section 20) when the selection is a block.

**Sizes.** 56px tall in the inspector, 48px in the left panel tab content.

**States.** Default only. If a setting is overridden for one device, the header shows the device badge (section 29).

**Behaviour.** Sticky at the top of the scrolling inspector. Name is editable only for pages and sections the owner named (double-click, or "Rename" in More).

**Copy.** Section names are plain: "Banner", "Products", "Reviews", "Contact on LINE" / "Contact on WhatsApp" (country pack). Never "Hero", "Block", "Component".

## 5. Buttons

| Variant | Look | Use |
|---|---|---|
| Primary | `#0075de` fill, white 14/500 text, radius 8 | One per screen: Publish, Save in a dialog |
| Ghost | `#e6f3fe` fill, `#0075de` text | Secondary: Preview, Add section, Upload |
| Text | Transparent, text 95% | Tertiary: Cancel, Reset |
| Icon button | 32px square (44px touch), transparent, radius 8 | Toolbar and row actions |
| Destructive | Primary-shaped but `--color-danger` fill, white text. **Only inside a confirm dialog.** Elsewhere, destructive actions are text buttons with danger text | Delete section, Delete page |

Sizes: md 32px (padding 6×15 as in base), lg 40px (dialogs). Touch: 44px and 48px.

States: hover darkens fill by 8% (primary `#0069c7`, ghost `#d4eafc`); pressed 14% (`#005eb2`); disabled uses the disabled tokens and keeps its label; loading shows a 16px spinner and keeps width ("Publishing…").

Behaviour: buttons never change width when loading. Long Thai or Indonesian labels wrap to 2 lines (min-height, not fixed height).

Keyboard: Enter and Space activate. Icon buttons need `aria-label`.

Do: one verb, plain ("Add section", "Restore this version"). Don't: use two filled buttons side by side; don't use a second chromatic fill (the destructive red is the single exception and only in confirm dialogs).

## 6. Inputs

Shared anatomy: label above (13/500), field (radius 8, hairline border, 32px / 36px in dialogs), helper or error line below (12px).

| Input | Notes |
|---|---|
| **Text** | Placeholder is an example, never the label. Max length counter only when a limit matters (SEO title). |
| **Textarea** | Min 3 rows, grows to 8 then scrolls. Thai line-height 1.6. |
| **Number with stepper** | Only behind "More options". Input plus − / + buttons (32px). Unit shown inside the field ("px" is avoided; say "Small steps" where possible). Arrow keys step. Out-of-range values snap back with a message, no silent clamp. |
| **URL / link picker** | One field with a menu: "A page of my store" (list of pages), "A product", "LINE chat" / "WhatsApp chat" (country pack), "A web address", "Phone number", "Email". Pasting a URL auto-detects the type. Validates on blur: "This link needs https://" with a one-tap fix. |
| **Search** | `search` icon left, clear (x) right. Searches as you type after 150ms. Matches **local synonyms** (for example FAQ, accordion, "tanya jawab"). No-result state in section 30. |

States: use the table in 2.8. Error: red border, `alert-triangle` icon, message below ("Please enter a price" not "Invalid input"). Errors appear on blur, not while typing.

A11y: `<label for>`, `aria-describedby` for helper and error, `aria-invalid` on error. Required fields are marked with text ("Required"), not only an asterisk.

## 7. Select and dropdown

- Anatomy: same as input, with a `chevron-down`. Menu is a popover (radius 8, floating shadow), max height 320px, scrolls.
- Use a select for **5+ options**. For 2 to 4 options use a segmented control (section 8). For visual options use picture tiles (section 12, "Picture choice tiles").
- Selected item shows `check`. Type-ahead jumps to items.
- Keyboard: Enter/Space/Down opens; arrows move; Esc closes and returns focus; Home/End.
- Never truncate the selected value without a tooltip.

## 8. Segmented control (S / M / L presets)

**Purpose.** The main way to choose size, spacing, and alignment. Replaces sliders and numbers.

**Anatomy.** 2 to 4 equal segments in a pill-less rounded rectangle (radius 8), 32px tall (44px touch), track `rgba(0,0,0,0.05)`, selected segment white with hairline border (flat, no shadow) and 600 weight. Optional icon above the label for alignment.

**Behaviour.** Single choice, applies immediately. Labels: "Small / Medium / Large" (full words; "S/M/L" is shorthand in this doc only). If labels are too long, show 2 lines or switch to a vertical list.

**Keyboard.** Single tab stop; arrows move the choice (radio group semantics).

**Do.** Use for spacing (Compact / Normal / Roomy), image shape, columns (2/3/4). **Don't** use for more than 4 options.

## 9. Toggle switch

- 36×20px track (44×24 touch), white thumb. On = `--color-primary`, off = `#8f8f8f` (3:1 against white, non-text contrast).
- The label sits on the left, the switch on the right, in a full-width row (whole row is clickable).
- Applies immediately; no "Save". Label states the on-state: "Show prices", "Show reviews".
- Keyboard: Space toggles; `role="switch"`, `aria-checked`.
- Don't use a toggle for actions (use a button) or for choices with unclear off-meaning.

## 10. Checkbox and radio

- 18px box (radius 4), 20px circle for radio (24px touch targets with padding to 44px hit area).
- Checked: primary fill with white `check`. Indeterminate for "select all".
- Use checkboxes for multi-select lists (choose products to show). Use radio only when options need descriptions; otherwise segmented control.
- Label to the right, clickable. Keyboard: Space toggles, arrows in a radio group.

## 11. Slider (use sparingly)

- Allowed only for continuous visual values behind "More options" (image focus, overlay darkness). Never for size or spacing (use presets).
- Track 4px, thumb 20px (touch 28px with 44px hit area). Always paired with a number field or "Reset".
- Keyboard: arrows ±1 step, Page Up/Down ±10, Home/End. `aria-valuetext` in words ("Darker").

## 12. Picture choice tiles (layout variants)

**Purpose.** Pick a layout by looking at it. Replaces any raw layout control (columns, direction, order). See `editor-ux.md` R4.

**Anatomy.** A grid of tiles. Each tile: a simple grey wireframe thumbnail (flat shapes, no text), a short name below ("Image left", "Image on top", "Two buttons side by side"). Radius 8, hairline border.

**Sizes.** Inspector 320px: 2 columns of ~140×96px tiles. Add-section menu: 3 to 4 columns of ~200×140px thumbnails. Touch: min 120px wide.

**States.** Default; hover (border darkens); selected (2px primary border, tint fill, `check` badge top-right); focus ring; disabled/unavailable (50% opacity, tooltip explains why).

**Behaviour.** Choosing applies immediately on the canvas. Content is kept when switching layouts. A "Shuffle layout" ghost button picks the next one (one-tap, undoable).

**Keyboard.** Radio group: arrows move, Space selects. Each tile has `aria-label` with the name and `aria-checked`.

**Do.** Thumbnails show the **structure**, not the real content. Max 6 tiles before "Show more". **Don't** show tiles that need a technical word to understand.

**Copy.** Tile names describe what the customer sees. Translations: AI draft.

## 13. Color picker

**Purpose.** Let owners recolor without making ugly or unreadable combinations (R6).

**Anatomy (popover, 280px).**
1. Title: the thing being colored ("Button color").
2. **Theme swatches** first: 2 rows of 28px circles (radius 9999 is allowed here, it is a swatch), labeled by role on hover ("Brand", "Background", "Text"). Selected swatch has a ring and `check`.
3. A text line: "Colors from your store style".
4. "**Custom**" text button (collapsed by default).
5. Custom area: color area + hue strip, **hex field** (e.g. `#0075de`), and a "Use as a new brand color" note. Custom colors are saved in "Recent" (max 6).
6. **Contrast check** inline (see section 28): shows result for the text/background pair.

**States.** Swatch hover (scale ring), selected, focus. Invalid hex shows an error ("Use 6 letters or numbers, like #0075de").

**Behaviour.**
- The first-level picker never shows a free color wheel.
- If a chosen color fails contrast (below 4.5:1 for body text, 3:1 for large text and buttons), the picker shows a **warning with a one-tap fix** ("Use a darker shade") and does not block in "Custom" unless the result is unreadable (below 3:1), which is blocked with an explanation.
- Changing a theme-wide color is only in the **Style** tab; section-level pickers choose from the **color schemes** (a named set such as "Light", "Warm", "Dark").

**Keyboard.** Swatches are a radio group (arrows). Custom area: arrow keys move the color point, Tab to hex. Esc closes.

**Copy.** "Colors from your store", "Custom color", "This text may be hard to read on this background. Use a darker shade?" (AI draft).

**Don't** show RGB/HSL sliders, opacity, or gradients at MVP.

## 14. Font pair picker

**Purpose.** Choose a heading and body font **as a pair**, never single fonts (R6).

**Anatomy.** A vertical list of 6 to 8 cards (radius 12, 72px tall). Each shows a sample line in both fonts ("Fresh from our shop" plus a smaller body line), pair name ("Modern", "Warm", "Classic"), and a language badge when a pair supports Thai or Indonesian. Selected card has a primary border.

**Behaviour.**
- Only pairs that support the store's languages are shown. For a Thai store, every pair must include a Thai-capable family (shown as "Thai ✓" badge; the actual text is "Supports Thai").
- Sample text is shown in the store's language.
- "More options" shows a body-size preset (Small / Medium / Large). No font upload at MVP.

**Keyboard.** Radio group.

**Performance note.** Only the chosen pair is loaded in the canvas; thumbnails use pre-rendered images.

**Don't** show raw font names as the main label (owners do not know them). Show them small under the pair name.

## 15. Image picker and uploader

**Purpose.** Choose or upload a photo and make sure it is cropped well.

**Anatomy.**
- Inspector field: a 100% wide 16:9 preview with "Change" (ghost) and "Remove" (text).
- Empty: a **drop zone** (dashed 1px border, radius 12, 120px tall): image icon, "Drag a photo here or choose a file". On phone: "Take a photo" and "Choose from gallery".
- Picker dialog tabs: "Your photos" (grid), "Upload", and later "From marketplace" (import; depends on integrations spec).
- **Focus point:** after choosing, a small preview with a draggable dot: "Drag the dot to the part of the photo that must always show". Preview shows desktop and phone crops side by side.
- **Alt text field:** one line, label "Photo description (for people who cannot see the photo)", with an "Add later" option. Missing alt text shows an info badge, never a blocker.

**States.** Dragging over (blue dashed border, tint); uploading (progress bar, cancel); error (file too large or wrong type, with plain message and a tip); success (thumbnail).

**Limits (confirm with engineering).** Accept JPG, PNG, WebP; warn above 10 MB; resize and compress on upload. Show "We make it light for phones" so owners do not worry.

**Keyboard.** The drop zone is a button; Enter opens the file chooser. Focus point is adjustable by arrow keys (5% steps).

**Do.** Show a low-quality warning: "This photo is small and may look blurry." **Don't** show crop handles or aspect-ratio numbers.

## 16. Rich text: inline toolbar

**Purpose.** Basic text formatting while editing text in place on the canvas (Tiptap).

**Anatomy.** A floating popover (radius 8, floating shadow, 36px tall) above the selected text: **Bold**, **Italic**, **Link**, then alignment (left, centre, right). Divider between groups. Max 6 buttons. Style presets ("Heading / Paragraph") are a small select at the start of the toolbar only when the block allows it.

**Behaviour.**
- Appears on text selection (mouse) or on tap of "Edit text" (phone: toolbar sits above the keyboard, not over the text).
- Link button opens the link picker (section 6) in a popover.
- No font size, color, or font family in the toolbar. Those come from the style. This prevents clashing styles.
- Esc leaves text editing and returns to selection of the block.
- Keyboard: `Cmd/Ctrl+B`, `+I`, `+K`. Tooltips show them.

**A11y.** `role="toolbar"`, arrow keys move between buttons, `aria-pressed` on toggles.

**Do.** Keep it to 6 items. **Don't** add underline (looks like a link) or highlight.

## 17. Layer row (outline item)

**Purpose.** Show page structure in the **Sections** tab: sections, then blocks (2 levels only).

**Anatomy (36px row; 48px touch).**
`[grip] [type icon 16] [name, 13/500, truncates with tooltip] [device badge] [eye]`
- Level 1 (section): 8px left padding. Level 2 (block): 28px left padding, with a 1px hairline guide line. Sections have a `chevron` to expand blocks (collapsed by default).
- Name defaults to the plain section name; owner can rename.

| State | Look |
|---|---|
| Default | Transparent |
| Hover | `rgba(0,0,0,0.04)`; grip and eye become visible (always visible on touch) |
| Selected | `--color-primary-tint` background, primary text, 3px primary bar on the left edge |
| Hidden | Name at 50% opacity, `eye-off` shown; badge "Hidden" if hidden everywhere |
| Dragging | Row lifts with floating shadow, 90% opacity; a drop line (`--ui-drop`) shows target |
| Focus | Focus ring |
| Locked (global section such as header/footer) | `lock` icon, grip disabled; tooltip "Same on every page" |

**Behaviour.** Drag handle reorders (dnd-kit). Blocks can move only inside their section at MVP. Click selects and scrolls the canvas to it; hover on a row outlines the section on the canvas (and the reverse). The eye toggles visibility on **all devices**; a long-press or the inspector toggles per device. Up/down buttons appear in the row's "More" menu for people who cannot drag.

**Keyboard.** Up/Down moves focus; Enter selects; **Alt+Up / Alt+Down moves the item**; Left/Right collapses or expands; `H` toggles hidden; Delete removes (with Undo toast).

**A11y.** `role="tree"` with `treeitem`, `aria-level`, `aria-expanded`; live region announces "Moved Products to position 3 of 7."

**Do.** Use plain names. **Don't** show more than 2 levels, or any CSS or "div" names.

## 18. Canvas overlays

These are drawn **above** the store render, outside it, so they never change the store's layout (true WYSIWYG).

| Overlay | Spec |
|---|---|
| **Hover outline + name tag** | 1px `--ui-hover` outline around the section under the cursor; a small white tag (12/500, radius 4, hairline border) at top-left, outside the outline when space allows ("Products"). Shown after 80ms to avoid flicker. |
| **Selection outline** | 2px `--ui-selection` outline with 1px white inner line; filled blue name tag at top-left. Resize handles: **none** (no free resize). |
| **Floating action bar** | 36px tall white pill-rectangle (radius 8, hairline, floating shadow) anchored above the selection (below it if there is no room; clamps inside the canvas). Items: Move up, Move down, Duplicate, Hide, Delete, **More** (…). More holds: Rename, Copy style, Show on phone only / desktop only, "Ask AI" (when available), Reset. Icon buttons 32px, with tooltips. |
| **"+" insert button** | Appears centred on the **boundary between sections** when the pointer is within 24px of it (always visible on touch and keyboard focus). 28px circle (36px on touch), primary fill is not used: white fill, primary `plus` icon, primary hairline border, hover tint. A thin 1px primary line spans the width. Opens the add-section menu at that position. |
| **Drop indicator** | 3px `--ui-drop` line with round ends between sections where the item will land; target section gets a faint tint. Auto-scrolls the canvas near the edges. |
| **Hidden section** | Shown as a collapsed 40px striped placeholder bar (hairline diagonal pattern) with "Hidden · Products" and an eye button to show it. On the canvas only (never on the live store). |
| **Locked section** | Selection allowed; action bar shows only "Edit" items; badge "Same on every page"; moving and deleting are disabled with tooltip. |
| **Device badge on canvas** | Section hidden only on phone shows a small phone-crossed badge in phone view as a striped bar. |

Behaviour:
- Overlays are pointer-events-none except the action bar and "+" button.
- Action bar hides while dragging and while typing.
- On phone mode, there is no hover; selection uses the bottom sheet instead of the floating bar (section 26).

A11y: canvas selection is also reachable from the Sections tab and with `Tab` in the store (section 34). Action bar buttons follow DOM order after the selected element.

## 19. Add-section menu

**Purpose.** Let owners add something by looking at pictures, in their own words (R3).

**Anatomy.** A modal (desktop: 880×600, centred; phone: full-height sheet).
- Header: "Add a section", close button.
- Search field (autofocus) with local-language synonyms.
- Left rail: categories ("Banner", "Products", "Reviews", "Contact", "About us", "FAQ", "Pictures", "Text"). Phone: horizontal chips.
- Grid: thumbnails (radius 12, hairline border, name below, 3 columns). Each thumbnail is a **rendered preview with the store's real colors and sample content** where possible.
- Footer tab (secondary): "Describe it" (AI) when available.

**States.** Hover (border darkens, "Add" ghost button appears); selected on keyboard; loading (skeleton tiles); no result (section 30).

**Behaviour.** Click adds at the "+" position, closes the menu, scrolls to and selects the new section, and shows a toast "Section added. Undo". The last used category is remembered.

**Keyboard.** `/` or typing focuses search; arrows move across the grid; Enter adds; Esc closes. Focus trapped inside.

**Copy.** Category names must match words owners use. AI draft.

## 20. Breadcrumb chip

- A small pill-less chip (radius 8, 24px tall, ghost style) in the inspector header: `‹ Products` (chevron + parent name). Click selects the parent.
- When a section is selected (top level), the chip is hidden.
- Keyboard: focusable; `Esc` on the canvas also selects the parent.
- Do: one level up only. Don't show a full path of 4 names.

## 21. Tabs

- Used in the left panel (Pages / Sections / Style) and in dialogs.
- Anatomy: 40px tall, label (13/500), 2px primary underline on the selected tab, hairline bottom border. Left panel tabs share the 280px width equally; if a label does not fit (Thai, Indonesian), switch to icon + label stacked (icon 20px above label, 2 lines allowed).
- Keyboard: `role="tablist"`; arrows move and activate; Home/End.
- Don't use more than 4 tabs. Don't use tabs for steps (use a stepper in onboarding).

## 22. Tooltip

- Dark ink `#02093a` background, white 12/400 text, radius 4, padding 4×8, max width 240px. This is a floating element so it may have the floating shadow.
- Shows after 500ms hover or on keyboard focus; hides on Esc, blur, or move. Never contains interactive content or the only copy of important information.
- Includes the shortcut in a lighter weight: "Duplicate  Ctrl+D" (Mac shows the Command symbol).
- Not shown on touch. Touch uses a long-press label for icon-only buttons in the bottom toolbar.
- `role="tooltip"` linked with `aria-describedby`.

## 23. Popover and menu

- Surface: white, radius 8, hairline border, floating shadow, padding 4. Item: 32px (44px touch), 14px text, icon 16px left, shortcut right in helper style.
- Dividers are hairlines. Destructive items at the bottom in danger text.
- Opens in 200ms fade+4px slide. Closes on outside click, Esc, or selection.
- Keyboard: `role="menu"`/`menuitem`; arrows, Home/End, type-ahead; focus returns to the trigger.
- Don't nest menus more than one level. Don't put forms in menus (use a popover with a Done button).

## 24. Modal / dialog

**Anatomy.** Centred card (radius 12, white, hairline, floating shadow), width 440 (small), 560 (medium), 880 (add-section menu). Padding 24. Title (22/700 or 18/600 in small dialogs), one or two lines of body, button row right-aligned: Cancel (text) then primary. Close `x` top-right. Scrim `--ui-scrim`.

**Behaviour.** Focus is trapped; first focus goes to the safest control (Cancel in destructive dialogs); Esc closes; outside click closes unless there is unsaved input. Phone: becomes a bottom-anchored sheet.

**Confirm delete (pattern).**
- Title names the thing: "Delete this section?"
- Body says what happens and what stays: "The section and its text will be removed from this page. You can undo this for a while."
- Buttons: "Cancel" (default focus) and "Delete section" (destructive).
- **Prefer no dialog for undoable actions.** Deleting a section, block, or photo happens at once with an Undo toast. Use a dialog only for things that cannot be fully undone (deleting a page with many sections, deleting a product, leaving with unsaved changes). Pages and products: dialog.

**A11y.** `role="dialog"`, `aria-modal`, `aria-labelledby`; for destructive confirmations `role="alertdialog"`.

## 25. Version history panel (drawer)

**Purpose.** A visible safety net (R9). Opens from the top bar "History" icon.

**Anatomy.** Right-side drawer (360px; overlays the inspector), title "Version history", close button. Top row: **"Restore last published"** ghost button. Then a list grouped by day ("Today", "Yesterday", "Earlier").

**Version row (56px).** Left: dot (`--ui-live` green for published, grey for autosaved restore points). Centre: **plain description** (13/500) such as "Before you changed the banner" or "Published", and the time below ("Yesterday, 21:14") in helper style. Right: "Restore" text button on hover/focus (always visible on touch); a "Live" badge on the currently published version, "Now" on the current draft.

**Behaviour.**
- Selecting a row **previews** that version on the canvas with a top banner: "Viewing Yesterday, 21:14 · [Restore this version] [Back to now]". Nothing changes until Restore.
- Restore creates a **new** restore point first ("Before restoring"), so restore itself can be undone.
- Descriptions are generated from actions (changed text, added section, changed colors, published) and are short, never technical.

**Keyboard.** List with arrows; Enter previews; `R` restores (with confirm toast Undo).

**Copy.** "Restore this version", "This is what is live now". AI draft.

## 26. Bottom sheet (phone)

**Purpose.** Phone version of the inspector, keeping the store visible (Shopify's pattern, R13).

**Anatomy.** White, top radius 12, 36×4px **drag handle** centred (44px tall touch target), header (section name, breadcrumb chip, close), scrolling body. Floating shadow upward.

**Snap points.**

| Snap | Height | Use |
|---|---|---|
| Peek | 88px | Header + 1 line; store almost fully visible; the selected section is auto-scrolled above the sheet |
| Half | 50% of the screen | Default when something is selected; Simple controls |
| Full | 90% | "More options", long forms; store is dimmed behind |

**Behaviour.** Drag handle or swipe moves between snaps (240ms). Tapping the store outside the sheet selects another thing (sheet stays at its snap). Down-swipe from Peek closes (deselects). When the keyboard opens, the sheet goes to Half and the focused field scrolls into view. The sheet does not block page scrolling when at Peek.

**Keyboard / a11y.** Handle is a button: "Resize panel" with `aria-expanded`; Tab order: header, then controls. Escape/back closes. Respect safe-area insets (bottom).

**Don't** put two sheets on top of each other; replace the content instead.

## 27. Toasts

**Purpose.** Confirm an action and offer Undo.

**Anatomy.** Dark ink `#02093a` pill-rectangle (radius 8), white text 14px, optional **"Undo"** text button (underlined, bold, white), close `x`. Position: bottom-centre of the canvas (above the bottom toolbar on phone). Floating shadow. Width: up to 420px.

| Type | Timing | Example |
|---|---|---|
| Action with Undo | **6 seconds**, pauses while hovered or focused | "Section deleted · Undo" |
| Success | 4 seconds | "Saved" is not a toast (shown in the top bar); "Link copied" is |
| Error | Stays until closed, with action | "We could not save. Trying again…  [Try now]" |

**Rules.** Max **2 stacked** (newest on the bottom; older one shrinks). Never use a toast for something the owner must read to continue (use a dialog or inline message). Undo via toast and via `Ctrl/Cmd+Z` do the same thing.

**A11y.** `role="status"` and `aria-live="polite"` (errors `role="alert"`). Undo button is reachable with `Tab`; shortcut `Ctrl/Cmd+Z` works while a toast is up. Respect reduced motion.

## 28. Inline validation and contrast warnings

**Pattern.** A one- or two-line message with an icon right under the field. Never a popup.

| Level | Style | Example (English; AI draft) |
|---|---|---|
| Error | Red text + `alert-triangle`, red border on the field | "Please enter a name for your store." |
| Warning | Warning text on warning bg, `alert-triangle` | "This text may be hard to read on this background. [Use a darker shade]" |
| Info | Info text, `info` icon | "Add a photo description so more people can read your store." |
| Success | Green text, `check` | "Link works." |

**Contrast warnings.**
- Shown in the color picker and in the inspector next to the affected control, **and** as a list item in the Publish dialog ("2 things to check").
- Rules: body text below 4.5:1 and large text/buttons below 3:1 give a warning with a one-tap fix. Below 3:1 for body text is **blocked** in Custom (the swatch is not accepted, with reason).
- The warning names what and where ("Button text on Banner"), and clicking it selects that element.

**A11y.** Messages are linked with `aria-describedby`; warnings are not color-only (icon + text).

## 29. Badges

Badges are small (20px tall, 12/500, radius 9999 pill, padding 2×8). Never rely on color alone: always a word, and a dot or icon.

| Badge | Look | Where | Meaning |
|---|---|---|---|
| **Draft** | `--ui-draft` | Top bar, pages list | Has changes not yet published |
| **Live** | `--ui-live` | Top bar, version history, pages list | What customers see now |
| **Hidden on phone** (also "Hidden on desktop") | Grey bg, `smartphone`/`monitor` icon with slash | Layer row, inspector header | Section is hidden on that device |
| **Different on phone** | Primary tint, `smartphone` icon | Inspector next to an overridden setting | This setting differs on this device; "Same on both" resets it |
| **Needs translation** | Warning style | Pages and sections in a store with 2+ languages | Text missing in a language |
| **New** | Accent Marigold bg, black text | Menus, rarely | New feature, removed after 30 days |

Accents (Marigold, Coral) are allowed on badges and tags only, per the base system; never on buttons.

## 30. Empty states

**Anatomy.** Centre-aligned in the empty area: an **icon** (decided for MVP: no custom illustrations, which keeps the editor calm, fast and free of art to localise; use a Lucide icon, 48px, on a tinted circle, in an accent color from the base palette. The 160×120px illustration slot is kept in the component so our own illustrations can be added later without a layout change), a short title (18/600), one sentence, and one button.

| Where | Title | Line | Button |
|---|---|---|---|
| No products | "No products yet" | "Add your first product, or bring them from your marketplace store." | **Add a product** / "Import from marketplace" |
| No sections (new blank page) | "This page is empty" | "Start with a section. You can change everything later." | **Add a section** |
| No pages | "You have no pages yet" | "Start from a ready-made page." | **Add a page** |
| Search, no result | "Nothing found for 'xyz'" | "Try a simpler word, or look through the categories." | "Clear search" |
| Version history, none yet | "No earlier versions yet" | "Your changes are saved here as you work." | none |
| Inspector, nothing selected | "Click anything on your store to edit it" | none | none |

Thai and Indonesian: AI draft. Illustrations must not copy any brand's character style.

## 31. Loading and skeletons

- Use **skeletons** for lists and grids (hairline grey blocks `rgba(0,0,0,0.06)`, radius 8, a 1.2s soft pulse; static under reduced motion).
- Use a **spinner** (16px, 1px stroke) only inside buttons and for under-1-second waits.
- The canvas shows the store skeleton (header + 2 grey blocks) until the first render, then fades in over 200ms. Target: editor interactive in under 3 seconds on a mid-range laptop.
- Images in the canvas show a grey placeholder with the right aspect ratio so the layout does not jump.
- Waits longer than 5 seconds show a message: "Still working… this can take a moment."

## 32. Save status indicator and device toggle

**Save status (top bar, right, before History).** Text 13px with a 8px dot.

| State | Text | Dot |
|---|---|---|
| Saving | "Saving…" | grey, pulse |
| Saved (default) | "Saved · draft" | amber (`--ui-draft`) |
| Published, no changes | "Live · no changes" | green |
| Offline | "No connection. Your changes are kept on this device." | amber |
| Error | "Could not save. [Try again]" | red |

Autosave runs on every change (debounced 800ms). The status announces changes with `aria-live="polite"` (not for every keystroke: only state changes).

**Device toggle.** A 2-segment control with `monitor` + "Desktop" and `smartphone` + "Phone" (text hides below 1280px, icon stays with tooltip). Switching resizes the device frame (320, 390, or 1280 wide) and does **not** change content. A "Tablet" size is not in MVP. Keyboard: arrows move between the two options. `aria-label` "Preview size".

## 33. Responsive behaviour of the editor shell

| Width | Layout | Notes |
|---|---|---|
| **≥ 1440px** | Left 280, right 320, canvas fills (~840px+). All three always visible. | Reference layout |
| **1280–1439px** (small laptop) | Left 248, right 296. Canvas ≥ 736px. If the canvas drops below 720px, the inspector **overlays** the canvas edge (z-drawer, with a 1px border) instead of squeezing it. Device frame scales down (zoom 90%) before the panels shrink more. | Most common real laptop size in our market (1366) must be tested first |
| **768–1279px** (tablet, small windows) | **One side panel at a time.** Left panel is a drawer opened by a "Sections" button; the inspector opens as a drawer on selection. Top bar condenses (page picker and History move into a menu). | Touch targets 44px |
| **< 768px** (phone mode) | Store full screen. Top bar 52px (back, page, Undo, Publish). **Bottom toolbar** (56px + safe area): "Sections", "Edit text" (when text selected), "Style", "More". Inspector is the **bottom sheet** (section 26). Section list opens as a full-height sheet with up/down buttons (touch drag on the page scrolls it, so reordering uses handles in the list). Add-section is a **later** feature, built to fit this model. | Content edits, reorder, hide, preview and publish at launch |

Rules:
- Minimum touch target 44×44px (with transparent padding if the visual is smaller). Spacing between targets at least 8px.
- Layout switches by **width and pointer type**: a 1100px touchscreen laptop gets 44px targets.
- Text never goes below 12px, even on phone; the minimum for editable controls is 14px (16px on inputs to stop iOS zoom).
- Safe-area insets are respected (notch, home bar).

## 34. Accessibility

**Contrast (WCAG 2.1 AA).**
- Text 4.5:1 (large text 3:1). UI components and icons 3:1 against neighbours. Focus ring 3:1.
- Checked pairs in this system: primary `#0075de` on white about 4.6:1 (ok for 14px/500 text); white on `#0075de` about 4.6:1; `#615d59` on `#f6f5f4` about 5.8:1; `#757575` on `#ffffff` about 4.6:1 (white only); `#e32d14` on white about 4.6:1. The 40% black used for disabled is exempt.
- **Do not** use black at 40% or 60% alpha for helper text on canvas; use `#615d59`.
- The designers must run an automated contrast check on all tokens in Phase 3 (these ratios are estimates).

**Keyboard map (short, never required).**

| Action | Keys (Ctrl on Windows, Cmd on Mac) |
|---|---|
| Undo / Redo | Ctrl+Z / Ctrl+Shift+Z (also Ctrl+Y) |
| Duplicate | Ctrl+D |
| Delete selected | Delete or Backspace |
| Move section up / down | Alt+Up / Alt+Down |
| Select next / previous element | Tab / Shift+Tab (on canvas) |
| Select parent / deselect | Esc |
| Edit text | Enter |
| Hide / show | H |
| Collapse left / right panel | `[` / `]` |
| Switch region | F6 |
| Open shortcuts list | `?` |
| Preview | Ctrl+P is **not** used; use a button. Shortcut: Ctrl+Shift+P |

**Screen reader.** Landmarks as in section 3. Every control has a label in the owner's language. Drag and drop always has a keyboard or button alternative. The canvas is **not** a single focus trap: sections are reachable with Tab; overlays are `aria-hidden`. State changes are announced in a polite live region ("Section moved to position 3", "Saved", "Published").

**Reduced motion.** Honour `prefers-reduced-motion`: no slide, no spring, no pulse; instant state changes.

**Other.** Do not rely on color alone (badges have words; warnings have icons). Text can zoom to 200% without loss. Language attribute is set per UI language (`lang="th"` etc.). Touch targets 44px.

## 35. Voice and UI copy

**Principles.** Friendly, plain, short. Say what will happen. Talk about the store, not the software. One idea per sentence. Same word for the same thing everywhere.

| Avoid | Use |
|---|---|
| Component, block, widget | "Section" (big part), "item" |
| Deploy, publish to production | "Publish" |
| Breakpoint, responsive, override | "Phone", "Same on both" |
| Invalid input | "Please enter a price" |
| Revert, rollback | "Restore" |
| Asset, media library | "Photos" |
| Error 500 | "Something went wrong on our side. Your work is safe." |

**Examples (English). Thai and Indonesian versions are AI-drafted in the message files (founder decision: AI-first translations). Voice: friendly but professional, "kamu" in Indonesian.**

| Place | English |
|---|---|
| Publish button | "Publish" |
| Publish dialog title | "Ready to publish?" |
| Save status | "Saved · draft" |
| Delete toast | "Section deleted. Undo" |
| Empty inspector | "Click anything on your store to edit it." |
| Contrast warning | "This text may be hard to read. Use a darker shade?" |
| Version restore | "Restore this version" |
| Phone hide | "Hide on phone" |
| Needs translation | "Needs a Thai version" (language name from the country pack) |

Copy rules for translation: keep strings short; no sentence built from pieces; use plural forms and ICU messages (next-intl); no text inside images; allow 50% growth; avoid idioms and puns; chat-app names (LINE, WhatsApp) come from the country pack.

## 36. Publish dialog (layout only)

- Medium dialog, 2 columns (single column on phone).
- Left: "What changed" list (plain, max 8 lines, "and 3 more"), **"2 things to check"** (contrast, missing photo description, empty section) as warnings that can be opened but do not block, and the store address.
- Right: phone preview of the page (390px frame, scaled).
- Footer: "Cancel" (text), **Publish** (primary). After publishing: success state with the live link, "Copy link" and "Share" (WhatsApp / LINE from the country pack) and a celebratory moment (spring motion, once per store).
- No "Undo publish" timer (founder decision): to go back, the owner restores an earlier version in History and publishes it.
- First publish on the Free plan: the store address line shows our subdomain with a small "Use your own domain (Starter)" text link. No upsell box, no blocking.

## 37. Checkout, payments, plans and billing UI

Rules come from `editor-spec.md` section 17 and the Decisions log (2026-12-19). Storefront checkout pages are styled by the store theme (`store-themes.md` section 9); the components below are for **our** dashboard and editor.

### 37.1 Order and payment status badges

Pill badges (radius 9999, 12px/500), same text on every screen:

| Status | Badge | Colour |
|---|---|---|
| Waiting for payment | "Waiting for payment" | Amber (`--ui-warning-*`) |
| Paid (confirmed by gateway) | "Paid" + check icon | Green (`--ui-success-*`) |
| Slip received (transfer) | "Check slip" | Amber, with "Confirm" action in the row |
| COD to confirm | "Confirm COD" | Amber, with "Send WhatsApp/LINE" action |
| Shipped | "Shipped" | Neutral |
| Cancelled / Returned | "Cancelled" / "Returned" | Neutral, struck count note "Not counted" |
| Counted / free record | small caption "Counted" / "Free record" under the order total | Muted text |

Never use red for an unpaid order: unpaid is normal, not an error.

### 37.2 Payment method connect card (Settings › Payments)

One card per method: icon, name ("PromptPay QR", "QRIS"), one-line explanation, status pill (Not set up · Checking · On · Needs attention), and one button. Connecting a gateway opens the provider's own sign-up or key entry in a guided panel with 3 numbered steps and a "Test with ฿1 / Rp1.000" check. Bank transfer and COD are simple switches. Copy names the trade-off plainly: "Automatic: we confirm payments for you" vs "Manual: you check the slip".

### 37.3 Usage meter (dashboard home)

Horizontal bar, 8px tall, radius 9999: "112 of 150 checkouts this month · resets 1 Jan". Fill uses primary blue up to 80%, amber from 80%. Above 100% the bar stays full and a line explains the cost: "38 extra · ฿114 so far (never more than ฿890)". Tapping opens the monthly statement list.

### 37.4 Plan card and plan comparison

Plan cards in a row (stack on phone): plan name, price per month in local currency (`localization.md` section 6), checkouts included, 3 short lines of what changes (badge, custom domain, staff, premium templates, discount codes). One primary button only on the recommended plan; others are ghost buttons. Annual toggle: "Pay yearly: 2 months free". No countdowns, no "only today" offers.

### 37.5 Plan prompts (upgrade nudges)

- Allowed: a small "Starter" tag on a locked item, an inline note at 80%/100% usage, one suggestion after two months over the limit.
- Not allowed: modals that interrupt editing, blocking screens, auto-upgrades, red colour.
- Every prompt has "Not now", and a dismissed prompt stays away for 30 days.

### 37.6 Billing banner and read-only editor

- Days 1–14 overdue: calm neutral banner under the top bar, "Your plan payment is due · Pay now".
- Days 15–30: the editor shows a **read-only** banner and greys the inspector inputs (still readable); Publish is disabled with the reason in its tooltip; Preview and Share still work. Paying returns to normal without reload.
- Invoices list: date, plan, amount, status, "Pay with PromptPay / QRIS" or "Download receipt".

---

## 38. Decisions / deviations from `design-system.md`

| # | Change | Reason |
|---|---|---|
| 1 | Editor inputs are **32px tall** (36px in dashboard and dialogs), not 36px everywhere | The 320px inspector and Thai labels need the room; 44px on touch |
| 2 | Top bar has a **hairline border, no shadow** in the editor | The base shadow is for the marketing sticky bar; in the editor it would compete with panels |
| 3 | **Success green** (`#1a7f4b`, `#e8f5ee`) and **warning amber text** (`#8a5a00` on `#fff4d6`) added | The base system has no success color; Marigold fails text contrast |
| 4 | Muted text on canvas uses `#615d59`, not `#757575` | `#757575` on `#f6f5f4` is about 4.2:1 (below AA) |
| 5 | Destructive button fill is red **inside confirm dialogs only** | Base says danger is allowed for destructive actions; this keeps "no second chromatic button" for everything else |
| 6 | Thai font fallback: Inter then IBM Plex Sans Thai | Inter has no Thai glyphs. Needs founder confirmation |
| 7 | Tooltips and toasts use `--color-ink` fill | They are floating elements; ink is the base system's dark surface |
| 8 | Color swatches are circles (radius 9999) | Swatches are tags-like; fits the "pills for tags only" rule closely; flag if founders disagree |

## 39. Open questions for founders

1. **Thai UI font.** OK to use IBM Plex Sans Thai (after Inter)? Or prefer Noto Sans Thai (more neutral, larger files)?
2. **Illustrations.** Who makes our own illustration style for empty states and onboarding? Until then we use simple icons on tinted circles.
3. **Green and amber.** OK to add a status green (Saved, Live) and amber (Draft, warnings) to the product UI? Both are used only for status, never buttons.
4. ~~Thai dates~~ **Decided:** Buddhist year in Thai UI, per `localization.md`.
5. **Resizable panels.** Fixed panels at MVP. Is that acceptable for owners with very small laptops (1280px)?
6. ~~Phone editing scope~~ **Decided:** edit only on phones at launch (no adding sections).
7. **Keyboard shortcuts.** Are standard shortcuts enough, or do we also test the "Alt+Up/Down" order shortcut with owners?
8. **Contrast blocking.** Should text below 3:1 be **blocked** (our proposal) or only warned? Blocking is safer but may annoy brand owners with fixed colors.
9. **Language names in UI.** Use "Thai / Indonesian" in the owner's language only (ภาษาไทย, Bahasa Indonesia), with no flags? (We suggest no flags.)
10. ~~Checkout, payment and billing UI~~ **Done:** section 37, following the approved business model.
