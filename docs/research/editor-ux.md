# Editor UX research: what our store editor should be

Date: 2026-12-16. Status: final for Phase 1, desk research only.
Inputs: two research notes ([113] Shopify / Wix / Squarespace, and [114] Framer / Canva / Figma / mobile), checked against the product principles in `CLAUDE.md` [115].

**How to read this document**
- Numbers in [brackets] point to section 8. Sources [1]–[62] keep the numbering of note [113]. Sources [63]–[112] are note [114]'s sources [1]–[50].
- Fact-checked 2026-12-16; see the Verification log at the end.
- **Fact** means a source says it. **Interpretation** means it is our reading of the evidence.
- **Unverified** means we only saw a search snippet or could not open the page.
- Limits: nobody tested these products hands-on. Reddit was blocked for the research tools, and Canva's help centre refused automated reading. Local-language searches (Indonesian, Vietnamese, Thai, Malay, Filipino) found almost no SEA shop-owner discussion of these editors [113][114]. The "2-minute test" verdicts below are estimates from documented steps, not observed users.

---

## 1. Bottom line

1. Build a **section-first, canvas-first editor**: Shopify-style sections and blocks [2][4], edited by clicking on the live page, with controls next to the selection (like Wix Harmony's action bar) [25].
2. Use **one layout that adapts to phones by itself**. No free positioning and no separate mobile layout. Help pages and reviews show these as recurring causes of broken mobile layouts (Interpretation; no frequency data) [35][58][75][93]. At launch, "hide on mobile / desktop" is the only mobile override.
3. Offer layout as **named picture choices** ("2 buttons side by side"). Never show Group, Direction or auto-layout settings [21][103].
4. Styling comes only from **brand tokens**: color schemes and font pairs [5][46], plus an automatic contrast check. We found no competitor documentation of an automatic contrast check (Shopify's color page has none [5]; others not exhaustively searched) [113].
5. Make the **safety net part of the product**: autosave to a draft, a separate Publish button, undo that survives saves and AI edits, and free visual version history. Shopify, Shopify Canvas, Squarespace and Framer each fail part of this; Wix comes closest with autosave and Site History [12][40][46][56][57][67].
6. **Phone editing** copies Shopify's 2026 pattern: the store stays on screen and settings open in a bottom sheet [9]. At launch, phones get content edits plus reorder and hide.
7. Why this model: users break things in three places, which are mobile layout, layout concepts, and recovering from a mistake. Every competitor we could assess fails at least one of them (Wix Harmony is borderline or unverified on all three). Several choices are **hypotheses for the Phase 2 prototype test** (section 7).

---

## 2. Comparison table

Products: Shopify theme editor (with notes on Canvas, its AI editor that launched 1 Oct 2026 [10]), Wix (classic Editor, Studio, and Harmony, announced 21 Jan 2026 and rolled out in English over the following weeks [31]), Squarespace (Fluid Engine), Framer, and Canva Websites.

| | Shopify theme editor | Wix (Editor / Studio / Harmony) | Squarespace (Fluid Engine) | Framer | Canva Websites |
|---|---|---|---|---|---|
| **Selecting elements** | Outlined elements can be clicked, and a click opens their settings in the **sidebar**, away from the click. Right-click opens a menu of the section's or block's available actions; the toolbar offers duplicate, hide and remove [2]. Canvas: click any block, but selecting nested elements is limited [12] | Editor: click on the canvas [37]. Studio: a setting picks parent-first or child-first click, plus breadcrumbs [41]. Harmony: an **action bar above the selection** with context tools and an "Ask AI" button that opens a chat with Aria [25][27] | Click a block on the grid to get resize handles. Sections have "Edit Section" at the top right [54] | Click on the canvas or in the layer tree. Modifier keys reach nested items [66] | Click any element. It can be placed to the pixel [75] |
| **Adding sections** | "Add section" in the sidebar, with search. "Add section" buttons above and below the selected section in the preview [2]. Limits: 25 sections and 1,250 blocks per template, nesting up to 8 levels [4]. AI "describe the block" (first on Horizon themes, extended to all Theme Store themes on 10 Dec 2025) [18]. Canvas: you must ask Sidekick (the AI); even moving a section needs a prompt [12] | Harmony: Add Section panel (templates, ready sections, or AI) and Aria prompts [25][26]. Editor: Add Elements with free placement [35] | "Add Section" between sections opens a layout menu. "Add Block" inside a section [44][54]. Blocks snap to a 24-column desktop grid [52] | Insert menu for layers and assets (exact categories unverified). The AI agent can generate pages [63][68] | Templates and elements from the Canva library. Multi-page since 2025 (snippet, unverified) [78] |
| **Styling constraints** | Up to 21 **color schemes**. A section picks one whole scheme; templates have no free color fields. No contrast check mentioned [5]. Escape hatch: custom CSS [5] | Editor: free styling per element [30]. Harmony: Brand panel (palette, fonts, element styles) [25] | **Site Styles**: picking a theme changes fonts, colors and buttons together [46]. Grid snapping [52] | Free-form. Styles exist, but nothing stops bad choices (Interpretation) [114] | Free-form per element: font, size, color [75] |
| **Layers** | The sidebar is the tree: Header, Template and Footer groups, drag handles, eye icon [3]. Phone app has a searchable "layer map" [9]. Canvas: no layers panel [12] | Editor: Layers panel, one selection at a time [37]. Studio: search, rename, drag reorder, hide per breakpoint [41]. Harmony: Layers panel at bottom left [27] | None found (unverified) [113] | Full tree with a page switcher [63] | Layers panel exists (snippet, unverified) [114] |
| **Mobile preview and editing** | One responsive theme with a mobile **preview** toggle [1]. Mobile-only settings need code (Horizon reviews) [19]. Phone app rebuilt 17 Jun 2026: store visible, tap to select, compact sheet, layer map [9]. It can add, remove, edit and rearrange sections and blocks [61]. Canvas is desktop-only [11] | Editor: a **separate mobile layout** generated from desktop [34]. Harmony: desktop changes flow down; you can't move items between containers on mobile [29]. Studio breakpoints: desktop 1024+, mobile 320–1023 [43]. Phone: text, buttons, single images, background, publish; "not yet available for all users" [38] | **Separate mobile positions** and row count [45][53] on an 8-column mobile grid, with no tablet size [51][52][53]. Hiding blocks on mobile live since Sep 2025 [47]. Mobile: "some features are only available on a computer" [45] | Breakpoints inherit from the main one; each overrides what it needs [64]. The AI agent can draft breakpoints [65] | "Resize on mobile" toggle at publish, plus mobile preview. **No mobile editor** [75][77] |
| **Undo/redo and versions** | Undo survives desktop saves; phone saves "might clear" it, and saving changes to a rollout clears it [1]. No autosave (per Website Builder Expert) [56]. **No visual version history**, only a per-file code "Timeline", and that history is "finite" [57]. Canvas: an AI change **clears undo** [12] | Undo/redo [36]. Autosave (per Website Builder Expert) [56]. **Site History**: preview and restore any of the last 1,000 saved versions; restoring erases later changes and does not roll back CMS content [40]. Harmony has Site History in the Wix logo menu [27]; Harmony undo is not documented | Undo only before saving: "It's not possible to undo changes after saving" [46]. No autosave (per Website Builder Expert) [56] | Snapshots every 5 min for 4 h, hourly for 24 h, then daily. Old versions are **view-only**, so you restore by copy and paste [67] | Undo. Version history paid-only, up to 1,000 versions (snippet, unverified) [79] |
| **Draft vs publish** | Live theme is "Active", others "Draft". Saving the active theme changes the live store at once. Safe drafting means working on a copy [1][14]. Canvas: nothing goes live until you publish [12] | Save and Publish are separate [36] | Saving makes changes live (Interpretation from [46]) | Separate Publish step, optional staging, branching since 3.0 [67][69] | Publish to canva.site or your own domain (snippet) [77] |
| **First-run onboarding** | AI store builder from a short description, since 5 Mar 2025 [16]. Up to 3 free themes per description [17]. Or pick a Horizon preset (10) [15] | AI chat with **"Help me answer"** and Skip, then Regenerate, Tweak, **Shuffle colors**, **Shuffle layout**. An AI site **cannot switch** to a regular template [39]. A Harmony site cannot move to another Wix editor [25] | Blueprint: 9 steps (create account, name, brand personality, build homepage, add pages, color palette, font pair, AI assist, finishing touches and publish) [48]. AI templates that adapt to your industry since 30 Sep 2025 [49] | Prompt-first AI, with "Start without AI". The agent shows a plan, then builds [68] | 837 templates, per a review first written when Canva Websites was five months old (page updated Jan 2026; the count is likely outdated) [75] |

**Webflow, briefly:** it uses CSS classes and a box model, and review snippets describe a steep learning curve [74]. It has a limited "Content editor" role for clients, who can change text and images but not the design [72]. **Interpretation:** that role is a useful precedent for a locked "Simple mode".

---

## 3. What works for non-technical users

| Pattern | Evidence | Why it works (Interpretation) |
|---|---|---|
| Click the thing you see; its settings open next to it | Shopify inspector outlines on hover and opens settings on click [2]. Wix Harmony shows an action bar right above the selected element [25] | It matches how owners edit a photo in Instagram or WhatsApp. Harmony's placement is better than Shopify's distant sidebar |
| "+" between sections | Shopify shows "Add section" above and below the selected section [2]. Squarespace puts "Add Section" between sections [44] | The owner adds a section where they want it, without needing to know a library panel exists |
| Whole-scheme styling instead of per-element colors | Shopify sections pick one of up to 21 color schemes [5]. Squarespace Site Styles change fonts, colors and buttons together [46] | Owners can't create clashing colors one element at a time |
| Grid snapping and setup checklists | Website Builder Expert credits Squarespace's grid guidelines and checklists for helping beginners (affiliate site; "54 user tests" with no participant details) [56] | Alignment is automatic |
| Forgiving AI onboarding | Wix: "Help me answer", Skip, Regenerate, Shuffle colors, Shuffle layout [39] | A bad result costs one tap. The question-by-question chat feels like WhatsApp, Zalo or LINE |
| Phone editing with the store still visible | Shopify's rebuilt phone editor: tap a section on the store, settings in a compact bottom sheet, a searchable layer map, and an AI that already knows what is selected [9] | The owner never loses sight of the result. This is the best phone pattern found |
| Section list with drag handles and hide per device | LadiPage (Vietnam): move up/down, hide on mobile/desktop [96][98]. EasyStore (Malaysia): sidebar list with drag to reorder [100] | Simple structure editing that SEA tools already use |
| Restoring an earlier version | Wix Site History restores saved versions (snippets) [40] | Mistakes become reversible |
| A preview link to share | Shopify's phone app shares a preview link that expires after 2 days [61][84] | Fits the habit of sending things to a partner on WhatsApp for approval |
| A content-only role | Webflow "Content editor" [72]. Wix phone editing is limited to content [38] | It proves a locked, safe editing mode is workable |

---

## 4. Where users get lost or break things

The evidence comes from help-centre troubleshooting pages, Theme Store reviews, vendor forums and designer blogs. No SEA owner forums were searched (see the evidence gaps in section 7).

1. **Separate or free-form mobile layouts drift and break.** This is the biggest failure.
   - Wix keeps help pages on why the live mobile site differs from the editor: text wrapping, overlapping text boxes, side-by-side elements shifting [35].
   - A Wix troubleshooting page (updated 12 Feb 2026) lists three recurring problems: elements in the wrong place, empty gaps, and desktop elements hidden on mobile [58].
   - Freelance sites list paid "fix my Wix mobile view" gigs (not counted) [62]. **Interpretation:** there is a paid repair market. That is a signal, not a measured failure rate.
   - Wix Studio lists six reasons the editor can differ from the live site [42].
   - Squarespace stacks mobile blocks in the order they were **added**, not the order on screen [53]. A tablet-width spacing gap needs code to fix [51].
   - Canva's own help says overlapping elements shrink and ungrouped elements separate on mobile (snippet) [76]. A reviewer found that desktop edits "spoil the mobile site", and there is no mobile editor to fix it [75].
   - LadiPage's separate "Adaptive" mode starts the mobile page blank. Each view must be published on its own, or the unpublished one shows a 404. Hiding in one view doesn't hide in the other, and you can't switch modes back [93][95].
2. **Mobile-only fixes need code (Shopify).** Horizon, Shopify's 2025 flagship theme, has 35% positive reviews (76 of 217). The main complaints are that updates break customizations and that mobile-specific settings need code [19][20].
3. **Layout concepts and naming.**
   - Putting two buttons side by side needs "add a Group block, set Direction to horizontal" [21].
   - A merchant searched for "Collapsible row", but the block is called "Accordion" and sits under Layout [22].
   - Jargon such as breakpoints and overrides is why a reviewer calls Framer "not beginner-friendly". That reviewer sells a competing tool [70].
   - Webflow review snippets tie its difficulty to CSS knowledge [74].
4. **No safety net.**
   - Squarespace: "saving is permanent", and a style reset can't be undone after saving [46].
   - Shopify: no visual history, only per-file code history [57]. Its advice is to duplicate the theme as a backup [7][57].
   - Squarespace and Shopify have no autosave (per Website Builder Expert) [56].
   - LadiPage: Ctrl+Z after deleting a section works only before you save. The 30-day activity log doesn't restore anything [96][97].
   - Framer: restoring means copying and pasting from a view-only snapshot [67].
5. **AI and manual editing fight each other.** TechRadar names this as a common user problem [32]. In Shopify Canvas, an AI change clears undo [12].
6. **Dead ends.**
   - A Wix AI-built site can't switch to a template [39].
   - An Indonesian review says a classic Wix template can't be swapped without starting over (date unknown; possibly outdated) [59].
   - A Harmony site can't move to another Wix editor [25].
   - Canvas themes stop getting theme updates [12].
7. **Too many options, and hidden controls.**
   - Website Builder Expert says Wix's many options "may feel overwhelming" [56].
   - Figma-style modifier clicks and right-click lists depend on memory, and don't exist on phones [101].
   - Canva's phone app hides lock and layer order in menus [81].
8. **Mode errors on phones.** In Canva's phone app, tapping text often selects it without opening the keyboard, so users move it by accident [81].
9. **Little local-language help.**
   - Wix Harmony is English-only [26].
   - Shopify's admin has Indonesian, Malay, Thai and Vietnamese, but not Filipino [24].
   - Squarespace's interface languages are unverified [113].

**2-minute test (Interpretation: estimates from documented steps, not observed users) [113][114]**

| Task | Shopify (desktop) | Wix Editor | Wix Harmony | Squarespace | Framer | Canva |
|---|---|---|---|---|---|---|
| Change hero text or photo | Pass | Pass | Pass | Pass | Likely pass | Pass |
| Change brand color site-wide | Pass if they find Theme settings > Colors | Borderline | Pass | Pass | n/a | n/a |
| Add a products section | Pass | Borderline (free placement) | Pass | Pass | Likely fail | Pass (no real product grid; no ecommerce [75]) |
| Two buttons side by side | **Fail** [21] | Pass on desktop, mobile risk [35] | Unverified | Pass on desktop, re-check mobile [53] | n/a | n/a |
| Fix a mobile-only problem | **Fail** (code) [19] | **Fail-prone** [35][58] | Borderline [29] | **Fail-prone** [51][53] | Fail [64][70] | Fail [75][76] |
| Recover after a bad save | **Fail** [57] | Pass [40] | Pass | **Fail** [46] | Copy-paste only [67] | Paid only (unverified) [79] |

**Interpretation:** simple content edits pass everywhere. Side-by-side layout, mobile-only fixes and recovering from a mistake fail in at least two products each. Those are the places our builder can win.

---

## 5. Figma patterns for shop owners

| Pattern | Verdict | Why, for our users |
|---|---|---|
| Parent-first click (double-click to go deeper) [101] | **Adapt** | Owners expect to click the thing they see. The first click selects the block under the cursor; a breadcrumb ("Hero section > Button") goes up a level |
| Deep select with Ctrl/Cmd-click [101] | **Avoid** | It relies on a hidden key, doesn't work on touch screens, and our structure is shallow |
| Right-click "Select layer" list [101] | **Avoid** | Right-click is little known among chat-app users and doesn't exist on phones. Use the breadcrumb instead |
| Keyboard tree navigation (Enter, Shift+Enter, Tab, Esc) [101] | **Borrow as-is, hidden** | Costs nothing, helps power users, never required |
| Hover highlight synced between page and layers [106] | **Borrow as-is** | An outline plus a label ("Products") on hover. Shopify does the same [2] |
| Full layers panel (deep nesting, type icons) [106] | **Adapt** | Two levels only (sections, then blocks), plain names, drag handle, eye icon. Shopify's phone "layer map" is the precedent [9]. Hidden by default |
| Properties panel with minimal labels [102] | **Adapt** | Figma itself had to restore labels for accessibility [102]. Always show plain labels in the owner's language. Presets first (Small / Medium / Large); numbers behind "More options" |
| Floating panels [102] | **Avoid; borrow the lesson** | Figma reversed floating panels after beta users said they cramped the canvas [102]. Use fixed panels plus a "Preview" button that hides all chrome |
| Auto layout (direction, gap, hug/fill/fixed) [103] | **Adapt, invisible** | Every block uses it under the hood so mobile works by itself. Show only columns, spacing presets and alignment. Never show hug/fill/fixed |
| Absolute positioning and constraints [103] | **Avoid** | It is the root cause of the Canva and LadiPage mobile breakage [75][76][93] |
| Components and instances; "detach" [104] | **Adapt** | "Global sections" (header, footer, announcement bar) with a banner: "Changes here appear on every page". Never use the words detach, push or override. Figma's own lesson says detaching can't be undone [104] |
| Variants [102][104] | **Adapt** | "Style A / B / C" thumbnails for each section type, which is also how named layouts are offered |
| Color and text styles | **Adapt** | Brand colors and a font pair, set once. Color pickers show palette swatches only by default [114] |
| Snapping guides and distance measuring [107] | **Adapt, narrow** | Only a drop line when dragging a section or block. No pixel measuring, because there is no free positioning |
| Smart selection / Tidy up | **Avoid** | Spacing comes from presets |
| Standard shortcuts (Ctrl+Z, Ctrl+S, Delete, Ctrl+D) [108] | **Borrow** | Tooltips show them; never required. Shopify publishes the same set [1] |
| Live multiplayer cursors [111] | **Avoid at launch** | Our owners mostly work alone. Later, a simple "Ani is editing this section" lock |
| Comments pinned to the canvas [105] | **Adapt later** | A "share preview to WhatsApp" link fits better first [61]. Pinned comments only when a helper or freelancer is invited |
| Infinite canvas with side-by-side frames [63] | **Avoid** | Show one scrolling page exactly like the live site (true WYSIWYG [115]), with an optional phone preview next to it |

---

## 6. Mobile editing: what's realistic on a phone vs a laptop

**What the market does today (facts)**
- **Shopify** (rebuilt 17 Jun 2026) has the most capable phone editor [9]:
  - the store stays on screen;
  - you tap to select, and settings open in a compact sheet;
  - a layer map shows the structure;
  - the AI already knows what you selected.
  - You can add, remove, edit and rearrange sections and blocks [61], and generate, preview and publish a theme [14].
  - Saving on a phone "might clear" undo [1]. The opened pages don't say how publishing or undo work on a phone [114].
- **Wix:** on a phone you can change text, buttons, single images and backgrounds, undo, and publish. Galleries and dynamic content are not supported, and the feature is "not yet available for all users" [38].
- **Squarespace:** the app works, but "some features require a computer" [45].
- **Canva:** full design tools on the phone. The problems are text-tap mode errors, hidden tools and poor precision [81].
- **Phone editing not found:** Shopify Canvas (desktop-only) [11], LadiPage and EasyStore [114].
- **Demand signal (Canva's own figures):** Canva reports nearly 1 million websites published per month, and websites show the fastest mobile adoption in its suite [80].

**Interpretation: phone vs laptop split for our editor**

| Task | Phone at launch | Laptop |
|---|---|---|
| Edit text, swap photos, change prices and product details | Yes. An explicit "Edit text" button opens the keyboard, avoiding Canva's mode error [81] | Yes, edited in place on the page |
| Reorder or hide sections | Yes. Up/down buttons or drag handles in the section list, since touch drag on the page scrolls it [89] | Yes. Drag on the page plus the list |
| Hide on mobile or desktop | Yes | Yes |
| Add a section | Later. Build the phone screen on the same bottom-sheet model so it can be added without a redesign [114] | Yes. "+" between sections |
| Change theme, color scheme or font pair | Pick from presets only | Yes |
| Preview, share a preview link, publish, undo, restore a version | Yes | Yes |
| Onboarding and marketplace product import | Yes (chat-style flow suits phones) | Yes |
| Advanced settings | No | Yes, behind "Advanced" |

**Open question:** we found no SEA data on how many sellers would edit only from a phone [114]. This affects the beachhead decision and the build order. Ask it in the Phase 2 tests.

---

## 7. Design principles and recommendations for our editor

Each recommendation lists its evidence. **Status** is either **Decide** (strong evidence and consistent with our principles [115]) or **Test (H#)** (a hypothesis to check in the Phase 2 prototype).

### Principles
1. **Click what you see.** Every edit starts on the live page, not in a form [2][25].
2. **Structure prevents breakage.** Sections, blocks and automatic layout; no pixel positioning [75][93][103].
3. **One layout, two screens.** Desktop and mobile come from the same content, with very few device overrides [35][58][93].
4. **Every mistake is reversible.** That includes AI edits and edits that were saved or published [12][46][57].
5. **Plain words, in the owner's language.** No design or developer jargon [22][70][74].
6. **AI assists; it doesn't take over.** AI edits are normal, visible, undoable steps [12][32].

### Recommendations

| # | Area | Recommendation | Evidence | Status |
|---|---|---|---|---|
| R1 | **Selection model** | Hovering outlines the section and shows its name. A click selects the block under the cursor. A breadcrumb chip ("Section") goes up a level. Text editing is a separate, visible state: second click on desktop, "Edit text" button on phones. Keyboard navigation and shortcuts exist but are never required | Shopify hover and click [2]. Figma parent-first fails recall [101]. Canva phone mode error [81]. Wix Studio needed a parent/child-first setting [41] | **Test (H1):** owners can select and edit a button inside a section on the first try, on desktop and phone |
| R2 | **Controls placement** | A small action bar next to the selection: the most common actions plus "Ask AI". Fuller settings open in a fixed right-hand inspector on laptops and a bottom sheet on phones | Harmony's action bar [25]. Shopify's distant sidebar [2]. Shopify's phone bottom sheet [9]. Figma's fixed-panel lesson [102] | Decide the layout. **Test (H2):** owners use the action bar before the inspector |
| R3 | **Add-section flow** | A "+" between sections opens a picture menu grouped by purpose (Banner, Products, Reviews, WhatsApp contact). Search understands local-language synonyms ("FAQ / accordion / tanya jawab / câu hỏi thường gặp"). "Describe it" (AI) is a secondary tab | Shopify and Squarespace "+" between sections [2][44]. The "Accordion" naming miss [22]. AI results are unpredictable [114] | Decide the "+" pattern. **Test (H3):** owners find an FAQ section in their own language in under 2 minutes [113][114] |
| R4 | **Layout choices** | Each section type offers named picture layouts ("Image left / text right", "2 buttons side by side") plus a Shuffle button. Group, Direction and auto-layout controls are never shown | Two buttons side by side needs a Group block in Shopify [21]. Wix Shuffle layout [39]. Figma variants [102][104] | **Test (H4):** owners put two buttons side by side without help |
| R5 | **Inspector: Simple vs Advanced** | Simple (default) shows content, a style picker (A/B/C), color scheme, and presets (Small / Medium / Large). Advanced, behind "More options", shows spacing steps, alignment and per-device options. Labels are always visible and in the owner's language. No raw CSS at launch | CLAUDE.md principle 1 [115]. Figma restored labels [102]. Webflow's "Content editor" role [72]. Wix "may feel overwhelming" [56] | Decide. **Test (H5):** owners finish the core tasks without opening Advanced |
| R6 | **Styling guardrails** | Brand palette generates a fixed set of section color schemes. Font **pairs**, not single fonts. An automatic contrast check blocks unreadable text and background pairs. Color pickers show palette swatches by default | Shopify schemes [5]. Squarespace Site Styles [46]. No contrast check found in competitors [5][113] | Decide. **Test (H6):** owners understand "color scheme" (or a better local word) [113] |
| R7 | **Mobile model** | One layout adapts to phones automatically. At launch the only override is "hide on mobile / desktop", marked with a phone or laptop badge and a "Same on both" reset. Desktop and phone previews can sit side by side | Separate layouts drift [35][58][53]. LadiPage Adaptive traps [93][95]. Shopify needs code for mobile-only settings [19] | Decide "one layout". **Test (H7):** whether owners need more mobile tweaks. Candidates from [113] are columns 1/2, a text-size step and image crop; [114] would start with hide only |
| R8 | **Undo** | Unlimited undo that survives Save and Publish. Each AI change is one undo step, with a before/after preview | Canvas AI clears undo [12]. LadiPage undo lost on save [96]. Shopify phone save may clear undo [1] | Decide |
| R9 | **Autosave and versions** | Autosave every change to a draft. Free visual version history with plain restore points ("Yesterday 21:14, before you changed the banner"), one-tap restore, and "Restore last published" | Squarespace "saving is permanent" [46]. Shopify code-only Timeline [57]. Framer copy-paste restore [67]. Canva history paid-only (unverified) [79]. Wix Site History [40] | Decide. **Test (H8):** owners recover from a bad change without help |
| R10 | **Draft vs publish** | Edits never go live until the owner taps Publish. Publish shows a short summary of what changed and a phone preview. "Undo publish" is available for a limited time after publishing. Preview links can be shared to WhatsApp | Shopify saves the active theme straight to live [1]. Wix keeps Save and Publish separate [36]. Shopify preview links [61] | Decide. **Test (H9):** owners understand the draft vs live difference |
| R11 | **Theme updates** | Store owner content is kept separate from theme code. Updates and template switches never overwrite content, and owners can switch templates at any time | Horizon updates break customizations [19][20]. Wix dead ends [25][39][59] | Decide (architecture) |
| R12 | **Onboarding** | Chat-style questions with "Help me answer" and Skip. Import products from the marketplace. Show 3 generated designs with Shuffle colors / Shuffle layout | Wix AI onboarding [39]. Shopify gives up to 3 themes per description [17]. Squarespace Blueprint takes 9 steps [48] | **Test (H10):** chat-style onboarding vs a template gallery for this group [113] |
| R13 | **Phone editing** | Shopify-style store-on-screen plus bottom sheet. Launch with content edits, reorder and hide. Add-section comes later on the same model | Shopify 2026 [9][61]. Wix content-only [38]. Canva mode errors [81] | Decide the model. **Test (H11):** the share of owners who mainly edit from a phone [114] |
| R14 | **Help** | Short tips inside the editor in the owner's language, instead of relying on a help centre | Competitors' local-language material is mostly code docs and affiliate reviews [113]. Harmony is English-only [26] | Decide |
| R15 | **Layers panel** | An "Outline" with two levels (sections, then blocks), hidden by default. Plain names, drag handle, eye icon | Shopify tree and layer map [3][9]. Canvas criticized for having none [12]. Figma's full tree is too deep [106] | **Test (H12):** whether owners open it at all |

### How to test (Phase 2)
- Run a moderated test with 5 to 8 sellers per beachhead country, as both researchers recommend [113][114]. Use the same tasks: change the hero, add a products section, put two buttons side by side, check and fix the phone view, recover from a bad change, and publish.
- Run the tasks on Shopify (desktop and app), one local tool (LadiPage or EasyStore), and our prototype.
- Also ask: do owners pay freelancers to fix their store's mobile view? That would confirm the Fiverr signal [62] locally.

### Evidence gaps
- **No SEA owner voices.** Facebook groups, YouTube and TikTok comments, and local forums (Kaskus, Pantip, Webtretho, Lowyat) were not searched. Thai, Malay and Tagalog searches were not run in note [114].
- **Unverified:**
  - Canva's mobile resize, page and section limits, and paid history (help centre returned 403) [76][78][79]
  - Squarespace version history and interface languages
  - Wix Harmony undo and phone editing
  - Webflow breakpoint details
  - Shopify phone publish and undo behavior [113][114]
- **No independent usability study** with participant data was found. Website Builder Expert's "54 user tests" gives no participant details [56].
- **Shopify Canvas evidence is thin:** one hands-on review [12] plus launch coverage.

---

## 8. Sources

All accessed 2026-12-16 unless stated. [1]–[62] match note [113]. [63]–[112] are note [114]'s sources [1]–[50] plus 62; four duplicates point back to the earlier number.

**Shopify**
1. Shopify Help Center, "Theme editor layout and features", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/features-overview
2. Shopify Help Center, "Customizing themes with the preview inspector", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/preview-inspector
3. Shopify Help Center, "Customizing sections in the theme editor", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/customizing-sections
4. Shopify Help Center, "Sections and blocks", undated. https://help.shopify.com/en/manual/online-store/themes/theme-structure/sections-and-blocks
5. Shopify Help Center, "Customizing colors in the theme editor", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/color-settings
6. Shopify Help Center, "Using Sidekick in the theme editor", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/sidekick
7. Shopify Help Center, "Theme editor" overview, undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor
8. Shopify Developer Community, "New Shopify Theme Editor?", 20–25 Mar 2026. https://community.shopify.dev/t/new-shopify-theme-editor/32501
9. Shopify Changelog, "Online store editor with Sidekick on mobile", 17 Jun 2026. https://changelog.shopify.com/posts/online-store-editor-with-sidekick-on-mobile
10. Shopify News, "Introducing Canvas", 1 Oct 2026. https://www.shopify.com/news/introducing-canvas
11. TechCrunch, "Shopify debuts Canvas, a way to build online stores by chatting with AI", 1 Oct 2026. https://techcrunch.com/2026/10/01/shopify-debuts-canvas-a-way-to-build-online-stores-by-chatting-with-ai/
12. Ask Phill (agency), "Shopify Canvas Editor" hands-on review, 7 Oct 2026. https://askphill.com/blogs/blog/shopify-canvas
13. Shopify Editions Fall '26, undated (Fall 2026). https://www.shopify.com/editions/fall2026
14. Shopify Editions Winter '26, undated. https://www.shopify.com/editions/winter2026
15. Shopify News, "Summer '25 Edition" (merchant), 21 May 2025. https://www.shopify.com/news/summer-25-edition-merchant
16. Shopify Changelog, "AI store generator tool", 5 Mar 2025. https://changelog.shopify.com/posts/ai-store-generator-tool
17. BetaKit, "Shopify merchants can now prompt AI to design a store theme", 5 Mar 2025. https://betakit.com/shopify-merchants-can-now-prompt-ai-to-design-a-store-theme/
18. Shopify Changelog, "AI block generation for all Theme Store themes", 10 Dec 2025. https://changelog.shopify.com/posts/ai-block-generation-for-all-theme-store-themes
19. Shopify Theme Store, Horizon reviews page (35% positive, 217 reviews), accessed 2026-12-16. https://themes.shopify.com/themes/horizon/presets/horizon/reviews
20. PageFly, "Shopify Horizon theme" review, 7 Jul 2026. https://pagefly.io/blogs/shopify/shopify-horizon-theme
21. Shopify Community, "Idk what I'm doing honestly", 24 Nov 2025. https://community.shopify.com/t/idk-what-im-doing-honestly/576817
22. Shopify Community, "Horizon Theme - Missing Collapsible Row Block and Limited Product Page Customization", 5–7 Jul 2026. https://community.shopify.com/t/horizon-theme-missing-collapsible-row-block-and-limited-product-page-customization/645828
23. Shopify Community, "New theme editor inquiry - Not for beginners like me", 31 Jul–4 Aug 2025. https://community.shopify.com/t/new-theme-editor-inquiry-not-for-beginners-like-me/552662
24. Shopify Help Center, admin languages, undated. https://help.shopify.com/en/manual/your-account/languages

**Wix**
25. Wix Help Center, "Introducing the Wix Harmony Editor", updated 2026-10-20. https://support.wix.com/en/article/introducing-the-wix-harmony-editor
26. Wix Help Center, "About the New Wix Harmony Editor", updated 2026-06-16. https://support.wix.com/en/article/about-the-new-wix-harmony-editor
27. Wix Help Center, "Wix Harmony Editor: A Guided Tour", updated 2026-10-22. https://support.wix.com/en/article/wix-harmony-editor-a-guided-tour
28. Wix Help Center, "Wix Harmony Editor: About the AI Tools", updated 2026-10-11. https://support.wix.com/en/article/wix-harmony-editor-about-the-ai-tools
29. Wix Help Center, "Wix Harmony Editor: Adjusting Your Site for Mobile", updated 2026-09-08. https://support.wix.com/en/article/wix-harmony-editor-adjusting-your-site-for-mobile
30. Wix Help Center, "The Difference between Wix Editor and Wix Harmony", updated 2026-08-04. https://support.wix.com/en/article/wix-harmony-editor-the-difference-between-wix-editor-and-wix-harmony
31. Search Engine Journal, "Wix introduces Harmony AI website builder", 21 Jan 2026. https://www.searchenginejournal.com/wix-introduces-harmony-ai-website-builder/565505/
32. TechRadar, "Wix launches Harmony – a hybrid approach to vibe coding and visual design", 22 Jan 2026. https://www.techradar.com/pro/website-building/wix-launches-harmony-a-hybrid-approach-to-vibe-coding-and-visual-design
33. Wix Help Center, "Wix Vibe: About Versions", updated 2026-09-15. https://support.wix.com/en/article/wix-vibe-about-versions
34. Wix Help Center, "Wix Editor: About the Mobile Editor", updated 2026-02-12. https://support.wix.com/en/article/about-the-mobile-editor
35. Wix Help Center, "Wix Editor: Alignment Issues on Your Live Mobile Site", updated 2026-02-13. https://support.wix.com/en/article/wix-editor-alignment-issues-on-your-live-mobile-site
36. Wix Help Center, "Using the Editor Top Bar", updated 2026-07-20. https://support.wix.com/en/article/using-the-editor-top-bar
37. Wix Help Center, "Wix Editor: Using the Layers Panel", updated 2026-02-11. https://support.wix.com/en/article/wix-editor-using-the-layers-panel
38. Wix Help Center, "Wix Editor: Editing Your Site on Your Mobile Device", updated 2026-12-11. https://support.wix.com/en/article/wix-editor-editing-your-site-on-your-mobile-device
39. Wix Help Center, "Wix Editor: Creating an AI-Generated Site", updated 2026-07-20. https://support.wix.com/en/article/wix-editor-creating-an-ai-generated-site
40. Wix Help Center, "Viewing and Managing Your Site History" and "Limitations of Restoring a Saved Version of Your Site", search snippets only (details unverified). https://support.wix.com/en/article/viewing-and-managing-your-site-history ; https://support.wix.com/en/article/restoring-a-saved-version-of-your-site
41. Wix Help Center, "Studio Editor: Using the Layers Panel", undated. https://support.wix.com/en/article/studio-editor-using-the-layers-panel
42. Wix Help Center, "Studio Editor: Troubleshooting Differences Between the Editor and the Live Site", updated 2026-10-05. https://support.wix.com/en/article/studio-editor-troubleshooting-differences-between-the-editor-and-the-live-site
43. Wix Help Center, "Studio Two Editor: Working with Breakpoints", updated 2026-11-13. https://support.wix.com/en/article/studio-two-editor-working-with-breakpoints

**Squarespace**
44. Squarespace Help Center, "Editing your site with Fluid Engine", updated 2026-07-16. https://support.squarespace.com/hc/articles/6421525446541
45. Squarespace Help Center, "How will my site appear on mobile devices?", undated. https://support.squarespace.com/hc/en-us/articles/205815398-How-will-my-site-appear-on-mobile-devices
46. Squarespace Help Center, Site Styles (7.1), updated 2026-08-17. https://support.squarespace.com/hc/articles/205815788
47. Squarespace Blog, 2025 product refresh, 30 Sep 2025. https://www.squarespace.com/blog/squarespace-refresh-2025-product-releases
48. Squarespace Blog, "Starting a website with Squarespace Blueprint", updated 30 Sep 2025. https://www.squarespace.com/blog/starting-a-website-with-squarespace-blueprint
49. Squarespace Blog, "Squarespace AI website templates", 30 Sep 2025. https://www.squarespace.com/blog/squarespace-ai-website-templates
50. Squarespace, Fluid Engine product page, undated. https://www.squarespace.com/websites/fluid-engine
51. Will Myers, "Fixing the tablet spacing problem in Squarespace Fluid Engine", updated 3 Aug 2026. https://www.will-myers.com/articles/fixing-the-tablet-spacing-problem-in-squarespace-fluid-engine
52. Launch the Damn Thing, "Fluid Engine Update: Love it or Hate it?", updated 5 Feb 2024. https://launchthedamnthing.squarespace.com/blog/fluid-engine-update
53. Big Cat Creative, "How to customize your mobile design in Squarespace 7.1 with Fluid Engine", undated. https://www.bigcatcreative.com/blog/squarespace-customize-mobile
54. Big Cat Creative, "How to edit in Squarespace 7.1 with Fluid Engine", undated. https://www.bigcatcreative.com/blog/squarespace-fluid-engine-tutorial
55. Dozro, "Squarespace Fluid Engine – Problems and Solutions", undated. https://dozro.squarespace.com/squarespace/fluid-engine-squarespace

**Cross-platform and follow-up**
56. Website Builder Expert, "Easiest Website Builders", updated 25 Mar 2026 (affiliate site; claims 54 user tests, no participant details). https://www.websitebuilderexpert.com/website-builders/easiest/
57. Shopify Help Center, "Editing theme code", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code
58. Wix Help Center, "Wix Editor: Troubleshooting Layout Issues on Your Mobile Site", updated 2026-02-12. https://support.wix.com/en/article/wix-editor-troubleshooting-layout-issues-on-your-mobile-site
59. WebsitePlanet (Indonesian), Wix review, first published 27 Aug 2017, latest update date not shown (affiliate site). https://www.websiteplanet.com/id/website-builders/wix/
60. Shopify Help Center (Indonesian), "Mengedit kode tema", undated. https://help.shopify.com/id/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code
61. Shopify Help Center (Vietnamese), "Trình chỉnh sửa cửa hàng trực tuyến dành cho ứng dụng Shopify", undated. https://help.shopify.com/vi/manual/shopify-admin/shopify-app/mobile-online-store
62. Fiverr, gig listings offering to fix Wix mobile layouts, undated; seen in search results only, not opened or counted. https://fiverr.com/annacomme/fix-wix-mobile-view

**Framer, Webflow, Canva**
63. Framer Academy, "Framer interface", 15 Sep 2026. https://www.framer.com/academy/lessons/framer-interface
64. Framer Academy, "Breakpoints", 27 Apr 2025. https://framer.com/academy/lessons/breakpoints
65. Framer Academy, "Making a site responsive using agents", 15 Sep 2026. https://www.framer.com/academy/lessons/making-a-site-responsive-using-agents
66. Framer Academy, "Framer fundamentals: interacting with layers", 4 Mar 2025. https://www.framer.com/academy/lessons/framer-fundamentals-interacting-with-layers
67. Framer Help, "How can I revert to a previous working version of my file?", updated 15 Sep 2026. https://www.framer.com/help/articles/how-can-i-revert-to-a-previous-working-version-of-my-file/
68. Framer, AI page (Wireframer), metadata 15 Dec 2026. https://framer.com/wireframer
69. AlternativeTo, "Framer 3.0 launches AI agents, branching…", 18 Jun 2026 (launch 16 Jun 2026). https://alternativeto.net/news/2026/6/framer-3-0-launches-ai-agents-branching-external-agents-and-a-redesigned-community/
70. Flowstep, "Framer review", 9 May 2026 (makes a competing tool). https://flowstep.ai/blog/framer-review/
71. Webflow Help, "Intro to Webflow", undated; snippet only. https://help.webflow.com/hc/en-us/articles/33961260162323
72. Webflow Blog, "Content editing and commenter roles", 12 Sep 2023. https://webflow.com/blog/content-editing-commenter-roles
73. Webflow Community, "Webflow has become annoying to use", 27 Sep 2024. https://community.webflow.com/ask-answer/post/webflow-has-become-annoying-to-use-AuWA1tvA7SQsDK9
74. G2, Webflow reviews, snippets only (403 on fetch); mixed dates. https://www.g2.com/products/webflow/reviews
75. SiteBuilderReport, "Canva Websites mini review", updated 7 Jan 2026. https://www.sitebuilderreport.com/canva-websites-mini-review
76. Canva Help, "Responsive website issues", undated; snippet only (403). https://www.canva.com/help/responsive-website-issues/
77. Canva Help, "Publishing Canva websites", undated; snippet only (403). https://www.canva.com/help/publishing-canva-websites/
78. Canva Help, "Designing websites", undated; snippet only (403; limits unverified). https://www.canva.com/help/designing-websites/
79. Canva Help, "Version history", undated; snippet only (paid-only and 1,000 versions unverified). https://www.canva.com/help/version-history/
80. IT Brief UK, "Canva unveils 100 upgrades in push into office work", 10 Sep 2026. https://itbrief.co.uk/story/canva-unveils-100-upgrades-in-push-into-office-work
81. IXD@Pratt, "Design critique: Canva iOS app", 10 Feb 2026. https://ixd.prattsi.org/2026/02/design-critique-canva-ios-app/
82. Creative Bloq, "Canva Websites review", 25 May 2025 (body not retrievable; not used for claims). https://www.creativebloq.com/web-design/web-hosting-builder/canva-websites-review

**Mobile editing (Shopify, Wix, LadiPage, EasyStore)**
83. Same as [9].
84. Shopify Help, "Mobile online store editor" (English), undated. https://help.shopify.com/en/manual/shopify-admin/shopify-app/mobile-online-store
85. Same as [1].
86. Same as [2].
87. Shopify Help, "Customizing themes", undated. https://help.shopify.com/en/manual/online-store/themes/customizing-themes
88. Shopify Help, "Canvas", undated. https://help.shopify.com/en/manual/online-store/themes/canvas
89. PowerCommerce (secondary), "Shopify's mobile online store editor redesigned…", undated. https://powercommerce.com/blogs/shopify-updates/shopifys-mobile-online-store-editor-redesigned-visible-canvas-touch-first-controls-sidekick-assistance-and-a-new-layer-map
90. Same as [38].
91. Wix Help, "Request: editing your site using the Wix app", updated 2 Jul 2025 (older, conflicts with [38]). https://support.wix.com/en/article/wix-app-request-editing-your-site-using-the-wix-app
92. Wix Help, "Creating a new site from your phone", updated 9 Dec 2026. https://support.wix.com/en/article/creating-a-new-site-from-your-phone
93. LadiPage Help v3, landing page design modes, undated. https://helpv3.ladipage.vn/quan-ly-landingpage/cac-che-do-thiet-ke-giao-dien-landing-page
94. LadiPage Help v3, sync / unsync design, undated. https://helpv3.ladipage.vn/nang-cao-cho-phan-tu/dong-bo-khong-dong-bo-thiet-ke
95. LadiPage Help v3, hide element on mobile/desktop, undated. https://helpv3.ladipage.vn/thiet-ke-cho-phan-tu/thanh-thiet-ke-nhanh-phan-tu/an-phan-tu-tren-mobile-desktop
96. LadiPage Help v3, section operations, undated. https://helpv3.ladipage.vn/cac-phan-t-co-ban-tren-landingpage/section/cac-thao-tac-voi-section
97. LadiPage Help v3, activity history, undated. https://helpv3.ladipage.vn/quan-ly-landingpage/lich-su-hoat-dong
98. LadiPage Help v3, quick design bar, undated. https://helpv3.ladipage.vn/thiet-ke-cho-phan-tu/thanh-thiet-ke-nhanh-phan-tu
99. LadiPage Help v3, layers, undated. https://helpv3.ladipage.vn/cac-phan-t-co-ban-tren-landingpage/layer
100. EasyStore Help, "New themes: customize", updated 29 Jul 2025. https://support.easystore.co/en/article/new-themes-customize-udefer

**Figma**
101. Figma Help, "Select layers and objects", undated. https://help.figma.com/hc/en-us/articles/360040449873
102. Figma Blog, "Our approach to designing UI3", Jenny Xie, 1 Oct 2024. https://www.figma.com/blog/our-approach-to-designing-ui3/
103. Figma Help, "Guide to auto layout in Figma", undated. https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma
104. Figma Help, "Override properties of a component instance", undated. https://help.figma.com/hc/en-us/articles/360039150733-Override-properties-of-a-Component-Instance
105. Figma Help, "Add comments to files or prototypes", undated. https://help.figma.com/hc/en-us/articles/360041068574-Add-comments-to-files-or-prototypes
106. Figma Help, "View layers and assets in the Layers panel", undated. https://help.figma.com/hc/en-us/articles/360039831974-View-layers-and-assets-in-the-Layers-Panel
107. Figma Help, "Adjust alignment, rotation, position and dimensions", undated. https://help.figma.com/hc/en-us/articles/360039956914-Adjust-alignment-rotation-position-and-dimensions
108. Figma Help, "Use Figma products with a keyboard", undated; snippet only. https://help.figma.com/hc/en-us/articles/360040328653-Use-Figma-products-with-a-keyboard
109. Figma Forum, UI3 feedback, 2024; snippet only (not used for conclusions). https://forum.figma.com/share-your-feedback-26/ui3-feedback-3058/index8.html
110. Figma Blog, "Introducing Figma Sites", 2025; snippet only. https://www.figma.com/blog/introducing-figma-sites/
111. Figma Blog, "Multiplayer editing in Figma", Evan Wallace, 2016; snippet only. https://www.figma.com/blog/multiplayer-editing-in-figma/
112. Internal notes, `docs/research/notes/competitors-my-sg-ph-regional.md` (EasyStore app rating 3.6).

**Internal**
113. Research notes, `docs/research/notes/editor-ux-shopify-wix-squarespace.md`, 2026-12-16.
114. Research notes, `docs/research/notes/editor-ux-framer-canva-figma-mobile.md`, 2026-12-16.
115. Project memory, `CLAUDE.md` (product principles).
