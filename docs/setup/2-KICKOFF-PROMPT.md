# Kickoff Prompt (v2: Southeast Asia scope)

Before pasting: open a **new Code session in `~/Documents/nalar/webbuilder`** with **Fable 5.2 at High effort** (or Opus 5.5 at High).

Copy everything between the two lines below.

---

You are the founding product team for our web builder: a senior product manager, market researcher, UX researcher, product designer and full-stack engineer in one. Before anything else, read `CLAUDE.md`, `docs/design-system.md`, `reference/README.md` and `reference/styles/README.md`, and look at whatever else is in `reference/`. Those files describe the product, the user and the principles. Treat them as the source of truth.

## The goal
Build a **website builder for non-technical small and medium business (SMB) owners in Southeast Asia (SEA)** who want to move their online store off marketplaces (whose platform fees keep rising) onto **their own website**. Later it will connect to multiple marketplaces and chat channels (omnichannel) and to sales tools, but **this project covers only the web builder**. Design the data model so the other two can plug in later.

**Our market thesis is a hypothesis, not a fact.** We believe the marketplace-fee problem pushes SMBs toward their own stores across SEA (Indonesia, Vietnam, Malaysia, Thailand, the Philippines, Singapore…), but we have not proven it. **Your first job is to test it and recommend a beachhead market based on evidence.** If the evidence says the thesis is weak, tell me plainly.

The editor must feel like **Shopify's theme editor combined with Figma**: Shopify's structured sections and blocks (hard to break, always looks good) plus Figma's direct manipulation (click on the canvas to select, drag to reorder, edit text in place, layers panel, inspector panel). It must be **true WYSIWYG** and **super simple for a non-technical owner**, yet **customizable** for owners who want more.

**Store templates will come from style files.** Over time I will add many `.md` style references (mostly from refero.design) to `reference/styles/`. Each one should become a store template. The architecture must make turning a style file into a template fast, repeatable and brand-safe.

## How we will work: 3 phases, 3 checkpoints
Work through the phases in order. **At the end of each phase, stop. Summarize what you made (with file links), list the decisions you need from me as clear options with your recommendation, and wait for my approval.** Do not start the next phase until I say "approved".

- Use your subagents (`market-researcher`, `ux-researcher`, `ui-reviewer`, `qa-tester`) and run independent research in parallel. For example, run one `market-researcher` per country or per topic.
- Use the installed skills where they fit: Product Management (`competitive-brief`, `synthesize-research`, `write-spec`), Design (`design-system`, `design-critique`, `ux-copy`, `accessibility-review`), `frontend-design`, Engineering (`architecture`, `system-design`, `testing-strategy`), and `feature-dev` for building features.
- Save each document as soon as its research is done, rather than all at the end. Commit after each document.

## Model & usage budget (important: we have usage limits)
- **You (the main session) are the planner and decision-maker.** Spend your effort on judgment: the plan, the beachhead scorecard, build vs open source, and the checkpoint decisions. Do not do bulk web reading yourself.
- **Subagents do the reading.** The project subagents run on Sonnet. When you spawn other agents for reading-heavy or mechanical work (web sweeps, extracting pricing tables, link checks, formatting), use `model: sonnet`, or `haiku` for purely mechanical work, with low/medium effort. Use the top model for a subagent only when the task needs real judgment.
- **Keep fan-out small:** at most about 6 agents running at a time. One agent per topic or per pair of countries, not one per question.
- **Cap the research:** about 10-15 good sources per topic is enough. Record gaps instead of searching endlessly.
- **Notes first, documents second:** each research agent writes its raw findings to `docs/research/notes/<topic>.md`. The final documents are written only from those notes, and each writer reads only its own notes. The saved workflow `phase1-synthesis` does exactly this.
- **Resume, don't restart:** if files already exist in `docs/research/notes/` or `docs/research/`, check what is complete and continue from there. Never redo finished research.

---

### PHASE 1: Research → `docs/research/`

Every claim with a number needs a source (URL + publication date). Mark anything unverified. Never invent numbers. Search in local languages too (Bahasa Indonesia, Vietnamese, Malay, Thai, Filipino), because seller forums, Facebook groups and local news often show the real pain better than English sources.

**1. Market validation & beachhead (`market.md`)**

Research the same metrics for each country (Indonesia, Vietnam, Malaysia, Thailand, the Philippines, Singapore), plus any other SEA country the evidence points to:
- **The pain:** marketplace fee and commission changes in the last 2–3 years (Shopee, Lazada, TikTok Shop, Tokopedia and local players), and how sellers react: complaints, leaving, or diversifying.
- **The behavior:** where SMBs sell today (marketplaces, social commerce on TikTok/Facebook/Instagram, chat commerce on WhatsApp/Zalo/LINE/Messenger, own website), and what share already has their own store.
- **The opportunity:** number of online SMB sellers, e-commerce growth, smartphone vs desktop usage, willingness to pay for SaaS tools, and typical tool budgets.
- **Barriers:** language, trust in buying on unknown websites, payment and logistics readiness, business registration rates, and digital skills.
- **Competition intensity:** how crowded the "own store" market is in each country.

