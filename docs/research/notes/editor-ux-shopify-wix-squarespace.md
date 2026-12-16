# Editor UX research: Shopify theme editor + Canvas, Wix (Editor / Studio / Harmony), Squarespace (Fluid Engine / Blueprint)

Research date: 2026-12-16. Author: UX research subagent. Status: complete, with the gaps listed in section 4.
Method: I opened official help-center pages, changelogs and launch posts (WebFetch), plus a small set of reviews and forum threads. Numbers in [brackets] point to section 3. **Interpretation** marks my own reading. Anything I could not open or confirm is marked **unverified**.

Limitations: the first session ran out of shared search budget. A follow-up session (same day) ran 7 local-language queries (listed in 2.12 and section 4). Reddit is blocked for the research tools (HTTP 400/403), so user-complaint evidence comes mostly from vendor forums, Theme Store reviews, help-center troubleshooting pages, designer blogs and freelance-gig listings.

---

## 1) Summary (max 10 bullets)

1. **All three vendors are moving to "AI plus direct editing" in 2026.** Shopify launched **Canvas** on 1 Oct 2026: chat with Sidekick, all templates on one pan/zoom board, desktop-only, early access [10][11]. Wix launched **Harmony** in Jan 2026 (the Aria agent plus drag-and-drop) and stopped new **Wix Vibe** sites [25][31][33]. Squarespace has **Blueprint AI**, and since Sep 2025 also **Blueprint AI templates** [47][49].
2. **Shopify's classic theme editor is the safest of the three, but also the most indirect.** Settings live in a sidebar tree plus a settings panel. You can hover and click to select in the preview, and add sections or blocks there, but you **cannot reorder in the preview** and there is no documented inline text editing [1][2].
3. **Shopify's power is now nested "theme blocks"** (up to 8 levels; 25 sections and 1,250 blocks per template) [4]. That depth confuses beginners. One merchant could not put two buttons side by side; the fix was "add a Group block, set Direction to horizontal" [21]. Another searched for "Collapsible row", but the block is called "Accordion" and lives under Layout [22].
4. **Horizon, Shopify's 2025 flagship theme, has 35% positive reviews (76 of 217)** on the Theme Store, accessed 2026-12-16 [19]. The main complaints: updates break customizations, and mobile-specific settings need code [19][20].
5. **Separate mobile layouts are the biggest way users break things.** In the classic Wix Editor, mobile is a separate layout. Wix keeps several help articles on items landing in the wrong place, gaps, and items auto-hidden on mobile [34][35][58], and freelance sites list many paid "fix my Wix mobile view" gigs [62]. In Squarespace Fluid Engine, mobile has its own 8-column grid with an auto-stacking order, and there is no tablet breakpoint [51][52][53].
6. **Guardrails that work:** Shopify's **color schemes** (up to 21; a section picks a scheme, templates have no free color fields) [5]. Squarespace's **Site Styles**, where a theme changes fonts, colors and buttons together [46]. Wix's AI onboarding with **"Shuffle colors / Shuffle layout"** [39].
7. **Undo and history are weak everywhere except Wix.**
   - Squarespace says saving is permanent, and a style reset cannot be reversed after saving [46].
   - Website Builder Expert says Squarespace and Shopify have **no autosave** [56].
   - Shopify's only restore is a per-file "Timeline" in the *code* editor: one file at a time, no history for asset files, and history is "finite" [57].
   - In Shopify Canvas, a Sidekick change clears the undo history [12].
   - Wix is the best: Site History restore plus autosave [36][56].
8. **Phone editing is getting real at Shopify.** The mobile app editor was rebuilt on 17 Jun 2026 (canvas stays visible, tap to select, compact bottom sheet, "layer map", Sidekick that knows what you selected) [9]. The app can add, remove, edit and rearrange sections and blocks, and its help page is available in Vietnamese [61]. You can generate, preview and publish a theme from the app [14]. Wix phone editing is limited to text, buttons, images and publishing [38]. Canvas is desktop-only [11].
9. **SEA language fit:**
   - The Shopify admin supports Indonesian, Malay, Thai and Vietnamese, but not Filipino [24]. Its help center has id/vi/th/ms pages [60][61].
   - Wix Harmony is **English-only** and lacks Wix Multilingual [26][25]. An Indonesian Wix review says Wix help isn't in Indonesian (review date unknown; **unverified for 2026**) [59].
   - Squarespace interface languages are **unverified**.
   - Local-language searches found **almost no SEA user discussion** of these editors, only vendor docs and affiliate reviews.
