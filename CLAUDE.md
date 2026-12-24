# Web Builder: Project Memory

**New here?** `START-HERE.md` says where the project stands and how to run it. `/onboard` walks a new teammate through it. `docs/handover/why.md` has the discussion behind the big decisions.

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
- Landing page (made by our team): `landing/` is the current one. `reference/landing-page/` is the first draft and promises more than we are building (see its `NOTES.md`).
- Research and specs Claude produces: `docs/research/`, `docs/product/`, `docs/design/`

## How to work in this repo
- Work in **phases** and **stop at each checkpoint** for human approval (see `docs/setup/2-KICKOFF-PROMPT.md` and `docs/strategy/roadmap.md`).
- Use the subagents in `.claude/agents/` for research, UX, UI review and QA.
- Use the **frontend-design** skill for all UI work, and follow `docs/design-system.md`.
- Cite sources for all market claims (URL + date). Mark anything unverified as "unverified".
- Before saying any UI work is done, check it in a real browser (Playwright) at desktop (1440px) and mobile (390px) widths, and look at screenshots.
- Small, frequent git commits with clear messages. Never commit secrets (`.env*`).
- Keep the project memory up to date: when a key decision is made (tech stack, data model, naming), propose it for the "Decisions log" below.
- **If documents disagree**, the newest Decisions log entry wins, then the prototype. Many older documents were never updated.
- AI persona results (`/panel`, `docs/research/synthetic-study/`) are ideas, not evidence. Never present them as what real sellers said.

### Working with more than one person
- **One branch per task**, started from the latest `main`, then a pull request. Never push to `main` directly and never force push. Merging to `main` can put things online (`docs/setup/5-DEPLOYMENT.md`), so the founder approves each merge.
- **Say what you are working on** by opening a draft pull request early, so two people or two Claudes don't change the same files.
- **Decisions log:** only the founder approves entries. Propose one in a pull request. Add new entries at the bottom and name the entry they replace; don't rewrite old ones.
- Two Claude sessions on one computer: give each its own folder with `git worktree add`, and never switch branches in a folder another session is using.
- Stage only the files you changed, never `git add -A`.
- When a task changes where the project stands, update the status table in `START-HERE.md` in the same pull request.
- Personal preferences (language, tone, level of detail) belong in each person's own Claude memory, not here.

### Safety
- Never open, print or commit `.env`. The apps read it themselves. Claude can't open `.env.example` either: for a new setting, tell the person which name to add to it.
- Automated tests run only on the local Docker database, never on a shared one. Never drop, reset or empty a shared database or photo bucket.
- Every read and write checks on the server that the seller owns that store. Drafts and seller contact details never reach the public store before Publish.
- Test users are made up and use `example.com` addresses. Customer names, interview notes and recordings never go into this repo.
- Ask the founder before anything that goes live, costs money, creates an account or contacts someone outside the team.
- `prototype/` is online and builds on its own from `main`. Don't change it as a side effect of app work.

