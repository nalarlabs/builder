# Technology options: build vs open source, and the stack

**Status:** Proposed (research for Phase 1; the decision is made at the Phase 1 checkpoint)
**Date:** 2026-12-16
**Deciders:** the founders
**Inputs:** two research notes, [92] open-source visual editors and building blocks, and [93] stack, multi-tenancy and hosting. Checked against the product principles in `CLAUDE.md` [94], the template pipeline in `reference/styles/README.md` [91] and `docs/design-system.md` [95].

**How to read this document**
- Numbers in [brackets] point to section 11. Sources [1]–[42] are note [92]'s sources S1–S42. Sources [43]–[90] are note [93]'s sources S1–S48 (add 42). Sources [91]–[96] are files in this repo.
- **Fact** means a source says it. **Interpretation** means it is our reading of the evidence. **Estimate** means our own arithmetic on stated assumptions.
- **Unverified** means we only saw a search snippet, could not open the page, or did not measure it.
- Nothing here is legal advice. Nobody built a prototype yet: speed and touch-drag claims are untested until the spike in section 10.
- All GitHub and npm data was collected on 2026-12-16. "6-month activity" means commits on the default branch since 2026-06-16 [1].

---

## 1. Bottom line

1. **Recommended: path C (hybrid).** We own the section/block schema, the theme tokens and one shared renderer. The editor is assembled from proven MIT/Apache parts: dnd-kit, Tiptap 3, Zustand, Immer patches and Zod 4 [29][33][37][38]. Puck is the blueprint and the fallback (Interpretation).
2. **Why not just Puck (path A)?** It is the only strong framework: MIT, 243 commits in 6 months, and it renders our own React components [1][5]. But it is pre-1.0 with breaking changes each minor, has no content i18n, and is itself built from the same parts we would use [2][6]. Our scoring: C 89, Puck 81, fully custom 77, GrapesJS 61 (section 4, Interpretation).
3. **Stack:** Next.js for the editor and dashboard on Vercel. A lean storefront renderer that can also run on Cloudflare Workers. Supabase Postgres in Singapore. Better Auth with WhatsApp OTP first, SMS fallback. Images resized once at upload into Cloudflare R2. next-intl in the editor, Paraglide in the storefront.
4. **Hosting cost (Estimate):** Vercel + Supabase is $111–129/month at 100 stores and $8,116–9,001 at 10,000. Cloudflare Workers + Supabase + R2 is $42–60 and $779–1,664 [93]. Build portable now; move the storefront when traffic warrants.
5. **Confidence:** high on rejecting AGPL, dormant and hosted editors, on pre-generated images, and on Singapore hosting. **Medium** on C vs Puck: the gap depends on how we weight time to MVP.
6. **Spike: yes.** Run a 3-day spike in Phase 2 that builds the same 5 sections in path C and in Puck, then measures storefront JavaScript and touch drag on a real mid-range Android phone (section 10).

---

## 2. The three paths