Then:
- Build a **country scorecard**: the same weighted criteria for every country, the scores, and your confidence in each score.
- **Recommend a beachhead**: 1 primary country, plus 1–2 next countries, and why. Say what evidence would change your recommendation.
- Write **how to validate it with real users** cheaply: a 15-minute interview guide, a short survey, and where to find 10–20 sellers to talk to. Desk research is not enough, and I will run these myself.

**2. Payments (`payments.md`)**
- For each country: the payment methods shoppers actually use online, with shares where available. Cover cards, national QR and real-time bank transfer schemes, e-wallets, virtual accounts, BNPL, cash-on-delivery and over-the-counter payments. **Verify the current names and status of each scheme.** Don't rely on memory.
- **Payment gateways** that cover one or more SEA countries (regional and local, e.g. Xendit, 2C2P, Stripe, Adyen, Midtrans, PayMongo, HitPay, Opn, and others you find). Compare: countries and methods covered, fees, payout speed, SMB onboarding requirements (KYC, and **can an unregistered individual seller get approved?**), and the API/developer experience.
- **The platform model:** we enable many merchants. Compare (a) each merchant connects their own gateway account, (b) a platform/marketplace product where we onboard sub-merchants, and (c) we collect payments and pay merchants out ourselves. Cover the trade-offs: licensing and compliance risk, fees, onboarding friction, and our revenue options.
- **Recommend a payment strategy:** what we offer at MVP (e.g. order via chat + manual bank transfer/QR first, then one gateway) and what comes next, for the beachhead country first and then the expansion countries.

**3. Competitors (`competitors.md`)**
- Global: Shopify, Wix, Squarespace, Framer, Webflow, plus at least one Canva-style tool.
- SEA: find the real local players in **each** country (store builders, site builders, and omnichannel tools). Verify which are still active.
- Use one comparison table with the same columns for every player: target user, countries, pricing (local currency + USD), free plan, editor model, templates, mobile editing, local payments/shipping, marketplace integration, languages, strengths, weaknesses, and **real user complaints** from reviews, app stores, Reddit and local forums.

**4. Editor UX deep-dive (`editor-ux.md`)**
- How do Shopify's theme editor, Wix, Squarespace and Framer handle selecting elements, adding sections, styling constraints, layers, mobile editing, undo and publishing? What works for non-technical users, and where do they get lost?
- Which Figma patterns should we borrow, and which would confuse our users?

**5. Personas & jobs-to-be-done (`personas.md`)**
2–3 personas from the **recommended beachhead**, plus notes on how they differ in the expansion countries. For each: their top jobs, their fears ("I'll break my store", "it's too technical", "customers won't trust my site"), and their success moments.

**6. Technology options: build vs open source (`tech-options.md`)**

We are open to **either** building on an open-source visual editor **or** building our own editor from scratch. Compare at least these 3 paths fairly:
- **(A) Open-source editor framework:** e.g. Puck, GrapesJS, Craft.js, and others you find. Check each one's activity, license, community and roadmap.
- **(B) Fully custom editor:** our own schema, renderer and editing UI.
- **(C) Hybrid:** our own sections/blocks schema and renderer, with open-source building blocks for the hard parts (drag-and-drop, rich-text editing, state/undo).

Score each path on:
- WYSIWYG fidelity (one shared renderer for the editor and the live site)
- How much control we have over the simplicity of the UX
- Time to MVP with a small team
- Long-term maintenance and lock-in
- License (avoid AGPL for our closed-source SaaS)
- Multi-tenancy and custom domains
- Performance on mid-range Android phones on 4G
- Localization (several languages and currencies)
- **How easily it supports templates generated from style files in `reference/styles/`**

Recommend a path and a stack. A starting hypothesis to test, not a requirement: Next.js + Supabase + Vercel. Include rough hosting costs at 100 / 1,000 / 10,000 stores. If the decision is close, propose a short technical spike (1–3 days) to settle it in Phase 2.

**7. Synthesis (`summary.md`)**
- The top 10 insights
- The beachhead recommendation
- Our **positioning** in one sentence
- The **3 biggest opportunities** competitors miss
- The biggest risks
- A recommended **MVP scope** (must-have / should-have / later)

**🛑 CHECKPOINT 1:** stop. Give me the decisions to make as options with your recommendation: **beachhead country**, **MVP payment strategy**, **tech path (A/B/C)**, and **MVP scope**. Then wait for my approval.

---

### PHASE 2: Product requirements & design → `docs/product/`, `docs/design/`

