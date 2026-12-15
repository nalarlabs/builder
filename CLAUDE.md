# Web Builder: Project Memory

## What we are building
A **website builder for small and medium business (SMB) owners in Southeast Asia (SEA)** who sell on marketplaces (Shopee, Lazada, TikTok Shop, Tokopedia and similar) and want their **own online store** because marketplace platform fees keep rising.

**Market status: hypothesis, not fact.** We believe the problem exists across SEA (Indonesia, Vietnam, Malaysia, Thailand, the Philippines, Singapore…), but this must be **validated by research**. Phase 1 picks the **beachhead country** (or countries) based on evidence. Until then, don't assume any single country.

This is product 1 of 3 from our company:
1. **Web builder**: current focus
2. Omnichannel: connect the store to marketplaces and chat channels (later)
3. Sales tools (later)

Design the web builder so that omnichannel and sales can plug in later (product catalog, orders and customers as shared data), but **do not build them now**.

## Who the user is
- A non-technical shop owner, often using a laptop and sometimes a phone.
- They know marketplace seller dashboards, Instagram and WhatsApp, and have never used Figma or code.
- They want a good-looking store **today**, without hiring a designer.

## Product principles (non-negotiable)
1. **Simple by default, powerful when needed.** Progressive disclosure: basic controls first, advanced ones behind "More options" or an "Advanced" mode.
2. **True WYSIWYG.** What the owner sees in the editor is exactly what the customer sees on the live site, on desktop and mobile.
3. **Hard to break.** Every choice from the design system looks good together. Guardrails over freedom: no ugly color combinations, no broken layouts.
4. **Shopify's structure + Figma's feel.** Shopify-style sections and blocks (header, hero, product grid…) with Figma-style direct manipulation: click to select, drag to reorder, edit text in place, a clear layers panel, and an inspector on the right.
5. **SEA-ready from day 1.** Multi-language UI (English plus the beachhead country's language; architected for more), multi-currency, local payment methods per country, and a mobile-first checkout. The beachhead market gets the deepest localization first.
6. **Speed.** The editor responds instantly, and published stores load fast on mid-range Android phones on 4G.

## Reference material
- Design style: `docs/design-system.md` is the source of truth. It's adapted from the full Notion-style reference in `reference/DESIGN.md`: warm, calm, editorial.
- Store template visual references: `reference/styles/*.md` (style files from refero.design, added over time). Each becomes a **store template / theme preset**, inspired by the style, never a copy of the brand (no logos, brand names, proprietary fonts, or signature illustrations).
- Landing page (made by our team): `reference/landing-page/` or `<PASTE LANDING PAGE URL OR FIGMA LINK HERE>`
- Research and specs Claude produces: `docs/research/`, `docs/product/`, `docs/design/`

## How to work in this repo
- Work in **phases** and **stop at each checkpoint** for human approval (see the kickoff prompt in the first session's history and `docs/product/roadmap.md` once it exists).
- Use the subagents in `.claude/agents/` for research, UX, UI review and QA.
- Use the **frontend-design** skill for all UI work, and follow `docs/design-system.md`.
- Cite sources for all market claims (URL + date). Mark anything unverified as "unverified".
- Before saying any UI work is done, check it in a real browser (Playwright) at desktop (1440px) and mobile (390px) widths, and look at screenshots.
- Small, frequent git commits with clear messages. Never commit secrets (`.env*`).
- Keep the project memory up to date: when a key decision is made (tech stack, data model, naming), add it to the "Decisions log" below.

## Decisions log
<!-- Claude: append decisions here as "YYYY-MM-DD: decision (why)". -->