| | Path A: adopt an open-source editor framework | Path B: fully custom | Path C: hybrid (recommended) |
|---|---|---|---|
| **What we take** | The whole editor: canvas, drag and drop, inline text, fields panel, outline, undo. Best candidate: **Puck** (MIT) [5]. Runner-up: GrapesJS core (BSD-3) [9]. | Nothing beyond React and generic utilities. | Libraries only: dnd-kit (drag and drop), Tiptap 3 (inline rich text), Zustand (state), Immer patches (undo/redo, change log), Zod 4 (schemas). Yjs later for collaboration [29][33][37][38]. |
| **What we build** | Our section components, theme tokens, content i18n field, guardrails on top of Puck's config. Publishing, data model, hosting. | Everything in C, plus our own drag and drop with touch, keyboard and screen-reader support, our own rich-text editor, our own history system. | Section/block schema, theme token schema, shared renderer, iframe canvas and selection overlay, inspector forms generated from the schema, editor shell (layers panel, inspector), publishing, data model, hosting. |
| **Who owns the editor UX** | Puck's choices, customised where its APIs allow (customisation depth not measured, unverified). | Us, completely. | Us, completely. |
| **Shared renderer** | Yes: the same component `render` functions run in the editor iframe and on the live site via `<Render>` or the React Server Components entry [7][36]. | Yes, if we design it so. | Yes: one set of section components renders in a same-origin iframe canvas and on the server-rendered live site. |
| **Main risk** | 0.x churn, unverified funding, our UX bent to fit theirs [6]. | Years of work on solved problems (touch drag, accessibility, rich text). | More build work than A; some parts are pre-1.0 (dnd-kit's new API) [2]. |

**Key fact:** Puck 0.24.3 depends on @dnd-kit/react (pinned 0.4.0), Tiptap 3 and Zustand 5 [2]. So A vs C is really "adopt Puck's assembly of these parts" vs "assemble the same parts around our own schema" (Interpretation).

---

## 3. Framework survey

### 3.1 Visual editor frameworks (path A candidates)

| Name | License | Stars | Last release | 6-month activity (commits) | Backing | Fit for sections/blocks | Renders our components? | Runtime on the published site? | Risks |
|---|---|---|---|---|---|---|---|---|---|
| **Puck** | MIT [5] | 13,866 [1] | @puckeditor/core 0.24.3, 2026-12-14 [2] | 243 [1] | Puck team (GitHub org moved from measuredco); sells Puck AI and Puck Cloud; funding not found (unverified) [6] | High: `fields` per component, nesting via `slot` fields with `allow`/`disallow` [34] | Yes, in a same-origin iframe canvas [5] | No editor code: `<Render>` or `@puckeditor/core/rsc` server entry [7][36]. Real client JS not measured (unverified) | Pre-1.0, an upgrade guide per minor [6]; stored XSS in rich-text field fixed in 0.24.3 [6]; no content i18n found (unverified) [6] |
| **GrapesJS core** | BSD-3-Clause [9] | 26,525 [1] | 0.23.9, 2026-11-03 [2] | 60 [1] | Mostly one author: 5,483 lifetime contributions vs 70 for the next person [1] | Medium-low: HTML-first component types [10] | No; outputs HTML/CSS [10] | Exported HTML/CSS, no editor JS [10] | Bus factor; CSS-level freedom fights "hard to break"; React needs the paid SDK [11][12] |
| Grapes Studio SDK | Proprietary, license key, revocable [12] | n/a | 1.3.0, 2026-11-25 [2] | n/a | Grapes Studio Inc. [12] | Medium | Yes, via paid React Renderer plugin [11] | React renderer with SSR [11] | Lock-in; Startup plan $200/month for 20,000 editor sessions [13] |
| Craft.js | MIT | 8,768 [1] | 0.2.12, 2025-02-14 [2] | 0 [1] | Single author, moved on [14] | Medium | Yes | Our own | Dormant [14] |
| Plasmic | SDKs MIT, Studio AGPL [15] | 7,202 [1] | loader-nextjs 2.0.37, 2026-12-14 [2] | 794 [1] | Plasmic Inc. | Medium | Yes (code components) | Loader, about 28.6 kB gzip upper bound [35] | Hosted Studio dependency; AGPL if self-hosted |
| Webstudio | AGPL-3.0 [17] | 9,241 [1] | sdk 0.316.0, 2026-12-07 [2] | 372 [1] | Webstudio Inc. [17] | Low: Webflow-style CSS control | Its own primitives | Generated app | AGPL; too much freedom |
| Builder.io | SDKs MIT, editor hosted and proprietary [18][19] | 8,897 [1] | @builder.io/react 9.4.17, 2026-12-09 [2] | 165 [1] | Builder.io Inc. | Medium | Yes (registered components) | SDK about 33 kB gzip upper bound [35] | Priced per seat, $24–40/user/month [19]; not multi-tenant |
| Easyblocks | AGPL on GitHub vs ISC on npm [1][2] | 584 [1] | 1.0.10, 2024-07-24 [2] | 0 [1] | None active [20] | High in concept (token-first) | Yes | Our own | Dead project; license conflict. Borrow its token ideas |
| Onlook | Apache-2.0 [1] | 28,340 [1] | App, not a library | 198 [1] | YC-backed [21] | Low: a developer tool | Edits a code repo | n/a | Not embeddable |
| Payload (live preview) | MIT [1] | 46,284 [1] | payload 3.96.0, 2026-12-10 [2] | 1,075 [1] | Payload team joined Figma in 2025 [22][23] | Low: form-based editing [24] | Our front end in an iframe via `postMessage` [24] | No | Not an editor; possible backend; its iframe pattern is reusable |
| TinaCMS | Apache-2.0 [1] | 13,905 [1] | 3.15.2, 2026-11-09 [2] | 380 [1] | SSW (Australian consultancy) [27] | Low: content stored in Git [27] | Via `useTina` hook [26] | Passes data through [26] | Wrong storage model for thousands of stores |
| Silex | AGPL-3.0 [28] | 3,061 [1] | App | 156 [1] | Silex Labs, non-profit [28] | Low | No (GrapesJS) | Static HTML | AGPL |
| Makeswift | Runtime MIT, editor hosted [1] | 249 [1] | runtime 0.29.3, 2026-11-10 [2] | 158 [1] | BigCommerce (acquired 2023) [25] | Medium | Yes | Runtime | Owned by an e-commerce competitor |
| Gutenberg | GPL-2.0-or-later [2] | 11,805 [1] | block-editor 20.3.0, 2026-12-16 [2] | Not counted | WordPress | Medium (block.json, InnerBlocks) | React blocks | Its own saved markup | GPL in a browser bundle is distribution (needs legal review) |
| Reka.js | MIT | 807 [1] | 0.1.31, 2025-01-16 [2] | 0 [1] | Single author | n/a | n/a | n/a | Dormant |

**Verdict (Interpretation):** Puck is the only path-A candidate worth scoring in full. GrapesJS core is scored as the second candidate because it is permissive and mature, but it does not render our React components. Everything else fails on license (AGPL/GPL), activity (dormant), or model (hosted, per-seat, Git-stored, or a developer tool).

### 3.2 Building blocks for path C

Sizes are whole-package minified + gzip from Bundlephobia, no tree-shaking, so they are upper bounds [35]. All of these are **editor-only**: none ships to shoppers.

| Need | Library | License | Stars | Last release | 6-month activity | Size (gzip, upper bound) | Notes |
|---|---|---|---|---|---|---|---|
| Drag and drop | **dnd-kit** (new @dnd-kit/react) | MIT | 17,942 [1] | @dnd-kit/react 0.5.4, 2026-12-12 (pre-1.0); classic @dnd-kit/core 6.3.1, 2024-12-05 [2] | 119 (whole monorepo) [1] | 33.5 kB (react) vs 14.2 kB (classic core) [35] | Pointer, touch and keyboard sensors; ARIA and live regions built in [29]. Puck uses it [2]. Inside an iframe: unverified |
| Drag and drop (alt) | Pragmatic drag and drop | Apache-2.0 | 12,809 [1] | 4.0.1, 2026-12-11 [2] | 108 [1] | About 4.7 kB core (README claim) [30] | Uses native HTML5 drag: long-press on Chrome Android; Firefox Android unsupported (unverified) [31][32]. No outside PRs [30] |
| Inline rich text | **Tiptap 3** | MIT core; paid cloud features $49–999/month annual [33] | 39,311 [1] | 3.35.2, 2026-12-07 [2] | about 1,360 (corrected; see fact-check log) [1] | 37 kB core + 9 kB react, plus prosemirror-view 56.6 kB [35] | JSON/HTML output is easy to render on the server. Puck uses it [2] |
| Inline rich text (alt) | Lexical | MIT | 24,099 [1] | 0.54.0, 2026-12-02 (pre-1.0) [2] | 751 [1] | 72 kB [35] | Meta-backed; breaking changes labeled per release (unverified) [40] |
| Editor state | **Zustand 5** | MIT | 59,127 [1] | 5.1.0, 2026-11-06 [2] | 27 [1] | 0.5 kB [35] | Mature; Puck uses it [2] |
| Undo/redo, change log | **Immer patches** | MIT | 28,997 [1] | 11.2.14, 2026-11-29 [2] | 134 [1] | 7.2 kB [35] | Docs name undo/redo and sending incremental updates to a server as use cases [38] |
| Undo/redo (alt) | zundo | MIT | 903 [1] | 2.3.0, 2024-11-17 [2] | 0 [1] | 0.6 kB [35] | Quiet, single maintainer [39]; easy to vendor |
| Schemas | **Zod 4** | MIT | 44,568 [1] | 4.6.7, 2026-10-12 [2] | 379 [1] | 89 kB whole package (tree-shakes smaller, unverified) [35] | `z.toJSONSchema()` is stable; `.meta()` passes through to JSON Schema [37] |
| Schemas (alt) | Valibot | MIT | Not fetched | 1.6.0, 2026-12-04 [2] | Not fetched | 14.9 kB [35] | Smaller if schemas must ship to the client |
| Collaboration (later) | Yjs | MIT | 23,190 [1] | 13.6.33, 2026-09-23 [2] | 92 [1] | 28 kB [35] | Not needed for single-owner stores in v1; keep the document JSON-serializable |

Rejected as building blocks: react-dnd (no release since 2022-04-19), @hello-pangea/dnd (lists only, last release 2025-02-09) [2]; BlockNote (some packages GPL-3.0 or commercial) [41].

---

## 4. Scoring matrix

### 4.1 Weights

| Criterion | Weight | Why this weight |
|---|---|---|
| WYSIWYG fidelity (one shared renderer) | 15 | Principle 2 is non-negotiable [94]. But A, B and C all can achieve it, so it separates less than it seems. |
| Control over UX simplicity | 15 | Principles 1, 3 and 4 (progressive disclosure, guardrails, Shopify structure with Figma feel) [94] need us to own the editor's behavior. |
| Time to MVP with a small team | 20 | The highest weight: we must ship a working editor before we can learn anything from merchants. |
| Long-term maintenance and lock-in | 10 | The editor is our core product for years, and products 2 and 3 plug into it [94]. |
| License (avoid AGPL for closed SaaS) | 5 | Mostly a gate: every AGPL/GPL option was already removed in section 3. All scored options pass. |
| Multi-tenancy and custom domains | 5 | Decided by the hosting layer (section 5), not the editor choice, so it barely separates options. |
| Performance on mid-range Android over 4G | 15 | Principle 6 [94]; budget is 75 KiB of JavaScript for a 3-second first load on a P75 device and network [80]. |
| Localization | 10 | Principle 5 [94]: per-locale section content is needed from day 1. |
| Ease of templates from style files | 5 | Important, but the token pipeline is ours in every path, so it separates little [91][92]. |
| **Total** | **100** | |

### 4.2 Scores (1 = poor, 5 = excellent; all scores are Interpretation)

| Criterion (weight) | A1: Puck | A2: GrapesJS core | B: fully custom | C: hybrid |
|---|---|---|---|---|
| WYSIWYG (15) | **5**: same React components in iframe canvas and live site [5][7] | **3**: same HTML/CSS, but not our React components [10] | **5**: we design one renderer | **5**: one set of section components in canvas and live site |
| UX control (15) | **3**: we inherit Puck's editor shell and its 0.x decisions | **2**: CSS-level freedom must be locked down; depth of lock-down unverified [92] | **5**: all ours | **5**: all ours; Puck's architecture as a reference |
| Time to MVP (20) | **5**: drag and drop, outline, inline text, fields and undo exist today [5][6] | **3**: mature editor, but we must build a section model and React rendering ourselves [10][11] | **1**: we rebuild touch, keyboard and ARIA drag, rich text and history | **3**: parts are proven, assembly is ours; Puck shows the assembly works [2] |
| Maintenance and lock-in (10) | **3**: MIT so forkable, but breaking changes each minor and unverified funding [6] | **2**: one main author [1] | **2**: no lock-in, but we maintain everything | **4**: we own the core; each part is MIT/Apache and swappable; some pre-1.0 [2] |
| License (5) | **5**: MIT | **5**: BSD-3 (core only) | **5** | **5**: MIT/Apache-2.0 |
| Multi-tenancy, domains (5) | **4**: hosting decides; editor stores JSON we own | **4** | **4** | **4** |
| Android 4G performance (15) | **4**: server render path with no editor code [7]; real page JS not measured | **5**: exported HTML/CSS, no runtime [10] | **5**: only our renderer ships | **5**: only our renderer ships |
| Localization (10) | **3**: editor UI translatable (0.23) [6]; content i18n missing, we add a field type | **2**: via plugins (unverified) | **5**: designed into our schema | **5**: per-locale text designed into our schema |
| Templates from style files (5) | **4**: no theme model; we add token JSON as CSS variables (0.22 theming helps) [6] | **2**: Style Manager and raw CSS work against guardrails [92] | **5** | **5**: tokens are first-class and schema-validated |

### 4.3 Weighted totals

Weighted total = sum of (score × weight) ÷ 5, so the maximum is 100.

| Option | Sum of score × weight | Weighted total (of 100) |
|---|---|---|
| **C: hybrid** | 75 + 75 + 60 + 40 + 25 + 20 + 75 + 50 + 25 = 445 | **89** |
| A1: Puck | 75 + 45 + 100 + 30 + 25 + 20 + 60 + 30 + 20 = 405 | **81** |
| B: fully custom | 75 + 75 + 20 + 20 + 25 + 20 + 75 + 50 + 25 = 385 | **77** |
| A2: GrapesJS core | 45 + 30 + 60 + 20 + 25 + 20 + 75 + 20 + 10 = 305 | **61** |

**Sensitivity (Estimate):** C leads Puck by 40 raw points. Puck wins only if we move about 10 points of weight from UX control to time to MVP (UX control 5, time to MVP 30). That is a real business choice, which is why the spike in section 10 measures time-to-build directly.

**Interpretation:** the scores for C and Puck share most of their inputs, because Puck is built from the same parts. The real question is whether owning the editor shell is worth the extra weeks. We think it is, because "simple by default" and guardrails live in the shell. If the spike shows path C is much slower to build, adopt Puck on top of the same schema, tokens and renderer, so little work is lost.

---

## 5. Recommended stack

| Layer | Recommendation | Reason | Source |
|---|---|---|---|
| Editor and dashboard | **Next.js (App Router), React**, path C editor libraries | Largest ecosystem: next has 144,040 stars and 393,442,388 npm downloads in a month. Our editor parts are React. | [56] |
| Storefront renderer | **Shared React section components, rendered to HTML on publish (static or ISR, revalidated by tag), cached at the edge.** Interactive islands only for cart, variant picker and gallery. Must stay **Workers-compatible** (no Vercel-only APIs). | Next.js still ships the React runtime and router on every page, which makes the 75 KiB budget hard. Measure Next.js against an Astro islands build in the spike before deciding (Interpretation). | [80][93] |
| Hosting | **Editor on Vercel Pro (sin1). Storefront starts on Vercel, built portable; move it to Cloudflare Workers (OpenNext) before Vercel's top Flat Rate tier is exceeded.** | Vercel is fastest to start and has no per-domain fee [43][47]. Cloudflare runs in 20+ SEA cities [53] and has no egress fees [58][59]. The OpenNext adapter is active: v1.21.0 on 2026-12-11, 10,946,437 npm downloads in a month [56]. | [43][47][53][56][58][59] |
| Custom domains | Vercel domains API first (soft limit 100,000 per project, automatic TLS). On Cloudflare: Cloudflare for SaaS, 100 hostnames included, then $0.10/hostname/month. Hostname to store_id lookup in an edge key-value store. | Both are managed TLS; self-hosted Caddy is free but adds operations work. | [46][47][57][78][89] |
| Database | **Supabase Postgres, Singapore (ap-southeast-1)**, used as plain Postgres. Per-store `data_region` field from day 1. Neon is the drop-in alternative. | Supabase and Neon offer only Singapore in SEA [50][52]. Plain Postgres keeps a later move to AWS Jakarta, Malaysia, Thailand or the Hanoi Local Zone possible [54][55]. | [50][52][54][55] |
| Auth | **Better Auth** (MIT) with the phone-number plugin. **WhatsApp Cloud API OTP as the default**, SMS through a local aggregator as fallback. Long sessions; passkeys or email magic links to cut OTP volume. Users live in our own Postgres. | Supabase Auth sends WhatsApp OTP only through Twilio [62]. Twilio SMS costs $0.4414 per message in Indonesia [67]; WhatsApp authentication costs $0.025 in Indonesia and $0.0113 in the rest of Asia Pacific [69]. Better Auth lets us plug in any sender [64]. Clerk's $0.02 per user above 50k is the least predictable [63]. | [62][63][64][67][69] |
| Media | **Cloudflare R2.** Generate AVIF + WebP variants at fixed widths once at upload; serve with `srcset`. On-the-fly resizing only in the editor preview. | R2 costs $0.0185/GB-month with free egress [59]. On-the-fly resizing is the biggest cost trap at 10,000 stores (section 7). | [59][93] |
| Fonts | Self-hosted WOFF2 unicode-range subsets; at most 2 families × 2 weights per theme. | Thai subset of Noto Sans Thai is 9,088 bytes and Vietnamese subset of Be Vietnam Pro is 4,720 bytes per weight (measured) [81]. | [81] |
| i18n | **next-intl** for the editor; **Paraglide** (compiled, tree-shaken) for the storefront. Section content as a `{locale: text}` map; catalog translations in a table keyed by resource, field and locale. Money as integer minor units plus currency code; force 0 decimals for IDR. | `Intl` formats IDR as "Rp1.234.567,50" by default (tested) [90]. next-intl has 43,111,571 and Paraglide 5,954,306 npm downloads in a month [56]. | [56][90] |
| Transactional email | Amazon SES for bulk; Resend acceptable early. | SES is $0.10 per 1,000 emails [85]; Resend Pro is $20 for 50k [84]. | [84][85] |
| Payment integration points | A `PaymentProvider` adapter per gateway (create payment, handle webhook, refund), chosen by store country. Checkout is a dynamic route, never cached. Prefer gateway-hosted or tokenized payment fields so we never touch card data. | If we process payments ourselves, Indonesia's financial-sector rules (BI/OJK) may change data obligations [70]. Gateway choice belongs to the payments research (notes in `docs/research/notes/payments-*.md`). | [70] |

### 5.1 How the hypothesis (Next.js + Supabase + Vercel) fared

| Part | Verdict | Evidence |
|---|---|---|
| Next.js | **Kept** for the editor and dashboard. For the storefront: kept for now, but the JavaScript size must be measured against Astro. | [56][80][93] |
| Supabase | **Kept** for Postgres in Singapore. **Avoid** its image transformations ($5 per 1,000 origin images) [51]. **Replace** Supabase Auth with Better Auth if WhatsApp OTP without Twilio matters, which it does in Indonesia [62][67]. | [51][62][67] |
| Vercel | **Kept** for the editor and an early storefront. Under 1,000 stores the whole stack costs under $1,000/month (Estimate) [93]. The storefront passes the top Flat Rate tier (150M requests) from about 2,000 stores at our traffic assumption; at 10,000 stores bandwidth and requests then cost about $5,950/month (Estimate) [44][45][93]. Move the storefront before then. | [44][45][93] |

---

## 6. Architecture sketch (path C)

Phase 3 writes the full architecture. This is the shape only.

```
 reference/styles/*.md                          our product UI uses docs/design-system.md;
        |  offline script / LLM step            store themes use their own token schema
        v
 Theme preset JSON  --validated by-->  ThemeSchema (Zod): palette roles, font pair from an
        |                              allowlist of open fonts, type scale, spacing, radius,
        |                              per-section variant defaults, contrast check
        v
 Store document (Postgres JSONB, one per page, versioned)
   page -> sections[] -> blocks[]       each type has a Zod SectionSchema;
   text fields are {locale: text}       products, orders, customers live in shared tables
        |                               (for omnichannel and sales later), referenced by id
        v
 Shared renderer: packages/sections   (React server components; read only CSS variables
        |                              from the theme; no editor imports)
   +----+---------------------------------------+
   |                                            |
   v                                            v
 EDITOR (Next.js, Vercel)                      PUBLISH PIPELINE
 - same-origin iframe canvas at 390 / 1440 px  1. validate document + theme with Zod
 - overlay: select, hover, drag handles        2. snapshot an immutable version
   (dnd-kit), inline text (Tiptap)             3. render HTML (static / ISR), cache tag = store_id
 - inspector forms generated from Zod .meta()  4. purge only that store's cache tag
 - state: Zustand; history: Immer patches      5. serve at edge: hostname -> store_id lookup
   (undo/redo + autosave as a change log)      6. islands only: cart, variant picker, gallery
```

**How theme tokens from style files plug in.** A style file is turned into a theme preset JSON by an offline step that follows the pipeline in [91]: map to tokens, resolve contradictions, remove the brand, check on real store content at 390 px, check contrast. The preset must pass ThemeSchema, which only allows safe values. It is applied as CSS custom properties on `:root`, in both the canvas iframe and the live site, so the editor and the store cannot differ. Section variants appear as picture choices (select fields) rather than CSS controls. Every preset must use a font that covers Vietnamese and Thai (Interpretation, from [81]).

**Facts behind the sketch:** Puck uses the same-origin iframe canvas pattern [5]; Payload uses an iframe updated by `postMessage` [24]; Zod 4 exports JSON Schema natively [37]; Immer patches support undo/redo and server sync [38]; Vercel's multi-tenant template resolves the store from the hostname in Next.js 16's `proxy.ts` [89].

---

## 7. Hosting costs at 100 / 1,000 / 10,000 stores

All figures are **Estimates**: USD per month, ex-tax, list prices accessed 2026-12-16 [93]. The traffic assumptions are guesses and are the weakest input. Naming: **H1** is the hypothesis (Vercel + Supabase), **H2** is the alternative (Cloudflare Workers + Supabase + R2). Note [93] calls them Option A and Option B.

### 7.1 Assumptions

| Driver | Per store per month | Reasoning |
|---|---|---|
| Storefront page views | 5,000 (mean; new stores are probably much lower) | Traffic from Instagram, TikTok and WhatsApp |
| Bytes per page view | 0.5 MB average | First load at or below 1 MB; repeat views cached |
| CDN requests per page view | 15 | 1 HTML, about 8 images, partly cached CSS/JS/fonts |
| HTML edge-cache hit ratio | 95% | 5% of views trigger a server render |
| Editor/dashboard API calls | 4,000 | 20 sessions × 200 calls |
| Products / images | 50 products, 200 images, 400 KB originals, 20% new each month | |
| Image transformations (on-the-fly, H1) | 1,000 | 200 images × 5 widths, about monthly |
| Pre-generated variants (H2) | 10 per image, 40 KB average | 5 widths × AVIF + WebP |
| Database | 20 MB | |
| Auth users | 1.5 per store; shoppers check out as guests | |
| Transactional email | 200 | Orders, shipping, alerts, login |
| Custom domains | 30% of stores | The rest use a subdomain |
| Team | 2 Vercel Pro seats | |

Totals: 0.5M / 5M / 50M page views; 250 GB / 2.5 TB / 25 TB transfer; 7.5M / 75M / 750M CDN requests; 30 / 300 / 3,000 custom domains; 20k / 200k / 2M emails [93].

### 7.2 H1 (recommended start): Next.js on Vercel Pro + Supabase Pro + Resend

Prices: Vercel [43][44][45][49], Supabase [51], Resend [84], SES [85].

| Line item | 100 | 1,000 | 10,000 | Note |
|---|---|---|---|---|
| Vercel seats (2 × $20) | $40 | $40 | $40 | |
| CDN requests + transfer | $20 | $300 | $5,950 | Flat Rate tiers $20 (10M) and $300 (150M); 750M is above the top tier, so on-demand at $2.60/1M requests and $0.16/GB in sin1 |
| Functions + ISR | $2 | $20 | $205 | Invocations, CPU, memory, ISR reads/writes, origin transfer |
| Image Optimization (on-the-fly) | $12 | $119 | $1,187 | $0.0605 per 1K transformations + cache writes and reads |
| Custom domains + TLS | $0 | $0 | $0 | No per-domain fee [43][47] |
| Supabase Pro base | $25 | $25 | $25 | Includes $10 compute credit |
| Supabase compute | $0 | $50 | $100 | Micro / Medium / Large; may need larger (unverified) |
| Supabase disk | $0 | $1.5 | $24 | $0.125/GB above 8 GB |
| Supabase Storage | $0 | $0 | $15 | $0.0213/GB above 100 GB |
| Supabase egress (image origin) | $0 | $16 | $360 | $0.09/GB above 250 GB |
| Supabase custom domain add-on | $10 | $10 | $10 | |
| Supabase Auth MAU | $0 | $0 | $0 | Within 100k MAU |
| Email (Resend) | $20 | $125 | $1,085 | |
| **Total H1** | **$129** | **$706** | **$9,001** | |
| Total H1 with SES instead of Resend | $111 | $601 | $8,116 | |

### 7.3 H2 (alternative): Next.js on Cloudflare Workers (OpenNext) + Supabase (DB only) + R2 with pre-generated variants + Cloudflare for SaaS + Resend

Prices: Workers [58], R2 [59], Cloudflare for SaaS [57], Supabase [51], Resend [84], SES [85].

| Line item | 100 | 1,000 | 10,000 | Note |
|---|---|---|---|---|
| Workers Paid base | $5 | $5 | $5 | Includes 10M requests + 30M CPU-ms |
| Worker requests | $0 | $0 | $24 | $0.30/1M above 10M; static assets free |
| Worker CPU | $0 | $0.9 | $14.6 | $0.02/1M CPU-ms above 30M |
| Bandwidth / egress | $0 | $0 | $0 | No egress fees |
| R2 storage (160 MB per store) | $0.1 | $2.8 | $29.4 | $0.0185/GB-month above 10 GB |
| R2 Class A writes | $0 | $0 | $26.6 | $4.50/1M |
| R2 Class B reads | $0 | $0 | $14.4 | $0.36/1M |
| Image resize CPU at upload | $0 | $1.6 | $16 | Estimate: 200 ms per variant |
| Cloudflare for SaaS | $0 | $20 | $290 | $0.10/hostname above 100 |
| Supabase (base, compute, disk, custom domain) | $35 | $86.5 | $159 | Egress within 250 GB |
| Email (Resend) | $20 | $125 | $1,085 | |
| **Total H2** | **$60** | **$242** | **$1,664** | |
| Total H2 with SES | $42 | $137 | $779 | |

### 7.4 What the numbers say

- **Facts behind the gap:** Vercel's top Flat Rate tier is 150M requests [44]; on-the-fly image services charge per transformation: Vercel $0.0605/1K in sin1 [45], Cloudflare Images $0.50/1K [60], Supabase $5 per 1,000 origin images [51]. Cloudflare charges no egress on Workers and R2 [58][59].
- **Image approaches at 10,000 stores (Estimate):** Supabase transforms about $10,000; Cloudflare Images about $5,000; Vercel about $1,200; pre-generated into R2 under $100 [93].
- **Sensitivity (Estimate):** at 1,000 page views per store instead of 5,000, 10,000 stores cost about $3,300 on H1 and about $1,620 on H2 [93].
- **Interpretation:** under 1,000 stores, both cost under $1,000/month, so developer speed matters more. Two choices are cheap now and expensive later: pre-generate images at upload, and keep the storefront portable. At the assumed 5,000 page views per store, the 150M-request top tier is reached at about 2,000 stores (150M ÷ 75,000 requests per store); the trigger is monthly CDN requests, not store count, so with 1,000 views per store it is about 10,000 stores. Move the storefront to Cloudflare or negotiate Vercel Enterprise (price not public) before that point [44][93]. (Corrected in the fact-check: this said 3,000–5,000 stores, which is later than the cliff under our own assumptions.)
- **Not included:** OTP messages, payment fees, Supabase PITR ($100/month per 7 days) [51], monitoring, 12-month log retention for Vietnam [88], support tools, taxes. The AWS self-hosted option was not priced (AWS pages not fetched) [93].

### 7.5 Phone login cost (separate from hosting)

| Channel | Indonesia | Malaysia | Vietnam | Philippines | Thailand | Source |
|---|---|---|---|---|---|---|
| Twilio SMS per message | $0.4414 | $0.3389 | $0.2852 | $0.241 | $0.0305 | [67] |
| WhatsApp authentication per message (rate card from 2026-10-01) | $0.025 | $0.014 | $0.0113 (rest of APAC) | $0.0113 (rest of APAC) | $0.0113 (rest of APAC) | [69] |

Twilio Verify adds $0.05 per successful verification [68]. Local senders: Semaphore (Philippines) PHP 0.56 per text [82]; VerifyNow (Indonesia) from Rp 690 per OTP (unverified) [83]. **Estimate:** 60,000 OTP logins a month in Indonesia cost about $29,500 by Twilio Verify over SMS ($0.4414 + $0.05 each; SMS alone is about $26,500) vs about $1,500 by WhatsApp [93]. Meta's rate card from 2027-01-01 was not read in [93]; Meta's pricing page (updated 2026-12-15) says the USD rate card from that date lowers rates for Indonesia, but the figures are in a spreadsheet we did not open [69].

---

## 8. Data residency by country

Not legal advice. Summary: **Singapore hosting is workable for all five markets researched**, with transfer safeguards. Vietnam is the only market with a live trigger for local hosting.

| Country | Main rules | Cross-border transfers | Forces in-country hosting? | What we do | Source |
|---|---|---|---|---|---|
| Indonesia | PP 71/2019; PDP Law 27/2022; GR 33/2026 issued 2026-07-16, applies from 2027-01-16 | Tiered test: adequacy (country list not issued yet), then safeguards (SCCs/BCRs), then consent only for narrow cases | **No**, for a private, non-financial platform. Payment processing could bring BI/OJK rules | DPAs with merchants; SCC-style clauses with sub-processors; regulator access; watch for the SCC templates | [70][71][87] |
| Vietnam | PDP Law 91/2025 (from 2026-01-01) + Decree 356/2025; Cybersecurity Law 116/2025 (from 2026-07-01) + Decree 333/2026 (from 2026-08-19) | Transfer impact assessment filed with the Ministry of Public Security within 60 days; fines up to 5% of prior-year revenue (both unverified against the primary text) | **Conditional.** Offshore firms: only after a violation, three unanswered MPS requests within 6 months and a Ministerial Decision; then 12 months to comply. An onshore Vietnamese entity may be bound directly (unclear) | Keep system logs 12 months; answer MPS requests within 24 hours; per-store region field; plain Postgres so a Hanoi deployment is possible; local lawyer before incorporating in Vietnam | [72][73][74][88] |
| Malaysia | PDPA 2010 amended 2024; Cross-Border Transfer Guidelines 2025-04-29 | Whitelist removed; allowed with similar law, adequate protection, consent, contract necessity, or documented due diligence (TIA valid up to 3 years) | **No** | TIA; DPO and breach notification (from June 2025) | [75] |
| Thailand | PDPA B.E. 2562; PDPC notifications in force 2024-03-24 | Adequacy or safeguards (SCCs need no approval but must follow the prescribed clauses; BCRs need PDPC approval) | **No** rule found | Use the prescribed SCCs | [76] |
| Philippines | Data Privacy Act 2012; NPC Advisory 2024-01 model clauses | Controller stays accountable; model clauses voluntary; no general prior approval | **No** for the private sector (rules found apply to government data) | Use the NPC model clauses | [77] |
| Singapore | Not researched in [93] (gap) | n/a | Our data sits here | Review PDPA Singapore obligations in Phase 3 | — |

Regions available if we must move: AWS Jakarta, Malaysia and Thailand regions and a Hanoi Local Zone (generally available 2026-06-19) [54][55]. Supabase and Neon offer only Singapore in SEA [50][52].

---

## 9. Risks and mitigations

| Risk | Likelihood / impact (Interpretation) | Mitigation |
|---|---|---|
| Path C takes longer to build than planned | Medium / high | Timebox the spike. Build schema, tokens and renderer first; they work under Puck too, so falling back to Puck loses little. |
| dnd-kit's new API is pre-1.0 (0.5.4) and changes [2] | Medium / medium | Wrap drag and drop behind our own small interface; the classic @dnd-kit/core is a fallback [2]. |
| Drag inside an iframe canvas and touch drag on phones fail | Medium / high | Unverified today [92]. Test on a real mid-range Android phone in the spike. Puck 0.23 rebuilt canvas drag on @dnd-kit/react, which suggests it works [6]. |
| Next.js storefront exceeds the JavaScript budget | Medium / high | Measure in the spike; fall back to Astro islands or a minimal renderer for the storefront. Enforce the budget in CI with Lighthouse mobile throttling [93]. |
| OpenNext on Workers lags Next.js features | Medium / medium | Keep the storefront free of Vercel-only APIs; test tag revalidation on Workers in the spike [93]. |
| Vercel bandwidth cliff above 150M requests [44] | High at scale / medium | Monitor monthly requests; move the storefront to Cloudflare before monthly CDN requests reach 150M, about 2,000 stores at the assumed traffic (Estimate) [93]. |
| On-the-fly image costs | High / high | Pre-generate variants at upload into R2 from day 1 [93]. |
| SMS pumping and OTP cost | Medium / high | WhatsApp first; CAPTCHA, per-number and per-IP limits, country allow-list; long sessions [93]. |
| Vietnam local-hosting trigger | Low for offshore, unclear onshore / high | Per-store region field; portable Postgres + S3-compatible storage; 12-month logs; local lawyer [72][88]. |
| Indonesia GR 33/2026 applies from 2027-01-16 | Certain / medium | DPAs, SCC-style clauses, documented transfer assessment before launch [71]. |
| Stored XSS in rich text (Puck had one [6]) | Medium / high | Restrict marks to a small allowlist; sanitize rich text on the server at save and at render. |
| License drift in dependencies (e.g., BlockNote's GPL packages [41]) | Low / high | License check in CI; allowlist MIT, Apache-2.0, BSD, ISC. |
| Traffic assumptions are wrong | High / medium | Validate with 10–20 pilot merchants before committing to a host [93]. |
| A theme preset lacks Thai or Vietnamese glyphs | Medium / medium | ThemeSchema allows only fonts with full coverage [81]. |

---

## 10. Technical spike plan (Phase 2, 3 days)

**Goal:** decide between path C and Puck with evidence, and check that the storefront meets the mobile budget. The decision is close (89 vs 81, and it flips if time to MVP is weighted about 30), so the spike is worth running.

**Setup (shared by both arms):** one Zod ThemeSchema and one preset made from a style file; 5 sections (header, hero, product grid, image with text, footer), each with a Zod schema and per-locale text (English + one SEA language).

| Day | Tasks |
|---|---|
| **Day 1: shared core** | Write the 5 section components and the theme tokens as CSS variables. Render them server-side in Next.js App Router, and the same components in an Astro page. Deploy the Next.js storefront to Vercel and to Cloudflare Workers via OpenNext. Measure client JavaScript and run Lighthouse with mobile throttling (Chrome approximates a mid-range Android phone with a 4x CPU slowdown [86]). |
| **Day 2: path C editor** | Same-origin iframe canvas at 390 and 1440 px. Click to select with an overlay; drag to reorder sections with dnd-kit (mouse, touch, keyboard); inline text with Tiptap; inspector form generated from Zod `.meta()`; undo/redo with Immer patches. Log hours spent. |
| **Day 3: Puck arm + test** | Put the same 5 components into Puck 0.24.x with slots and the theme tokens. Log hours. Test both editors on a real mid-range Android phone (touch drag, inline text) and on desktop. Compare: hours, lines of glue code, what we could not make simple. Write the result into the decisions log. |

**Pass/fail criteria**

| Check | Pass | Basis |
|---|---|---|
| Storefront JavaScript (product grid page) | At or below 100 KiB compressed; target 75 KiB | 75 KiB for a 3 s and 100 KiB for a 5 s first load on a P75 device [80] |
| Storefront total first load | At or below 1 MB; LCP image at or below 150 KB | Budget set in [93] |
| Same output in canvas and live site | Screenshots at 390 and 1440 px match | Principle 2 [94] |
| Touch drag on Android Chrome | Reorder works without long-press tricks | Principle 6 [94]; Pragmatic DnD needs long-press [31] |
| OpenNext on Workers | Tag revalidation purges only one store's pages | Gap in [93] |
| Path C build speed | Day 2 delivers select, drag, inline text, inspector and undo. If it does not, and Puck does on Day 3, **choose Puck** on top of our schema, tokens and renderer | Our threshold |
| Next.js vs Astro | If Next.js misses the 100 KiB budget and Astro passes, use Astro (or a minimal renderer) for the storefront | Our threshold |

---

## 11. Sources

**From note [92] (open-source editors), S1–S42 → [1]–[42]**
- [1] GitHub REST API, repos and commits endpoints, https://api.github.com/repos/{owner}/{repo} , GitHub, accessed 2026-12-16.
- [2] npm registry, https://registry.npmjs.org/{package} , npm Inc., accessed 2026-12-16.
- [3] npm downloads API, https://api.npmjs.org/downloads/point/last-month/{package} , npm Inc., accessed 2026-12-16 (window 2026-11-15..2026-12-14).
- [4] prosemirror-view README (repo moved to code.haverbeke.berlin), https://raw.githubusercontent.com/ProseMirror/prosemirror-view/master/README.md , Marijn Haverbeke, undated, accessed 2026-12-16.
- [5] Puck docs overview, https://puckeditor.com/docs , Puck, undated, accessed 2026-12-16.
- [6] Puck blog index (release and product posts), https://puckeditor.com/blog , Puck, posts dated 2023-09-07..2026-12-10, accessed 2026-12-16.
- [7] Puck docs, Server Components, https://puckeditor.com/docs/editor/data-and-rendering/server-components , Puck, undated, accessed 2026-12-16.
- [8] GitHub issue search, puckeditor/puck (touch, mobile, i18n, undo), https://api.github.com/search/issues , GitHub, accessed 2026-12-16.
- [9] GrapesJS core LICENSE, https://raw.githubusercontent.com/GrapesJS/grapesjs/dev/packages/core/LICENSE , GrapesJS, undated, accessed 2026-12-16.
- [10] GrapesJS docs, Component Manager and Getting Started, https://grapesjs.com/docs/modules/Components.html , GrapesJS, undated, accessed 2026-12-16.
- [11] "React Renderer" release post, https://grapesjs.com/blog/react-renderer-release , Grapes Studio, 2025-07-10, accessed 2026-12-16.
- [12] Grapes Studio SDK License, https://github.com/GrapesJS/studio/blob/main/LICENSE.md , Grapes Studio Inc., last updated 2025-03-19, accessed 2026-12-16.
- [13] Studio SDK pricing, https://grapesjs.com/sdk/pricing , Grapes Studio, undated, accessed 2026-12-16.
- [14] Craft.js issue #747 "Is Craft.js still maintained?", https://github.com/prevwong/craft.js/issues/747 , GitHub, 2025-11-01, accessed 2026-12-16.
- [15] Plasmic README (License section), https://github.com/plasmicapp/plasmic/blob/master/README.md , Plasmic, undated, accessed 2026-12-16.
- [16] Plasmic forum, self-hosting and loader vs codegen, https://forum.plasmic.app/t/is-plasmic-studio-open-source-and-can-i-self-host/11224 , Plasmic forum, dates vary, accessed via search 2026-12-16 (not opened; unverified).
- [17] Webstudio README (License, roadmap), https://github.com/webstudio-is/webstudio , Webstudio Inc., undated, accessed 2026-12-16.
- [18] Builder.io SDK repo LICENSE, https://github.com/BuilderIO/builder/blob/main/LICENSE , Builder.io Inc., accessed 2026-12-16.
- [19] Builder.io pricing, https://www.builder.io/pricing , Builder.io, undated, accessed 2026-12-16.
- [20] Easyblocks issue #88 "Powerful yet dead", https://github.com/easyblocksHQ/easyblocks/issues/88 , GitHub, 2025-08-26, accessed 2026-12-16.
- [21] Onlook README, https://github.com/onlook-dev/onlook , Onlook, undated, accessed 2026-12-16.
- [22] "Welcoming Payload to the Figma team", https://www.figma.com/blog/payload-joins-figma/ , Figma, 2025 (search result; not opened), accessed 2026-12-16.
- [23] MergerLinks transaction page, https://app.mergerlinks.com/transactions/2025-06-17-payload-cms-inc , MergerLinks, 2025-06-17, accessed via search 2026-12-16 (not opened).
- [24] Payload docs, Live Preview overview, https://payloadcms.com/docs/live-preview/overview , Payload, undated, accessed 2026-12-16.
- [25] "Makeswift is joining BigCommerce", https://makeswift.com/blog/makeswift-is-joining-bigcommerce , Makeswift, 2023-11-08 (search result), plus BigCommerce "Meet Commerce" blog, accessed via search 2026-12-16.
- [26] TinaCMS docs, Visual editing, https://tina.io/docs/contextual-editing/overview and https://tina.io/docs/contextual-editing/react , TinaCMS, last edited 2025-06-16, accessed 2026-12-16.
- [27] TinaCMS README, https://github.com/tinacms/tinacms , TinaCMS/SSW, undated, accessed 2026-12-16.
- [28] Silex README, https://github.com/silexlabs/Silex , Silex Labs, undated, accessed 2026-12-16.
- [29] dnd-kit README and dndkit.com home page, https://github.com/clauderic/dnd-kit , Claudéric Demers, undated, accessed 2026-12-16.
- [30] Pragmatic drag and drop README, https://github.com/atlassian/pragmatic-drag-and-drop , Atlassian, undated, accessed 2026-12-16.
- [31] Mozilla Bugzilla 1764177 (Firefox Android lacks touch HTML5 drag and drop), https://bugzilla.mozilla.org/show_bug.cgi?id=1764177 , Mozilla, accessed via search 2026-12-16 (not opened; unverified).
- [32] Atlassian, Pragmatic DnD web platform design constraints, https://atlassian.design/components/pragmatic-drag-and-drop/web-platform-design-constraints , Atlassian, undated, accessed via search 2026-12-16 (not opened).
- [33] Tiptap pricing, https://tiptap.dev/pricing , Tiptap GmbH, undated, accessed 2026-12-16.
- [34] Puck docs, Multi-column layouts (slots), https://puckeditor.com/docs/integrating-puck/multi-column-layouts , Puck, undated, accessed 2026-12-16.
- [35] Bundlephobia size API, https://bundlephobia.com/api/size?package={pkg} , Bundlephobia, accessed 2026-12-16 (whole-package minified + gzip, no tree-shaking).
- [36] @puckeditor/core 0.24.3 package exports (react-server / rsc entry), https://registry.npmjs.org/@puckeditor/core/0.24.3 and https://cdn.jsdelivr.net/npm/@puckeditor/core@0.24.3/dist/rsc.mjs , npm/jsDelivr, accessed 2026-12-16.
- [37] Zod docs, JSON Schema, https://zod.dev/json-schema , Zod, undated, accessed 2026-12-16.
- [38] Immer docs, Patches, https://immerjs.github.io/immer/patches/ , Immer, undated, accessed 2026-12-16.
- [39] zundo README, https://github.com/charkour/zundo , Charles Kornoelje, undated, accessed 2026-12-16.
- [40] Lexical CHANGELOG and v0.52.0 release notes, https://raw.githubusercontent.com/facebook/lexical/main/CHANGELOG.md and https://newreleases.io/project/github/facebook/lexical/release/v0.52.0 , Meta, 2026 (accessed via search 2026-12-16; not opened, unverified).
- [41] BlockNote README (License), https://github.com/TypeCellOS/BlockNote , TypeCell, undated, accessed 2026-12-16.
- [42] GitHub REST API for microweber/microweber, https://api.github.com/repos/microweber/microweber , GitHub, accessed 2026-12-16.

**From note [93] (stack and hosting), S1–S48 → [43]–[90]**
- [43] Vercel, Pricing, https://vercel.com/pricing , undated, accessed 2026-12-16.
- [44] Vercel, Flat Rate CDN, https://vercel.com/docs/pricing/flat-rate-cdn , last updated 2026-09-14.
- [45] Vercel, Singapore (sin1) pricing, https://vercel.com/docs/pricing/regional-pricing/sin1 , last updated 2026-09-14.
- [46] Vercel, Limits, https://vercel.com/docs/limits , last updated 2026-09-16.
- [47] Vercel, Multi-tenant Limits, https://vercel.com/docs/platforms/multi-tenant-platforms/limits , last updated 2026-09-08.
- [48] Vercel, Global network and regions, https://vercel.com/docs/regions , last updated 2026-08-11.
- [49] Vercel, Image Optimization limits and pricing, https://vercel.com/docs/image-optimization/limits-and-pricing , last updated 2026-11-12.
- [50] Supabase, Regions, https://supabase.com/docs/guides/platform/regions , undated, accessed 2026-12-16.
- [51] Supabase, Pricing, https://supabase.com/pricing , undated, accessed 2026-12-16.
- [52] Neon, Regions, https://neon.com/docs/introduction/regions , last updated 2026-11-21.
- [53] Cloudflare, Global Network, https://www.cloudflare.com/network/ , undated, accessed 2026-12-16.
- [54] AWS, AWS Regions, https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html , undated, accessed 2026-12-16.
- [55] AWS, Local Zone Hanoi GA, https://aws.amazon.com/about-aws/whats-new/2026/06/aws-local-zones-hanoi-vietnam/ , 2026-06-19.
- [56] GitHub REST API and npm downloads API (next, astro, @opennextjs/cloudflare, supabase-js, better-auth, next-auth, caddy, i18n libraries), accessed 2026-12-16.
- [57] Cloudflare, Cloudflare for SaaS plans, https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/plans/ , modified 2026-08-14.
- [58] Cloudflare, Workers pricing, https://developers.cloudflare.com/workers/platform/pricing/ , last updated 2026-12-08.
- [59] Cloudflare, R2 pricing, https://developers.cloudflare.com/r2/pricing/ , last updated 2026-12-15.
- [60] Cloudflare, Images pricing, https://developers.cloudflare.com/images/pricing/ , modified 2026-12-08.
- [61] Neon, Pricing, https://neon.com/pricing , undated, accessed 2026-12-16.
- [62] Supabase, Phone Login, https://supabase.com/docs/guides/auth/phone-login , undated, accessed 2026-12-16.
- [63] Clerk, Pricing, https://clerk.com/pricing , undated, accessed 2026-12-16.
- [64] Better Auth, Phone Number plugin, https://better-auth.com/docs/plugins/phone-number , undated, accessed 2026-12-16.
- [65] Better Auth, "Better Auth joins Vercel", https://better-auth.com/blog/better-auth-joins-vercel , 2026-07-07.
- [66] Better Auth, "Auth.js is now part of Better Auth", https://better-auth.com/blog/authjs-joins-better-auth , 2025-09 per secondary sources (page not opened).
- [67] Twilio, SMS pricing pages for ID/MY/VN/PH/SG/TH, https://www.twilio.com/en-us/sms/pricing/id (and /my, /vn, /ph, /sg, /th), "current as of November 2026".
- [68] Twilio, Verify pricing, https://www.twilio.com/en-us/verify/pricing , undated, accessed 2026-12-16.
- [69] Meta, WhatsApp Business Platform pricing and USD rate card, https://developers.facebook.com/docs/whatsapp/pricing , rate card effective 2026-10-01.
- [70] Hukumonline, "Mengenal Pokok-pokok Aturan Baru PP PSTE", https://www.hukumonline.com/berita/a/mengenal-pokok-pokok-aturan-baru-pp-pste-lt5de653d86d627/ , 2019-12-03 (data from 2019; rule still cited as in force by 2026 law-firm guides).
- [71] Rödl & Partner, "Indonesia enacts implementing regulation for the PDP Law (GR 33/2026)", https://www.roedl.com/en/insights/major-data-privacy-development-indonesia-enacts-implementing-regulation-for-the-pdp-law-gr33-2026/ , 2026-11-03.
- [72] EY Vietnam, "Legal Alert: Decree No. 333/2026/ND-CP guiding the Law on Cybersecurity", https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-decree-no-333-2026-nd-cp-providing-detailed-guidance-on-a-number-of-articles-of-the-law-on-cybersecurity , 2026-09-18.
- [73] Allen & Gledhill, "Vietnam's new Cybersecurity Law to come into effect 1 July 2026", https://www.allenandgledhill.com/perspectives/articles/32082/vnkh-vietnam-s-new-cybersecurity-law-to-come-into-effect-1-july-2026 , 2026-01-22.
- [74] EY Vietnam, "Legal Alert July 2025: Personal Data Protection Law", https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-july-2025-personal-data-protection-law , 2025-07 (search summary, not opened), plus search summaries of PwC Vietnam (2025-08-11) and Tilleke & Gibbins on Decree 356/2025. 60-day filing and 5% fine unverified against the primary text.
- [75] Mayer Brown, "Key amendments to Malaysia's PDPA and the launch of cross-border transfer guidelines", https://www.mayerbrown.com/en/insights/publications/2025/07/from-legislative-reform-to-practical-guidance-key-amendments-to-malaysias-pdpa-and-the-launch-of-cross-border-transfer-guidelines , 2025-07-25.
- [76] Herbert Smith Freehills Kramer, "Thailand's new legislation on cross-border transfer of personal data", https://www.hsfkramer.com/notes/data/2024-01/thailands-new-legislation-on-cross-border-transfer-of-personal-data , 2024-01.
- [77] National Privacy Commission (Philippines), NPC Advisory No. 2024-01, https://privacy.gov.ph/wp-content/uploads/2024/06/Published-NPC-Advisory-No.-2024-01-Contractual-Clauses-for-Cross-Border-Transfers_30May24.pdf , 2024-05-30; NDV Law, https://ndvlaw.com/how-do-philippine-companies-comply-with-cross-border-data-transfers/ , undated, via search summary.
- [78] Caddy, Automatic HTTPS: On-Demand TLS, https://caddyserver.com/docs/automatic-https#on-demand-tls , undated, accessed 2026-12-16.
- [79] Approximated, Pricing, https://approximated.app/pricing , reviewed 2026-08-05, accessed 2026-12-16.
- [80] Alex Russell (Infrequently Noted), "The Performance Inequality Gap, 2024", https://infrequently.org/2024/01/performance-inequality-gap-2024/ , 2024-01-31 (data from 2024).
- [81] Google Fonts CSS2 API and fonts.gstatic.com WOFF2 Content-Length via HEAD requests, own measurement 2026-12-16.
- [82] Semaphore (Sombra, Inc.), SMS Gateway Philippines, https://www.semaphore.co , undated, accessed 2026-12-16; API docs https://api.semaphore.co/docs (OTP credit detail via search summary, not opened).
- [83] Message Central, VerifyNow pricing Indonesia, https://www.messagecentral.com/id/product/verify-now/pricing/pricing-indonesia , undated, via search summary, not opened (unverified).
- [84] Resend, Pricing, https://resend.com/pricing.md , undated, accessed 2026-12-16.
- [85] AWS, Amazon SES pricing, https://aws.amazon.com/ses/pricing/ , undated, accessed 2026-12-16.
- [86] Shopify, "Improve mobile page load speed", https://shopify.dev/docs/storefronts/themes/best-practices/performance/improve-mobile-page-load-speed , undated, via search summary, not opened.
- [87] Hukumonline, "Perdagangan Digital dan Pengaturan Aliran Data Lintas Batas", https://www.hukumonline.com/berita/a/perdagangan-digital-dan-pengaturan-aliran-data-lintas-batas-lt6ac74dbe8a3c3/ , 2026; RSM Indonesia Client Alert PP 33/2026, https://www.rsm.global/indonesia/en/node/439 , 2026-09-18; The Jakarta Post, https://thejakartapost.com/business/2026/09/06/new-data-rules-could-unlock-cross-border-data-flows , 2026-09-06 (all via search summaries).
- [88] LuatVietnam, "Vietnam issues new cybersecurity rules for domestic, foreign businesses", https://luatvietnam.vn/legal-updates/vietnam-issues-new-cybersecurity-rules-for-domestic-foreign-businesses-892-111845-article.html , 2026-08-25.
- [89] Vercel, Multi-tenant template / Platforms docs, https://vercel.com/docs/platforms/examples/multi-tenant-template , mid-2026, via search summary.
- [90] macOS JavaScriptCore `Intl.NumberFormat` test, own test 2026-12-16 (output may differ by engine and ICU version).

**Repo files**
- [91] `reference/styles/README.md`: how a style file becomes a store template.
- [92] `docs/research/notes/tech-oss-editors.md`: research note on open-source editors and building blocks, 2026-12-16.
- [93] `docs/research/notes/tech-stack-hosting.md`: research note on stack, multi-tenancy, hosting costs, residency and auth, 2026-12-16.
- [94] `CLAUDE.md`: product principles.
- [95] `docs/design-system.md`: design system for our product UI (not store themes).
- [96] `docs/research/editor-ux.md`: editor UX research, 2026-12-16.

**Gaps carried forward:** Puck funding; measured JS of a Puck page vs a path-C page vs Astro; dnd-kit inside an iframe and touch on real phones; AWS, Supabase XL and Cloudflare Hyperdrive prices; Vietnam onshore storage rule (needs a local lawyer); Meta's 2027-01-01 WhatsApp rate card; Singapore PDPA; real traffic per store [92][93].

---

## 12. Fact-check log

**Checked:** 2026-12-19, 40 claims (some rows group several related numbers). **Method:** each number was compared with the research notes [92][93] and, where the source is a public page or API, re-read live: the GitHub and npm APIs, the Vercel, Cloudflare, Supabase, Resend, AWS SES, Twilio and Grapes Studio pricing pages, and Meta's WhatsApp pricing page. GitHub commit counts were re-run with an end date of 2026-12-16 so they are comparable with the original collection date. Star counts and "latest" versions have drifted by a few units since 2026-12-16 (for example Puck 13,882 stars, Plasmic loader 2.0.39, Payload 3.97.0); that is time passing, not an error, and the document's "collected 2026-12-16" label stands.

**Result:** 34 OK (row 9 with a part we could not re-read), 3 corrected (rows 18, 38, 40), 3 unverifiable (rows 3, 19, 39). No score, ranking or recommendation changed; the row 40 correction moves the advice on when to leave Vercel earlier (see below).

### Framework facts

| # | Claim | Result |
|---|---|---|
| 1 | Puck: MIT, 13,866 stars, 243 commits since 2026-06-16, @puckeditor/core 0.24.3 on 2026-12-14 | OK (live: 243 commits to 12-16; MIT; 0.24.3 on 12-14) |
| 2 | Puck 0.24.3 depends on @dnd-kit/react pinned 0.4.0, Tiptap 3, Zustand 5 | OK (npm manifest: @dnd-kit/react 0.4.0, @tiptap/* ^3.30.4, zustand ^5.0.3) |
| 3 | Puck stored XSS in rich text fixed in 0.24.3 (GHSA-39mc-c4jc-8q4q) | Unverifiable (advisory not returned by the GitHub API; rests on the Puck blog [6]) |
| 4 | GrapesJS core: BSD-3, 26,525 stars, 60 commits, 0.23.9 on 2026-11-03; 5,483 contributions for the main author vs 70 for the next person | OK (npm BSD-3-Clause; commits 60; contributors artf 5,483 and xQwexx 70; a bot has 72, which the document correctly excludes) |
| 5 | Grapes Studio SDK 1.3.0 (2026-11-25), proprietary; Startup $200/month for 20,000 sessions | OK (npm "SEE LICENSE IN LICENSE.md"; pricing page: Startup $200, 20,000 sessions, $20 per extra 1,000) |
| 6 | Craft.js: MIT, 8,768 stars, 0.2.12 on 2025-02-14, 0 commits | OK |
| 7 | Plasmic: 7,202 stars, 794 commits, loader-nextjs 2.0.37 on 2026-12-14 | OK (2.0.37 published 2026-12-14; newer 2.0.39 exists from 12-19) |
| 8 | Webstudio: AGPL-3.0, 9,241 stars, 372 commits, sdk 0.316.0 on 2026-12-07 | OK (npm AGPL-3.0-or-later; 0.316.0 on 12-07) |
| 9 | Builder.io: SDKs MIT, @builder.io/react 9.4.17 on 2026-12-09, 8,897 stars, 165 commits; $24-40 per user per month | OK for versions and counts. Pricing unverifiable live (page is script-rendered); matches note [93]'s reading |
| 10 | Easyblocks: AGPL on GitHub vs ISC on npm, 1.0.10 on 2024-07-24, 0 commits | OK |
| 11 | Onlook: Apache-2.0, 28,340 stars, 198 commits | OK (198 to 12-15) |
| 12 | Payload: MIT, 46,284 stars, 1,075 commits, 3.96.0 on 2026-12-10 | OK |
| 13 | TinaCMS: Apache-2.0, 13,905 stars, 3.15.2 on 2026-11-09 | OK (commit count 380 is consistent with 389 live on 12-19) |
| 14 | Silex AGPL-3.0, 3,061 stars, 156 commits; Makeswift MIT runtime, 249 stars, 158 commits, 0.29.3 on 2026-11-10; Reka.js 807 stars, 0.1.31 on 2025-01-16 | OK |
| 15 | Gutenberg: GPL-2.0-or-later, 11,805 stars, block-editor 20.3.0 on 2026-12-16 | OK |
| 16 | dnd-kit: MIT, 17,942 stars, 119 commits, @dnd-kit/react 0.5.4 on 2026-12-12, core 6.3.1 on 2024-12-05 | OK |
| 17 | Pragmatic drag and drop: Apache-2.0, 12,809 stars, 108 commits, 4.0.1 on 2026-12-11 | OK |
| 18 | Tiptap: MIT core, 39,311 stars, 3.35.2 on 2026-12-07; **628 commits** | **Corrected:** 628 → about 1,360. The GitHub API returns 1,360 commits on main from 2026-06-16 to 2026-12-16 (1,338 to 12-15). Stars, version and date are OK. Still "very active"; no score changes |
| 19 | Tiptap paid features $49-999 per month | Unverifiable live (script-rendered pricing page); left as is, cited to [33] |
| 20 | Lexical: MIT, 24,099 stars, 751 commits, 0.54.0 on 2026-12-02 | OK (24,102 stars, 756 commits at 12-16 on meta/lexical) |
| 21 | Zustand 59,127 stars, 5.1.0 on 2026-11-06, 27 commits; zundo 903 stars, 2.3.0 on 2024-11-17, 0 commits | OK |
| 22 | Immer: 28,997 stars, 134 commits, 11.2.14 on 2026-11-29 | OK (11.2.15 was published 2026-12-16, after the table's snapshot) |
| 23 | Zod 4.6.7 on 2026-10-12, 379 commits; Valibot 1.6.0 on 2026-12-04; Yjs 13.6.33 on 2026-09-23, 92 commits | OK |
| 24 | react-dnd last release 2022-04-19; @hello-pangea/dnd 18.0.1 on 2025-02-09 | OK |
| 25 | Next.js 144,040 stars and 393,442,388 monthly downloads; next-intl 43,111,571; Paraglide 5,954,306 | OK (npm downloads for 2026-11-15..12-14 match exactly; Next.js stars now 144,066) |
| 26 | OpenNext adapter v1.21.0 on 2026-12-11, 10,946,437 monthly downloads | OK (1.21.0 on 12-11; downloads match; latest is now 1.21.2) |

### Hosting price inputs

| # | Claim | Result |
|---|---|---|
| 27 | Vercel Flat Rate tiers: $20 for 10M requests, $300 for 150M (also $100 for 50M); beyond the top tier all usage is on-demand | OK (Vercel docs, updated 2026-12-16: "transitions you to on-demand pricing for all usage", which is how the 10,000-store column is built) |
| 28 | Vercel sin1 on-demand: $2.60 per 1M requests, $0.16 per GB, image transformation $0.0605 per 1K, ISR writes $5.20 and reads $0.52 per 1M | OK (page last updated 2026-09-14). Not modelled: a separate "CDN Requests - Additional CPU Duration" line at $0.39 per hour; small, direction is upward |
| 29 | Vercel Pro seat $20; no per-domain fee; soft limit 100,000 domains per project | OK (limits page: soft limit 100,000 on Pro) |
| 30 | Cloudflare Workers Paid: $5 base, 10M requests and 30M CPU-ms included, then $0.30 per 1M requests and $0.02 per 1M CPU-ms | OK |
| 31 | R2: $0.0185 per GB-month, Class A $4.50 and Class B $0.36 per 1M, 10 GB / 1M / 10M free, no egress fee | OK (old $0.015 rate kept to 2027-03-15 for earlier subscribers, as in [93]) |
| 32 | Cloudflare for SaaS: 100 hostnames included, then $0.10 each | OK (same on Free, Pro and Business; max 50,000 hostnames, above our 3,000) |
| 33 | Supabase Pro: $25, $10 compute credit, 8 GB disk then $0.125/GB, 250 GB egress then $0.09/GB, 100 GB storage then $0.0213/GB, images $5 per 1,000 origin images, custom domain $10, PITR $100, Medium $60, Large $110 | OK |
| 34 | Resend: Pro $20 for 50k, Pro $35 for 100k + $0.90 per 1K, Scale $825 for 1.5M + $0.52 per 1K; SES $0.10 per 1,000 | OK (the $125 and $1,085 cells are the cheapest valid plan; SES also charges $0.12 per GB of attachments, not modelled) |
| 35 | Cloudflare Images $0.50 per 1,000 unique transformations, 5,000 free; image cost at 10,000 stores: Vercel about $1,200, Cloudflare about $5,000, Supabase about $10,000 | OK (10M x $0.0605/1K + $416 writes + about $166 reads = $1,187; 10M - 5K at $0.50/1K = $5,000; 2M origin images x $5/1K = $10,000) |
| 36 | H1 totals $129 / $706 / $9,001 and with SES $111 / $601 / $8,116 | OK (every line recomputed from the prices above; the 1,000-store total is $706.5) |
| 37 | H2 totals $60 / $242 / $1,664 and with SES $42 / $137 / $779; sensitivity at 1,000 views per store about $3,300 (H1) and $1,620 (H2) | OK (all lines recomputed; H2 sensitivity recomputes to about $1,630, within "about") |
| 38 | Twilio SMS per message: ID $0.4414, MY $0.3389, VN $0.2852, PH $0.241, TH $0.0305; Verify +$0.05; 60,000 OTPs cost about $29,500 vs $1,500 | OK for prices. **Corrected** wording: the $29,500 is Twilio Verify over SMS ($0.4914 each); SMS alone is about $26,500 |

### Other

| # | Claim | Result |
|---|---|---|
| 39 | WhatsApp authentication rates ($0.025 Indonesia, $0.014 Malaysia, $0.0113 rest of Asia Pacific, effective 2026-10-01) | Unverifiable this pass: Meta publishes the rate card as a spreadsheet, which we did not download. The page confirms the 2026-10-01 rate card, that Indonesia and Malaysia are named markets and that the other three countries sit in "Rest of Asia Pacific". New: the page (updated 2026-12-15) says the USD rate card from 2027-01-01 lowers Indonesia's rates |
| 40 | "Move the storefront before 3,000-5,000 stores" (section 7.4 and the risk table) | **Corrected:** 3,000-5,000 → about 2,000 stores at the assumed 5,000 views per store. 150M requests ÷ (5,000 views x 15 requests) = 2,000 stores. The trigger is monthly CDN requests, not store count. Section 5.1 reworded to match |

### Effect of the corrections

- **Scores and ranking:** unchanged. The Tiptap correction only makes an "active" library look more active.
- **Recommendation:** unchanged (path C; Vercel first, portable storefront, move to Cloudflare Workers). The timing advice is now earlier: at our own traffic assumption the Vercel cliff arrives at about 2,000 stores, not 3,000-5,000. At 1,000 stores the stack still costs about $706 per month, so the first 1,000 stores are unaffected. The traffic assumption remains the weakest input, so the pilot-merchant check in section 9 matters more.
- **Not checked (outside the decision inputs or not reachable):** Puck blog release history, the legal and data-residency rows (section 8), Cloudflare edge city counts, AWS region facts, and Bundlephobia sizes.