## Decisions log
<!-- Claude: once the founder approves, append decisions at the bottom as "YYYY-MM-DD: decision (why)". -->
- 2026-12-19: Checkpoint 1 approved. Beachhead is **Thailand and Indonesia together**: one shared product with a **country pack** per market (language, chat app, payment methods, couriers). Run 15 seller interviews in EACH country during Phase 2, before the Phase 3 build, using `docs/research/interview-kit.md` (why: founder fit, since our team can serve both; Thailand scored 3.53 and Indonesia 3.43, and Indonesia rises to 3.575 with founder fit, so the two are too close to pick one; see `docs/research/summary.md` section 2 and `market.md` 5e).
- 2026-12-19: Payments are **model (a), the seller brings their own gateway**: an order-linked QR with automatic confirmation, plus bank transfer and COD as labelled fallbacks. We never hold funds. Revenue is subscription only, with no cut of sales. Thailand: Pay Solutions, Omise, Stripe TH and PromptPay. Indonesia (per `payments.md` 4.2): QRIS and virtual accounts through the seller's own Midtrans or DOKU Personal account, plus COD with WhatsApp reconfirmation. Xendit works only for registered sellers (direct accounts refuse individuals as of 2026-12-04), and xenPlatform or DOKU sub-accounts come at about 1,000 merchants (why: collecting funds ourselves is high licence risk in both countries; "did this order get paid" is the real pain; subscriptions beat a commission at our scale; `summary.md` Decision 2).
- 2026-12-19: Tech is **path C, the hybrid**: our own schema and renderer, with dnd-kit, Tiptap 3, Zustand, Immer and Zod 4. A 3-day spike in Phase 2 settles path C against Puck, and Puck on our schema is the fallback. Stack: Next.js editor and dashboard on Vercel; a lean, Workers-compatible storefront renderer; Supabase Postgres in Singapore used as plain Postgres; Better Auth; images pre-generated into Cloudflare R2; next-intl in the editor and Paraglide in the storefront. Move the storefront to Cloudflare when monthly CDN requests reach about 100M (why: path C scored 89 against Puck's 81 and keeps the guardrails in our own code; `tech-options.md`, `summary.md` Decision 3).
- 2026-12-19: The MVP is a **design-led chat-order store** sold as "your own store next to the marketplace", not as a way to leave it. Chat hand-off is LINE in Thailand and WhatsApp in Indonesia. Pricing is a flat monthly price in THB and IDR with a small free tier, and the price point is tested in the interviews. Primary personas: Ploy, Ning and Khun Pete (secondary) in Thailand, plus two Indonesian personas in `personas.md` (why: no seller is moving off marketplaces, but brands and repeat sellers want an owned channel beside them; free anchors such as LINE MyShop rule out a cut of sales; `summary.md` Decision 4).
- 2026-12-19 (Checkpoint 1b, approved): **Payment model by stage.** Launch: the seller's own payment account (Omise, Stripe TH or Pay Solutions in Thailand; Midtrans or DOKU in Indonesia). At about 1,000 stores, add partner sub-accounts: Stripe Connect TH on "Stripe handles pricing"; in Indonesia, xenPlatform or DOKU Sub-Account only after written confirmation that individuals are accepted. Never hold buyer money (why: no payment licence needed while we hold no funds; sub-accounts remove the sign-up drop-out for unregistered sellers; `docs/strategy/payments-partnership.md` 2).
- 2026-12-19 (approved): **Revenue is a monthly plan priced by checkouts**, replacing the "flat monthly price" in the MVP entry above. Still no cut of sales. A checkout is an order confirmed through the store, a chat-order link or our payment link, counted once in the month it is confirmed. COD counts at chat reconfirmation, not delivery. Returns (capped at 20% of COD) and cancellations within 7 days are credited back; record-only manual orders are free (why: ties price to value, "this order is paid"; `docs/strategy/business-model.md` 2).
- 2026-12-19 (approved): **Tiers**: Free 15 checkouts; Starter 150 at ฿390 / Rp149,000; Pro 600 at ฿890 / Rp349,000; Growth 2,000 at ฿1,890 / Rp749,000; above Growth ฿0.90 / Rp300 each. Overage ฿3 / Rp1,000 per checkout, capped at the next plan's price. Never block a checkout; never auto-upgrade. Annual prepay: 10 months for 12. Prices to be tested in the Phase 2 interviews (why: Starter matches the interview-kit pay threshold; limits follow personas; `business-model.md` 3).
- 2026-12-19 (approved): **Collecting our fee**: Thailand, a monthly PromptPay invoice sent by LINE, with card auto-pay as an option; Indonesia, Xendit Recurring, with a QRIS invoice as fallback; push annual prepay in both. Late payment: the store stays online; editor read-only from day 15; Free plan limits from day 31 (why: PromptPay cannot auto-charge; small sellers depend on their store; `business-model.md` 6).
- 2026-12-19 (approved): **First go-to-market channels**: design partners from the interviews, a waitlist with a fee calculator, seller communities, and coaches (20% of plan revenue for 12 months). Paid ads only as a $1,500 a month test per country, kept only if payback is under 6 months. Founding offer: Pro free for 3 months, then 30% off for life (why: local rivals grow through free plans, referrals and chat communities; `docs/strategy/gtm.md`).
- 2026-12-19 (approved): **Plan for the base case and raise about US$1.0M**: $855k to the lowest cash point (Jul 2030; 15% contingency included) plus a buffer of 3 to 4 months of launch-level burn. Base case: launch Jan 2028, break-even Aug 2030 at about 3,250 paying sellers (why: lean is cheaper but breaks even 14 months later; fast needs proof we don't have yet; `docs/strategy/cost-model.xlsx`, `cost-model.md`).
- 2026-12-19 (Phase 2 design specs, approved answers): Phone editing is **edit only** at launch (no adding sections). One main store language plus at most one extra; Thai shows the Buddhist year by default. Indonesian voice is friendly-professional "kamu"; UI translations are AI-first with no native review step; owner-text machine translation is on every plan (fair use). Colours: ready-made palettes first, custom second. Floating chat button is opt-in. No time-limited "Undo publish": restore any version and publish again. Ordering modes Checkout + chat / Checkout only / Chat only. Delivery at launch is owner-set rates (courier aggregator later; `docs/research/shipping.md`); **no tax features at MVP**. Staff accounts follow the plans (why: founder answers on `docs/design/editor-spec.md` section 18; simplicity first).
- 2026-12-19 (Checkpoint 2, approved): **Editor is path C, our own editor core** (dnd-kit, Tiptap 3, Zustand, Immer, Zod 4), with Puck on our schema kept as the documented fallback. Design the renderer–editor contract first: every section marks its editable fields (why: the spike passed all Day-2 items and touch drag without a long-press; Puck needs a 200 ms hold and has no keyboard reorder; `spikes/editor/results/RESULTS.md`).
- 2026-12-19 (Checkpoint 2, approved): **Storefront renderer is Astro (or a minimal renderer) on Cloudflare Workers, not Next.js.** The editor and dashboard stay on Next.js on Vercel. Per-store cache purge on Cloudflare still needs a real-account test (why: Next.js shipped 99.4 KiB JS against the 100 KiB limit before fonts or widgets; Astro shipped 0 KiB, Lighthouse 99 vs 97; `RESULTS.md`).
- 2026-12-21 (from synthetic study, founder-approved): **Thai sign-in code by SMS first**; WhatsApp stays first in Indonesia (why: all 6 Thai personas pushed back on WhatsApp; a LINE-only seller is fully blocked; `docs/research/synthetic-study/SYNTHESIS.md`).
- 2026-12-21 (from synthetic study; updated 2026-12-22): **Onboarding is chat-style questions**, then it suggests 3 fitting templates, with "See all" opening the template gallery (replaces "the template gallery appears only under Change template").
- 2026-12-21 (from synthetic study): **No sample products**: empty "Add your product" cards; no fake reviews (why: 10 of 12 said the first store looked like someone else's shop).
- 2026-12-21 (from synthetic study): **One-step "Restore and publish"** with preview + confirm; the phone Publish sheet has "Back to last version". Version thumbnails for the last 10 publishes (why: no phone persona found version history).
- 2026-12-21 (from synthetic study): **Phone**: templates ship with hidden optional sections the phone can switch on; adding items inside a section is allowed; otherwise edit-only. Phone text: second tap edits (single tap tested in interviews); sheets open small and never cover the item.
- 2026-12-21 (from synthetic study): **Template try shows its real colours**, with a "Keep my colours" switch. Sample text makes no promises (no "same day", "handmade").
- 2026-12-21 (from synthetic study): **Default payment for small sellers is "Get paid directly"**: PromptPay number / bank account (TH) or static QRIS upload (ID); buyer uploads slip; seller confirms; unique amount to match. Connecting Omise / Stripe / Midtrans / DOKU for auto-confirm is optional and explained in plain words. We never hold money (why: 8 of 12 would not open a gateway account; refines the 2026-12-19 payments model).
- 2026-12-21 (from synthetic study): **Billing word is "orders"** (ออเดอร์ / pesanan), counted when confirmed, replacing "checkout" in the UI. Free is never charged. One clear over-limit rule with an example. No counter pop-ups on order screens (why: 12 of 12 did not understand "checkout").
- 2026-12-21 (from synthetic study): **Chat orders arrive complete** (product, option, quantity, name, phone, address, delivery fee). "Chat only" shows no cart or pay promises.
- 2026-12-21 (from synthetic study): **Delivery default is a flat price per parcel** (per kg optional), free above an amount.
- 2026-12-21 (from synthetic study): **Products**: Show / Hide switch; up to 9 photos from the phone; optional "Hide when sold out" (off).
- 2026-12-21 (from synthetic study): **Language**: no leftover English; one native read of the ~40-word glossary per language before launch (refines "no native review"); plan names Starter / Pro / Growth with a local subtitle; keep "kamu".
- 2026-12-21 (from synthetic study): **Later**: marketplace import, buyer reviews, courier integration, slip-check service.
- 2026-12-21 (founder decision): **Free plan + 1%, paid plans 0%.** Free has no monthly fee and takes 1% on payments confirmed automatically through a payment partner (sub-account), on top of the partner's own fee. Starter / Pro / Growth stay monthly with no cut of sales. Transfer, slip and COD orders carry no %. Replaces "subscription only, no cut of sales" for the Free plan only. Shown in Prototype V1 (plan page + a demo "Get paid automatically" sign-up) to test in the interviews; the real build waits for written partner answers (individual sellers, platform fee) (why: competes with LINE MyShop's free + 3%; panel split on a %; `docs/product/prd/pricing.md`).
- 2026-12-22 (founder decision): **A template = a style (colours, fonts, shapes) + a layout for each section.** Sellers can change one section's layout and keep everything else.
- 2026-12-22 (founder decision): **The template gallery works like a theme store**: our own original designs, all free. Paid templates and outside designers come later (replaces the "premium templates" note in `docs/design/store-themes.md` section 9 for launch).
- 2026-12-22 (founder decision): **"Use this template" saves a draft**; the live store changes only on Publish. Products, text and photos are kept when switching.
- 2026-12-22 (founder decision): **24 templates at launch**: 8 seller types (fashion; streetwear and accessories; modest wear; beauty; food and snacks incl. pre-order; home and living; gadgets and electronics; general shops and resellers) x 3 each. Replaces the 5 starter themes and "Electronics template later".
- 2026-12-22 (founder decision): **Learn patterns, never copy a site.** A layout pattern counts only when at least 5 different sites use it; no template may be recognisable as one specific shop (`docs/design/layout-study/`).
- 2026-12-23 (founder decision): **Phase 3 Part 1 starts now, before the seller interviews.** Replaces "15 interviews in each country before the Phase 3 build". Part 2 (checkout, payments, plans, billing) still waits for about 15 real interviews in total.
- 2026-12-23 (founder decision): **Part 1 sign-in is by email code.** SMS (Thailand) and WhatsApp (Indonesia) codes come later because they need a paid provider. Sign-in is built so they can be added without a rewrite.
- 2026-12-23 (founder decision): **Part 1 stores have a chat button only.** It opens the seller's LINE or WhatsApp with the product name and link. No cart, no order saving, no payment words.
- 2026-12-24 (founder decision): **Sign-up also asks for product photos and colours.** Up to 10 photos at once, each photo becomes one product (can be skipped); then 8 ready-made colour sets or "Choose for me", shown on the seller's own store. Adds to the 2026-12-21 onboarding entry.
- 2026-12-24 (founder decision): **Sellers can add their own pages**, with suggestions that fit what they sell. A page goes online only after Publish and only when it has real content. Phones can edit pages but not add them (keeps the "edit only" phone rule).
