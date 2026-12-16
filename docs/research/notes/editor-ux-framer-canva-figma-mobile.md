# Editor UX research: Framer, Webflow, Canva Websites, Figma patterns, and mobile-first editing

Status: complete for this pass (2026-12-16). All sources accessed 2026-12-16 unless stated.
Method: desk research only (help centers, changelogs, reviews, one usability critique). **No hands-on testing was done.** Every "2-minute test" verdict below is labeled Interpretation.
Scope note: the shared web-search budget ran out partway through. After that I could only open pages I already knew the URLs for. Thai, Malay and Tagalog searches were not run (see section 4).

---

## 1) Summary

1. **Two editor families, two failure modes.** Free-form canvases (Canva Websites, LadiPage, and Framer/Webflow for layout) give freedom but break on mobile. Structured section editors (Shopify, EasyStore) are hard to break but feel like filling in forms. Our "Shopify structure + Figma feel" sits between them, which is right [13][14][23][38].
2. **The most-reported breakage is mobile layout.** Canva's own help says overlapping elements shrink and ungrouped elements separate on mobile. A reviewer found that desktop edits "spoil the mobile site", and there is no mobile editor to fix it [13][14]. LadiPage warns users not to drag elements out of a section or ungroup them, because that breaks the other view [31].
3. **Separate mobile layouts are a trap for our users.** LadiPage "Adaptive" mode starts mobile blank. Each version must be published on its own, or it shows a 404. Hiding an element in one view does not hide it in the other [31][33]. Framer's overrides (desktop flows down, smaller breakpoints override) are powerful, but reviewers call Framer "not beginner-friendly" [2][8].
4. **Shopify's June 2026 phone editor is the best mobile pattern found.** The live store stays visible, you tap a section on the canvas, settings open in a compact bottom sheet, and a searchable "layer map" shows the structure. Its AI assistant (Sidekick) knows what is selected [21][27].
5. **Wix limits phone editing to content.** On a phone you can change text, buttons, single images and backgrounds, then undo and publish. You cannot change layout, galleries or dynamic pages, and the feature is "not yet available for all users" [28].
6. **Figma's selection model is wrong for shop owners as-is.** In Figma, a click selects the parent and you double-click or Ctrl-click to go deeper. That is recall over recognition. Canva's phone app shows the opposite problem: tapping text selects it without opening the keyboard, so users move things by accident [39][19].
7. **AI-first onboarding is now standard.** Framer 3.0 (16 June 2026) added canvas agents with branching. Wix starts a new site with an AI chat or a category picker. Shopify Canvas lets Sidekick build a theme. Framer's AI does not make the mobile version on its first pass; it offers to add one afterwards [3][6][7][26][30].
8. **Undo and history are weak or paywalled where our users would need them.** In LadiPage, Ctrl+Z after deleting a section only works before you save, and the activity log does not restore anything [34][35]. Canva version history is paid-only (snippet, unverified) [17]. In Framer, old versions are view-only and you restore by copying and pasting [5]. Shopify says saving from a phone "might clear" undo history [23].
9. **Interpretation: the patterns most likely to pass the 2-minute test** are: (a) hover outline and click-to-select of a section, then a block; (b) a "+" between sections that opens a picture menu of ready sections; (c) a two-level layer list (sections, then blocks) with drag handles and eye icons; (d) a bottom-sheet inspector on phones; (e) one layout that adapts to mobile by itself, with only "hide on mobile" and a few mobile tweaks; (f) a big Publish button with autosaved drafts.
10. **Recommendation:** build a section-first editor. Every block uses auto layout under the hood, with no free positioning. Brand styling comes from theme tokens. Hiding per device is the only mobile override at launch. Phone editing gets a Shopify-style canvas plus bottom sheet: content edits and reorder/hide at launch, add-section later. Make undo survive saves. Make version history free, with plain-language restore.

---

## 2) Detail by question

### 2.1 Desktop editors compared (Framer, Webflow brief, Canva Websites, with Shopify as the structural baseline)

