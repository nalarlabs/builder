# Editor interaction spec

Phase 2, step 3. Written 2026-12-19. Status: **draft for Checkpoint 2.**

This document says how the store editor looks and behaves: where the panels are, how the owner selects and changes things, what each section can do, which rules keep every store good-looking, and how saving, undo and publishing work. It is the main input for the Phase 2 prototype and the Phase 3 build.

**Inputs:** `CLAUDE.md` (Decisions log, 2026-12-19), `docs/research/summary.md` (sections 4 and 6), `docs/research/editor-ux.md` (recommendations R1–R15 and tests H1–H12), `docs/research/personas.md`, `docs/design-system.md`.

**Sibling specs (written at the same time, they own the details named here):**
- `docs/design/ui-system.md`: what each editor component looks like (panels, inputs, layer rows, toasts…).
- `docs/design/store-themes.md`: the theme token schema, colour schemes, font pairs and the section variants each template offers.
- `docs/design/localization.md`: languages, translation of owner content, currency, dates, Thai script rules.

**Checkout, payments and plans** follow the approved business model (`CLAUDE.md` Decisions log, 2026-12-19; `docs/strategy/business-model.md`, `docs/strategy/payments-partnership.md`). Section 17 says how the store's buying flow looks and what the owner can change; payment set-up itself lives in the dashboard. The PRD (`docs/product/prd.md`) and the flows (`docs/design/flows.md`) come later.

**How to read it.** "R#" and "H#" point to the recommendations and test hypotheses in `editor-ux.md` section 7. **Decision** = what we propose to build. **Test** = a choice the Phase 2 prototype test must confirm. **Later** = not in the MVP. UI labels are shown in English; Thai and Indonesian labels come from the glossary in `localization.md`.

---

## Bottom line

1. **Three fixed areas on a laptop:** left = Pages, Sections and Style; centre = the real store, rendered by the same code as the live site; right = the inspector. A small action bar floats next to whatever is selected. On a phone, the store fills the screen and settings open in a bottom sheet.
2. **Click what you see.** One click selects the block under the pointer. A breadcrumb chip goes up to the section. Text editing is its own visible state (second click on a laptop, an "Edit text" button on a phone).
3. **Simple by default.** Every inspector shows content, a layout picture choice, a colour scheme and size presets first. "More options" opens spacing, alignment and per-device visibility. There is no raw CSS, no free positioning and no Group/Direction controls, ever.
4. **13 MVP sections**, each with 2–4 named picture layouts and a short list of block types. Header, footer and announcement bar are shared on every page.
5. **Guardrails come from the theme**, not from the owner's taste: fixed colour schemes from a brand palette, font pairs, spacing and size presets, locked image ratios inside grids, and a contrast check that blocks unreadable text.
6. **One layout for desktop and phone.** Sections adapt to phones by themselves. The only mobile override at launch is "Hide on phone / Hide on desktop".
7. **A safety net the owner can trust:** every change autosaves to a draft; nothing goes live until Publish; undo works across saves and publishes; restore points are free and visual; going back to an earlier published version is one restore plus Publish.

---

## 1. Scope and principles

### 1.1 What the editor is for

The editor lets an owner change **how the store looks and what it says**: pages, sections, text, photos, layout choices and the theme style. Products, orders and settings live in the dashboard, next to the editor. Product-based sections in the editor (product grid, featured product) **show** catalogue data and link to it, but the owner edits product details in the catalogue, not in a section.

### 1.2 The five rules every design decision follows

| # | Rule | What it means in this spec |
|---|---|---|
| 1 | **What you see is what goes live** | The canvas renders with the storefront renderer (one shared renderer, Decisions log 2026-12-19). No "editor-only" layout. Editor chrome (outlines, "+" buttons) is drawn on a separate overlay layer, never inside the store's HTML |
| 2 | **You can't break it** | Every choice comes from a fixed list the theme defines. If a choice would break readability, the editor prevents it and says why |
| 3 | **Every mistake can be undone** | Undo, autosave, restore points, and republishing any earlier version (section 10) |
| 4 | **Simple first, more on request** | Two levels only: Simple and "More options". No third level at MVP |
| 5 | **Plain words in the owner's language** | No "block", "component", "override", "breakpoint", "padding" in the UI. See the vocabulary in 2.2 |

### 1.3 Non-goals for MVP

- Free positioning, layers with depth beyond two levels, custom CSS or code, custom fonts upload.
- Separate mobile layouts or per-device sizes (except Hide on phone / desktop).
- Real-time collaboration (two people editing at once). One editor at a time, with a lock (10.8).
- Adding sections on a phone (Later; the phone screen is designed so it can be added without a redesign).
- AI "describe it" section creation (Should-have, after MVP core; see 5.4).
- Blog, multi-store, membership pages.

---

## 2. Mental model and vocabulary

### 2.1 The structure

```
Store
├── Theme (template + owner's Style choices: palette, font pair, corners, buttons, spacing)
├── Shared sections: Announcement bar, Header, Footer  (same on every page)
└── Pages
    ├── Home            → sections → blocks
    ├── Product page    → (system page: layout of every product)
    ├── Collection page → (system page: layout of every collection)
    ├── Cart            → (system page)
    ├── Checkout        → (system page: style from the theme, content fixed; section 17)
    ├── Order status    → (system page: payment QR, "waiting for payment", "paid"; section 17)
    ├── About, Contact, FAQ, Policy pages → sections → blocks
    └── Custom pages added by the owner   → sections → blocks
```

- A **section** is a full-width horizontal band of the page (hero, product grid, FAQ…). Sections stack top to bottom. Nothing sits beside a section.
- A **block** is one item inside a section (a heading, a button, one testimonial, one FAQ question). Blocks can be reordered only inside their own section.
- Owner **content** (text, photos, links, which products to show) is stored separately from the **theme**. Changing the theme never deletes content (R11; details in `store-themes.md`, "Template switching").

### 2.2 Words the owner sees

The words below are the English UI labels. The Thai and Indonesian terms are chosen in `localization.md` (glossary), AI-drafted first (founder decision). The design rule is: **name things by what the owner sees, not by how we build them.**

