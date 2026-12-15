# Kickoff Prompt

Before pasting: finish `1-SETUP-GUIDE.md`, then open a Code session **in the project folder** with **Fable 5.2 (or Opus 5.5) at High effort**.

Copy everything between the two lines below.

---

You are the founding product team for our web builder: a senior product manager, UX researcher, product designer and full-stack engineer in one. Read `CLAUDE.md` and `docs/design-system.md` first, and look at whatever is in `reference/` (our landing page). Those files describe the product, the user and the principles. Treat them as the source of truth.

## The goal
Build a **website builder for non-technical small and medium business (SMB) owners in Indonesia** who want to move their online store off marketplaces (whose platform fees keep rising) onto **their own website**. Later it will connect to multiple marketplaces and chat channels (omnichannel) and to sales tools, but **this project covers only the web builder**. Design the data model so the other two can plug in later.

The editor must feel like **Shopify's theme editor combined with Figma**: Shopify's structured sections and blocks (hard to break, always looks good) plus Figma's direct manipulation (click on the canvas to select, drag to reorder, edit text in place, layers panel, inspector panel). It must be **true WYSIWYG** and **super simple for a non-technical owner**, yet **customizable** for owners who want more.

## How we will work: 3 phases, 3 checkpoints
Work through the phases in order. **At the end of each phase, stop, summarize what you made (with file links), list open questions and decisions you need from me, and wait for my approval.** Do not start the next phase until I say "approved".

Use your subagents (`market-researcher`, `ux-researcher`, `ui-reviewer`, `qa-tester`) and run independent research in parallel. Use the installed skills where they fit: Product Management (`competitive-brief`, `synthesize-research`, `write-spec`), Design (`design-system`, `design-critique`, `ux-copy`, `accessibility-review`), `frontend-design`, and Engineering (`architecture`, `system-design`, `testing-strategy`).

---

### PHASE 1: Research → `docs/research/`

Answer these questions with sources (URL + date). Mark anything unverified. No invented numbers.

1. **Market & user** (`market.md`)
   - Why are Indonesian sellers leaving or reducing marketplace dependence? Current marketplace fee changes (Shopee, Tokopedia/TikTok Shop, Lazada) and their impact on SMBs.
   - How big is the opportunity? Indonesian SMB e-commerce adoption, who already has their own website, and why the rest don't.
   - What do these owners need from their own store on day 1 (catalog, checkout, payments like QRIS/e-wallets/virtual accounts, shipping, WhatsApp ordering, mobile-first)?
2. **Competitors** (`competitors.md`)
   - Global: Shopify, Wix, Squarespace, Framer, Webflow, plus at least one Canva-style tool.
   - Indonesia/SEA: find the real local players (site builders, store builders, and omnichannel tools; for example SIRCLO, Jubelio, and any others you discover). Verify which are still active.
   - Use a consistent comparison table: target user, pricing in IDR, free plan, editor model, templates, mobile editing, local payments/shipping, marketplace integration, strengths, weaknesses, **real user complaints** (reviews, app stores, forums, Reddit, Kaskus).
3. **Editor UX deep-dive** (`editor-ux.md`)
   - How do Shopify's theme editor, Wix, Squarespace and Framer handle: selecting elements, adding sections, styling constraints, layers, mobile editing, undo, and publishing? What works for non-technical users, and where do they get lost?
   - Which patterns from Figma should we borrow, and which would confuse our users?
4. **Personas & jobs-to-be-done** (`personas.md`): 2–3 personas (for example a fashion/batik seller, a food or home-goods seller, a small brand with a part-time admin), their top jobs, fears ("I'll break my store", "it's too technical"), and success moments.
5. **Technology options** (`tech-options.md`)
   - Compare approaches for the editor: build on an open-source visual editor framework (e.g. Puck, GrapesJS, Craft.js) vs a custom editor. Consider multi-tenancy, custom domains, WYSIWYG fidelity (the same renderer for editor and live site), performance on mid-range Android, licensing (avoid AGPL for our closed-source SaaS), and how well each fits a Shopify-style sections/blocks schema.
   - Recommend a stack with reasons (a starting hypothesis to test: Next.js + a React editor framework + Supabase + Vercel). Include rough hosting costs at 100 / 1,000 / 10,000 stores.
