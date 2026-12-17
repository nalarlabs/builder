# Tech research: open-source visual editors (path A) and building blocks (path C)

Status: complete for this pass (data collected 2026-12-16).
Scope: choose between (A) build on an OSS visual editor framework, (B) fully custom editor, (C) hybrid: own sections/blocks schema + renderer, OSS building blocks for drag and drop, rich text, state/undo.

## 1) Summary
- **Puck is the only strong path-A candidate**: MIT, very active (243 commits since 2026-06-16, 0.24.3 on 2026-12-14), renders our own React components in an iframe canvas, nested sections via `slot` fields, and a server/RSC render path that keeps editor code off the live store [S1][S5][S7][S34][S36]. Risks: pre-1.0 (breaking changes each minor), small company with unverified funding, content i18n not built in, recent stored-XSS fix in richtext (0.24.3) [S6].
- **Puck is itself path C assembled**: it depends on @dnd-kit/react, Tiptap 3 and Zustand 5 [S2]. Interpretation: choosing Puck vs path C is "adopt their assembly" vs "assemble the same parts ourselves".
- **License red flags (closed SaaS)**: Webstudio, Silex, Easyblocks (AGPL); Plasmic Studio (AGPL part); Gutenberg (GPL); Grapes Studio SDK and Builder.io editor (proprietary, hosted or license-key) [S12][S15][S17][S19][S28].
- **Dormant**: Craft.js (last release 2025-02), Easyblocks (2024-07), Reka.js (2025-01) [S1][S14][S20].
- **GrapesJS core** is permissive (BSD-3) and mature but HTML-first; rendering our React components needs the paid, proprietary Studio SDK React Renderer [S9][S11][S12][S13]. One-maintainer bus factor [S1].
- **Hosted products (Builder.io, Plasmic, Makeswift)** do not fit a multi-tenant product where every shop owner is an editor; Makeswift is owned by BigCommerce [S19][S25].
- **Path C building blocks are healthy**: dnd-kit (MIT, touch+keyboard+ARIA, new API pre-1.0), Pragmatic DnD (Apache-2.0, ~4.7 kB, but touch depends on native HTML5 DnD), Tiptap 3 (MIT core), Zustand (MIT), Immer patches for undo/redo, Zod 4 with JSON Schema export, Yjs for later collaboration [S29][S30][S33][S37][S38].
- **zundo is quiet** (last release 2024-11) but tiny; Immer patches are a safer long-term undo base [S1][S38][S39].
- **WYSIWYG + speed**: both Puck and path C can render the same section components in canvas and live site; storefront speed depends on server-rendering sections and shipping only small interactive islands, not on the editor library (Interpretation; JS budget is an Estimate in 2.4).
- **Theme presets from style files** should be our own token schema (CSS custom properties) in either path; this favors Puck or path C over CSS-level editors (GrapesJS, Webstudio) (Interpretation).

Local-language queries used (results were almost all English-language or vendor blogs; no SEA-specific editor-framework sources found):
- Bahasa Indonesia: "website builder drag and drop open source Puck GrapesJS toko online membuat editor visual"
- Vietnamese: "công cụ tạo website kéo thả mã nguồn mở GrapesJS React"
- Thai: "เครื่องมือสร้างเว็บไซต์ ลากวาง โอเพนซอร์ส page builder React"
- Malay: "pembina laman web seret dan lepas sumber terbuka kedai dalam talian"
- Filipino/Tagalog: "open source na website builder drag and drop para sa online na tindahan Pilipinas"

## 2) Detail by question

### 2.0 Raw activity data (collected 2026-12-16)
Method: GitHub REST API `repos/OWNER/REPO` (stars, pushed_at, license) and commit count on the default branch since 2026-06-16 (via `commits?since=2026-06-16&per_page=1` and the `rel="last"` page number in the Link header). npm registry for latest version and its publish date; npm downloads API `point/last-month` (window 2026-11-15..2026-12-14). Sources [S1] [S2] [S3].
Caveat: npm downloads include CI and bot installs; treat them as relative popularity, not user counts.