| Internal term | UI label (English) | Never show |
|---|---|---|
| Section | Section | Component, module, container |
| Block | Item (in lists: the block's own name, e.g. "Button", "Question") | Block, element, node |
| Section variant | Layout | Variant, template |
| Colour scheme | Colours (picker shows swatches "Colours 1–4") | Scheme ID, token |
| Shared section | "Shows on every page" | Global, instance, symbol |
| Draft | Draft / "Not published yet" | Staging, working copy |
| Published | Live | Production, deploy |
| Restore point | Saved version | Snapshot, revision |
| Inspector | (no label; the panel title is the selected thing's name) | Inspector, properties |
| Outline / layers | Sections (tab name) | Layers, tree, DOM |
| Responsive visibility | Show on: Phone / Desktop | Breakpoint, viewport, override |
| Spacing presets | Space above / below: Small / Medium / Large | Padding, margin, px |

**Test (H6):** whether owners understand "Colours" for colour schemes, or need another word ("Look", "Mood"). Run in Thai and Indonesian.

---

## 3. Panel layout

### 3.1 Laptop, wide (1440px and up) (Decision, R2)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ ← Dashboard │ Store name ▾ │ Page: Home ▾ │  🖥 ⇄ 📱 │ ↶ ↷ │ Saved · Draft │ 🌐 TH ▾ │ Preview │ [Publish] │  top bar 56px
├──────────────┬───────────────────────────────────────────────────────┬────────────────┤
│ Pages        │                                                       │ Hero           │
│ Sections  ●  │      ┌─────────────────────────────────────────┐      │ Home › Hero    │
│ Style        │      │  [Announcement bar]                      │      │────────────────│
│──────────────│      │  [Header]                                │      │ Layout         │
│ ▸ Announce.  │      │ ┌───────────────── Hero ───────────────┐ │      │ [▣][▤][▥][▦]   │
│ ▸ Header     │      │ │  Big headline        [action bar]   │ │      │ Colours        │
│ ▾ Hero    👁 │      │ │  [Shop now]                         │ │      │ ● ● ● ●        │
│    Heading   │      │ └─────────────────────────────────────┘ │      │ Heading  [...] │
│    Text      │      │              ( + )                       │      │ Text     [...] │
│    Button    │      │  [Product grid]                          │      │ Button   [...] │
│ ▸ Products   │      │  …                                       │      │ Photo   [img]  │
│ ▸ FAQ        │      │  [Footer]                                │      │ Height  S M L  │
│ ▸ Footer     │      └─────────────────────────────────────────┘      │ ▸ More options │
│ [+ Add sect.]│                   canvas (scrolls)                    │                │
└──────────────┴───────────────────────────────────────────────────────┴────────────────┘
   left 280px                     centre: flexible                          right 320px
```

**Top bar (left to right):**

| Item | Behaviour |
|---|---|
| ← Dashboard | Back to the dashboard. Nothing is lost: the draft is already saved |
| Store name ▾ | Switch store (only shown if the owner has more than one; multi-store is Later) |
| Page: Home ▾ | Page picker. Same list as the Pages tab. Also changes when the owner clicks a link on the canvas that goes to another page of the store (with a small "Go to page?" chip, so a click on a link in the canvas never navigates by surprise) |
| 🖥 ⇄ 📱 | Device toggle: Desktop / Phone / Both (side by side). "Both" is available at 1440px and up only |
| ↶ ↷ | Undo / Redo (10.1). Disabled state when there is nothing to undo |
| Saved · Draft | Save status: "Saving…", "Saved · Draft", "Saved · Live" (draft equals live), "Offline – changes kept on this device", "Couldn't save – retrying". Click opens Version history (10.4) |
| 🌐 TH ▾ | Store language being edited, only if the store has more than one language (`localization.md`). Shows a dot when some text is missing a translation |
| Preview | Hides all editor chrome and shows the store as a shopper sees it. Also "Copy preview link" and "Share to LINE / WhatsApp" (10.6) |
| Publish | The only primary (blue) button on the screen. Shows a count of changes since last publish: "Publish (5)". Disabled with tooltip "No changes to publish" when draft equals live |

**Left panel (280px), three tabs:**

| Tab | Content |
|---|---|
| **Pages** | List of pages, grouped: "Your pages" (Home, About, custom pages) and "Store pages" (Product page, Collection page, Cart, Checkout). Add page (from a page template or blank), rename, duplicate, hide from menu, delete (not for Home and store pages). Page SEO title and description live in each page's settings (More options) |
| **Sections** (default tab) | The outline: two levels only, sections then items (R15). Drag handle, plain name, eye icon (hide), device badge (📱 / 🖥 when hidden on one device). Shared sections are grouped at the top and bottom with a small "every page" tag. "+ Add section" at the bottom. Hover on a row highlights the section on the canvas, and the reverse |
| **Style** | Theme-wide choices: Template (change template), Colours (brand palette), Fonts (font pair), Corners (Sharp / Soft / Round), Buttons (Filled / Outline), Spacing (Compact / Comfortable / Airy). Each opens its choices in the left panel itself, with a live canvas update. Details in `store-themes.md` |

**Decision on R15 ("Outline hidden by default"):** the Sections tab is **visible but not forced**. It is the left panel's default tab on laptops because it doubles as "where's my stuff" and as the reorder tool, which owners in SEA tools already know (EasyStore, LadiPage, `editor-ux.md` section 3). On phones it is hidden by default (3.4). **Test (H12):** whether laptop owners use the outline; if not, make Pages the default tab.

**Canvas (centre):**
- Shows the current page in a device frame: on Desktop, the store at the available width (max 1440px, scaled down if the canvas is narrower than 1280px, with a "Scaled to fit 85%" label); on Phone, a 390px-wide frame centred; on Both, desktop at left and a 390px phone at right, both live and both selectable.
- Scrolls like the real store. Editor overlays (hover outline, selection outline, name tag, action bar, "+" buttons, drop line) are drawn in a separate layer above the store, so the store's own HTML is identical to the live site.
- Links and buttons inside the canvas do not navigate on a single click (that click selects). A small "Open link" icon appears in the action bar for a selected button or link.

**Right panel: the inspector (320px):**
- Title: the selected thing's plain name and icon, plus a breadcrumb chip ("Home › Hero › Button"). Clicking a breadcrumb part selects that level.
- Body: Simple controls, then a "More options" disclosure (section 6).
- Footer (sticky): for a section, "Duplicate", "Hide", "Delete"; for an item, "Duplicate", "Delete".
- When nothing is selected: the inspector shows the **page**: page name, a short tip ("Click anything on your page to change it"), and the page's settings behind More options.

### 3.2 Small laptop (1280–1439px)

Most owners' laptops are 1366×768 (Interpretation; no SEA screen data in our research). Rules:
- Left panel 248px, inspector 300px. Canvas gets the rest (≥ 730px at 1280).
- The desktop store is **scaled down** in the canvas to keep the true desktop layout (WYSIWYG) instead of reflowing to a narrower layout. The scale label shows ("Scaled to fit 70%"). Text stays selectable and editable when scaled.
- "Both" device view is not offered.
- The left panel can collapse to a 48px icon rail (click a tab icon to reopen it). It auto-collapses while dragging a section across the canvas? **No**: panels never move by themselves during a drag. Collapse is only by the owner's click.

### 3.3 Tablet and narrow windows (768–1279px)

- Only one side panel is open at a time. The left panel becomes an icon rail; opening it overlays the canvas.
- The inspector opens as a right-side drawer over the canvas when something is selected, and closes with ✕ or Esc. The canvas does not shift sideways when it opens.
- Desktop preview is scaled; Phone preview is shown at 390px.
- Touch rules from 3.4 apply on touch devices (no hover; "Edit text" button; 44px targets).

### 3.4 Phone (under 768px) (Decision, R13)

The phone editor follows Shopify's 2026 pattern: **the store stays on screen**, settings open in a **bottom sheet**.

```
┌──────────────────────────┐
│ ←  Home ▾     ↶ ↷  Publish│  top bar 48px
├──────────────────────────┤
│                          │
│    store, full width,    │
│    tap to select         │
│ ┌──────────────────────┐ │
│ │ Hero (selected)      │ │
│ └──────────────────────┘ │
│  [Edit text][Photo][⋯]   │  action bar under the selection
│                          │
├──────────────────────────┤
│ ═══  Hero                │  bottom sheet (peek: 25%)
│ Layout  [▣][▤][▥]        │
├──────────────────────────┤
│ 📄 Pages  ☰ Sections  🎨 Style  👁 Preview │  bottom toolbar 56px
└──────────────────────────┘
```

| Element | Behaviour |
|---|---|
| Top bar | Back, page picker, Undo, Redo, Publish. Save status shows as a small dot on the Publish button area ("Saved" text on tap) |
| Canvas | The store at the phone's real width, exactly as shoppers see it. Scrolls with one finger. Tap selects (no hover state on touch). Long-press is **not** used (it conflicts with text selection and scrolling) |
| Action bar | Appears under the selected thing (above it if near the screen bottom): **Edit text** (for text items), **Photo** (for images), **Move ↑ ↓** (sections), **⋯** (Duplicate, Hide, Delete, Go to section). Explicit "Edit text" prevents the Canva mode error (`editor-ux.md` section 4, point 8) |
| Bottom sheet | Three snap points: peek (about 25% of the screen: name and the first control), half (50%), full (90%; the canvas stays visible at the top so the owner sees the result). Drag handle, ✕ to close. The canvas scrolls so the selected thing stays visible above the sheet |
| Bottom toolbar | Pages, Sections (opens the outline as a full-height sheet; reorder by drag handles or ↑ ↓ buttons, because dragging on the page scrolls it), Style (presets only), Preview |
| Keyboard | When editing text, the sheet hides and the text edits in place with a slim formatting bar above the keyboard (bold, italic, link, done) |

**What the owner can do on a phone at MVP** (from `editor-ux.md` section 6):

| Task | Phone (MVP) |
|---|---|
| Edit text, swap photos, edit button labels and links | Yes |
| Change a section's layout or colours | Yes (picture choices and swatches) |
| Reorder, hide, duplicate, delete sections and items | Yes |
| Hide on phone / desktop | Yes |
| Change template, colours, font pair, corners | Yes, from presets (no custom colour entry) |
| Add a section | **Later** (the "+" between sections is not shown on phones at MVP; an empty page shows "Add sections on a computer, or start from a ready-made page") |
| Preview, share preview link, publish, undo, restore a version | Yes |
| More options (spacing, alignment) | No (phones show Simple controls only) |

**Why this matters:** persona E (Bu Rina) may only have a phone (`personas.md` 5b, unverified), and no competitor except Shopify ships real phone design editing (`summary.md` opportunity 1). **Test (H11):** what share of owners mainly edit on a phone. If it is high, move "Add a section on phone" into the MVP; the bottom-sheet model already supports it.

---

## 4. Selecting and changing things on the canvas

### 4.1 Hover (laptop only) (Decision, R1)

- Moving the pointer over a section shows a thin outline around it and a name tag at its top-left ("Products").
- Moving over an item inside the selected section outlines that item, with its name ("Button").
- Hover on the canvas also highlights the matching row in the Sections tab, and the reverse.
- Outlines use the editor's selection colours from `ui-system.md`, drawn on the overlay layer, so they never change the store's layout.

### 4.2 Click to select

| Action | Result |
|---|---|
| Click on an item (heading, button, photo, question…) | Selects **that item**. Its section gets a light outline as context. Inspector shows the item |
| Click on empty space inside a section (background, padding) | Selects **the section** |
| Click the breadcrumb chip ("› Hero") or press Esc | Selects the parent (item → section → nothing) |
| Click outside the store (grey canvas area) | Clears the selection. Inspector shows the page |
| Click a row in the Sections tab | Selects it and scrolls the canvas to it |
| Second click on a selected text item (laptop), or "Edit text" (any device) | Enters **text editing** (4.4) |
| Double-click on a text item (laptop) | Shortcut for select + enter text editing |

Why item-first and not section-first (Figma's parent-first): owners expect to click the thing they see (`editor-ux.md` section 5). **Test (H1):** owners select and edit a button inside a section on the first try, on laptop and phone.

Multi-select (Shift-click) is **not** supported at MVP. Bulk actions are not needed for a page of 5–12 sections.

### 4.3 The floating action bar (Decision, R2)

A small bar attached to the selection's top-right corner (or below it on phones). It holds the 3–5 most common actions so the owner rarely needs the inspector.

| Selected | Action bar |
|---|---|
| Section | Move up ↑, Move down ↓, Layout (opens the layout picker popover), Colours (swatch popover), Duplicate, ⋯ (Hide, Hide on phone, Hide on desktop, Delete, Save as reusable? **no, Later**) |
| Text item | Edit text, Bold, Link, ⋯ (Duplicate, Delete) |
| Button | Edit label, Link, Style (Primary / Secondary), ⋯ |
| Photo | Replace, Crop focus, Alt text, ⋯ |
| Product-driven item (product card, featured product) | "Edit product" (opens the product in the catalogue in a side drawer, editor stays open), Change product, ⋯ |
| Shared section | Same as section + a tag "Shows on every page" |

The action bar never covers the selected text while editing: during text editing it is replaced by the text toolbar (4.4). **Test (H2):** owners use the action bar before the inspector.

### 4.4 Editing text in place

- Text items are edited **directly on the canvas** with Tiptap (Decisions log). The text keeps its real font, size and colour while editing.
- A slim text toolbar replaces the action bar: **Bold, Italic, Link, Bulleted list** (only where the item allows lists), and alignment only if "More options" alignment is on for that section. No font, size or colour controls in the toolbar: those come from the theme (guardrail G2).
- Headings are plain text (no bold/italic inside headings at MVP). Body text allows bold, italic, links, lists.
- Pressing Enter in a heading or button label does nothing (single line); in body text it makes a new paragraph.
- Pasting strips all formatting except bold, italic, links and lists. Pasted images are ignored in text (use a Photo item).
- Esc or clicking outside leaves text editing. Every text editing session is **one undo step** (not one per keystroke).
- Empty text: if the owner deletes all text in a required field (a hero heading), the editor shows the placeholder in grey in the editor and a warning dot; the live site hides the empty element instead of showing a gap. A whole section with no content shows an "empty section" message in the editor only.
- Character guidance (not hard limits, except where noted): headings show a soft counter after 60 characters ("Long headings may wrap on phones"); button labels have a hard limit of 30 characters (they must fit one line on a 390px screen in Thai and Indonesian).

### 4.5 Reordering by drag (laptop) and by buttons (all devices)

Built with dnd-kit (Decisions log).

| What | How | Rules |
|---|---|---|
| Sections on the canvas | Drag the section's name tag (handle appears on hover/selection). A horizontal drop line shows the target gap. The page auto-scrolls near the top/bottom edge | Shared sections cannot be dragged: the announcement bar and header stay on top, the footer stays at the bottom. The drop line never appears inside another section |
| Sections in the outline | Drag handle per row, drop line between rows | Same rules |
| Items inside a section | Drag in the outline, or with the item's drag handle on the canvas | Only inside the same section. Some sections fix item order (e.g. a header's logo stays first) |
| Any device | Move ↑ / ↓ in the action bar or the outline row menu | Always available; keyboard: Alt+↑ / Alt+↓ |

There is no drag-and-drop of items **between** sections and no drag from the add-section menu onto the canvas at MVP. Adding is done with "+" (section 5), which is easier to use and to test.

### 4.6 Keyboard (never required)

| Keys | Action |
|---|---|
| Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z (or Ctrl+Y) | Undo, Redo |
| Esc | Leave text editing; then select parent; then clear selection |
| Enter (on a selected text item) | Edit text |
| Tab / Shift+Tab (when not editing text) | Next / previous item or section |
| Alt+↑ / Alt+↓ | Move selected section or item up / down |
| Ctrl/Cmd+D | Duplicate selected |
| Delete / Backspace (when not editing text) | Delete selected (with an Undo toast) |
| Ctrl/Cmd+S | Shows "Your work saves by itself" toast (owners press it out of habit) |
| Ctrl/Cmd+P | Preview |

Shortcuts appear in tooltips. A "Keyboard shortcuts" list sits in the help menu (?).

---

## 5. Adding sections and items

### 5.1 The "+" between sections (Decision, R3)

- On a laptop, hovering near the boundary between two sections shows a round "+" button on the boundary line. When a section is selected, "+" buttons stay visible above and below it.
- Clicking "+" opens the **Add section** menu at that position. The new section is inserted exactly there.
- "+ Add section" at the bottom of the Sections tab inserts above the footer.
- An empty page shows one large "Add your first section" button and three suggested page starts ("Simple about page", "FAQ page", "Contact page").

### 5.2 The Add section menu

A large popover (laptop) or a full-height sheet (tablet; phones Later).

```
┌─ Add section ──────────────────────────────────────── ✕ ┐
│ 🔍 Search sections (e.g. "FAQ", "tanya jawab", "รีวิว") │
│──────────────────┬─────────────────────────────────────│
│ Popular          │ [thumb]  [thumb]  [thumb]           │
│ Banners          │  Hero     Image     Products        │
│ Products         │           with text                 │
│ About you        │                                     │
│ Reviews & trust  │ [thumb]  [thumb]  [thumb]           │
│ Questions        │  Reviews  FAQ      Chat to order    │
│ Chat & contact   │                                     │
│ Photos           │                                     │
└──────────────────┴─────────────────────────────────────┘
```

- **Groups by purpose, not by technique** (Banners, Products, About you, Reviews & trust, Questions, Chat & contact, Photos), with "Popular" first.
- **Thumbnails are rendered live with the store's own theme** (colours and fonts), filled with sample content in the store's language. The owner sees what they will get.
- Hovering a thumbnail (laptop) shows a larger preview with its layout choices.
- **Search** matches section names, descriptions and a synonym list in Thai, Indonesian and English (e.g. FAQ: "accordion, questions, tanya jawab, pertanyaan, คำถาม, คำถามที่พบบ่อย, Q&A"). The synonym lists live in the translation files (`localization.md`). Search with no result shows "No section called that. Try 'banner', 'products' or 'questions'" and a "Tell us what you need" link. **Test (H3):** owners find an FAQ section in their own language in under 2 minutes.
- Sections that only make sense once per page (Header, Footer, Announcement bar) are not in the menu. "Chat to order" shows a "Already on this page" note if it exists, but can still be added.
- After adding, the new section is selected, scrolled into view, and its inspector is open. Its content is **sample content** (5.5).

### 5.3 Adding items inside a section

- Sections that hold a list (FAQ questions, testimonials, gallery photos, trust-strip points, hero buttons) show "+ Add question" (named by the item type) at the end of the list, in the inspector and as a small inline button on the canvas when the section is selected.
- Each section has an item **minimum and maximum** (section 7). At the maximum, the add button is disabled with the reason ("A hero can have up to 2 buttons").
- Sections with mixed item types (hero, image with text) offer a short menu: "Add: Heading / Text / Button / Small label". Only types the section allows are listed.

### 5.4 "Describe it" with AI (Should-have, not MVP core)

A second tab in the Add section menu: the owner types "a section with my 3 best sellers and a LINE button" and gets up to 3 suggestions, **built only from our sections and the store's theme** (so they obey all guardrails). Each accepted suggestion is one undo step with a before/after preview (R8). Shown here so the menu is designed with a tab bar from the start.

### 5.5 Sample content

- New sections and new stores from onboarding are filled with **sample content** written for the store's category and language (`store-themes.md`, sample copy direction).
- Sample photos and texts carry a small "Sample" tag **in the editor only**.
- Before publishing, the Publish check lists sections that still contain sample content ("Your About section still has sample text"). It is a warning, not a block: the owner can publish anyway.
- Product sections with no products yet show placeholder product cards in the editor with "Add your first product" and hide themselves on the live site until a product exists.

---

## 6. The inspector: Simple and More options

### 6.1 The model (Decision, R5)

There are only two levels:

| Level | Who it is for | What it holds |
|---|---|---|
| **Simple** (always shown) | Every owner | Content (text, photos, links, which products), **Layout** (picture choices), **Colours** (scheme swatches), and size presets (Small / Medium / Large) where the section has them |
| **More options** (collapsed disclosure at the bottom of the inspector) | Owners who want more | Space above / below (presets), content alignment (left / centre), content width (narrow / normal / wide) where it makes sense, Show on: Phone / Desktop, section-specific advanced settings (e.g. autoplay for a slideshow), anchor name for menu links |

Rules:
- **No global "Advanced mode" switch.** Each inspector has its own "More options" disclosure. The editor remembers if the owner usually opens it and keeps it open next time (per owner, not per store). One switch for the whole editor hides too much from owners who need one setting once.
- **Labels are always visible** and in the owner's language (no icon-only controls in the inspector).
- **Presets, not numbers.** Sizes are Small / Medium / Large; spacing is None / Small / Medium / Large. No pixel values anywhere at MVP.
- **Changed settings show a "Reset" link** that goes back to the theme default.
- A setting that differs between phone and desktop (only Show on) shows a 📱 or 🖥 badge, and "Same on both" resets it (R7).
- Every change updates the canvas immediately (target under 100ms; section 13).
- **Test (H5):** owners finish the core tasks without opening More options.

### 6.2 Inspector layout for a section (example: Hero)

```
Hero                                  [breadcrumb: Home › Hero]
─────────────────────────────────────────────────
Layout          [Big photo][Split][Text only][Slides]
Colours         ● ● ● ●   (Colours 1 selected)
Photo           [thumbnail]  Replace · Focus point
Heading         [ Fresh skincare, made in Chiang Mai ]
Text            [ Gentle on skin…                    ]
Buttons         Shop now → /collections/all      ⋮
                + Add button (max 2)
Height          Small · Medium · Large
─────────────────────────────────────────────────
▸ More options
   Space above      None · S · M · L
   Space below      None · S · M · L
   Align text       Left · Centre
   Photo overlay    None · Light · Dark   (only on Big photo)
   Show on          ☑ Phone  ☑ Desktop
─────────────────────────────────────────────────
Duplicate · Hide · Delete
```

### 6.3 Inspector for an item

Items show only their own content and at most one style choice. Example, Button: Label, Link (page / product / collection / web address / LINE / WhatsApp / phone), Style (Primary / Secondary). Photo: Replace, Focus point, Alt text ("Describe the photo for people who can't see it"). There is no "More options" on items unless a section needs it.

### 6.4 The link picker

Used everywhere a link is set. Options, in this order: **A page in your store**, **A product**, **A collection**, **Chat with you** (LINE or WhatsApp, prefilled from the country pack and store settings), **Phone call**, **Web address** (validated; "https://" added if missing), **A section on this page** (anchor). Search across pages, products and collections. A broken link (deleted page or product) shows a warning in the inspector and in the Publish check.

### 6.5 The Style tab (theme-wide)

| Control | Simple choices | Where defined |
|---|---|---|
| Template | Gallery of templates rendered with the owner's own content; "Try" previews it without applying; "Use this template" applies it as one undo step and creates a restore point | `store-themes.md` |
| Colours | **Simple first (like Canva):** 6–8 ready-made palettes per template, shown as swatch rows. Below them, a smaller "Make my own" link (pick a main colour and an accent; the editor generates the schemes and checks contrast). Ready-made palettes always pass contrast | `store-themes.md` |
| Fonts | 4–6 font pairs per template, each shown as a sample with Thai and Latin text | `store-themes.md`, `localization.md` |
| Corners | Sharp / Soft / Round | `store-themes.md` |
| Buttons | Filled / Outline | `store-themes.md` |
| Spacing | Compact / Comfortable / Airy | `store-themes.md` |
| Logo and favicon | Upload; logo size Small / Medium / Large | Header section also links here |

Every Style change applies to the whole store at once and is one undo step.

---

## 7. MVP section and item catalogue

The section ids match `store-themes.md`. Each theme decides which layouts it offers per section and the default; the lists below are the **full set the renderer supports**. Layout names below are owner-facing labels; the **canonical layout ids are in `store-themes.md` section 3.11**, mapped here:

| Section | Owner label → layout id |
|---|---|
| Announcement bar | Single message → `static` · Rotating → `rotating` |
| Header | Logo left → `logo-left` · Logo centre → `logo-center` · Logo above menu → `stacked` |
| Hero | Big photo → `full-image` · Split → `split` · Text only → `centered-text` · One product → `product-spotlight` · Slides → `slides` (Later) |
| Product grid | Grid → `grid` · Big cards → `grid-large` · Carousel → `carousel` · List → `list` |
| Featured product | Photo beside → `side-by-side` · Photo on top → `stacked` |
| Collection list | Tiles → `tiles` · Circles → `circles` · Text buttons → `list` |
| Image with text | Photo left → `image-left` · Photo right → `image-right` · Text on photo → `overlay` · Photo on top → `image-top` · Two photos → `two-images` |
| Testimonials | Cards → `cards` · Big quote → `quote-single` · Carousel → `carousel` · Chat screenshots → `screenshots` |
| Trust strip | Icons in a row → `icons-row` · One line → `compact-bar` |
| FAQ | List → `accordion` · Two columns → `two-column` · With contact box → `with-contact` |
| Chat to order | Banner → `bar` · Card → `card` (QR code on laptops) · Floating button → `floating-button` |
| Gallery | Grid → `grid` · Row → `strip` · Mosaic → `mosaic` · Carousel → `carousel` |
| Footer | Columns → `columns` · Simple → `simple` · Centred → `centered` | "Items" are the block types allowed inside. "Min–max" is the number of items.

Common to every section (not repeated below): **Colours** (Simple), and in More options: Space above / below, Show on Phone / Desktop, Anchor name. Every section is hidden on the live site if it has no visible content.

### 7.1 Shared sections (on every page)

**Announcement bar** (`announcement-bar`)
- Purpose: one short line at the top: "Free delivery over ฿500", "Order by LINE: @mybrand".
- Layouts: Single message · Rotating messages (up to 3, auto-rotate every 5 s, pauses on touch).
- Items: Message (text + optional link), 1–3.
- Simple: messages, link. More: rotate speed (Slow / Normal), close button on/off.
- Phone: text wraps to 2 lines max, then truncates with "…".

**Header** (`header`)
- Purpose: logo, menu, search, cart, language switcher.
- Layouts: Logo left, menu centre · Logo centre, menu below · Logo left, menu right (compact).
- Items (fixed order, not reorderable): Logo, Menu, Icons (search, cart; **no shopper accounts at MVP**: guest checkout, and shoppers reopen their order from the link sent by LINE/WhatsApp), Language switcher (only if the store has 2+ languages), Chat button (optional).
- Simple: logo (from Style), menu (edit menu: add / reorder / rename links using the link picker; up to 7 top-level links, 1 level of sub-links), show search on/off, sticky on scroll on/off.
- More: transparent over hero (only if the first section is a Hero with Big photo layout; text colour auto-chosen by contrast check).
- Phone: menu collapses into a ☰ drawer automatically; logo, cart and chat button stay visible.

**Footer** (`footer`)
- Purpose: contact, links, social, policies, payment and delivery icons.
- Layouts: Columns · Centred simple.
- Items: Link list (title + links, up to 4), Text (about), Contact (address, phone, LINE/WhatsApp), Social links, Newsletter sign-up? **Later**, Payment and delivery icons (**automatic**: shows the methods the owner has switched on, e.g. PromptPay, QRIS, bank transfer, COD; the owner can only hide the row), "Made with" badge (Free plan only, section 17.6).
- Simple: items, copyright line (auto year). Phone: columns stack; link lists become collapsible.

### 7.2 Page sections

**Hero** (`hero`)
- Purpose: the first big message of a page.
- Layouts: Big photo (text over photo) · Split (photo one side, text other) · Text only · Slides (2–3 slides, Later if time is short).
- Items: Small label (0–1), Heading (1), Text (0–1), Buttons (0–2), Photo (Big photo and Split: 1; Slides: 1 per slide).
- Simple: content, Height (S / M / L; Big photo only). More: text alignment, photo overlay (None / Light / Dark: forced to a value that passes contrast), photo side (Split: left / right).
- Phone: Split stacks photo on top; Big photo keeps text over photo with an overlay strong enough for contrast; two buttons sit side by side if both labels fit, else stack (automatic).

**Product grid** (`product-grid`)
- Purpose: show many products.
- Layouts: Grid · Carousel (swipe row) · List (photo left, text right; good for food menus).
- Content: Heading, optional text, **Products from**: a collection / hand-picked products / newest / best sellers? (**best sellers needs order data; Later**), number shown (4 / 8 / 12), "View all" button on/off.
- Simple: content, products to show, Columns on desktop (2 / 3 / 4). Card style comes from the theme (image ratio locked per theme).
- More: quick-buy button on card (follows the store's **ordering mode**, 17.1: "Add to cart" or "Order via LINE/WhatsApp"), show sale badge, show second photo on hover.
- Phone: always 2 columns for Grid (1 for List); Carousel shows 1.5 cards to hint at swiping.

**Featured product** (`featured-product`)
- Purpose: one product, big, with its buy action.
- Layouts: Photo left · Photo right · Photo gallery on top.
- Content: the product (picker), which details to show (price, short description, variants, quantity).
- Buy buttons follow the store's ordering mode (17.1): primary "Add to cart" / "Buy now" and secondary "Order via LINE/WhatsApp", or only one of them.
- Phone: photos on top, swipeable; details below.

**Collection list** (`collection-list`)
- Purpose: categories ("Skincare", "Snacks", "New in").
- Layouts: Tiles with photo · Circles (Instagram-highlight style) · Text buttons.
- Items: Collection (2–8). Each uses the collection's photo or a chosen photo.
- Phone: Circles become a swipe row; Tiles go 2 per row.

**Image with text** (`image-with-text`)
- Purpose: about us, a story, a feature.
- Layouts: Photo left · Photo right · Photo on top · Two photos + text.
- Items: Small label (0–1), Heading (0–1), Text (1), Button (0–2), Photo (1–2).
- More: photo size (Small / Half / Large), vertical alignment.
- Phone: photo on top, then text.

**Testimonials** (`testimonials`)
- Purpose: reviews and social proof ("Buyers on Shopee give us 4.9★").
- Layouts: Cards in a row · Big single quote · Chat screenshots (photo cards for LINE/WhatsApp screenshots, a common local proof habit; Interpretation).
- Items: Testimonial (quote, name, optional photo, optional rating 1–5, optional source label "Shopee review"), 1–9.
- Simple also: Heading, optional "Our marketplace shop" link button (to Shopee/Lazada/TikTok store, answering persona A's trust job A5).
- Phone: cards become a swipe row with dots.

**Trust strip** (`trust-strip`)
- Purpose: short reassurance points: delivery, returns, genuine products, payment.
- Layouts: Icons in a row · Icons with text in a grid.
- Items: Point (icon from a fixed icon set, short title, optional line), 2–4.
- Payment points are **suggested from the owner's real settings** ("Pay by PromptPay QR", "COD available", "Pay by QRIS or virtual account"); the owner can edit the wording but the editor warns if a point names a method that is switched off.
- Phone: 2 per row.

**FAQ** (`faq`)
- Purpose: questions and answers.
- Layouts: Simple list (click to open) · Two columns (laptop) · With a side photo or contact box.
- Items: Question (question + answer rich text), 1–20.
- Simple also: Heading, intro text, "Still have questions? Chat with us" button on/off (uses the country chat app).
- Phone: one column; one question open at a time.

**Chat to order** (`chat-order-banner`)
- Purpose: the main call to action for chat-first sellers: "Order on LINE" (TH) / "Pesan via WhatsApp" (ID).
- **The floating chat button is off by default** (founder decision): the owner adds it (Floating button layout, or a "Chat button" switch in Header) and sets the LINE ID or WhatsApp number. Starter templates include a Chat to order banner on the home page because chat ordering is the core of the MVP; until the owner enters a contact it shows "Add your LINE ID / WhatsApp number" in the editor and stays hidden on the live site.
- Layouts: Banner with button · Card with QR code (scan to add the LINE OA / open WhatsApp chat on a laptop) · Floating button only (a round chat button on every page; this layout sets a store-wide floating button instead of a band).
- Content: Heading, text, Chat app (LINE / WhatsApp, default from the country pack), account (LINE OA ID or WhatsApp number from Store settings), prefilled message ("Hi, I want to order…", editable, in the store language).
- Phone: QR code layout swaps the QR for a direct button (a QR is useless on the phone that would scan it).
- What a chat order contains: section 17.3.

**Gallery** (`gallery`)
- Purpose: photos (Instagram feel, lookbook, shop photos).
- Layouts: Grid · Mosaic (fixed pattern: 1 big + 4 small; never free-form) · Carousel.
- Items: Photo (with optional link and caption), 3–12.
- Phone: Grid 2 columns; Mosaic becomes Grid; Carousel swipes.

### 7.3 Store pages (system pages)

These pages are generated for every product, collection, etc. The owner edits their **layout once** and it applies to all.

| Page | Fixed part (cannot be removed) | Owner can add above / below | Settings |
|---|---|---|---|
| Product page (`product-page`) | Product info block: photos, title, price, variants, buy buttons (follow the ordering mode, 17.1), description | Any page section (e.g. Trust strip, Testimonials, Product grid "You may also like") | Photo layout (Gallery left / Gallery on top / Thumbnails below), show quantity, show share-to-LINE/WhatsApp button, show marketplace link ("Also on Shopee") |
| Collection page (`collection-page`) | Collection title + product list with sort and filter | Sections above and below | Products per row (2/3/4 on desktop), filter on/off, sort on/off |
| Cart (`cart`) | Cart contents, subtotal, buttons per ordering mode (17.1) | Trust strip, Text | Show "Add a note" field, free-delivery progress line on/off |
| Checkout (`checkout`) | The whole form (17.2). No sections can be added: checkout stays short and safe | — | Logo on/off, one short reassurance line, email field optional/required, order note on/off, "I agree to the terms" checkbox on/off (links to the Terms page) |
| Order status (`order-status`) | Payment QR or instructions, status, order summary, chat button (17.2) | — | Thank-you message (one text field) |
| About / Contact / Policy | Built from normal sections; Contact includes a Contact block (address, map link, chat, phone, opening hours) | Any section | Policy pages start from our legal templates (`localization.md`, who translates what) |

The fixed part is shown in the outline with a 🔒 icon and the label "Product details (always shown)". It can be selected and styled through its own settings but not deleted or moved below the footer.

### 7.4 Item (block) types

| Item | Used in | Content settings | Style choices |
|---|---|---|---|
| Heading | Hero, Image with text, most sections | Text (plain) | Size S/M/L (More options in some sections) |
| Text | Many | Rich text (bold, italic, link, list) | — |
| Small label | Hero, Image with text | Text, max 40 chars | — |
| Button | Hero, Image with text, Chat to order, FAQ | Label (max 30 chars), link | Primary / Secondary |
| Photo | Many | Image, focus point, alt text, optional link | — (ratio comes from the section and theme) |
| Product card | Product grid, Featured product | Product (from catalogue) | — (theme card style) |
| Collection tile | Collection list | Collection, optional photo | — |
| Testimonial | Testimonials | Quote, name, photo, rating, source | — |
| Question | FAQ | Question, answer | — |
| Point | Trust strip | Icon (fixed set), title, line | — |
| Message | Announcement bar | Text, link | — |
| Link list, Contact, Social | Footer | Links / contact / social accounts | — |

### 7.5 Section definitions (for the build)

Every section type is defined once, in code, with a schema. The editor builds the inspector from the schema, so adding a section never needs custom inspector UI. Sketch (Phase 3 `architecture.md` decides the final form; Zod 4 per the Decisions log):

```ts
defineSection({
  type: "hero",
  name: msg("section.hero.name"),            // translated label
  group: "banners",                           // Add-section menu group
  synonyms: msg("section.hero.synonyms"),     // search terms per language
  layouts: ["big-photo", "split", "text-only", "slides"],
  limits: { perPage: null },                  // header/footer: 1 and shared
  items: {
    label:   { min: 0, max: 1 },
    heading: { min: 1, max: 1 },
    text:    { min: 0, max: 1 },
    button:  { min: 0, max: 2 },
    photo:   { min: 0, max: 1, when: ["big-photo", "split"] },
  },
  settings: {
    height:  { kind: "preset", options: ["s", "m", "l"], level: "simple", when: ["big-photo"] },
    align:   { kind: "choice", options: ["left", "center"], level: "more" },
    overlay: { kind: "choice", options: ["none", "light", "dark"], level: "more",
               guard: "contrast" },
  },
  translatable: ["items.*.text", "items.*.label"],   // see localization.md
});
```

A stored section in a page document:

```json
{
  "id": "sec_8f2",
  "type": "hero",
  "layout": "split",
  "colors": "scheme-2",
  "settings": { "height": "m", "align": "left", "spaceAbove": "none", "spaceBelow": "m" },
  "visibility": { "phone": true, "desktop": true },
  "items": [
    { "id": "it_1", "type": "heading", "content": { "th": "…", "en": "…" } },
    { "id": "it_2", "type": "button", "content": { "th": "ช้อปเลย" }, "link": { "kind": "collection", "id": "col_all" }, "style": "primary" }
  ],
  "sample": false
}
```

Settings store **choices** ("m", "scheme-2"), never raw values (px, hex). The theme turns choices into values. This is what makes template switching and guardrails possible.

---

## 8. Styling guardrails (Decision, R6)

These rules are enforced by the editor, not by documentation. Owners cannot get around them at MVP.

| # | Guardrail | How it is enforced |
|---|---|---|
| G1 | **Colours come from schemes.** Each section picks one of the theme's colour schemes (usually 4). Text, buttons and backgrounds inside a section all come from that scheme | No per-item colour controls. The scheme picker shows swatches only |
| G2 | **Type comes from the font pair and fixed sizes.** No font, size or colour control on text | Text toolbar has no size/colour; headings have S/M/L at most |
| G3 | **Contrast is checked automatically.** When the owner makes a palette ("Make my own"), the editor generates schemes and checks every text/background pair (4.5:1 for body text, 3:1 for large text and buttons). Failing pairs are auto-adjusted (text switches to the scheme's dark or light text) and the owner sees "We adjusted this colour so text stays readable" | Contrast rules and auto-fix steps: `store-themes.md` |
| G4 | **Text over photos is always readable.** Hero "Big photo" forces an overlay strength that passes contrast on the photo's average brightness behind the text box | Overlay "None" is disabled if it fails, with the reason |
| G5 | **Photos keep their shape in grids.** Product cards, gallery grid and collection tiles use the theme's locked aspect ratio; photos are cropped with the owner's focus point, never stretched | No ratio control in grids. Focus point picker on every photo |
| G6 | **Layouts are picture choices.** No columns, direction, gap, width or position controls beyond named presets | Section schema (7.5) only exposes presets |
| G7 | **Spacing comes from presets** (None / S / M / L), mapped to the theme's spacing scale and density (Compact / Comfortable / Airy) | No numeric input |
| G8 | **One layout for every device** (section 9) | Only Show on Phone / Desktop |
| G9 | **Limits on counts** to keep pages calm: max 2 buttons in a hero, 7 top menu links, 20 FAQ questions, 12 gallery photos, 25 sections per page | Add buttons disable at the limit with the reason |
| G10 | **Text length guidance**: button labels max 30 characters (hard); headings soft warning after 60; announcement 2 lines on phone | Counters in inspector; Publish check lists overflow on 390px |
| G11 | **Images are optimised automatically**: resized at upload into fixed sizes (Decisions log: pre-generated images in R2); uploads over 10 MB are refused with a friendly message; HEIC from iPhones is converted | Upload pipeline |
| G12 | **The theme controls motion.** No animation settings at MVP except carousel/announcement rotation speed presets | Not exposed |

**Escape hatch for owners who need more:** none at MVP (no custom CSS, principle 3 in `CLAUDE.md`). If tests show a specific need (e.g. a mobile text-size step), we add it as a named preset, not as free control.

---

## 9. One layout for desktop and phone (Decision, R7)

- Every section is designed mobile-first and adapts by fixed rules (listed per section in 7.2): columns reduce (4 → 2), side-by-side becomes stacked, rows become swipe carousels, menus collapse. The owner does nothing.
- The **only** per-device setting is **Show on: Phone / Desktop**, in More options and in the action bar ⋯ menu. A section or item hidden on one device shows a 📱 or 🖥 badge in the outline and a faded look on the canvas of that device, with "Hidden on phone · Show" link.
- Hiding the same thing on both devices is the same as Hide (eye icon).
- Device toggle Desktop / Phone / Both (3.1). Edits made in either view change the same content.
- The Phone view in the editor uses a 390px frame. The Publish check also renders the page at 360px (small Android) and flags overflow (text wider than the screen, buttons cut off).
- **Test (H7):** whether owners need more phone tweaks. Candidates, in order: columns 1/2 for product grids on phones, a text-size step for hero headings, photo crop per device. Each would be a named preset with a 📱 badge.

---

## 10. Safety net: undo, autosave, versions, draft and live

### 10.1 Undo and redo (Decision, R8)

- **One undo history per store**, covering every change in the editor: content, layout, colours, Style tab, template switch, add/delete/move, hide/show.
- **Unlimited within an editing session**, and kept for **7 days** across sessions on the same device (stored with the draft), so closing the browser does not lose undo. After that, restore points (10.4) cover older history.
- Undo **survives saving and publishing**. Undoing after a publish changes the draft only; the owner publishes again to make it live (the Publish button shows the new change count).
- Grouping: a text editing session = 1 step; dragging a section = 1 step; a template switch = 1 step; an AI suggestion = 1 step (Later). Typing in an inspector text field groups keystrokes until the field loses focus or 1 s of no typing.
- Undo moves the canvas to where the change happened and briefly highlights it, so the owner sees what was undone.
- Changes outside the editor (products, prices in the catalogue, store settings) are **not** in the editor's undo. They have their own save/undo in the dashboard. A toast explains this the first time an owner edits a product from the editor's side drawer.
- Implementation note: Zustand + Immer patches (Decisions log) give small, invertible steps.

### 10.2 Delete always has Undo

Deleting a section, item or page shows a toast "Section deleted · Undo" (standard toast timing, `ui-system.md` section 27). No "Are you sure?" dialog for sections and items (undo is faster and safer). Deleting a **page** asks for confirmation (it can break links) and is still undoable.

### 10.3 Autosave (Decision, R9)

- Every change saves to the **draft** automatically, about 1 second after the last change, and immediately when leaving the page or switching tabs.
- There is **no Save button**. The status in the top bar always says the truth (3.1).
- **Offline:** changes keep working and are stored on the device; status says "Offline – changes kept on this device"; they sync when the connection returns. If the owner closes the tab while offline, the editor warns once.
- **Save failure:** retries with back-off; after 30 s shows a non-blocking banner "We can't save right now. Your changes are safe on this device. Don't close this tab." Never lose changes silently.
- Images upload in the background; the canvas shows the local image immediately with a small progress ring.

### 10.4 Version history (restore points) (Decision, R9)

Opened from the save status or the ⋯ menu. A side panel lists restore points, newest first, with plain-language descriptions:

```
Version history
● Now (draft, 5 changes not live)
○ Today 21:14 — Published                       [Restore]
○ Today 20:02 — Before switching template to "Soft Beauty" [Restore]
○ Yesterday 18:30 — Editing session: Home, About [Restore]
○ 12 Dec — First publish                         [Restore]
[ Restore last published version ]
```

- Restore points are created automatically: **every publish**, **before every template switch**, **before restoring** another version, **before AI changes** (Later), and **at the end of each editing session** (30 minutes without changes, or leaving the editor).
- The owner can also "Save this version" with a name ("Before Songkran sale").
- Clicking a restore point **previews** it on the canvas (read-only, with a banner "Viewing 12 Dec version · Restore this · Back to now"). Restore replaces the draft (one undo step; a restore point of the current draft is made first). It never touches the live site until the owner publishes.
- Retention (proposal): keep all restore points for 30 days, then one per day for 6 months, plus every named version and the last 10 publishes forever. Free on every plan (competitors charge or hide this, `editor-ux.md` section 4). Version history is free on every plan; it is not used to sell upgrades.
- Version history covers the editor (pages, sections, theme). Product data has its own history (Later).

### 10.5 Draft and live (Decision, R10)

- **Nothing the owner does in the editor reaches shoppers until Publish.** The live site keeps serving the last published version.
- Exceptions, which go live immediately because they are not design: product data, prices, stock and store settings from the dashboard. The editor states this in the product drawer: "Product changes go live right away."
- Before the first publish, the store has a **"Coming soon" page** (with the logo and a chat button) so shared links never show an error.

### 10.6 Preview and share

- **Preview** hides all editor chrome and shows the draft exactly as shoppers would see it, with a small floating bar: device switch, "Back to editing", "Share preview".
- **Share preview** creates a link to the draft (expires after 7 days, can be revoked) and offers: Copy link, Send to LINE (TH) or WhatsApp (ID), and a QR code to open it on the owner's own phone (persona success moment "the phone check"). The preview page shows a "Preview – not live yet" banner and is not indexed by search engines.

### 10.7 Publish flow

1. Owner clicks **Publish (5)**.
2. A dialog shows:
   - **What changed**, in plain words, grouped by page: "Home: changed the hero photo, added FAQ (3 questions). Style: new colours." Generated from the undo log, not a raw diff.
   - **Phone preview** of the first changed page (scrollable) and a "Preview all" link.
   - **Checks** (warnings, never blocks, except where marked): sample content left; empty sections; broken links; missing translations in a store language (`localization.md`); text overflow on a 360px phone; missing alt text (soft); missing store contact for the chat button (**blocks** the Chat to order section only, with "Add your LINE ID" fix link).
   - First publish only: store address (subdomain) confirmation and "Connect your own domain later" link. Custom domains come with Starter and above (17.6); on Free the link opens a short plan comparison, never a blocking screen.
3. **Publish** → the live site updates in seconds (target: under 10 s worldwide; cache purge per store). Success state: a short celebration (springy motion is allowed here, `docs/design-system.md` Motion), the live link, "Share your store" (LINE/WhatsApp/copy/QR).
4. **Changing your mind after publishing:** there is no special "Undo publish" and no time limit. The owner keeps editing as usual (undo still works across the publish) and publishes again, or opens Version history, restores any earlier published version and publishes it. The live site only changes when the owner presses Publish (founder decision, 2026-12-19).

Publishing a single page or scheduled publishing: **Later.**

### 10.8 One editor at a time

- If the same store is open in a second tab or by a second person (helpers are common in persona A's team), the second editor opens **read-only** with a banner: "Ploy is editing on another device. View only · Take over". "Take over" saves the other session's draft, then switches control (the other side sees "You were moved to view-only").
- Staff invites follow the plan (17.6). Roles beyond "can edit" are Later.

### 10.9 Template switch

- Style tab → Template → pick → **Try** shows the whole store with the new template and the owner's content (nothing saved). **Use this template** applies it.
- Before applying: a restore point. After applying: one undo step.
- What carries over and how layouts map when the new template lacks one: `store-themes.md`, "Template switching rules". The editor shows a short summary after switching: "2 sections changed layout because the new template doesn't have 'Mosaic'. Undo".

---

## 11. Onboarding hand-off into the editor

Onboarding itself is in `docs/design/flows.md` (written later). What the editor must support when the owner arrives:
- A store generated from onboarding answers: template, palette, font pair, category sample content, the owner's products if imported, and the store language(s).
- **First-visit guide:** 3 short tips anchored on the canvas (not a modal tour): "Click anything to change it", "Your changes save by themselves", "Press Publish when you're ready". Each tip closes on click and never returns. A "?" help button keeps them.
- A **setup checklist** in the dashboard, mirrored as a small card in the editor's empty inspector: Add your logo · Change the hero photo · Add 3 products · Add your LINE/WhatsApp · Publish. Checklist items tick themselves.
- Short in-editor help in the owner's language next to tricky controls (R14), e.g. a "?" next to Colours: "Each section uses one set of matching colours. Pick another set to make a section stand out."

---

## 12. Localization in the editor (summary; details in `localization.md`)

- **Editor UI language** (owner's choice: Thai, Indonesian, English) is separate from the **store language(s)**.
- If the store has 2+ languages, the top-bar language switcher sets which language the owner is editing. Translatable fields (7.5) show the content in that language; non-translatable choices (layout, colours, photos unless marked per language) are shared.
- A field with no translation shows the default-language text in grey with a "Needs translation" badge; the outline shows a dot on sections that need translation; the Publish check lists them.
- Inspector labels, picture-choice names, toasts and the add-section synonyms all come from translation files. UI must tolerate labels 30–50% longer than English: no fixed-width labels, wrap to 2 lines.
- Thai text editing in place must use Thai-aware line breaking on the canvas (renderer concern; `localization.md`).

---

## 13. Speed targets for the editor

Principle 6 in `CLAUDE.md`: the editor responds instantly.

| Interaction | Target (on a 2020-era laptop; phone targets ×2) |
|---|---|
| Hover outline appears | under 16 ms (one frame) |
| Click → selection + inspector shown | under 50 ms |
| Inspector change → canvas updated | under 100 ms |
| Text typing on canvas | no visible lag (under 16 ms per keystroke) |
| Add section → visible on canvas | under 200 ms |
| Template "Try" → full page re-rendered | under 1 s |
| Editor first load (cached) | under 3 s to interactive on a laptop; under 5 s on a mid-range Android on 4G |
| Autosave round trip | under 1 s (background; never blocks) |

How: the canvas renders sections from local state (Zustand), only the changed section re-renders; images use pre-generated sizes; the editor bundle is split so the phone editor doesn't load drag-and-drop libraries until needed. The storefront performance budget (JS ≤ 75 KiB target) is set in `tech-options.md` and is unaffected by the editor overlay, which is never shipped to the live site.

---

## 14. Accessibility

- Editor UI meets WCAG 2.1 AA (`ui-system.md`). All canvas actions are reachable by keyboard (4.6) and from the Sections tab, which is a proper tree for screen readers.
- Stores: the guardrails (contrast G3/G4, alt text prompts, heading order from section types, minimum 16px body on phones in themes) make stores accessible by default. The Publish check nudges for missing alt text.
- Reduced motion: carousels don't auto-rotate and celebratory motion is replaced by a simple fade when the OS asks for reduced motion.

---

## 15. Things the prototype test must answer

From `editor-ux.md` section 7, mapped to where this spec makes the call. Run with 5–8 sellers per country (Thailand and Indonesia), in their language, on their own phone and a laptop.

| Test | Task | Pass | If it fails |
|---|---|---|---|
| H1 Selection | Change the text of the hero's button | First try, laptop and phone | Switch to section-first click with a visible "Edit items" step |
| H2 Action bar | Change a section's colours | Uses action bar before inspector | Fine either way; keep both |
| H3 Add section | Add a FAQ section (asked in own language) | Under 2 minutes | Expand synonyms; rename groups |
| H4 Layout | Put two buttons side by side in the hero | Without help | Rename the layout choices; show a "2 buttons" thumbnail |
| H5 Simple | Complete all tasks | Without opening More options | Move the missed setting into Simple |
| H6 Words | Explain what "Colours 1–4" does | 6 of 8 explain it | Try "Look" or a local word |
| H7 Phone | Make the store look right on a phone | No need beyond Hide | Add the top candidate preset (section 9) |
| H8 Recovery | Undo a bad change after publishing | Without help | Make Version history more visible (top-bar button) |
| H9 Draft vs live | Explain whether shoppers see your edit yet | 6 of 8 correct | Stronger "Draft" labelling; preview banner |
| H11 Phone share | Who would edit mostly on a phone? | Data, not pass/fail | If high, move add-section on phone into MVP |
| H12 Outline | Do laptop owners use the Sections tab? | Data | If not, default to Pages tab |

H10 (chat onboarding vs template gallery) belongs to `flows.md`.

---

## 16. Acceptance criteria (for the Phase 2 prototype and Phase 3 build)

1. The canvas HTML of a page equals the live site's HTML for the same draft (automated snapshot test per section and layout, at 1440px and 390px).
2. An owner can select any item in at most 2 clicks/taps from the page.
3. No control in the editor accepts a raw colour, size or pixel value, except "Make my own" palette colours, which pass the contrast check.
4. Every section in section 7 renders correctly in every layout at 360px, 390px, 768px, 1280px and 1440px, in Thai, Indonesian and English sample content, including a 40% longer pseudo-translation.
5. Every editor action is undoable, including template switch and restore; a publish is reversed by restoring the previous published version and publishing again.
6. Killing the network mid-edit loses no change; closing and reopening the editor restores the draft and the undo history.
7. Nothing reaches the live site without Publish (except catalogue and settings, which say so).
8. Phone editor: every task in the 3.4 table can be done on a 390px screen with one thumb; all touch targets ≥ 44px.
9. The editor meets the speed targets in section 13 on a mid-range Android (e.g. a 2023 Samsung A-series) for phone tasks.

---

## 17. Buying, payments and plans in the editor

Source: approved decisions of 2026-12-19 (`CLAUDE.md` Decisions log). In short: buyers pay **the seller directly**, through the seller's own payment account (Thailand: Omise, Stripe TH or Pay Solutions; Indonesia: Midtrans or DOKU), with bank transfer and COD as labelled fallbacks. We never hold buyer money and take no cut. We earn a **monthly plan priced by checkouts** (Free 15, Starter 150, Pro 600, Growth 2,000 a month). The flows themselves (screens step by step) go into `flows.md`; this section fixes what the store pages contain and what the owner can change.

### 17.1 Ordering mode (store setting)

One setting decides every buy button in the store (product grid cards, featured product, product page, cart). It is in Store settings › Ordering and also as a link from those sections' inspectors.

| Mode | Buy buttons | Who it fits |
|---|---|---|
| **Checkout + chat** (default once a payment method is on) | Primary "Add to cart" / "Buy now"; secondary "Order via LINE" (TH) or "Pesan via WhatsApp" (ID) | Most sellers |
| **Checkout only** | "Add to cart" / "Buy now" | Brands that want every order paid online |
| **Chat only** (default until the owner sets up any payment) | "Order via LINE / WhatsApp" | Chat-first sellers (personas Ning, Bu Rina) |

Every mode produces a real **order** in our system, so the seller gets one order list and we can count checkouts fairly (17.5).

### 17.2 Checkout and order status pages (storefront, system pages)

Mobile-first, one page, guest only (no shopper account). Styled by the theme (`store-themes.md` section 9); the owner cannot add sections to it.

**Checkout page, top to bottom**
1. Contact: name, phone (required, country format per `localization.md`), email (optional by default).
2. Delivery: address form, postcode first (`localization.md` section 8); or "Pick up at the shop" if the owner offers it.
3. Delivery option: the owner's own rates at MVP. Set-up (Dashboard › Settings › Delivery) asks for the shop's city first, then offers ready-made zones the owner can edit (`docs/research/shipping.md`; suggested prices are to be checked in the interviews):

   | Thailand | Indonesia |
   |---|---|
   | A. Bangkok and vicinity (about ฿40 for 1 kg) | A. Same city (about Rp10.000) |
   | B. Rest of Thailand (about ฿60) | B. Same island (about Rp15.000) |
   | C. Islands and remote, optional | C. Other islands (about Rp30.000) |
   | | D. Remote (Papua, Maluku, NTT), optional, owner sets the price |

   Each zone has a price for the first kg and an optional price per extra kg. Also: "Free delivery above" (suggested ฿1,000 / Rp200.000, off by default), pick-up at the shop, and an optional COD fee (off by default). Courier booking through an aggregator (SHIPPOP in TH, Biteship in ID, KiriminAja as the Indonesian backup) is should-have and does not change this page.
4. Payment method, only the ones the owner switched on, in this order:

| Thailand | Indonesia |
|---|---|
| **PromptPay QR**, confirmed automatically (seller's Omise / Stripe TH / Pay Solutions) | **QRIS**, confirmed automatically (seller's Midtrans / DOKU) |
| Card, if the seller's gateway offers it | **Virtual account** (bank list from the gateway) |
| Bank transfer + slip upload, labelled "Confirmed by the shop" | Bank transfer + slip upload, labelled "Confirmed by the shop" |
| **COD** (cash on delivery) | **COD**, labelled "The shop will confirm by WhatsApp" |

5. Discount code field (only if the store has codes; Pro plan).
6. Order summary and total, then one primary button: "Place order" (COD, transfer) or "Pay ฿880" (QR, VA, card).

**Order status page** (also the page the LINE/WhatsApp order link opens):
- **QR payments:** a fresh, single-use QR for this order and exact amount, a 15-minute timer, and **"Save QR"** (a shopper on a phone can't scan their own screen: they save the image and open it in the bank app) plus "Pay with another app". An expired QR is never shown again; "Get a new QR" makes a new one.
- **Status in plain words:** "Waiting for payment" → "Paid. The shop has your order" (when the gateway confirms) → shipped. Transfer: "Slip received, the shop will check it". COD: "The shop will confirm your order on WhatsApp/LINE".
- Chat button to the shop, order number, summary, the owner's thank-you text.

**What the owner can change** (editor, Checkout and Order status pages): logo on/off, one reassurance line, email optional/required, order note on/off, terms checkbox on/off, thank-you text. Colours, fonts and corners come from the theme. Everything else is fixed, because checkout must stay short, fast and trusted.

**Payment set-up is not in the editor.** It lives in Dashboard › Settings › Payments (connect gateway, PromptPay ID or bank account, COD on/off). In the editor, the Checkout page shows a banner when nothing is set up: "Buyers can only order by chat until you set up payments. Set up payments →".

### 17.3 Chat orders

- "Order via LINE / WhatsApp" first creates an order (status "Waiting for the shop"), then opens the chat app with a prefilled message in the store language, e.g. "Hi! I'd like to order: 2 × Rose cream 50 ml (฿780). Total ฿880 incl. delivery. Order #1042: <order link>".
- The seller replies in chat as usual. In the order list they confirm it, which sends the buyer the order link with the payment QR (or confirms COD).
- The prefilled message text is editable in the Chat to order section (one template with fixed placeholders for items, total and link).

### 17.4 Editor preview of buying pages

The editor shows Cart, Checkout and Order status with a **sample cart** of the store's own products and a "Sample order" tag. The preview QR is a grey placeholder ("Shoppers see a real QR here"), never a scannable code. Test orders from Preview never count as checkouts.

### 17.5 Checkouts and plan usage in the editor

- A **checkout** is an order confirmed through the store, a chat-order link or our payment link: when paid (QR, VA, card), when a transfer is matched, or when a COD order is reconfirmed. Returns (capped) and cancellations within 7 days are credited back; record-only manual orders are free (`business-model.md` section 2).
- The editor itself shows no usage meter (that's the dashboard). Exception: a slim, dismissible top-bar notice at 80% and 100% of the month's checkouts, worded plainly: "You've used 120 of 150 checkouts this month. Extra ones cost ฿3 each, never more than ฿890."
- **We never block a checkout and never auto-upgrade.** No editor feature is locked because of usage.

### 17.6 What plans change in the editor

Plans differ by checkouts, not by editor features. The editor is the same on every plan, except:

| Item | Free | Starter | Pro | Growth |
|---|---|---|---|---|
| "Made with" badge in the footer | Shown, locked (tooltip "Remove it on Starter") | Removed | Removed | Removed |
| Custom domain (Publish dialog, Settings) | Our subdomain only | Yes | Yes | Yes |
| Premium templates | "Try" free; "Use" needs a one-off purchase (฿990 / Rp349,000) | Same | Included | Included |
| Staff who can edit (with the one-editor lock, 10.8) | Owner only | +1 | +3 | +10 |
| Discount codes (checkout field) | — | — | Yes | Yes |
| Pages, sections, products, languages, version history | Same on every plan | | | |

Locked items show a small tag ("Starter") and open a short plan comparison on click. No pop-ups, no countdowns, no blocking screens.

### 17.7 When the seller's own bill is late

From `business-model.md` 6c. **The store always stays online and keeps taking orders.**

| Days after due date | Editor |
|---|---|
| 1–14 | Normal, with a calm banner: "Your plan payment is due. Pay with PromptPay / QRIS →" |
| 15–30 | **Read-only**: the owner can view, preview and share, but not edit or publish. Banner explains why and how to pay; paying unlocks the editor at once |
| 31+ | Store moves to Free plan limits (badge back, own domain paused); the editor works again under Free |

Plan payment itself (PromptPay invoice by LINE in TH, Xendit Recurring or QRIS invoice in ID) happens in the dashboard, not in the editor.

---

## 18. Founder decisions (2026-12-19) and what is still open

**Decided**
1. **Phone editing at launch is edit only:** text, photos, layout and colour choices, reorder, hide, preview, publish, undo. No adding sections on a phone (3.4).
2. **Store languages:** one main language plus at most one extra (`localization.md` section 3).
3. **Chat button:** the floating chat button is not on by default; the owner adds it and sets their LINE ID or WhatsApp number. The Chat to order banner in starter templates stays hidden on the live site until a contact is set (7.2).
4. **Colours, Canva-style:** ready-made palettes first; "Make my own" is a secondary choice below them (6.5).
5. **Publishing works like everything else in the editor:** there is no time-limited "Undo publish". The owner undoes or changes anything, then publishes again; any earlier published version can be restored at any time (10.7).

6. **Delivery at launch:** owners set their own delivery prices (flat, by area, free above an amount). Courier booking comes later; shipping in Thailand and Indonesia is being researched (`docs/research/shipping.md`).
7. **Tax:** no tax calculation or "VAT included" line at launch; tax comes later.
8. **Machine translation** of owner text is included on every plan, with a fair-use monthly limit.
9. **Staff accounts follow the plans** (Starter +1, Pro +3, Growth +10), with the one-editor-at-a-time lock.

**Defaults we applied (not discussed; tell us if you disagree)**
- The hero "Slides" layout comes after MVP (faster pages, calmer design).
- "Also on Shopee / Lazada / TikTok Shop" links are allowed but **off by default**; the owner turns them on per store (7.2 Testimonials, 7.3 Product page).

**Still open**
- Which word owners understand for "Colours 1–4" (test H6 in the interviews).
- Whether phone-only owners are common enough to bring "add a section on phone" forward (test H11).