10. **Interpretation, applying the 2-minute test:** edits like changing text, swapping a photo or changing the brand color pass in all three. Reordering, side-by-side layouts, fixing mobile-only problems and recovering from a mistake after saving **fail** in all three. Those are the places our builder can win.

---

## 2) Detail by question

### 2.1 Panel layout

| | Shopify theme editor | Shopify Canvas (Oct 2026) | Wix Editor (classic) | Wix Studio / Studio Two | Wix Harmony | Squarespace (Fluid Engine) |
|---|---|---|---|---|---|---|
| Top bar | Left: switch the sidebar between Sections, Theme settings and App embeds. Centre: theme name, Active/Draft status, Market and Template menus. Right: Sidekick, inspector toggle, mobile toggle, undo/redo, Save [1] | Not documented in detail | Page dropdown, Desktop/Mobile switch, undo/redo, Save, Preview, Publish; Site menu holds Site History [36] | Breakpoint icons in the top bar [43] | Wix logo menu (preview, publish, site history, media), Brand panel, zoom; top right: Preview, Publish, desktop/mobile toggle [27] | Edit button on the page, then editing chrome; paintbrush opens Site Styles (designer blogs; official layout page not found, **partly unverified**) |
| Left side | Collapsible tree of the template's sections, blocks and app embeds [1] | No layers or tree panel [12] | Large icons: Add Elements, Site Design and more [30] | Add panel plus Layers panel [41] | Site pages panel; Layers panel at bottom left [27] | Pages panel (not opened in this research) |
| Settings | Right-hand panel when the window is at least 1600 px wide; on narrower windows it slides up from the bottom [1] | Click to edit directly, or chat with Sidekick [10] | Toolbar above or below the selected element, plus panels [30] | Inspector-style panels (not detailed here) | **Action bar above the selected element** with context tools and "Ask Aria" [25][27] | Section: "Edit Section" at top right, move arrows, duplicate. Block: small panel, then a pencil icon opens full settings [54] |
| AI | Sidekick button and shortcut Ctrl/Cmd+. [1] | Sidekick chat is the main input [11] | AI Tools icon at bottom left, no free-form chat [30] | n/a here | Aria chat icon at bottom right [27] | Blueprint at onboarding; Layout Switcher (search snippet only, **unverified**) |

Shopify was also testing a **redesigned theme editor** on a limited number of stores in March 2026. The left-side panels move to the top bar and the preview options shrink to one mobile toggle. Reaction was mixed: people liked the easier panel toggling, but found the stacked sections cramped and the editor slow on small screens [8].

### 2.2 Selecting elements

- **Shopify theme editor:** with the preview inspector on (default for free themes), hovering outlines an element and clicking opens its settings in the sidebar. Right-click opens duplicate, hide and remove. On a phone, tapping selects and tapping twice navigates the store. Keyboard: Shift+Up/Down moves between items [1][2].
- **Shopify Canvas:** click any block or text to edit it. The reviewer says selecting nested elements is limited [12].
- **Wix Editor:** click on the canvas. The Layers panel (bottom left) lists Header, Page and Footer elements and selects one at a time; hiding is available only in Dev mode [37].
- **Wix Studio:** in the Layers panel, hovering highlights the element on the canvas. There is a setting for whether a click selects the **parent first or the child first**, plus breadcrumbs at the bottom left [41].
- **Wix Harmony:** select an element and the action bar shows the most relevant tools [25].
- **Squarespace:** click a block on the grid; it has a container with resize handles [54].

**Interpretation:** "click on the thing to edit it" is the shared baseline. The real difference is *where the controls appear*. Harmony's action bar next to the selection is closest to how people edit photos in Instagram or WhatsApp. Shopify sends you to a sidebar far from your click.

### 2.3 Adding a section or element

- **Shopify:**
  - "Add section" in the sidebar opens a list with a "Search sections" field.
  - In the preview, "Add section" buttons appear above and below the selected section, and a plus appears on a hovered block.
  - The block picker has categories (for example Collection, Media), search and a preview.
  - Limits: 25 sections and 1,250 blocks per template, nesting up to 8 levels. Static sections cannot be removed or reordered [2][4].
  - Horizon launched with 10 presets and 30+ content blocks [15].
  - AI block generation ("describe the block") works in all Theme Store themes since 10 Dec 2025 [18].
- **Wix Harmony:** Add Section panel (templates, ready-made sections, or AI-generated), Add Elements panel (graphics, images, video, icons, animations), and Aria can generate sections from a prompt [25][26].
- **Wix Editor:** Add Elements from the left panel, with free placement. Wix's own help says overlapping text boxes and side-by-side elements shift on live mobile [35]. **Interpretation:** this points to absolute positioning.
- **Squarespace:** "Add Section" between sections opens a layout menu; "Add Block" sits at the top left of a Fluid Engine section [44][54]. Blocks snap to a 24-column grid on desktop [52].
- **Shopify Canvas:** you ask Sidekick. There is no drag and drop; even moving a section up or down needs a prompt [12].

