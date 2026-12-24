# 5. Deployment: every push to GitHub deploys itself

How each part of the product goes live from GitHub (`nalarlabs/builder`), what runs where, and what the owner has to click.
**No secrets in this file.** Values go only into the Cloudflare, Vercel, GitHub and Supabase dashboards, and into your local `.env`.

**Now (2026-12-23):** a public test version of the editor and the stores is online, deployed by hand with `node scripts/live-deploy.mjs`. Nothing below about deploying on push is switched on for those two yet. Vercel's free plan is for non-commercial use, so it needs Pro before real sellers.

Written 2026-12-20. Context: `CLAUDE.md` decisions log (Next.js editor and dashboard on Vercel; storefront on Cloudflare Workers with Astro or our own renderer; Supabase Postgres in Singapore; images in R2) and `docs/setup/4-ACCOUNTS-SETUP.md`.

---

## 0. The picture

| Part | Folder (planned) | Host | Production | Previews |
|---|---|---|---|---|
| Clickable prototype | `prototype/` | Cloudflare Workers (static files) | push to `main` | every other branch gets its own URL |
| Editor + dashboard (Next.js) | `apps/editor/` | Vercel | push to `main` | every branch and pull request |
| Store pages (Astro or own renderer) | `apps/storefront/` | Cloudflare Workers | push to `main` | every other branch |
| Shared code (schema, sections, i18n) | `packages/*` | not deployed alone | builds with the apps that use it | |
| Database changes | `supabase/migrations/` | Supabase (Singapore) | applied by a GitHub Action, by hand-press for production | checked on every pull request |

GitHub Actions (`.github/workflows/ci.yml`) only **checks** code: install, type-check, lint, build. It never deploys. Cloudflare and Vercel watch GitHub and build on their own, so a broken CI check is a warning to fix, not a stopped deploy. Later, once the app exists, we can turn on "require CI to pass before merging" for `main` (GitHub → Settings → Branches).

Rule for everyone: **work on a branch, open a pull request, merge to `main`.** Merging is the moment something goes live.

---

## 1. Prototype (live now)

| Setting | Value |
|---|---|
| Cloudflare product | Workers & Pages → Create → **Import a repository** (Workers Builds) |
| Worker name | `builder-prototype` (must match `name` in `prototype/wrangler.jsonc`) |
| Root directory | `prototype` |
| Build command | `npm ci && npm run build` |
| Deploy command | `npx wrangler deploy` (the default) |
| Previews Base tab (branch previews) | Root directory `prototype`, include path `prototype/*` (set 2026-12-21; it was the repo root, so `npm ci` found no lockfile). Each branch also gets its own Preview with its own copy of these settings (Worker → environment menu → branch → Settings → Builds): check its root directory too. Deploy command is `npx wrangler preview`, which needs `"previews": {}` in `wrangler.jsonc`. Preview URL: `https://<branch>-builder-prototype.dika-460.workers.dev` |
| Non-production branch deploy command | `npx wrangler versions upload` (the default) → a preview URL per branch |
| Production branch | `main` |
| Build watch paths | include `prototype/*` → pushes that touch only other folders don't rebuild |
| Files that shape hosting | `prototype/wrangler.jsonc` (serves `dist/`; unknown paths get a 404), `prototype/public/_headers` (`X-Robots-Tag: noindex`, long cache for hashed assets) |

The app uses a hash router (`/#/editor`), so refreshing any screen always works and no fallback is needed. Hand-typed paths such as `/editor` get a 404 on purpose: an SPA fallback would show a blank page for deep paths, because the build uses relative asset paths. Live check on 2026-12-20: start screen, interview step 1 and editor, at 1440 px and 390 px, in Thai and Indonesian, all survive a refresh.

Who can open it: anyone with the link unless Cloudflare Access is turned on (see section 7).

---

## 2. Editor + dashboard (Next.js) → Vercel

Built later on branch `phase3-part1`. Deployment setup, once `apps/editor/` exists:

1. **You:** create a Vercel account (Hobby is free, but its terms are non-commercial; move to **Pro, about $20 per member a month**, before real sellers use it — your decision, not done now).
2. **You:** Vercel → Add New → Project → Import Git Repository → install the Vercel GitHub app on `nalarlabs` with access to **only** `builder`.
3. Project settings:
   - Root Directory: `apps/editor`
   - Framework preset: Next.js (auto-detected); build and install commands left on default
   - Turn on **"Skip deployments when there are no changes to the root directory or its dependencies"** (Settings → Git), so storefront-only or docs-only pushes don't rebuild the editor
   - Region for functions: **Singapore (`sin1`)**, next to the database