#### Visual editor frameworks
| Project | Repo | License (GitHub/npm) | Stars | Last push | Commits since 2026-06-16 | Latest npm release | npm downloads/month |
|---|---|---|---|---|---|---|---|
| Puck | puckeditor/puck | MIT | 13,866 | 2026-12-15 | 243 | @puckeditor/core 0.24.3 (2026-12-14) | 2,993,190 (+1,134,655 for deprecated @measured/puck) |
| GrapesJS | GrapesJS/grapesjs | BSD-3-Clause (npm) | 26,525 | 2026-11-29 | 60 | grapesjs 0.23.9 (2026-11-03) | 2,741,828 |
| Grapes Studio SDK | (closed) | "SEE LICENSE IN LICENSE.md" (commercial) | n/a | n/a | n/a | @grapesjs/studio-sdk 1.3.0 (2026-11-25) | 65,597 |
| Craft.js | prevwong/craft.js | MIT | 8,768 | 2025-02-14 | 0 | @craftjs/core 0.2.12 (2025-02-14) | 427,105 |
| Plasmic | plasmicapp/plasmic | MIT | 7,202 | 2026-12-15 | 794 | @plasmicapp/loader-nextjs 2.0.37 (2026-12-14) | 57,298 |
| Webstudio | webstudio-is/webstudio | AGPL-3.0 (sdk on npm: AGPL-3.0-or-later) | 9,241 | 2026-12-16 | 372 | @webstudio-is/sdk 0.316.0 (2026-12-07) | 11,977 |
| Builder.io SDKs | BuilderIO/builder | MIT (SDKs); hosted editor proprietary | 8,897 | 2026-12-15 | 165 | @builder.io/react 9.4.17 (2026-12-09); @builder.io/sdk-react 5.4.14 (2026-12-10) | 385,810 / 176,251 |
| Easyblocks | easyblocksHQ/easyblocks | AGPL-3.0 (GitHub); npm core says ISC | 584 | 2024-08-15 | 0 | @easyblocks/core 1.0.10 (2024-07-24) | 565 |
| Onlook | onlook-dev/onlook | Apache-2.0 | 28,340 | 2026-12-15 | 198 | (app, not a library) | n/a |
| Payload (live preview) | payloadcms/payload | MIT | 46,284 | 2026-12-16 | 1,075 | payload 3.96.0 (2026-12-10) | payload 6,428,254; @payloadcms/live-preview-react 1,673,592 |
| TinaCMS | tinacms/tinacms | Apache-2.0 | 13,905 | 2026-12-16 | 380 | tinacms 3.15.2 (2026-11-09) | 256,493 |
| Silex | silexlabs/Silex | AGPL-3.0 | 3,061 | 2026-12-15 | 156 | (app) | n/a |
| Makeswift | makeswift/makeswift | MIT (runtime) | 249 | 2026-12-15 | 158 | @makeswift/runtime 0.29.3 (2026-11-10) | 35,658 |
| Gutenberg block editor | WordPress/gutenberg | GPL-2.0-or-later (npm) | 11,805 | 2026-12-16 | not counted | @wordpress/block-editor 20.3.0 (2026-12-16) | 1,460,999 |
| Reka.js | prevwong/reka.js | MIT | 807 | 2025-01-16 | 0 (pushed before window) | @rekajs/core 0.1.31 (2025-01-16) | 555 |
| Editor.js | codex-team/editor.js | Apache-2.0 (npm) | not fetched | not fetched | not counted | @editorjs/editorjs 2.31.7 (2026-09-17) | 2,368,379 |

#### Building blocks (path C)
| Library | Repo | License | Stars | Last push | Commits since 2026-06-16 | Latest npm release | npm downloads/month |
|---|---|---|---|---|---|---|---|
| dnd-kit (classic) | clauderic/dnd-kit | MIT | 17,942 | 2026-12-15 | 119 (whole monorepo) | @dnd-kit/core 6.3.1 (2024-12-05) | 191,737,514 |
| dnd-kit (new @dnd-kit/react) | same | MIT | | | | @dnd-kit/react 0.5.4 (2026-12-12), pre-1.0 | 13,991,419 |
| Pragmatic drag and drop | atlassian/pragmatic-drag-and-drop | Apache-2.0 (npm) | 12,809 | 2026-12-16 | 108 | @atlaskit/pragmatic-drag-and-drop 4.0.1 (2026-12-11) | 15,211,807 |
| react-dnd | react-dnd/react-dnd | MIT | not fetched | | | 16.0.1 (2022-04-19), no release since 2022 | 29,962,434 |
| @hello-pangea/dnd | hello-pangea/dnd | Apache-2.0 | not fetched | | | 18.0.1 (2025-02-09) | 33,621,870 |
| SortableJS | SortableJS/Sortable | MIT | not fetched | | | 1.15.7 (2026-02-11) | 26,077,176 |
| Tiptap | ueberdosis/tiptap | MIT (core); paid Pro extensions/cloud | 39,311 | 2026-12-16 | 628 | @tiptap/core 3.35.2 (2026-12-07) | 171,537,795 |
| Lexical | facebook/lexical (now redirects to meta/lexical) | MIT | 24,099 | 2026-12-16 | 751 | lexical 0.54.0 (2026-12-02), pre-1.0 | 41,642,692 |
| ProseMirror | moved from GitHub to code.haverbeke.berlin (GitHub mirror archived) | MIT | 2,036 (prosemirror-view mirror) | GitHub mirror archived 2026-04-01 | n/a on GitHub | prosemirror-view 1.44.4 (2026-12-14) | 189,281,248 |
| Slate | ianstormtaylor/slate | MIT | 31,764 | 2026-12-16 | 307 | slate 0.147.8 (2026-12-07), pre-1.0 | 20,411,091 |
| Plate (on Slate) | udecode/plate | MIT (npm) | 16,747 | 2026-12-16 | 5,470 (includes automated/changeset commits; unverified split) | platejs 53.5.8 (2026-12-04) | 3,703,963 |
| BlockNote (on ProseMirror/Tiptap) | TypeCellOS/BlockNote | MPL-2.0 (core); some packages GPL/commercial (to verify) | not fetched | | | @blocknote/core 0.58.0 (2026-12-14) | 5,111,571 |
| Zustand | pmndrs/zustand | MIT | 59,127 | 2026-12-14 | 27 | 5.1.0 (2026-11-06) | 413,757,223 |
| zundo (undo for Zustand) | charkour/zundo | MIT | 903 | 2026-01-30 | 0 | 2.3.0 (2024-11-17) | 2,695,425 |
| Immer | immerjs/immer | MIT | 28,997 | 2026-12-15 | 134 | 11.2.14 (2026-11-29) | 417,797,823 |
| Redux Toolkit | reduxjs/redux-toolkit | MIT | 11,245 | 2026-12-16 | 172 | 2.16.0 (2026-11-29) | 223,064,700 |
| Yjs | yjs/yjs | MIT (npm) | 23,190 | 2026-12-14 | 92 | 13.6.33 (2026-09-23) | 77,058,327 |
| Zod | colinhacks/zod | MIT | 44,568 | 2026-12-15 | 379 | 4.6.7 (2026-10-12) | 1,989,393,659 |
| Valibot | fabian-hiller/valibot | MIT | not fetched | | | 1.6.0 (2026-12-04) | 156,946,440 |