**Evidence of failure:** Shopify's naming problem ("Collapsible row" vs "Accordion" under Layout) [22], and two buttons side by side needing a Group block [21].

### 2.4 How styling is constrained

| | Model | Guardrails | Escape hatch |
|---|---|---|---|
| Shopify | Theme settings plus **color schemes** (up to 21). Each section picks a scheme; templates have no individual color fields [5]. Presets (Horizon has 10) [15] | Strong: a section can only use a whole scheme. No contrast check is mentioned [5] | Custom CSS in theme settings or code [5]; AI-generated blocks write Liquid code [6][18] |
| Wix Editor | Site Design panel plus free-form styling per element [30] | Weak: free placement leads to overlaps on mobile [35] | Velo code (Dev mode) [37] |
| Wix Harmony | **Brand panel**: color palette, fonts, element styles [25] | Medium (Interpretation) | No custom code, but an AI Element Generator [26][28] |
| Squarespace | **Site Styles**: picking a theme changes fonts, colors and buttons together; sections can be restyled [46]. Palette of 5 colors generates 10 section color themes (designer blogs, **not confirmed on an official page**) | Medium to strong. Grid snapping prevents half-cell placement [52] | Custom CSS (not supported for mobile layouts) [45] |

### 2.5 Layers / structure view

- **Shopify theme editor:** the sidebar *is* the layers tree: Header, Template and Footer groups, chevrons to expand, drag handles to reorder, eye icon to hide [3]. Shortcuts expand or collapse everything [1]. The mobile app has a "layer map" [9].
- **Shopify Canvas:** no layers panel, which a reviewer flags as a con [12].
- **Wix Editor:** Layers panel at bottom left; one selection at a time [37].
- **Wix Studio:** full Layers panel with search, rename, drag reorder (which also changes on-page order), and hide per breakpoint [41].
- **Wix Harmony:** Layers panel at bottom left; also used to hide items on mobile [27][29].
- **Squarespace:** no layers panel was found in the sources reviewed (**unverified**).

### 2.6 Mobile preview and mobile editing