| Dimension | Framer | Webflow (brief) | Canva Websites | Shopify theme editor (baseline) |
|---|---|---|---|---|
| 1. Panel layout | Top toolbar: insert, project name, branch, preview, publish. Left sidebar tabs: Pages, Layers, Assets. Right: properties that change with the selection. Free canvas with comments and zoom [1] | Left toolbar of panels, incl. Add and Navigator. Right: Style, Settings, Interactions. Central canvas [9] (snippet) | The Canva design editor, with website pages as stacked "pages". Publish website button opens a side panel [15] (snippet) | Top bar: sidebar toggles (Sections / Theme settings / App embeds), page selector, inspector, mobile toggle, undo/redo, Save. Left: tree of the template. Right: settings when the window is at least 1600px wide; otherwise settings slide up from the bottom [23] |
| 2. Selecting | Click on the canvas or in the layer tree. Modifier keys reach nested items. Docs say to check the breadcrumb and selection outline first [4] | Navigator tree plus the canvas (unverified detail) | Click any element. Free positioning to the pixel [13] | Preview inspector: outlines on hover, a click opens settings in the sidebar, right-click opens actions [24] |
| 3. Adding sections/elements | Insert menu (pages, sections, elements, components). The AI agent can generate pages [1][6] | Add panel (snippet) [9] | Templates and elements from the Canva library. Multi-page since 2025 (snippet) [16] | Hover shows "+" above or below the selected section and an add-block button. Blocks come from the theme's set [24] |
| 4. Styling constraints | Free-form. Styles and components exist, but nothing stops bad choices (Interpretation) | CSS classes and a box model. Reviewers tie the difficulty to CSS knowledge [12] (snippet) | Free-form per element (font, size, color) [13] | Global theme settings (colors, typography, layout). Section settings are limited to what the theme defines. Block limits are set by the theme [23][24] |
| 5. Layers/structure | Full tree with a page switcher [1] | Navigator (full DOM tree) [9] | Layers panel exists (snippet) | Collapsible tree: sections, then blocks. Drag handle to reorder [23][24] |
| 6. Mobile | Breakpoints (tablet, phone, custom) inherit from the primary one. Each breakpoint overrides only what it needs. Agent can draft the breakpoints [2][3] | Breakpoints cascade from the base (help page blocked; unverified) | Auto "Resize on mobile" toggle at publish, plus mobile preview. No separate mobile editor [13][15] | Mobile preview toggle only. One layout that adapts by itself [23] |
| 7. Undo / history | Undo. Snapshots every 5 min for 4 h, hourly for 24 h, then daily. Old versions are view-only, so you copy and paste elements back [5] | Unverified | Undo. Version history paid-only, up to 1,000 versions (snippet, unverified) [17] | Undo/redo kept after a desktop Save. Saving from a phone "might clear" it [23]. Shopify advises duplicating the theme as a backup [25] |
| 8. Draft vs publish | Separate Publish step, optional staging environment. Branching added in 3.0 [5][7] | Staging and production publishing; content editors can publish [10] | Publish to a free canva.site domain or your own. Free plan shows a footer (snippet) [15] | Draft themes and the live theme (draft model not confirmed on the opened pages). Shopify Canvas is a newer, optional, desktop-only editor [26] |
| 9. Onboarding | Prompt-first AI ("Start without AI" available). Agent shows a plan, then builds. No questionnaire [6] | Templates/blank (unverified) | 837 templates (count as of Jan 2026) [13] | Theme store, then customize (from the opened pages) |
| 10. Non-tech fit (evidence) | "User-friendly, but not beginner-friendly" (source sells a competing tool) [8] | Steep learning curve and overwhelming panels in G2/Capterra snippets [12]. A 2024 community thread complains about a new UI (29 replies) [11]. Webflow added a limited "Content editor" role for clients [10] | Easy to start. Desktop edits break mobile [13]. No ecommerce [13] | Hard to break. The Shopify app reviews in our search snippets mention bugs in the phone editor (unverified) |

**Interpretation, Framer:** Its breakpoint model (desktop flows down, overrides stick) is the right concept but the wrong exposure for shop owners. They cannot predict which view an edit affects. Framer itself says to add a breakpoint "when the layout starts to fail" [2], which is a judgment a shop owner cannot make.
**Interpretation, Webflow:** It is the clearest example of "too much power on screen". Its "Content editor" role (edit text and images on a simplified canvas, no design changes) [10] is a useful precedent for a locked "Simple mode".
**Interpretation, Canva:** It proves the market wants Canva-style ease. Canva reports nearly 1 million websites published per month, and websites show the fastest mobile adoption in its Visual Suite (Canva figures, reported by IT Brief, 10 Sep 2026) [18]. Its free positioning is the root cause of mobile breakage [13][14].

### 2.2 Figma interaction patterns: borrow, adapt or avoid