### 2.1 Qualitative notes per project

#### Puck (puckeditor/puck)
- License MIT [S5]. React component you embed in your own app; you register your own React components with a `render` function and `fields` that map to props [S5].
- Release cadence 2025-2026 (from the Puck blog [S6] and GitHub releases [S1]): 0.19 Slots API for nested components through a field (2025-06-05); 0.20 inline text editing (2025-08-14); 0.21 rich text field + AI page generation beta (2026-01-14); 0.22 theming via CSS custom properties and host style sync (2026-06-25); 0.23 new canvas drag-and-drop, draggable outline, Dictionary API to translate the editor UI at runtime (2026-08-07); 0.24 field groups/tabs, checkbox fields, drag handles (2026-10-29); 0.24.3 (2026-12-14) fixed a stored XSS in `richtext` field rendering (GHSA-39mc-c4jc-8q4q).
- Still pre-1.0 (0.x): each minor has an "Upgrading to 0.x" guide [S6], i.e. breaking changes per minor.
- Dependencies of @puckeditor/core 0.24.3 (npm registry [S2]): @dnd-kit/react 0.4.0 (pinned), Tiptap 3 (rich text), Zustand 5 (state), xss, happy-dom. Unpacked package size about 2.97 MB (npm `dist.unpackedSize`, not bundle size). Interpretation: Puck is itself built from the path-C building blocks (dnd-kit + Tiptap + Zustand).
- Canvas: viewports render the page in a same-origin iframe [S5].
- Published site: `<Render data config>` renders saved JSON; `<Render>` and `resolveAllData` can run in React Server Components if the config is RSC-safe; the `<Puck>` editor cannot [S7]. Recommended pattern: separate client (editor) and server (render) configs [S7]. Bundle impact not documented [S7] (unverified).
- Company: the GitHub org moved from measuredco to puckeditor and the npm scope from @measured/puck to @puckeditor/core (deprecated old package still ~1.13M downloads/month) [S2][S3]. Monetization: Puck AI (launched 2026-07-28) and Puck Cloud (0.10 on 2026-12-10 adds a server SDK, early-access Pages storage and Auth) [S6]. Funding: not found (unverified).
- Touch: issue #389 "Support dragging on mobile (touch)" closed 2024-03; mobile-canvas drag fixes in 2025-06 (#1075) [S8]. Open 2026 issues about the mobile editor UI breakpoints (#1549) [S8].
- Undo/redo built in; a 2026-07 issue reported nested custom-field edits corrupting the first history entry (#1736, closed) [S8].
- Content i18n (per-locale page content): no built-in feature found; editor UI i18n via Dictionary API (0.23) [S6] (content i18n unverified).

#### GrapesJS (GrapesJS/grapesjs) and Grapes Studio SDK
- Core license: BSD-3-Clause style text in packages/core/LICENSE, copyright Artur Arseniev (GitHub API reports "NOASSERTION" because the file sits in a subfolder) [S9]. Permissive, fine for closed SaaS.
- Activity: 60 commits since 2026-06-16; 31 of the latest 60 by the creator (artf) [S1]. Bus-factor risk: lifetime contributions artf 5,483 vs next human contributor 70 [S1].
- Model: framework-agnostic, DOM/HTML-based component definitions (model + view; `isComponent` parses DOM elements) [S10]. The core does not render your React components; it outputs HTML/CSS [S10].
- React in the canvas: the Studio SDK "React Renderer" plugin (released 2025-07-10) replaces the HTML canvas with a React renderer and can render saved project JSON with your React components, including SSR (Next.js, Remix named) [S11]. The package @grapesjs/studio-sdk-plugins is under the proprietary Grapes Studio SDK license (license key, watermark, revocable; Grapes Studio Inc., Delaware; last updated 2025-03-19) [S12].
- Studio SDK pricing (official page): Free $0 with 1,000 editor sessions/month and Studio branding; Startup $200/month, 20,000 sessions, custom branding; Business $2,000/month, 50,000 sessions; Enterprise custom [S13]. Estimate for us: if 5,000 active shop owners open the editor 6 times a month = 30,000 sessions/month, that is above Startup (20,000 + 10,000 extra x $20/1,000 = $400/month) or Business at $2,000; assumptions are illustrative, not a forecast.
- Interpretation: GrapesJS core is permissive and mature, but it is HTML-first; to get "our React components in the canvas" you either build your own renderer integration or pay for the proprietary Studio SDK. A 2025-11 Craft.js thread has a user saying GrapesJS was "causing us many issues" (anecdote) [S14].

#### Craft.js (prevwong/craft.js)
- MIT. Last push and last release 2025-02-14; 0 commits since 2026-06-16 [S1][S2]. Open issue #747 (2025-11-01) "Is Craft.js still maintained?": users say the author moved to Reka.js (itself idle since 2025-01) and report React 19 `forwardRef` deprecation warnings; one calls Puck its "spiritual successor" [S14]. 228 open issues [S1].
- Interpretation: do not build on it; dormant.

#### Plasmic (plasmicapp/plasmic)
- Split license: everything outside `platform/` is MIT (SDKs, loaders, codegen runtime); `platform/` (the Studio editor app) is AGPL [S15]. Using the hosted Studio is a SaaS dependency; self-hosting a modified Studio inside our closed SaaS would trigger AGPL network-use obligations (Interpretation; needs legal review).
- Very active: 794 commits since 2026-06-16 [S1]. Company-backed (Plasmic Inc.).
- Model: Studio renders your registered React "code components"; delivery via loader (fetches designs from Plasmic's servers/CDN at runtime or build) or codegen [S16 forum, unverified details]. Designed for a team of editors on one site, not thousands of end-user tenants each editing their own store (Interpretation).

#### Webstudio (webstudio-is/webstudio)
- AGPL-3.0-or-later for core; optional animation package proprietary under a Webstudio, Inc. EULA [S17]. Red flag for a closed-source SaaS that would embed or modify it.
- Very active: 372 commits since 2026-06-16 [S1]. Public roadmap at GitHub Projects [S17].
- Interpretation: a Webflow-style designer (CSS-level control) rather than Shopify-style sections; too much freedom for our "hard to break" principle, plus license risk.

#### Builder.io
- SDKs MIT (BuilderIO/builder repo) [S18]; the visual editor is a hosted, proprietary product. Pricing page (accessed 2026-12-16): Free $0, Pro $24/user/month, Team $40/user/month, Enterprise custom, plus AI "credits"; no mention of embedding or white-labeling the editor for end customers [S19].
- Interpretation: per-seat pricing and a hosted editor do not fit a multi-tenant product where every shop owner is an editor. Not a framework we can own.

#### Easyblocks (easyblocksHQ/easyblocks)
- LICENSE.md is AGPL-3.0 (GitHub license API) while the npm core package says ISC: conflicting signals [S1][S2]. Last push 2024-08-15, last release 2024-07-24; 0 commits since 2026-06-16; issue #88 (2025-08-26) titled "Powerful yet dead" [S20].
- Interpretation: dormant and AGPL; reject. Its ideas (design tokens as first-class editor inputs, responsive token values) are worth borrowing.

#### Onlook (onlook-dev/onlook)
- Apache-2.0, YC-backed (README links YC jobs) [S21]. Desktop, local-first app that opens a Git repo, runs the dev server, and lets designers edit code visually with their own AI agent [S21].
- Interpretation: a developer/designer tool, not an embeddable editor for non-technical tenants. Not a fit.

#### Payload CMS live preview
- MIT; Payload's team joined Figma (deal dated 2025-06-17 per MergerLinks; Figma blog announcement) and Figma says it will keep investing in the open-source project [S22][S23].
- Live Preview: your front end runs in an iframe in the admin panel; the admin sends `window.postMessage` on each change and your app re-renders; editing stays form-based, no drag-and-drop on the canvas; a "Visual Editor" is listed under Enterprise features [S24].
- Interpretation: Payload is a candidate backend/admin (data model, auth, uploads), and its iframe+postMessage pattern is the one we would reuse; it is not a section/block visual editor for shop owners.

#### Makeswift
- Runtime MIT (makeswift/makeswift) [S1]; the editor is hosted. BigCommerce acquired Makeswift on 2023-10-31 (2023 data) and uses it as the visual editor for its Catalyst storefronts [S25]. BigCommerce later rebranded as Commerce [S25].
- Interpretation: owned by a direct e-commerce competitor; hosted editor; not usable as our foundation.

#### TinaCMS (tinacms/tinacms)
- Apache-2.0 [S1]. Git-backed headless CMS (Markdown, MDX, JSON, YAML) with a GraphQL API; optional live preview; hosted TinaCloud or self-host [S27]. Maintainers listed in the README are staff of SSW (Australian consultancy) [S27]. 380 commits since 2026-06-16 [S1].
- Visual editing: site and editor shown side by side; React pages opt in with the `useTina` hook, which registers fields in a sidebar and re-hydrates the page as you type; pages must use Tina data fetching, be client-renderable, and each hook targets one document [S26] (docs page last edited 2025-06-16).
- Interpretation: content-in-Git is the wrong storage model for thousands of tenant stores, and editing is form/sidebar-first, not section drag-and-drop. Not a fit.

#### Silex (silexlabs/Silex)
- AGPL-3.0; built on GrapesJS + 11ty; outputs static HTML/CSS; maintained by one lead (Alex Hoyau) under the non-profit Silex Labs, funded by NGI0 Commons Fund and OpenCollective [S28].
- Interpretation: proof that GrapesJS can power a full site builder, but AGPL and HTML-first; not a base for us.

#### WordPress Gutenberg (@wordpress/block-editor)
- GPL-2.0-or-later on npm [S2]; GitHub API reports NOASSERTION [S1]. Very active (pushed 2026-12-16).
- Interpretation: shipping GPL code in our editor bundle to browsers is distribution, so our editor client code would have to be GPL-compatible. Strong license risk for a closed SaaS; needs legal review before even prototyping. Its block JSON schema (attributes, nested InnerBlocks) is a good design reference.

#### Microweber (found via Malay/Tagalog searches)
- MIT, PHP/Laravel full CMS with drag-and-drop and a shop module; 3,447 stars, pushed 2026-12-16 [S42]. Interpretation: an application, not an embeddable React editor; useful as a competitor/benchmark only.

#### Others noted, not evaluated in depth
- Reka.js (dormant since 2025-01 [S1]); Editor.js (block-style rich text, Apache-2.0 [S2], document editor rather than page builder); @dndbuilder.com/react and @mindfiredigital/page-builder-react (small npm page builders found via Thai search; unvetted, unverified activity).

### 2.2 Question 1 summary table: visual editor frameworks
| Option | License flag for closed SaaS | Activity (commits since 2026-06-16) | Renders OUR React components in canvas? | Editor code on published site? | Sections/blocks with schemas + nesting | Touch editing | Content i18n | Undo/redo | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| Puck | MIT, OK | 243, releases every 1-3 months | Yes, iframe canvas [S5] | No: `<Render>` / `@puckeditor/core/rsc` (react-server export) renders JSON without the editor [S7][S36] | Yes: `fields` per component, `slot` fields for nesting, `allow`/`disallow` per slot, categories [S34] | Fixed in 2024-2025; open mobile-UI issues 2026 [S8] | Not built in (unverified); editor UI translatable (0.23) [S6] | Built in [S8] | Best path-A candidate; pre-1.0 churn |
| GrapesJS core | BSD-3, OK | 60, one main author | No (HTML/CSS components) [S10] | No (exports HTML/CSS) | Component types + traits; not Shopify-like by default | Weak (unverified) | Via plugins (unverified) | Built in (UndoManager) [S10] | Mature but HTML-first; React needs paid SDK |
| Grapes Studio SDK | Proprietary, license key, revocable [S12] | n/a | Yes via React Renderer plugin [S11] | React renderer for SSR [S11] | Yes | unverified | unverified | Yes | Vendor lock-in + per-session fees [S13] |
| Craft.js | MIT | 0 (dormant) | Yes | Your own | Yes (nodes) | unverified | No | Yes | Reject: dormant [S14] |
| Plasmic | MIT SDKs, AGPL Studio [S15] | 794 | Yes (code components) | Loader/runtime ~28.6 kB gzip [S35] | Yes | unverified | Yes (product feature, unverified) | Yes | Hosted Studio dependency; AGPL if self-hosted |
| Webstudio | AGPL-3.0 [S17] | 372 | Its own primitives | Generated app | Webflow-like, not sections | unverified | unverified | Yes | Reject: AGPL + too much freedom |
| Builder.io | MIT SDKs, proprietary hosted editor [S18][S19] | 165 | Yes (registered components) | SDK ~33 kB gzip [S35] | Yes | n/a | Yes (paid) | Yes | Per-seat hosted; reject as foundation |
| Easyblocks | AGPL (GitHub) vs ISC (npm) | 0 (dormant) | Yes | Your own | Yes, token-first | unverified | unverified | Yes | Reject; borrow token ideas [S20] |
| Onlook | Apache-2.0 | 198 | Edits a code repo | n/a | No | No | No | n/a | Not embeddable [S21] |
| Payload live preview | MIT | 1,075 | Your front end in iframe via postMessage [S24] | No | Payload "blocks" field (data), form-based | n/a | Payload has localization (unverified detail) | Versions/drafts | Backend candidate, not an editor |
| TinaCMS | Apache-2.0 | 380 | Your React page via `useTina` [S26] | `useTina` passes through data in prod [S26] | Templates/blocks fields; Git storage | unverified | unverified | unverified | Wrong storage model |
| Silex | AGPL-3.0 [S28] | 156 | No (GrapesJS) | No (static HTML) | No | unverified | unverified | Yes | Reject |
| Makeswift | MIT runtime; hosted editor; owned by BigCommerce [S25] | 158 | Yes | Runtime 35k downloads | Yes | unverified | Yes (unverified) | Yes | Competitor-owned; reject |
| Gutenberg | GPL-2.0+ | very active | React blocks | Own save() markup | Yes (block.json, InnerBlocks) | Partial | Via plugins | Yes | GPL risk |

### 2.3 Question 2: building blocks for path C
Activity numbers are in 2.0. Bundle sizes from Bundlephobia (whole package, minified + gzip, no tree-shaking, so an upper bound) [S35].

| Need | Library | License | Activity / maturity | Size (gzip, upper bound) | Notes |
|---|---|---|---|---|---|
| Drag and drop | dnd-kit new API (@dnd-kit/react 0.5.4, @dnd-kit/dom) | MIT | Active; pre-1.0; classic @dnd-kit/core 6.3.1 unchanged since 2024-12 | 33.5 kB (react) vs 14.2 kB (classic core) | Pointer, mouse, touch and keyboard sensors; ARIA + live regions built in; nested contexts, sortable [S29]. Puck pins it [S2]. Iframe support not documented on the home page (unverified). |
| Drag and drop | Pragmatic drag and drop (@atlaskit) | Apache-2.0 | Active; one-way mirror from Atlassian's monorepo, no outside PRs [S30] | ~4.7 kB core (README claim) [S30] | Built on native HTML5 DnD; powers Trello, Jira, Confluence [S30]. Touch depends on the browser's native drag (long-press on Chrome Android; Firefox Android unsupported per Mozilla bug) [S31][S32]. Accessibility is a separate toolchain [S30]. |
| Drag and drop | @hello-pangea/dnd, SortableJS, react-dnd | Apache/MIT/MIT | react-dnd no release since 2022; hello-pangea last 2025-02 | n/a | Lists only (hello-pangea) or legacy; not recommended |
| Rich text | Tiptap 3 (on ProseMirror) | MIT core; paid cloud/AI/tracked changes ($49-$999/month annual) [S33] | Very active (628 commits) | 37 kB core + 9 kB react; plus ProseMirror (prosemirror-view 56.6 kB) | Used by Puck's richtext field [S2]. Output JSON/HTML easy to render server-side. |
| Rich text | Lexical | MIT | Very active (751 commits); still 0.x, monthly releases, breaking changes labeled [S40] | 72 kB | Meta-backed; good mobile input work ongoing [S40] |
| Rich text | Slate / Plate | MIT | Active; Slate 0.x | 32 kB (slate core only) | Plate adds many plugins; more assembly work |
| Rich text | BlockNote | MPL-2.0 core; xl-* packages GPL-3.0 or commercial [S41] | Active | n/a | Notion-style document editor; overkill for short store copy |
| State | Zustand 5 | MIT | Active (27 commits, mature) | 0.5 kB | Puck uses it [S2] |
| Undo/redo | zundo | MIT | Last release 2024-11-17, 0 commits in window [S1][S39] | 0.6 kB | Small and simple, but single-maintainer and quiet: easy to vendor or replace |
| Undo/redo | Immer patches (produceWithPatches, inverse patches) | MIT | Active (134 commits) | 7.2 kB | Docs name undo/redo and sending incremental updates over websockets as use cases; call `enablePatches()` once [S38]. Interpretation: patch-based history is smaller in memory than snapshot history and maps onto a server change log. |
| State (alt) | Redux Toolkit | MIT | Active | 15.2 kB | More boilerplate; fine but not needed |
| Collaboration (later) | Yjs | MIT | Active (92 commits) | 28 kB | CRDT; Tiptap and Lexical have Yjs bindings (unverified detail). Interpretation: not needed for single-owner stores in v1; keep the document model JSON-serializable so Yjs can be added later. |
| Schema | Zod 4 | MIT | Very active | 89 kB whole package (tree-shakes much smaller; unverified for our usage) | `z.toJSONSchema()` stable; `z.fromJSONSchema()` experimental; `.meta()` keys pass through to JSON Schema [S37]. Interpretation: one Zod schema per section can drive validation, inspector form generation (via meta hints) and migration checks. |
| Schema (alt) | Valibot | MIT | Active | 14.9 kB | Smaller if schemas must ship to the client |

Iframe canvas patterns (facts + interpretation):
- Puck renders the canvas in a same-origin iframe [S5]; Payload uses a front-end iframe updated by `window.postMessage` [S24]. Grapes React renderer also renders inside the editor canvas [S11].
- Interpretation: two viable patterns for path C. (1) Same-origin iframe with React portal into it: one React tree, shared store, easy selection overlays; CSS isolated so viewport widths (390/1440) are real media queries. (2) Cross-origin iframe running the actual storefront app, receiving the draft document by postMessage: strongest WYSIWYG (same code path as the live site) and better isolation, but needs a message protocol for selection, hover and inline text editing. Recommended to prototype (1) first; it is what Puck does.

### 2.4 Question 3: one shared renderer and published-site JS weight
Facts:
- Puck: the same component `render` functions run in the editor iframe and on the published site; `<Render>` and `resolveAllData` can run as React Server Components when the config is RSC-safe; there is a `react-server` export (`@puckeditor/core/rsc`) [S7][S36]. Full package upper bound 183 kB gzip if the editor were imported on the client [S35]. Actual client JS of an RSC-rendered Puck page was not measured (unverified).
- GrapesJS core: published site is exported HTML/CSS; zero editor JS by default; WYSIWYG holds because the canvas renders the same HTML/CSS, but not our React components [S10]. Full editor 286.5 kB gzip [S35] (editor only).
- Builder.io / Plasmic: published pages need the vendor SDK/loader at runtime (33.2 kB / 28.6 kB gzip upper bounds) plus content fetched from vendor servers [S35].
- Pragmatic DnD, dnd-kit, Tiptap, Zustand, zundo are editor-only in path C; none needs to ship to shoppers.

Interpretation:
- True WYSIWYG requires the canvas and the live site to call the exact same section components with the same props and the same theme tokens. Path A (Puck) and path C both achieve this; GrapesJS achieves it only for HTML it generates.
- For mid-range Android on 4G, the main lever is not the editor library but how sections render on the live site: server-render (RSC/SSR or static) every section and hydrate only interactive islands (cart drawer, variant picker, image gallery). Editor libraries must sit behind a separate route/bundle that the storefront never imports.
- Estimate (illustrative, unverified): storefront page JS budget of roughly 70-120 kB gzip = React client runtime (not measured here; unverified) + cart/variant islands (~10-30 kB assumed) + analytics (~10 kB assumed). Assumptions: no editor code on storefront, sections server-rendered, images via a CDN. Validate with Lighthouse on a mid-range device profile in Phase 3.
- Preact (5 kB gzip core [S35]) is an option for storefront islands if React runtime cost becomes a problem, but it would break "same components in editor and site" unless the compat layer is used; treat as a later optimization.

### 2.5 Question 4: templates from style files (theme-token presets)
Context: each style .md in `reference/styles/` is mapped to our theme token schema (colors, type, spacing, radius, components, layout), made brand-safe, then checked on real store content (repo file reference/styles/README.md).

| Option | How a token preset would plug in | Fit |
|---|---|---|
| Path C (own schema) | Theme = one JSON document validated by a Zod schema (palette roles, font pair from an allowlist of open fonts, type scale, spacing scale, radius, per-section variant defaults). Rendered as CSS custom properties on `:root` both in the canvas iframe and the live site; section components read only tokens. Style file -> preset is an offline script/LLM step that outputs this JSON plus a contrast check. | Best: tokens are first-class, guardrails enforced by schema (only allowed values) |
| Puck | Same token JSON stored in Puck `root` props or outside Puck; injected as CSS variables into the iframe (0.22 added theming via CSS custom properties and host style sync for the editor UI) [S6]. Section variants = a `select`/`radio` field per component. | Good; Puck does not model themes itself, we add it |
| GrapesJS | Style Manager + CSS rules; tokens possible as CSS variables in the canvas, but users can override any CSS property unless we lock the Style Manager (unverified how fully). | Medium: freedom works against "hard to break" |
| Builder.io / Plasmic | Design tokens are product features of the hosted tool (unverified details); presets would live in vendor space. | Low control |
| Easyblocks (ideas only) | Token-first design: responsive token values as editor inputs [S20]. | Borrow the idea |

Interpretation: the theme token schema should be ours regardless of A or C, so the style-file pipeline is not a differentiator between Puck and path C; it argues against GrapesJS/Webstudio-style CSS-level editors.

## 3) Sources
- [S1] GitHub REST API, repos and commits endpoints, https://api.github.com/repos/{owner}/{repo} , GitHub, accessed 2026-12-16.
- [S2] npm registry, https://registry.npmjs.org/{package} , npm Inc., accessed 2026-12-16.
- [S3] npm downloads API, https://api.npmjs.org/downloads/point/last-month/{package} , npm Inc., accessed 2026-12-16 (window 2026-11-15..2026-12-14).
- [S4] prosemirror-view README on GitHub mirror (states repo moved to code.haverbeke.berlin), https://raw.githubusercontent.com/ProseMirror/prosemirror-view/master/README.md , Marijn Haverbeke, undated, accessed 2026-12-16.

- [S5] Puck docs overview, https://puckeditor.com/docs , Puck, undated, accessed 2026-12-16.
- [S6] Puck blog index (release and product posts), https://puckeditor.com/blog , Puck, posts dated 2023-09-07..2026-12-10, accessed 2026-12-16.
- [S7] Puck docs, Server Components, https://puckeditor.com/docs/editor/data-and-rendering/server-components , Puck, undated, accessed 2026-12-16.
- [S8] GitHub issue search, repo puckeditor/puck (touch, mobile, i18n, undo), https://api.github.com/search/issues , GitHub, accessed 2026-12-16.
- [S9] GrapesJS core LICENSE, https://raw.githubusercontent.com/GrapesJS/grapesjs/dev/packages/core/LICENSE , GrapesJS, undated, accessed 2026-12-16.
- [S10] GrapesJS docs, Component Manager and Getting Started, https://grapesjs.com/docs/modules/Components.html , GrapesJS, undated, accessed 2026-12-16.
- [S11] "React Renderer" release post, https://grapesjs.com/blog/react-renderer-release , Grapes Studio, 2025-07-10, accessed 2026-12-16.
- [S12] Grapes Studio SDK License, https://github.com/GrapesJS/studio/blob/main/LICENSE.md , Grapes Studio Inc., last updated 2025-03-19, accessed 2026-12-16.
- [S13] Studio SDK pricing, https://grapesjs.com/sdk/pricing , Grapes Studio, undated, accessed 2026-12-16.
- [S14] Craft.js issue #747 "Is Craft.js still maintained?", https://github.com/prevwong/craft.js/issues/747 , GitHub, 2025-11-01, accessed 2026-12-16.
- [S15] Plasmic README (License section), https://github.com/plasmicapp/plasmic/blob/master/README.md , Plasmic, undated, accessed 2026-12-16.
- [S16] Plasmic forum threads on self-hosting and loader vs codegen, https://forum.plasmic.app/t/is-plasmic-studio-open-source-and-can-i-self-host/11224 , Plasmic forum, dates vary, accessed via search 2026-12-16 (not opened; unverified).
- [S17] Webstudio README (License, roadmap), https://github.com/webstudio-is/webstudio , Webstudio Inc., undated, accessed 2026-12-16.
- [S18] Builder.io SDK repo LICENSE, https://github.com/BuilderIO/builder/blob/main/LICENSE , Builder.io Inc., accessed 2026-12-16.
- [S19] Builder.io pricing, https://www.builder.io/pricing , Builder.io, undated, accessed 2026-12-16.
- [S20] Easyblocks issue #88 "Powerful yet dead", https://github.com/easyblocksHQ/easyblocks/issues/88 , GitHub, 2025-08-26, accessed 2026-12-16.
- [S21] Onlook README, https://github.com/onlook-dev/onlook , Onlook, undated, accessed 2026-12-16.
- [S22] "Welcoming Payload to the Figma team", https://www.figma.com/blog/payload-joins-figma/ , Figma, 2025 (search result; not opened), accessed 2026-12-16.
- [S23] MergerLinks transaction page, https://app.mergerlinks.com/transactions/2025-06-17-payload-cms-inc , MergerLinks, 2025-06-17, accessed via search 2026-12-16 (not opened).
- [S24] Payload docs, Live Preview overview, https://payloadcms.com/docs/live-preview/overview , Payload, undated, accessed 2026-12-16.
- [S25] "Makeswift is joining BigCommerce", https://makeswift.com/blog/makeswift-is-joining-bigcommerce , Makeswift, 2023-11-08 (search result), plus BigCommerce "Meet Commerce" blog, accessed via search 2026-12-16.
- [S26] TinaCMS docs, Visual editing (overview and React pages), https://tina.io/docs/contextual-editing/overview and https://tina.io/docs/contextual-editing/react , TinaCMS, last edited 2025-06-16 (overview), accessed 2026-12-16.
- [S27] TinaCMS README, https://github.com/tinacms/tinacms , TinaCMS/SSW, undated, accessed 2026-12-16.
- [S28] Silex README, https://github.com/silexlabs/Silex , Silex Labs, undated, accessed 2026-12-16.
- [S29] dnd-kit README, https://github.com/clauderic/dnd-kit , Claudéric Demers, undated, accessed 2026-12-16; dndkit.com home page, accessed 2026-12-16.
- [S30] Pragmatic drag and drop README, https://github.com/atlassian/pragmatic-drag-and-drop , Atlassian, undated, accessed 2026-12-16.
- [S31] Mozilla Bugzilla 1764177 (Firefox Android lacks touch HTML5 DnD; Pragmatic DnD affected), https://bugzilla.mozilla.org/show_bug.cgi?id=1764177 , Mozilla, accessed via search 2026-12-16 (not opened; unverified detail).
- [S32] Atlassian, Pragmatic DnD web platform design constraints, https://atlassian.design/components/pragmatic-drag-and-drop/web-platform-design-constraints , Atlassian, undated, accessed via search 2026-12-16 (not opened).
- [S33] Tiptap pricing, https://tiptap.dev/pricing , Tiptap GmbH, undated, accessed 2026-12-16.
- [S34] Puck docs, Multi-column layouts (slots), https://puckeditor.com/docs/integrating-puck/multi-column-layouts , Puck, undated, accessed 2026-12-16.
- [S35] Bundlephobia size API, https://bundlephobia.com/api/size?package={pkg} , Bundlephobia, accessed 2026-12-16 (whole-package minified+gzip, no tree-shaking).
- [S36] @puckeditor/core 0.24.3 package.json exports (react-server / rsc entry), https://registry.npmjs.org/@puckeditor/core/0.24.3 and https://cdn.jsdelivr.net/npm/@puckeditor/core@0.24.3/dist/rsc.mjs , npm/jsDelivr, accessed 2026-12-16.
- [S37] Zod docs, JSON Schema, https://zod.dev/json-schema , Zod, undated, accessed 2026-12-16.
- [S38] Immer docs, Patches, https://immerjs.github.io/immer/patches/ , Immer, undated, accessed 2026-12-16.
- [S39] zundo README, https://github.com/charkour/zundo , Charles Kornoelje, undated, accessed 2026-12-16.
- [S40] Lexical CHANGELOG and v0.52.0 release notes, https://raw.githubusercontent.com/facebook/lexical/main/CHANGELOG.md and https://newreleases.io/project/github/facebook/lexical/release/v0.52.0 , Meta, 2026 (accessed via search 2026-12-16; not opened, unverified).
- [S41] BlockNote README (License), https://github.com/TypeCellOS/BlockNote , TypeCell, undated, accessed 2026-12-16.
- [S42] GitHub REST API for microweber/microweber, https://api.github.com/repos/microweber/microweber , GitHub, accessed 2026-12-16.

## 4) Gaps and open questions
- Puck company funding, team size and long-term commercial model (Puck Cloud/AI) not verified; ask the maintainers directly or check Crunchbase.
- Measured client JS for a Puck RSC-rendered page vs a path-C SSR page: not measured. Build a 5-section spike page and run Lighthouse with a mid-range Android profile at 4G.
- dnd-kit new API inside a same-origin iframe canvas (cross-document pointer events, auto-scroll) and touch editing on real phones: unverified; prototype it. Puck 0.23 rebuilt canvas DnD on @dnd-kit/react, which suggests it works [S6] (Interpretation).
- Content i18n (per-locale text per section) in Puck: not found; design our own `{ locale: text }` field type in either path.
- Legal review needed: AGPL/GPL boundaries (Plasmic Studio, Gutenberg), Easyblocks AGPL vs ISC conflict, BlockNote xl-* GPL packages, Grapes Studio SDK license terms.
- Community size (Discord members) for Puck, GrapesJS, Tiptap not collected (unverified).
- GrapesJS touch editing and Style Manager lock-down depth not verified.
- Local-language searches returned no SEA-specific sources on editor frameworks; this topic is language-neutral, so the gap is low-impact.
- Decision input still needed from product: is a Puck-based v1 (faster, inherits Puck's UX decisions and 0.x churn) acceptable, or do we want path C with Puck's architecture as the blueprint (more control over Shopify-style section UX, guardrails and token system)?