| | Separate mobile layout? | What you can change on mobile | Editing from a phone |
|---|---|---|---|
| Shopify theme editor | No. One responsive theme with a mobile **preview** toggle [1] | Only what theme settings expose. Horizon reviewers say mobile-only page settings need code [19] | Yes. Rebuilt 17 Jun 2026: canvas visible, tap to select, compact sheet, layer map, Sidekick [9]. Add, remove, edit and rearrange sections and blocks; edit pages, blogs and menus; share a preview link that expires after 2 days [61]. Generate, preview and publish a theme from the app (Winter '26) [14]. Saving on a phone may clear undo history [1] |
| Shopify Canvas | Preview at several screen sizes; more breakpoints than the theme editor [10][12] | Not detailed | **No, desktop-only** [11][12] |
| Wix Editor | **Yes.** Auto-generated from desktop; mobile design changes don't affect desktop; mobile-only elements; Hidden Elements panel [34] | Backgrounds, text size, animations, menu design, section order [34]. Fix tools: drag, right-click "Move to", Auto Space on Drag, Spacing Guide [58] | Limited: text, button text and link, standalone images, background image, publish. No gallery images or dynamic content [38] |
| Wix Studio / Studio Two | Breakpoints: desktop 1024+, mobile 320–1023, optional tablet and custom [43] | Hide per breakpoint; deletes and moves apply to all breakpoints [41] | Not researched |
| Wix Harmony | Desktop-first; changes "flow down" to mobile [29] | Size, color and placement on mobile; mobile-only elements; hide via Layers. **Cannot move items between containers on mobile** [29] | Not documented (**unverified**) |
| Squarespace Fluid Engine | **Yes, for layout.** Mobile block positions and row count are independent [45][53] | Position and size only. Content edits and text alignment are shared [52][53]. Hiding blocks on mobile has been live since Sep 2025; "design overrides" were announced as upcoming [47] | Squarespace app, but "some features require a computer" [45] |

**Failure evidence:**
- Wix keeps help articles explaining why live mobile differs from the editor: text wrapping, overlapping text boxes, side-by-side elements shifting [35].
- A Wix troubleshooting article (updated 12 Feb 2026) names three recurring mobile problems: elements in the wrong location, empty gaps after conversion, and desktop elements auto-hidden on mobile [58].
- An Indonesian-language search for "Wix mobile view messy" returned mostly Fiverr gigs selling Wix mobile fixes [62]. I did not count the gigs. **Interpretation:** there is a paid market for repairing mobile layouts. That is a market signal, not a measured failure rate.
- Wix Studio lists six reasons the editor differs from the live site, including conflicting parent/child responsive behaviors [42].
- Squarespace mobile stacks blocks in the order they were *added* on desktop, not the visual order [53].
- Squarespace has a tablet-width spacing gap with no tablet breakpoint. An expert's August 2026 fix needs code injection [51][52].
- Wix forum thread titles such as "Mobile view is a shambles" and "Wix Editor - I'm Distraught (A month of hard work, ruined)" appeared in search listings. The pages failed to load (SSL error), so their contents are **unverified**.

### 2.7 Undo/redo and version history

| | Undo/redo | Autosave | Version history |
|---|---|---|---|
| Shopify theme editor | Buttons plus Ctrl/Cmd+Z/Y. History survives desktop saves, is cleared by "save to rollout", and may be cleared by phone saves [1] | No, per WBE [56] | **No visual version history.** Only a per-file "Timeline" in the code editor, with these limits [57]: one file at a time; no asset files; deleted files cannot be recovered; history is "finite". Shopify advises duplicating the theme as a backup [7][57]. Rollouts schedule theme changes [14] |
| Shopify Canvas | **A Sidekick change clears undo history** [12] | n/a | Reviewer advises keeping a theme copy [12] |
| Wix Editor / Studio / Harmony | Top-bar undo/redo, Ctrl+Z/Y [36] | Yes, per WBE [56] | **Site History**: preview and restore saved versions. CMS content and galleries are not rolled back (search snippets of Wix help) [40]. Harmony has Site History in the Wix logo menu [27] |
| Squarespace | Undo before saving [46] | No, per WBE [56] | **"Saving is permanent"**; a reset to default styles cannot be reversed after saving [46]. Upgrading a classic section cannot be reverted after save [44]. No official page-history feature found (**unverified**; third-party guides contradict each other) |

### 2.8 Draft vs publish

- **Shopify:** the live theme is "Active", others are "Draft". Saving the active theme changes the live store right away. Safe drafting means duplicating or working on an unpublished theme, then publishing it. Rollouts can replace the published theme gradually [1][14]. In Canvas, nothing reaches customers until you publish, but scheduled rollouts are not supported [12].
- **Wix:** Save and Publish are separate buttons, so you can save without publishing [36]. Phone users can preview and publish [38].
- **Squarespace:** editor Save makes changes live on published pages (**Interpretation from [46]**; Squarespace page-level draft settings were not researched).

### 2.9 First-run onboarding

| | Flow | Choices after generation |
|---|---|---|
| Shopify | AI store builder: type a short business description and get custom themes. Basic plan and up (5 Mar 2025) [16]. Summer '25: "three styles to choose from" [15]. BetaKit: up to 3 free themes per description [17]. Or pick a Horizon preset (10) [15]. Theme generation also in the mobile app (Winter '26) [14]. Canvas: build a new theme from a description [12] | Edit in the theme editor or Canvas |
| Wix | AI chat asks questions, with **"Help me answer"**, Skip, Answer, or End chat. Then Generate a Design, followed by Regenerate, Tweak (same brief, new theme and layout), **Shuffle colors**, **Shuffle layout**, or edit the brief (pages, sections, fonts, colors) [39] | Connect a domain, open the editor, or set up the business. **An AI site cannot switch to a regular template** [39]. An Indonesian review says a classic Wix template can't be swapped either without starting over [59] |
| Wix Harmony | Describe your business or pick a template; Aria builds pages, sections and starter content. No extra AI credits [26][28] | Refine visually or with Aria. A Harmony site cannot move to the Wix Editor or Studio [25] |
| Squarespace Blueprint | 9 steps: name, brand personality, homepage sections, extra pages, curated palette, font pairing, AI copy and images, finish, publish [48]. Blueprint AI templates: enter your industry and get designer templates pre-filled with AI content (30 Sep 2025) [49] | Full Fluid Engine editor [48] |

**Interpretation:** Wix's "Help me answer" and "Shuffle" controls are the most forgiving onboarding patterns. They work by recognizing options rather than recalling answers, and a bad result costs one tap. The question-by-question chat format matches WhatsApp, Zalo and LINE habits.

### 2.10 What works for non-technical users, and where they get lost