4. Production branch is `main`. Every other branch and every pull request gets a preview URL, which Vercel posts as a comment on the pull request.
5. Turn on **Deployment Protection → Vercel Authentication** for previews (free), so preview links are visible only to team members.
6. Add the environment variables in section 5 under Settings → Environment Variables, choosing the right scope (Production / Preview / Development) for each.

---

## 3. Store pages → Cloudflare Workers

Built later. Once `apps/storefront/` exists:

1. **You:** Workers & Pages → Create → Import a repository → `nalarlabs/builder`.
2. Settings:
   - Worker name: `builder-storefront` (match `wrangler.jsonc`)
   - Root directory: `apps/storefront`
   - Build command: `npm ci && npm run build`
   - Deploy command: `npx wrangler deploy`; non-production branches: `npx wrangler versions upload`
   - Build watch paths: include `apps/storefront/*` and `packages/*`
3. Runtime variables and secrets: Worker → Settings → **Variables and Secrets** (values encrypted, set by you). Build-time variables, if any: Settings → Build → **Variables and secrets**. These are two separate lists.
4. Domains come later (`STORE_ROOT_DOMAIN`, wildcard route `*.<our-domain>`): see `4-ACCOUNTS-SETUP.md` section 5. Until then the store renderer answers on its `workers.dev` address.
5. Preview versions use the **dev** database and dev R2 bucket. Only the production deploy (from `main`) gets production values.

---

## 4. Database changes (Supabase migrations)

We use Supabase as plain Postgres. Schema changes are SQL files in `supabase/migrations/` (created with `supabase migration new <name>`), committed with the code that needs them. Whichever ORM or query tool Phase 3 picks, it must write plain SQL files into that folder so this flow stays the same.

How they are applied:

| When | What happens | Target |
|---|---|---|
| Your laptop | `supabase db reset` against a local database (or `supabase db push` to dev) | local / `webbuilder-dev` |
| Every pull request | CI starts an empty Postgres in the job and applies all migrations in order. A migration that fails to apply fails the check. | throwaway database inside GitHub |
| Merge to `main` | A GitHub Action runs `supabase db push` against **dev** automatically | `webbuilder-dev` |
| Release to production | The same Action, started **by hand** (Actions → "Migrate production" → Run workflow). It prints the list of pending migrations first. | production project (not created yet) |

Safety rules:
- **Never edit a migration that has already run** on dev or production; add a new one.
- **Expand, then contract.** First add (new column, new table, nullable), ship the code that uses it, and only in a later release remove the old thing. The site keeps working while the code and database are briefly out of step, which always happens with automatic deploys.
- **No destructive change without a backup.** Production is on a paid plan with daily backups (`4-ACCOUNTS-SETUP.md` section 5); check the latest backup exists before running a migration that drops or rewrites data.
- Migrations connect through `DIRECT_URL` (port 5432). On GitHub runners, which may have no IPv6, use the **session pooler** string instead (Supabase → Connect → Session pooler, port 5432).
- The GitHub Action needs these **GitHub repository secrets** (Settings → Secrets and variables → Actions), which you add yourself when the workflow is written: `SUPABASE_ACCESS_TOKEN` (your personal Supabase access token), `SUPABASE_DB_PASSWORD_DEV`, `SUPABASE_PROJECT_REF_DEV`, and later the `_PROD` pair. (These names are new; they are for CI only and do not go into `.env`.)
- GitHub's "required reviewers" on environments is not available for private repositories on the free plan, so the hand-press button is our approval step for production.

---

## 5. Environment variables: what goes where

