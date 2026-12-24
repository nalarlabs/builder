# How the real app is built (Phase 3, Part 1)

Short plan. The code comments say the rest. Status: [progress.md](../product/progress.md).

## Parts

| Folder | What it is |
|---|---|
| `apps/editor` | Next.js. Sign-in, onboarding, editor, products, settings, publish, and the API they use |
| `apps/storefront` | Astro on Cloudflare Workers. What buyers open. Reads one thing: the published copy |
| `packages/schema` | The store document, products, rules and checks. No UI |
| `packages/sections` | Section components. **The same ones draw the editor canvas and the live store**, so they always match |
| `packages/templates` | 24 templates, fonts, starter content, switching a template |
| `packages/language` | Words: Paraglide for the store, next-intl for the editor. English, Thai, Indonesian |
| `packages/db` | Tables, migrations, and the only two ways into the database |
| `prototype` | The old prototype. Separate, with its own lockfile. Not used by the apps |

## Data

`users` → `store_members` → `stores` → `drafts` (one per store), `published_versions` (many), `products` + `product_options` + `product_variants`, `images`.

- A store has members, not one owner column, so staff accounts can come later.
- Orders and customers will be new tables that point at `stores` and `products`. Product codes never change, so an order can keep one.
- Prices are whole numbers in the smallest unit (satang). Never decimals.
- The migration file never changes after it has run. A change is a new file.

## Draft and live

- The editor saves the **draft** by itself. Buyers never see it.
- **Publish** makes one public copy (design, visible products, chat address) and stores it as a new version. The live store reads only that copy. So product and setting changes also go live only on Publish.
- The public copy is built from a list of allowed fields. Hidden sections, hidden products, unwritten texts, stock counts, the seller's email and internal ids are left out.
- **Restore and publish** brings back the design of an old version, with today's products.
- The store address is locked after the first publish, so shared links never break.

## Two tabs or phones

- Every save names the revision it started from. If the draft moved on, the server refuses and the seller chooses which one to keep. The other one goes into Undo.
- Tabs tell each other about saves; a tab also checks when it comes back to the front.
- Until the server confirms, a copy stays in the browser. Closing the tab or losing the connection loses nothing.

## Who can see what

1. The API checks sign-in and that the request comes from our own pages.
2. Every function in `server/stores.ts` checks that the seller is a member of that store.
3. The database checks again: row-level security on every table. The editor works as the role `store_editor` with the seller's id set for one transaction.
4. The store works as the role `store_reader`. It can call one function, `app.live_store(address)`, and read no table.
5. Tables live in the schema `app`, and Supabase's public roles have no rights there, so the Data API shows nothing.

## Sign-in

A 6-digit code by email (Better Auth). A sender is one small file with `send({ to, code, locale })`; SMS and WhatsApp become new senders and a way to type a phone number. Without an email provider, codes are printed in the terminal on a developer's laptop only. That file is not in a production build (`npm run test:production` proves it).

## The live store and the database

Supabase signs its own certificate, and Cloudflare's runtime only accepts public ones. So on Cloudflare the store reaches the database through **Hyperdrive** (Cloudflare's database link), as the binding `HYPERDRIVE`. On a laptop `npm run dev` starts a small bridge that does the same (`scripts/db-relay.mjs`).

## Photos

Shrunk in the browser → checked on the server by content, not by name → drawn again in up to 4 widths as WebP, which drops location and camera data → saved in R2 under a name nobody can guess.

## Editor

- One Zustand store with Immer. Every change goes through `editor/actions.ts` and is one undo step. Typing in one field is one step.
- Text on the page is edited with Tiptap inside the store's own element, so size and wrapping are real.
- The marks around sections are a separate layer. The store's own HTML is untouched.
- The seller's store data is loaded only in the browser, never kept on the server between requests.

## Tests

| Command | What |
|---|---|
| `npm test` | Rules, words, access checks against a local Postgres in Docker (`npm run db:test:up` first) |
| `npm run e2e` | The whole path in Chrome and WebKit, laptop and phone |
| `npm run test:production` | The sign-in shortcut can't exist in production (after `npm run build`) |