**Works (evidence):**
- Canvas-visible phone editing with tap to select and a bottom sheet [9][61].
- Section-level color schemes instead of per-element colors [5].
- Site Styles themes that change fonts, colors and buttons at once [46].
- Grid snapping that keeps things aligned; WBE credits Squarespace's grid guidelines and setup checklists for helping beginners [56].
- AI onboarding with regenerate and shuffle [39].
- A context action bar next to the selection [25].
- Site History restore [40].

**Where people get lost or break things (evidence):**
1. **Nested-block concepts:** side-by-side buttons need a Group block [21].
2. **Vocabulary mismatch:** "Collapsible row" vs "Accordion" [22].
3. **Theme updates wiping customizations, and frequent breaking releases** (Horizon 35% positive) [19][20].
4. **Mobile-specific tweaks need code** in Shopify [19]. Separate mobile layouts drift and break in Wix and Squarespace [34][35][51][53][58]. There is a paid fix-it market [62].
5. **No autosave and permanent saves** (Squarespace, Shopify) [46][56]. Shopify's only restore is for code files [57].
6. **AI and manual editing fighting each other.** TechRadar's editor names this as a common user problem [32]. In Canvas, AI changes kill undo [12].
7. **Wix feels overwhelming:** WBE says its many options "may feel overwhelming" [56].
8. **Dead ends:**
   - An AI-generated Wix site can't switch to a template [39].
   - A classic Wix template can't be swapped either [59].
   - A Harmony site can't move to another Wix editor [25].
   - Canvas themes stop getting theme updates [12].
9. **Developer-oriented tools reaching merchants:** a beginner called the new Shopify **code** editor overwhelming in Jul–Aug 2025. Note this thread is about the code editor, not the visual theme editor [23].

**2-minute test (Interpretation, based on the documented steps above, not on observed users):**

| Task | Shopify editor | Wix Editor | Wix Harmony | Squarespace |
|---|---|---|---|---|
| Change hero headline | Pass (click, then edit in the sidebar) | Pass (inline) | Pass | Pass |
| Swap a photo | Pass | Pass | Pass | Pass |
| Change brand color site-wide | Pass if they find Theme settings > Colors; schemes are abstract | Borderline | Pass (Brand panel) | Pass (Site Styles) |
| Add a "featured products" section | Pass (picker + search) | Borderline (free placement) | Pass | Pass |
| Reorder sections | Borderline (sidebar drag only) | Pass | Pass | Pass (arrows) |
| Two buttons side by side | **Fail** (Group block) [21] | Pass on desktop, risk on mobile [35] | Unverified | Pass on desktop, re-check mobile [53] |
| Fix a mobile-only problem | **Fail** (code) [19] | **Fail-prone** [35][58] | Borderline [29] | **Fail-prone** [51][53] |
| Recover after a bad save | **Fail** (no visual history; code-file Timeline only [57]) | Pass (Site History) | Pass | **Fail** [46] |
| Edit from a phone | Pass (2026 app) [9][61] | Partial [38] | Unverified | Partial [45] |

### 2.11 Options and recommendation for our builder

**A. Mobile layout model**
- Option 1, a separate free mobile layout (Wix Editor, Squarespace). Gives the most control, but drifts and breaks: the top failure in the evidence, and the one people pay freelancers to fix.
- Option 2, the theme decides mobile (Shopify). Hard to break, but owners hit a wall and need code.
- Option 3, desktop-first cascade with a *small, fixed* set of mobile overrides (a strict version of Harmony): hide on mobile, column count (1/2), text size step, image crop. No free repositioning.
- **Recommend Option 3**, previewing desktop and mobile side by side.

**B. Placement model**
- Free-form absolute (Wix Editor): breaks on mobile.
- Grid snap (Squarespace): aligned, but mobile drift, tablet gaps, and grid maths (24 columns).
- Sections, blocks and stacks (Shopify), with **named layout variants** to choose from ("2 buttons side by side", "image left / text right") and a "Shuffle layout" button (Wix).
- **Recommend the last option**, hiding Group/Direction concepts behind visual variants.

**C. Where controls live**
- Sidebar-only (Shopify): far from the click.
- Chat-first (Canvas): fast, but no drag, no layers and undo is lost.
- Canvas-first with a context action bar plus inline text editing (Harmony), with AI as an assistant on the action bar.
- **Recommend the canvas-first option.** Keep an "Outline" (layers) panel hidden by default. Allow drag reorder on the canvas *and* "move up/down" buttons for touch.

**D. Safety net (non-negotiable for "hard to break")**
- Autosave every change to a draft. Separate Publish button.
- Unlimited undo that also covers AI edits; each AI change is a single undo step with a "before/after" preview.
- Named version history with one-tap restore for the *visual* store (not just code), including a "Restore last published" button.
- Theme updates must never overwrite owner content: store content separately from theme code (this is why Horizon updates wipe customizations).