Names follow `docs/setup/4-ACCOUNTS-SETUP.md` and `scripts/check-env.mjs`. ⚠️ `.env.example` could not be read in this session (blocked by the session's file rules); when Phase 3 starts, compare this table with `.env.example` and fix any name that differs.

| Variable | Editor (Vercel) | Storefront (Cloudflare) | Secret? | Dev / Preview value | Production value |
|---|---|---|---|---|---|
| `SUPABASE_URL` | yes | yes | no | `webbuilder-dev` URL | production project URL |
| `SUPABASE_PUBLISHABLE_KEY` | yes | yes | no (public) | dev key | production key |
| `SUPABASE_SECRET_KEY` | yes | only if it writes (orders) | **yes**, server only | dev key | production key |
| `DATABASE_URL` | yes | yes (read store data) | **yes** | dev transaction pooler (6543) | production transaction pooler |
| `DIRECT_URL` | no (migrations only) | no | **yes** | local `.env` and GitHub CI only | GitHub CI only |
| `BETTER_AUTH_SECRET` | yes | no | **yes** | one value for dev + previews | a **different** long random value |
| `BETTER_AUTH_URL` | yes | no | no | `http://localhost:3000` locally; previews use Vercel's `VERCEL_URL` in code | the real editor address |
| `CLOUDFLARE_ACCOUNT_ID` | yes (cache purge) | build only | no | same account | same account |
| `CLOUDFLARE_API_TOKEN` | yes (purge on publish) | build only, if needed | **yes** | dev-scoped token | production-scoped token |
| `CLOUDFLARE_ZONE_ID` | yes | no | no | — until a domain exists | production zone |
| `R2_ACCESS_KEY_ID` | yes (uploads) | no (reads via public URL) | **yes** | `webbuilder-media-dev` token | `webbuilder-media-prod` token |
| `R2_SECRET_ACCESS_KEY` | yes | no | **yes** | dev token | prod token |
| `R2_ENDPOINT` | yes | no | no | account endpoint | same |
| `R2_BUCKET` | yes | no | no | `webbuilder-media-dev` | `webbuilder-media-prod` |
| `R2_PUBLIC_URL` | yes | yes | no | dev image domain | production image domain |
| `STORE_ROOT_DOMAIN` | yes | yes | no | `workers.dev` address or a dev subdomain | our real domain |

Rules:
- In Vercel, put dev values in **Preview** and **Development**, production values in **Production** only. Preview deploys must never touch production data.
- In Cloudflare, secrets are set per Worker; preview versions of a Worker share its variables, so the storefront Worker's variables are the **production** ones, and branch previews of the storefront should run against a separate `builder-storefront-dev` Worker if they need data (decided when the storefront is built).
- Variables starting with `NEXT_PUBLIC_` are baked into the browser bundle. Never give that prefix to anything marked secret.
- You type every value into the dashboards yourself. Nobody pastes keys in chat, issues or commits.

---

## 6. What you need to do, and when

| When | What | Where |
|---|---|---|
| **Now** (prototype) | Import the repo into Cloudflare Workers with the settings in section 1; let the first build run | Cloudflare dashboard |
| Now, optional | Decide whether the prototype should be invite-only (Cloudflare Access, free up to 50 users) | Cloudflare Zero Trust |
| When `apps/editor/` first builds on `phase3-part1` | Create the Vercel account, install the Vercel GitHub app on `builder` only, import with section 2 settings, add Preview/Development variables | Vercel |
| When `apps/storefront/` first builds | Import a second Worker with section 3 settings; add its variables | Cloudflare |
| When the first migration exists | Create a Supabase personal access token and add the GitHub secrets in section 4 | Supabase, GitHub |
| Before launch | Production Supabase project, production R2 bucket (APAC), domain, production variables in Vercel/Cloudflare, Vercel Pro | all |
| Any time | Turn on "require status checks to pass" for `main` once CI is green | GitHub → Settings → Branches |

---

## 7. Sharing and access for previews

- **Prototype:** anyone with the link. To make it invite-only: Cloudflare Zero Trust → Access → Applications → add the Worker's `workers.dev` address → policy "emails in this list" → login method **One-time PIN** (code sent by email). Free for up to 50 users.
- **Editor previews (Vercel):** Vercel Authentication, team members only. To show a preview to a seller during an interview, use a "Shareable Link" from the deployment page.
- **Storefront previews:** not indexed (`X-Robots-Tag: noindex` on non-production versions; decided with the storefront build).

## 8. Cost check (all free today)

| Service | Free allowance used | Paid trigger |
|---|---|---|
| Cloudflare Workers Builds | 3,000 build minutes a month, 1 build at a time | not expected for the prototype |
| Cloudflare Workers static assets | requests to static files are free | — |
| GitHub Actions | 2,000 minutes a month for private repos (free plan); CI runs in about 1 minute | only if we exceed it |
| Vercel | Hobby free (non-commercial) | Pro before real sellers |
| Supabase | Free for dev | paid production project before launch |

Check the current allowances on each provider's pricing page before relying on them (unverified as of 2026-12-20).