| Pattern | What it does (fact) | Verdict for shop owners | Why (Interpretation unless cited) |
|---|---|---|---|
| Parent-first click | A click selects the parent group or frame. Double-click or Enter goes one level down [39] | **Adapt** | Shop owners expect to click the thing they see. Make the first click select the block under the cursor (image, heading, button), and show "Hero section > Button" as a breadcrumb to go up. |
| Deep select (Ctrl/Cmd+click) | A modifier-click jumps to a nested layer [39] | **Avoid** | A hidden modifier key relies on memory, it doesn't work on touch screens, and our structure is shallow enough not to need it. |
| "Select layer" right-click list | Lists every layer under the cursor [39] | **Avoid** (use breadcrumb) | Right-click is little known among chat-app users and does not exist on phones. |
| Keyboard tree navigation | Enter = child, Shift+Enter = parent, Tab = sibling, Esc = deselect [39] | **Borrow as-is (hidden)** | Costs nothing, helps power users, and is never required. |
| Hover highlight synced canvas to layers | Optional "highlight layers on hover" [44] | **Borrow as-is** | Recognition over recall: an outline plus a label ("Products") as you hover. Shopify does the same [24]. |
| Layers panel (full tree, type icons, lock/hide) | Full nesting, icons for frame, group, auto layout and more [44] | **Adapt** | Show only 2 levels (sections, then blocks), with plain names, a drag handle and an eye icon. No frames or groups. Shopify's phone "layer map" is the precedent [21]. |
| Properties panel (UI3) | Grouped properties, header row of actions, labels optional. Figma made labels match screen-reader text because minimal labels hurt accessibility [40] | **Adapt** | Always show plain-language labels in the local language. Presets first (Small / Medium / Large). Numbers behind "More options". |
| Floating vs fixed panels | Figma reversed floating panels after beta users said they cramped the canvas and slowed work. Panels are now fixed and resizable [40] | **Borrow the lesson** | Fixed left and right panels, plus a "Preview" button that hides everything (like Figma's Minimize UI) [40]. |
| Auto layout | Direction, gap, padding, hug/fill/fixed, wrap, grid. Fixed-size text can overlap in fluid layouts [41] | **Adapt (invisible)** | Every block uses auto layout under the hood, so mobile works by itself. Show only "Columns: 2/3/4", "Spacing: tight/normal/airy" and "Align". Never show hug/fill/fixed. |
| Constraints / absolute positioning | Children can ignore auto layout and be placed absolutely [41] | **Avoid** | This is the root cause of Canva and LadiPage mobile breakage [13][14][31]. |
| Components and instances | Main component plus linked copies. Text, fill and effects can be overridden; position, order and constraints cannot. Detach breaks the link, and Figma's own lesson says it can't be undone [42] | **Adapt** | Use "Global sections" (header, footer, announcement bar) with a banner saying "Changes here appear on every page", plus "Saved sections". LadiPage already has "Section Global" and "My sections" (help index). Avoid the words detach, push and override. |
| Variants / component properties | Pick predefined states of a component [40][42] | **Adapt** | "Style A / B / C" thumbnails for each section type. |
| Color and text styles | Reusable styles and variables (help pages) | **Adapt** | Theme tokens: brand colors plus a font pair, set once. Color pickers offer only palette swatches by default ("guardrails over freedom"). |
| Snapping and red guides | Red guides when moving or resizing. Alt-hover measures distances [45] | **Adapt (narrow)** | Use only a blue drop-line when dragging a section or block to a new spot. No pixel measuring, because there is no free positioning. |
| Smart selection / Tidy up | Pink handles to respace evenly spaced items (snippet) | **Avoid** | Spacing comes from presets. |
| Keyboard shortcuts plus a panel showing which ones you've used | Ctrl+Shift+? opens the panel, which highlights shortcuts you've already used [46] (snippet) | **Borrow** | Ctrl+Z / Ctrl+S / Delete / Ctrl+D, with hints in tooltips. Never required. Shopify publishes the same set [23]. |
| Multiplayer cursors | Live named cursors that can be hidden (help snippet). Per-user undo is a known hard problem [49] (snippet) | **Avoid at launch** | Our users are mostly solo. Later, add a simple "Ani is editing this section" lock instead of live cursors. |
| Comments pinned to the canvas | Press C, click to pin, @mention, email notice. Pins attach to top-level frames [43] | **Adapt later** | A "Share preview to WhatsApp" link fits better (Shopify preview links last 2 days [22]). Pinned comments only when a helper or freelancer is invited. |
| Infinite canvas with side-by-side frames | Many frames per page; Framer puts breakpoints side by side [1] | **Avoid** | Show one scrolling page exactly like the live site (true WYSIWYG), with an optional phone preview next to it. |

### 2.3 Mobile-first editing compared

| | Shopify app (rebuilt Jun 2026) | Wix app / mobile browser | Canva mobile | LadiPage (VN) | EasyStore (MY) |
|---|---|---|---|---|---|
| Open | Menu > Online Store > Edit [22] | Manage > Website > Edit [28] | Create button, then the editor [19] | Web editor. No phone-app editing found [help index] | Web editor (Channels > Online Store > Themes > Customize) [38] |
| Layout on phone | Store stays visible. Settings in a compact sheet that doesn't cover it. Larger touch targets [21] | Tap-to-edit on the site preview [28] | Canvas plus a contextual bottom toolbar [19] | n/a (phone editing not found) | n/a |
| Select | Tap a section or block on the canvas, which opens its settings [21]. Long-press a section to manage it [24] | Tap text, button, image or background [28] | Tap shows a bounding box with handles. Tapping text often selects without opening the keyboard, causing accidental moves [19] | (desktop) Quick design bar: move up/down, lock, hide on mobile/desktop, AI content [36] | (desktop) Sidebar list of sections [38] |
| Add / structure | Change, reorder, add and remove content [22]. Drag handles so reordering doesn't scroll the page (secondary source) [27] | Content only. No adding sections documented [28] | Full design tools. Lock and layer order hidden in menus [19] | Sections: up/down buttons or drag in the list. Duplicate, hide per device, delete [34] | Add section, drag to reorder, remove via settings. Block limits (e.g., Multicolumn 5, Slider 6) [38] |
| Layers | Searchable layer map: sections, blocks, theme settings, app embeds [21] | None | Layers via toolbar (snippet) | Layer panel lists elements by ID, with show/hide [37] | Section list [38] |
| Mobile layout model | One adaptive theme layout | Phone edits apply to both mobile and desktop [28] | Auto-resize; overlaps shrink [14] | Responsive (linked; mobile can differ only in color, size, font, background when sync is off; elements must stay in their section), Mobile only, or Adaptive (fully separate, published separately, otherwise 404) [31][32] | Preview toggle (desktop, tablet, mobile). No mobile-specific settings [38] |
| Undo / publish | Undo history may clear when saving on a phone [23] | Undo icon. Publish via More > Publish [28] | Undo. Version history paid (snippet) [17] | Ctrl+Z only before saving [34]. Activity log kept 30 days, no restore documented [35] | Save. No separate publish step described [38] |
| AI | Sidekick input appears already aware of the selected item [21] | AI chat at site creation [30] | Many AI tools (not studied) | "AI content" for an element [36] | Not found |
| Limits / complaints | Phone editor bugs in App Store snippets (unverified) | Not yet available to all users. No galleries or dynamic pages [28]. An older 2025 page said the app can't edit Editor/Studio sites [29] (conflict, older) | Text-edit mode errors, hidden tools, poor precision [19] | Adaptive needs Business plan or above, LadiPage DNS only, and can't be switched back [31] | App rated 3.6 on average (from our earlier competitor notes) |

**Interpretation:** Shopify's 2026 rebuild combines the most usable phone pattern (canvas + sheet + layer map + AI that knows the selection) with the most constrained data model (theme-defined sections). For our users that pairing matters more than design freedom. LadiPage is the strongest SEA evidence that "separate mobile design" creates double work and hidden traps (a blank mobile page, 404 on the unpublished view, hiding that doesn't sync).