**E. Onboarding:**
- A chat-style question flow (WhatsApp/Zalo/LINE feel) with "Help me answer" and Skip.
- Import products from the marketplace, then show 3 generated designs with "Shuffle colors / Shuffle layout".
- Never trap users: allow switching templates later and keep their content (unlike Wix).

**F. Styling:**
- Palette to a fixed set of section color schemes (Shopify/Squarespace style), **plus an automatic contrast guard**, which none of the sources mention having.
- Font *pairings*, not single font pickers.

**G. Search and vocabulary:** section and block search with synonyms in local languages ("accordion / collapsible / FAQ / tanya jawab / câu hỏi thường gặp").

**H. Local-language help inside the editor:** the competitors' local-language material is mostly code-editing docs and affiliate reviews (2.12). Put short, in-context tips in the owner's language right in the editor, rather than relying on a help center.

### 2.12 Local-language evidence (SEA)

Queries used (follow-up session, 2026-12-16):

| Language | Query | What came back |
|---|---|---|
| Bahasa Indonesia | "cara edit tema Shopify untuk pemula susah" | Only Shopify help pages in id/ms/th about **editing theme code** [60]. No user discussion |
| Bahasa Indonesia | "kekurangan Wix tampilan mobile berantakan" | Wix mobile troubleshooting help [58], a 2024 Medium post (not opened), and many Fiverr "fix Wix mobile" gigs [62] |
| Vietnamese | "Wix có khó dùng không hướng dẫn chỉnh sửa giao diện" | Affiliate and review sites (WebsitePlanet VI, Bitcatcha VN, FPT Shop). Not opened; snippets repeat the "can't switch template" and "mobile needs separate editing" points (**unverified** beyond [59]) |
| Vietnamese | "hướng dẫn chỉnh sửa giao diện Shopify theme editor tiếng Việt" | Shopify VI help, including the mobile app editor page [61], plus agency blog posts (Praella, machine-translated style; not used) |
| Thai | "Wix ใช้ยากไหม รีวิว สร้างเว็บไซต์ร้านค้า" | Thai affiliate reviews (WebsitePlanet TH, Bitcatcha TH), plus English reviews. Not opened (**unverified**) |
| Malay | "cara guna Wix bina laman web kedai online mudah atau susah" | Mostly English reviews and Wix pages; WebsitePlanet ID page [59] |
| Filipino/Tagalog | "paano gumawa ng online store sa Shopify mahirap ba" | English-only setup guides. No Filipino-language discussion |

Findings:
- **Fact:** Shopify publishes help in Indonesian, Vietnamese, Thai and Malay [60][61]. The Vietnamese mobile-editor page confirms phone editing of sections and blocks [61].
- **Fact:** WebsitePlanet's Indonesian Wix review [59] (first published 27 Aug 2017, updated 28 times, latest update date not shown) says three things:
  - Wix templates are not responsive, so mobile needs separate editing.
  - A template cannot be replaced once chosen.
  - Its Help Center was not in Indonesian.

  Treat the help-language point as **possibly outdated**.
- **Interpretation:** SEA shop owners do not seem to discuss these three editors much on the searchable web in their own languages. They are more likely to talk in Facebook groups, YouTube comments and TikTok, which these tools cannot search. Local-language evidence of *where they get stuck* has to come from our own usability tests.

---

## 3) Sources