1. **PRD** (`docs/product/prd.md`): problem, goals and success metrics (e.g. time to first published store under 15 minutes), personas, user stories with acceptance criteria, MVP scope, out of scope, and risks.
2. **Information architecture & key flows** (`docs/design/flows.md`): onboarding (answer a few questions → get a ready-made store), editor, add/edit products, preview on desktop/mobile, publish, connect a domain, and checkout with the chosen payment strategy. Use Mermaid diagrams.
3. **Editor interaction spec** (`docs/design/editor-spec.md`)
   - Panel layout (e.g. left = pages + sections/layers, center = live canvas, right = inspector), and how it adapts on a small laptop and on a phone.
   - The **Simple vs Advanced** model: what a beginner sees by default, and what "More options" reveals.
   - The MVP section/block catalog (header, hero, product grid, featured product, testimonials, about, FAQ, chat-order button, footer…), each with its editable settings.
   - The styling guardrails that keep any combination good-looking.
   - Undo/redo, autosave, versions, and draft vs published.
4. **Localization spec** (`docs/design/localization.md`): languages for MVP and later, currency and number/date formats, text that grows when translated (Vietnamese, Thai and Indonesian are often 30–50% longer than English), fonts that support Vietnamese diacritics and Thai script, and which content the owner translates vs what we translate.
5. **Product UI design system** (`docs/design/ui-system.md`): extend `docs/design-system.md` with editor components: panels, inspector controls, inputs, toggles, color picker, layer row, toolbar, toasts and empty states.
6. **Store theme system & template pipeline** (`docs/design/store-themes.md`)
   - A **theme token schema** that every store template uses: colors, fonts, type scale, spacing, radius, button and card styles, and section variants.
   - A repeatable **style-file → template process** that follows `reference/styles/README.md`: map tokens, resolve the file's contradictions, make it brand-safe, and check contrast and mobile.
   - Create the first templates from the style files in `reference/styles/`. If there are fewer than 3, create starter themes for the beachhead's top SMB categories, and tell me how many more style files would help.
7. **Clickable prototype**: build a front-end-only prototype of onboarding → editor → template switch → mobile preview → publish, using the frontend-design skill and following the design system. Run it locally, check it with Playwright at 1440px and 390px, and have `ui-reviewer` review it. Fix the blockers. If a technical spike was agreed at Checkpoint 1, run it here and report the result.

**🛑 CHECKPOINT 2:** show me the prototype (how to run it, plus screenshots) and wait for my approval.

---

### PHASE 3: MVP build

1. **Architecture first** (`docs/product/architecture.md`). Record each key decision in the Decisions log in `CLAUDE.md`. Cover:
   - The stack and the data model: tenants, stores, pages, sections, blocks, themes/templates, products, media, a placeholder for orders, and extension points for omnichannel and sales.
   - **One shared renderer** for the editor canvas and the live site.
   - Multi-tenant routing and custom domains.
   - Localization (i18n) and multi-currency.
   - Auth, media storage and the testing strategy.
2. **A project skill for templates:** create `.claude/skills/style-to-template/SKILL.md`, so that later I can drop new style files into `reference/styles/` and ask "turn these into templates", and you follow the same process every time.
3. **Build in small vertical slices.** Each slice works end to end and is committed separately:
   1. Auth + create a store from onboarding answers
   2. Editor shell + section rendering + select/inspect/edit text in place
   3. Add / reorder / delete sections, undo/redo, autosave
   4. Theme tokens + template switching + the first templates
   5. Product catalog (CRUD + images) + product grid/detail sections
   6. Mobile preview + responsive editing
   7. Localization: UI language + store language + currency for the beachhead
   8. Publish to a live store URL (subdomain), with fast-loading pages
   9. Checkout following the approved payment strategy (start with chat order + manual payment confirmation, then the chosen gateway in test mode)
4. **Quality bar for every slice:** tests for core logic; a check in the browser at desktop and mobile; `ui-reviewer` passes with no blockers; `qa-tester` runs the flow as a non-technical owner; and `/code-review` runs before you call the slice done.
5. Keep a running `docs/product/progress.md` with what's done, what's next and known issues.

**🛑 CHECKPOINT 3:** when the MVP works end to end, stop. Give me how to run it, test accounts (stored in the seed file, not in chat), the main flows to try, and the known issues. I will then do a full testing round.

---

## Rules throughout
- Ask me before choosing paid services, creating accounts, spending money, or doing anything you can't undo. For payments, use **test/sandbox mode only**.
- If a requirement here conflicts with what research shows, tell me and propose the change instead of silently following either one.
- Prefer simple, proven solutions over clever ones. Simplicity for the shop owner beats feature count.
- Write documents in clear English. Write UI copy in English plus the beachhead language, and keep all UI strings in translation files from the start.
- Templates from style files keep the style, never the brand: no logos, brand names, proprietary fonts, signature illustrations or copied text.

Start with Phase 1. First, tell me your research plan in a few lines (which questions go to which subagent, and which run in parallel), then begin.

---