### 2.4 The 2-minute test (Interpretation: an estimate from the documented flows, not tested)

Assumptions: the owner knows WhatsApp and Shopee Seller Centre, has never used design tools, and works from a starter template. Tasks: (A) change the hero text and photo; (B) add a "best sellers" product section; (C) check and fix how it looks on a phone; (D) publish.

| Product | A | B | C | D | Reasoning |
|---|---|---|---|---|---|
| Framer | Likely pass | Likely fail | Fail | Pass | Insert menu vocabulary, breakpoints and overrides [1][2][8] |
| Webflow | Pass only in Content editor role | Fail | Fail | Pass | Classes and box model [12] |
| Canva Websites | Pass | Pass (no real product grid; no ecommerce [13]) | Fail (breakage, no mobile editor) [13][14] | Pass | |
| Shopify (desktop) | Pass | Pass ("+" between sections) [24] | Pass (preview only; nothing to fix) | Pass | Structure prevents breakage |
| Shopify app (phone) | Pass | Unclear (not documented on opened pages) | Pass | Unclear | [21][22] |
| Wix app (phone) | Pass | Fail (not supported) | n/a | Pass | [28] |
| LadiPage | Pass | Pass | Risky in Responsive mode, fail in Adaptive | Risky (each view published separately in Adaptive) | [31][32][33] |
| EasyStore | Pass | Pass | Pass (preview only) | Pass | [38] |