Shopify
1. Shopify Help Center, "Theme editor layout and features", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/features-overview
2. Shopify Help Center, "Customizing themes with the preview inspector", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/preview-inspector
3. Shopify Help Center, "Customizing sections in the theme editor", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/customizing-sections
4. Shopify Help Center, "Sections and blocks", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/theme-structure/sections-and-blocks
5. Shopify Help Center, "Customizing colors in the theme editor", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/color-settings
6. Shopify Help Center, "Using Sidekick in the theme editor", undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/sidekick
7. Shopify Help Center, "Theme editor" overview (backup advice, Canvas badge), undated, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor
8. Shopify Developer Community, "New Shopify Theme Editor?", 20–25 Mar 2026. https://community.shopify.dev/t/new-shopify-theme-editor/32501
9. Shopify Changelog, "Online store editor with Sidekick on mobile", 17 Jun 2026. https://changelog.shopify.com/posts/online-store-editor-with-sidekick-on-mobile
10. Shopify News, "Introducing Canvas", 1 Oct 2026. https://www.shopify.com/news/introducing-canvas
11. TechCrunch, "Shopify debuts Canvas, a way to build online stores by chatting with AI", 1 Oct 2026. https://techcrunch.com/2026/10/01/shopify-debuts-canvas-a-way-to-build-online-stores-by-chatting-with-ai/
12. Ask Phill (agency), "Shopify Canvas Editor" hands-on review, 7 Oct 2026. https://askphill.com/blogs/blog/shopify-canvas
13. Shopify Editions Fall '26 ("Exponential"), undated (Fall 2026), accessed 2026-12-16. https://www.shopify.com/editions/fall2026
14. Shopify Editions Winter '26, undated (Winter '26 edition), accessed 2026-12-16. https://www.shopify.com/editions/winter2026
15. Shopify News, "Summer '25 Edition" (merchant), 21 May 2025. https://www.shopify.com/news/summer-25-edition-merchant
16. Shopify Changelog, "AI store generator tool", 5 Mar 2025. https://changelog.shopify.com/posts/ai-store-generator-tool
17. BetaKit, "Shopify merchants can now prompt AI to design a store theme", 5 Mar 2025. https://betakit.com/shopify-merchants-can-now-prompt-ai-to-design-a-store-theme/
18. Shopify Changelog, "AI block generation for all Theme Store themes", 10 Dec 2025. https://changelog.shopify.com/posts/ai-block-generation-for-all-theme-store-themes
19. Shopify Theme Store, Horizon reviews page (35% positive, 217 reviews), accessed 2026-12-16. https://themes.shopify.com/themes/horizon/presets/horizon/reviews
20. PageFly, "Shopify Horizon theme" review, 7 Jul 2026. https://pagefly.io/blogs/shopify/shopify-horizon-theme
21. Shopify Community, "Idk what I'm doing honestly", 24 Nov 2025. https://community.shopify.com/t/idk-what-im-doing-honestly/576817
22. Shopify Community, "Horizon Theme - Missing Collapsible Row Block and Limited Product Page Customization", 5–7 Jul 2026. https://community.shopify.com/t/horizon-theme-missing-collapsible-row-block-and-limited-product-page-customization/645828
23. Shopify Community, "New theme editor inquiry - Not for beginners like me", 31 Jul–4 Aug 2025. https://community.shopify.com/t/new-theme-editor-inquiry-not-for-beginners-like-me/552662
24. Shopify Help Center, admin languages, undated, accessed 2026-12-16. https://help.shopify.com/en/manual/your-account/languages

Wix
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
40. Wix Help Center, "Viewing and Managing Your Site History" and "Limitations of Restoring a Saved Version of Your Site". Search snippets only, not opened (**treat details as unverified**). https://support.wix.com/en/article/viewing-and-managing-your-site-history ; https://support.wix.com/en/article/restoring-a-saved-version-of-your-site
41. Wix Help Center, "Studio Editor: Using the Layers Panel", undated, accessed 2026-12-16. https://support.wix.com/en/article/studio-editor-using-the-layers-panel
42. Wix Help Center, "Studio Editor: Troubleshooting Differences Between the Editor and the Live Site", updated 2026-10-05. https://support.wix.com/en/article/studio-editor-troubleshooting-differences-between-the-editor-and-the-live-site
43. Wix Help Center, "Studio Two Editor: Working with Breakpoints" (Studio Two released Nov 2026), updated 2026-11-13. https://support.wix.com/en/article/studio-two-editor-working-with-breakpoints

Squarespace
44. Squarespace Help Center, "Editing your site with Fluid Engine", updated 2026-07-16. https://support.squarespace.com/hc/articles/6421525446541
45. Squarespace Help Center, "How will my site appear on mobile devices?", undated, accessed 2026-12-16. https://support.squarespace.com/hc/en-us/articles/205815398-How-will-my-site-appear-on-mobile-devices
46. Squarespace Help Center, Site Styles (7.1), updated 2026-08-17. https://support.squarespace.com/hc/articles/205815788
47. Squarespace Blog, 2025 product refresh, 30 Sep 2025. https://www.squarespace.com/blog/squarespace-refresh-2025-product-releases
48. Squarespace Blog, "Starting a website with Squarespace Blueprint", updated 30 Sep 2025 (originally 3 May 2023). https://www.squarespace.com/blog/starting-a-website-with-squarespace-blueprint
49. Squarespace Blog, "Squarespace AI website templates", 30 Sep 2025. https://www.squarespace.com/blog/squarespace-ai-website-templates
50. Squarespace, Fluid Engine product page, undated, accessed 2026-12-16. https://www.squarespace.com/websites/fluid-engine
51. Will Myers (Squarespace developer), "Fixing the tablet spacing problem in Squarespace Fluid Engine", updated 3 Aug 2026. https://www.will-myers.com/articles/fixing-the-tablet-spacing-problem-in-squarespace-fluid-engine
52. Launch the Damn Thing (designer blog), "Fluid Engine Update: Love it or Hate it?", updated 5 Feb 2024. https://launchthedamnthing.squarespace.com/blog/fluid-engine-update
53. Big Cat Creative (designer blog), "How to customize your mobile design in Squarespace 7.1 with Fluid Engine", undated (year not shown). https://www.bigcatcreative.com/blog/squarespace-customize-mobile
54. Big Cat Creative, "How to edit in Squarespace 7.1 with Fluid Engine", undated (year not shown). https://www.bigcatcreative.com/blog/squarespace-fluid-engine-tutorial
55. Dozro (designer blog), "Squarespace Fluid Engine – Problems and Solutions", undated. https://dozro.squarespace.com/squarespace/fluid-engine-squarespace

