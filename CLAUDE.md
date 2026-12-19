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
- 2026-12-19: Checkpoint 1 approved. Beachhead is **Thailand and Indonesia together**: one shared product with a **country pack** per market (language, chat app, payment methods, couriers). Run 15 seller interviews in EACH country during Phase 2, before the Phase 3 build, using `docs/research/interview-kit.md` (why: founder fit, since our team can serve both; Thailand scored 3.53 and Indonesia 3.43, and Indonesia rises to 3.575 with founder fit, so the two are too close to pick one; see `docs/research/summary.md` section 2 and `market.md` 5e).
- 2026-12-19: Payments are **model (a), the seller brings their own gateway**: an order-linked QR with automatic confirmation, plus bank transfer and COD as labelled fallbacks. We never hold funds. Revenue is subscription only, with no cut of sales. Thailand: Pay Solutions, Omise, Stripe TH and PromptPay. Indonesia (per `payments.md` 4.2): QRIS and virtual accounts through the seller's own Midtrans or DOKU Personal account, plus COD with WhatsApp reconfirmation. Xendit works only for registered sellers (direct accounts refuse individuals as of 2026-12-04), and xenPlatform or DOKU sub-accounts come at about 1,000 merchants (why: collecting funds ourselves is high licence risk in both countries; "did this order get paid" is the real pain; subscriptions beat a commission at our scale; `summary.md` Decision 2).
- 2026-12-19: Tech is **path C, the hybrid**: our own schema and renderer, with dnd-kit, Tiptap 3, Zustand, Immer and Zod 4. A 3-day spike in Phase 2 settles path C against Puck, and Puck on our schema is the fallback. Stack: Next.js editor and dashboard on Vercel; a lean, Workers-compatible storefront renderer; Supabase Postgres in Singapore used as plain Postgres; Better Auth; images pre-generated into Cloudflare R2; next-intl in the editor and Paraglide in the storefront. Move the storefront to Cloudflare when monthly CDN requests reach about 100M (why: path C scored 89 against Puck's 81 and keeps the guardrails in our own code; `tech-options.md`, `summary.md` Decision 3).
- 2026-12-19: The MVP is a **design-led chat-order store** sold as "your own store next to the marketplace", not as a way to leave it. Chat hand-off is LINE in Thailand and WhatsApp in Indonesia. Pricing is a flat monthly price in THB and IDR with a small free tier, and the price point is tested in the interviews. Primary personas: Ploy, Ning and Khun Pete (secondary) in Thailand, plus two Indonesian personas in `personas.md` (why: no seller is moving off marketplaces, but brands and repeat sellers want an owned channel beside them; free anchors such as LINE MyShop rule out a cut of sales; `summary.md` Decision 4).