### 2.5 Patterns that work, and failure points (evidence)

**Works**
- Click a visible thing and its settings open beside it: Shopify inspector and phone canvas [21][24].
- "+" above or below the selected section [24].
- Section list with drag handles and per-device hide [34][38].
- Global settings for colors and fonts [23][38].
- Contextual bottom toolbar on phones [19].
- Snapping feedback while moving [19][45].
- A preview link to share [22].
- AI that already knows what is selected [21].

**Failure points**
- Free positioning breaks mobile [13][14].
- Separate mobile layouts mean double work and 404s [31].
- Hidden modifier keys and right-click menus [39].
- Text-tap mode errors on phones [19].
- Undo lost on save [23][34].
- Paywalled or copy-paste restore [5][17].
- Jargon (breakpoints, overrides, classes) [2][8][12].
- Phone editing that silently differs by user or plan [28][29].

### 2.6 Options with trade-offs and recommendations

**A. Mobile layout model**

| Option | Pros | Cons |
|---|---|---|
| A1. One adaptive layout, no mobile edits (Shopify) | Can't break; WYSIWYG holds | Owners can't hide a desktop-only banner on mobile |
| A2. One layout plus a few device overrides: hide on mobile/desktop, mobile image crop, text-size step (LadiPage Responsive, minus free moves) | Covers the common needs; still hard to break | Must show clearly which view an edit affects |
| A3. Fully separate layouts (LadiPage Adaptive, Framer breakpoints) | Total control | Double work, blank mobile, 404s, can't switch back [31] |

**Recommend A2**, limited to hide-per-device at launch. Any device-specific setting gets a phone or laptop badge, and there is a one-click "Same on both" reset.

**B. Selection**

| Option | Pros | Cons |
|---|---|---|
| B1. Figma parent-first | Predictable for designers | Fails recognition over recall |
| B2. Deepest-first | Fast for text | Hard to select the section |
| B3. Section-first hybrid: hover outlines the section with a label; a click selects the block under the cursor; a breadcrumb chip "Section" goes up; text edits on the second click or via an "Edit text" button that opens the keyboard on phones | Matches what owners expect | Needs careful hit areas |

**Recommend B3.** It also avoids Canva's mode error by making text editing an explicit, visible state.

**C. Adding a section**

| Option | Pros | Cons |
|---|---|---|
| C1. Inline "+" between sections, then a picture menu grouped by purpose (Banner, Products, Reviews, WhatsApp contact) | Visible and in context | Needs good thumbnails |
| C2. Left "Add" library panel (Framer, Webflow) | Easy to browse | Owner must know where it goes |
| C3. AI prompt | Fast | Results are unpredictable |

**Recommend C1 as the primary path, with C3 as a secondary "Describe it" tab.**

**D. Undo and history.** Recommend: undo that survives Save and Publish; autosave; free version history with plain restore points ("Yesterday 21:14, before you changed the banner"); one-tap "Restore this version" (not copy-paste); "Undo publish" for 24 hours.

**E. Phone editing**

| Option | Pros | Cons |
|---|---|---|
| E1. Preview only | Easy to build | Owners can't act from a phone |
| E2. Content edits (Wix) | Low risk | Owners can't restructure |
| E3. Canvas plus bottom sheet with reorder/hide and add-section (Shopify 2026) | Most capable | Most to build |

**Recommend E2 plus reorder/hide at launch, built on the E3 interaction model**, so add-section can come later without a redesign.

---

## 3) Sources