Cross-platform
56. Website Builder Expert, "Easiest Website Builders", updated 25 Mar 2026. Claims 54 user tests; participant details not given; affiliate site. https://www.websitebuilderexpert.com/website-builders/easiest/

Added in follow-up session (2026-12-16)
57. Shopify Help Center, "Editing theme code" (Timeline file history, duplicate-theme advice), undated, accessed 2026-12-16 (opened). https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code
58. Wix Help Center, "Wix Editor: Troubleshooting Layout Issues on Your Mobile Site", updated 2026-02-12 (opened). https://support.wix.com/en/article/wix-editor-troubleshooting-layout-issues-on-your-mobile-site
59. WebsitePlanet (Indonesian), Wix review by Ivana Shteriova, first published 27 Aug 2017, updated 28 times, latest update date not shown (opened 2026-12-16). Affiliate site. https://www.websiteplanet.com/id/website-builders/wix/
60. Shopify Help Center (Indonesian), "Mengedit kode tema", undated, accessed 2026-12-16 (search listing; content verified via the English page [57]). https://help.shopify.com/id/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code
61. Shopify Help Center (Vietnamese), "Trình chỉnh sửa cửa hàng trực tuyến dành cho ứng dụng Shopify", undated, accessed 2026-12-16 (opened). https://help.shopify.com/vi/manual/shopify-admin/shopify-app/mobile-online-store
62. Fiverr, multiple gig listings offering to fix Wix mobile layouts (for example "I will fix wix mobile view"), undated, seen in search results 2026-12-16; not opened, not counted. https://fiverr.com/annacomme/fix-wix-mobile-view

---

## 4) Gaps and open questions

- **Local-language searches: 7 run** (see 2.12): 2 Indonesian, 2 Vietnamese, 1 Thai, 1 Malay, 1 Filipino. They returned vendor docs, affiliate reviews and freelance gigs, and **no SEA owner discussions**. Thai and Vietnamese affiliate reviews were not opened. Not searched: Facebook groups, YouTube comments, TikTok, Kaskus, Webtretho, Pantip and Lowyat forums. Recommend searching those, or interviewing owners.
- **Reddit is blocked** for these research tools (HTTP 400/403). Wix forum pages failed with SSL errors, so those threads are cited by title only.
- **No independent usability study with participant data** was found. WBE's "54 user tests" gives no participant details [56].
- **Resolved in follow-up:** Shopify's per-file code "Timeline" history is confirmed, along with its limits [57].
- **Still unverified:**
  - Squarespace page-level version history (third-party guides contradict each other)
  - Squarespace interface languages (third-party claims of "60+ languages" not confirmed on an official page)
  - Wix Editor and Studio interface languages, and whether Wix help is now available in Indonesian [59]
  - Harmony undo/redo and phone editing
  - Squarespace Layout Switcher details
  - Squarespace "5 colors to 10 themes" palette model (designer blogs only)
- **Canvas evidence is thin:** one hands-on review [12] plus launch coverage. Watch for Shopify closing the gaps it has acknowledged (layers, drag, undo, apps, markets, translations).
- **Shopify's redesigned theme editor** (Mar 2026 test) may now be the default; its rollout status is unverified [8].
- **Open questions for our own usability tests** (recommend 5–8 SEA shop owners per beachhead country):
  - Do owners understand "color scheme" or "section theme"?
  - Can they find "FAQ" in a local-language picker?
  - Do they expect to edit mostly from the phone?
  - Does a chat-style onboarding beat a template gallery for this group?
  - Do owners pay freelancers to fix their store's mobile view? That would confirm the Fiverr signal [62] locally.