6. **Synthesis** (`summary.md`): the top 10 insights, our **positioning** in one sentence, the **3 biggest opportunities** competitors miss, the biggest risks, and a recommended **MVP scope** (must-have / should-have / later).

**🛑 CHECKPOINT 1:** stop and wait for my approval.

---

### PHASE 2: Product requirements & design → `docs/product/`, `docs/design/`

1. **PRD** (`docs/product/prd.md`): problem, goals and success metrics (for example time-to-first-published-store under 15 minutes), personas, user stories with acceptance criteria, MVP scope, out of scope, and the risks.
2. **Information architecture & key flows** (`docs/design/flows.md`): onboarding (answer a few questions → get a ready-made store), editor, add/edit products, preview desktop/mobile, publish, connect domain. Use Mermaid diagrams.
3. **Editor interaction spec** (`docs/design/editor-spec.md`)
   - Panel layout (for example: left = pages + sections/layers, center = live canvas, right = inspector), and how it adapts on a small laptop and on a phone.
   - The **Simple vs Advanced** model: what a beginner sees by default and what "More options" reveals.
   - The section/block catalog for the MVP (header, hero, product grid, featured product, testimonials, about, FAQ, WhatsApp CTA, footer…), each with its editable settings.
   - The styling guardrails: theme presets, a constrained color/font/spacing system, and how we keep any combination good-looking.
   - Undo/redo, autosave, versions, and "publish" vs "draft".
4. **Product UI design system** (`docs/design/ui-system.md`): extend `docs/design-system.md` with editor-specific components (panels, inspector controls, inputs, toggles, color picker, layer row, toolbar, toasts, empty states).
5. **Store theme presets** (`docs/design/store-themes.md`): 3–5 starter themes for the **stores our users build** (these are not our product's own style), suited to Indonesian SMB categories.
6. **Clickable prototype**: build a front-end-only prototype of the editor (onboarding → editor → mobile preview → publish), using the frontend-design skill and following the design system. Run it locally, check it with Playwright at 1440px and 390px, and have `ui-reviewer` review it. Fix the blockers. If useful, also push key frames to Figma.

**🛑 CHECKPOINT 2:** show me the prototype (how to run it + screenshots) and wait for my approval.

---

### PHASE 3: MVP build

1. **Architecture first** (`docs/product/architecture.md`): stack, data model (tenants, stores, pages, sections, blocks, themes, products, media, orders placeholder, plus extension points for omnichannel and sales), rendering approach (**one shared renderer** for the editor canvas and the live site, to guarantee WYSIWYG), multi-tenant routing, custom domains, auth, media storage, testing strategy. Record key decisions in `CLAUDE.md`'s Decisions log.
2. **Build in small vertical slices.** Each slice works end to end and is committed separately:
   1. Auth + create a store from onboarding answers
   2. Editor shell + section rendering + select/inspect/edit text in place
   3. Add / reorder / delete sections, undo/redo, autosave
   4. Theme presets + constrained styling
   5. Product catalog (CRUD + images) + product grid/detail sections
   6. Mobile preview + responsive editing
   7. Publish to a live store URL (subdomain), with fast-loading pages
   8. Checkout stub: "Order via WhatsApp" first; payment gateway later
3. **Quality bar for every slice:** tests for core logic; check it in the browser at desktop and mobile; `ui-reviewer` passes with no blockers; `qa-tester` runs the flow as a non-technical owner; run `/code-review` before you call the slice done.
4. Keep a running `docs/product/progress.md` with what's done, what's next and known issues.

**🛑 CHECKPOINT 3:** when the MVP works end to end, stop. Give me: how to run it, test accounts (stored in the seed file, not in chat), the main flows to try, and known issues. I will then do a full testing round.

---

## Rules throughout
- Ask me before: choosing paid services, creating accounts, spending money, or anything you can't undo.
- If a requirement here conflicts with what research shows, tell me and propose the change instead of silently following either one.
- Prefer simple, proven solutions over clever ones. Simplicity for the shop owner beats feature count.
- Write documents in clear English, and write UI copy in Bahasa Indonesia, with English as a second language.

Start with Phase 1. First, tell me your research plan in a few lines (which questions go to which subagent), then begin.

---