1. https://www.framer.com/academy/lessons/framer-interface — Framer Academy — byline 15 Sep 2026
2. https://framer.com/academy/lessons/breakpoints — Framer Academy — byline 27 Apr 2025 (page metadata 15 Dec 2026)
3. https://www.framer.com/academy/lessons/making-a-site-responsive-using-agents — Framer Academy — byline 15 Sep 2026
4. https://www.framer.com/academy/lessons/framer-fundamentals-interacting-with-layers — Framer Academy — byline 4 Mar 2025
5. https://www.framer.com/help/articles/how-can-i-revert-to-a-previous-working-version-of-my-file/ — Framer Help — updated 15 Sep 2026
6. https://framer.com/wireframer — Framer (AI page) — metadata 15 Dec 2026
7. https://alternativeto.net/news/2026/6/framer-3-0-launches-ai-agents-branching-external-agents-and-a-redesigned-community/ — AlternativeTo — 18 Jun 2026 (launch 16 Jun 2026)
8. https://flowstep.ai/blog/framer-review/ — Flowstep (makes a competing tool) — 9 May 2026
9. https://help.webflow.com/hc/en-us/articles/33961260162323 — Webflow Help, Intro to Webflow — undated; search snippet only, not opened
10. https://webflow.com/blog/content-editing-commenter-roles — Webflow Blog, Jace Wade — 12 Sep 2023
11. https://community.webflow.com/ask-answer/post/webflow-has-become-annoying-to-use-AuWA1tvA7SQsDK9 — Webflow Community — 27 Sep 2024
12. https://www.g2.com/products/webflow/reviews — G2 — snippet only (403 on fetch); mixed review dates
13. https://www.sitebuilderreport.com/canva-websites-mini-review — SiteBuilderReport, Juhil Mendpara — updated 7 Jan 2026
14. https://www.canva.com/help/responsive-website-issues/ — Canva Help — undated; 403 on fetch, search snippet only
15. https://www.canva.com/help/publishing-canva-websites/ — Canva Help — undated; 403, snippet only
16. https://www.canva.com/help/designing-websites/ — Canva Help — undated; 403, snippet only (multi-page; 45 pages; 20 sections per page paid, 10 free: unverified)
17. https://www.canva.com/help/version-history/ — Canva Help — undated; snippet only (paid-only; 1,000 versions: unverified)
18. https://itbrief.co.uk/story/canva-unveils-100-upgrades-in-push-into-office-work — IT Brief UK, Sean Mitchell — 10 Sep 2026
19. https://ixd.prattsi.org/2026/02/design-critique-canva-ios-app/ — IXD@Pratt, Vidhi Patel — 10 Feb 2026
20. https://www.creativebloq.com/web-design/web-hosting-builder/canva-websites-review — Creative Bloq, Tom May — 25 May 2025 (body not retrievable; not used for claims)
21. https://changelog.shopify.com/posts/online-store-editor-with-sidekick-on-mobile — Shopify Changelog — 17 Jun 2026
22. https://help.shopify.com/en/manual/shopify-admin/shopify-app/mobile-online-store — Shopify Help — undated
23. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/features-overview — Shopify Help — undated
24. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/preview-inspector — Shopify Help — undated
25. https://help.shopify.com/en/manual/online-store/themes/customizing-themes — Shopify Help — undated
26. https://help.shopify.com/en/manual/online-store/themes/canvas — Shopify Help (Canvas) — undated
27. https://powercommerce.com/blogs/shopify-updates/shopifys-mobile-online-store-editor-redesigned-visible-canvas-touch-first-controls-sidekick-assistance-and-a-new-layer-map — PowerCommerce (secondary) — undated
28. https://support.wix.com/en/article/wix-editor-editing-your-site-on-your-mobile-device — Wix Help — updated 11 Dec 2026
29. https://support.wix.com/en/article/wix-app-request-editing-your-site-using-the-wix-app — Wix Help — updated 2 Jul 2025
30. https://support.wix.com/en/article/creating-a-new-site-from-your-phone — Wix Help — updated 9 Dec 2026
31. https://helpv3.ladipage.vn/quan-ly-landingpage/cac-che-do-thiet-ke-giao-dien-landing-page — LadiPage Help v3 — undated
32. https://helpv3.ladipage.vn/nang-cao-cho-phan-tu/dong-bo-khong-dong-bo-thiet-ke — LadiPage Help v3 — undated
33. https://helpv3.ladipage.vn/thiet-ke-cho-phan-tu/thanh-thiet-ke-nhanh-phan-tu/an-phan-tu-tren-mobile-desktop — LadiPage Help v3 — undated
34. https://helpv3.ladipage.vn/cac-phan-t-co-ban-tren-landingpage/section/cac-thao-tac-voi-section — LadiPage Help v3 — undated
35. https://helpv3.ladipage.vn/quan-ly-landingpage/lich-su-hoat-dong — LadiPage Help v3 — undated
36. https://helpv3.ladipage.vn/thiet-ke-cho-phan-tu/thanh-thiet-ke-nhanh-phan-tu — LadiPage Help v3 — undated
37. https://helpv3.ladipage.vn/cac-phan-t-co-ban-tren-landingpage/layer — LadiPage Help v3 — undated (index also used: https://helpv3.ladipage.vn/llms.txt)
38. https://support.easystore.co/en/article/new-themes-customize-udefer — EasyStore Help — updated 29 Jul 2025
39. https://help.figma.com/hc/en-us/articles/360040449873 — Figma Help, Select layers and objects — undated
40. https://www.figma.com/blog/our-approach-to-designing-ui3/ — Figma Blog, Jenny Xie — 1 Oct 2024
41. https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma — Figma Help — undated
42. https://help.figma.com/hc/en-us/articles/360039150733-Override-properties-of-a-Component-Instance — Figma Help — undated
43. https://help.figma.com/hc/en-us/articles/360041068574-Add-comments-to-files-or-prototypes — Figma Help — undated
44. https://help.figma.com/hc/en-us/articles/360039831974-View-layers-and-assets-in-the-Layers-Panel — Figma Help — undated
45. https://help.figma.com/hc/en-us/articles/360039956914-Adjust-alignment-rotation-position-and-dimensions — Figma Help — undated
46. https://help.figma.com/hc/en-us/articles/360040328653-Use-Figma-products-with-a-keyboard — Figma Help — snippet only
47. https://forum.figma.com/share-your-feedback-26/ui3-feedback-3058/index8.html — Figma Forum UI3 feedback — 2024; snippet only (not used for conclusions)
48. https://www.figma.com/blog/introducing-figma-sites/ — Figma Blog — 2025; snippet only (Sites: desktop and mobile breakpoints, primary cascades)
49. https://www.figma.com/blog/multiplayer-editing-in-figma/ — Figma Blog, Evan Wallace — 2016; snippet only
50. /Users/fandika/Documents/nalar/webbuilder/docs/research/notes/competitors-my-sg-ph-regional.md — internal notes (EasyStore app rating 3.6, sources [6][7] there)

**Local-language queries used:** Vietnamese: "LadiPage chỉnh sửa giao diện mobile riêng desktop hướng dẫn". Bahasa Indonesia: "cara edit tema toko EasyStore lewat HP aplikasi". I also read Vietnamese LadiPage help pages directly. **Not run (search budget exhausted):** Thai, Malay, Filipino/Tagalog.

---

## 4) Gaps and open questions

- **No hands-on testing.** All 2-minute verdicts are estimates. Next step: a moderated test with 5 to 8 sellers in the beachhead country, using Shopify (desktop and app), Canva Websites, LadiPage and our prototype on the same 4 tasks.
- **Canva help center blocks automated fetching (403).** Mobile-resize behavior, the page and section limits, and paid-only version history are snippet-only and unverified.
- **Shopify phone editor:** the opened pages don't document whether you can add sections, how publishing works on a phone, or how undo behaves. Only "save on phone might clear undo history" is confirmed [23]. The draft/live save behavior was not confirmed on the opened pages. Shopify Canvas (desktop-only, AI-driven) is new and worth a dedicated look.
- **Wix:** conflicting pages on whether the app can edit Editor/Studio sites (2025 vs Dec 2026). The newer page wins but says "not available for all users". Wix's desktop mobile editor was not researched (search budget).
- **EasyStore:** no evidence of editing the storefront from its phone app. Its complaints were not researched in this pass.
- **LadiPage user complaints** (forums, Facebook groups, YouTube comments) were not collected. The evidence is help-center rules only.
- **No Reddit threads were retrieved** for Framer or Canva. The complaint evidence leans on reviews and one student usability critique.
- **Thai, Malay and Tagalog searches not run.** No SEA-specific evidence on phone-only editing behavior (e.g., what share of sellers would edit only from a phone) was found. This is a key open question for the beachhead decision.
- **Webflow:** breakpoint cascade details and Designer layout came from snippets only. That section is deliberately brief.
