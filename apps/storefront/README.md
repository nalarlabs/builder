# Storefront

The public store that buyers see. Astro on Cloudflare Workers, drawn on the server from the published snapshot. React is used on the server only; the one script a buyer gets is `enhance()`.

## Run it

```
npm run prep                        # fonts, pictures and store words (from the repo root)
npm run dev -w @store/storefront    # http://localhost:4321/s/<slug>
npm run build -w @store/storefront
npm run preview -w @store/storefront
```

The app does not read the repo's `.env`: pass the variables in the environment (`npm run dev` at the root does that).

| Name | What it is |
|---|---|
| `DATABASE_URL` | Postgres address (secret). Only `readLiveStore` uses it. |
| `MEDIA_BASE_URL` | Where sellers' photos are. Default `http://localhost:3000/media`. |
| `STORE_ROOT_DOMAIN` | When set, the store is `<slug>.<domain>`. When empty, `/s/<slug>`. |

`MEDIA_BASE_URL` and `STORE_ROOT_DOMAIN` are written into the Worker when the dev server starts or at `build`, so set them for that step.

Demo shops for the local test database (`npm run db:test:up` first): `npx jiti apps/storefront/test/seed-demo.ts` makes `sf-demo-th`, `sf-demo-id` and `sf-demo-soon` (not published).

If the dev server stops with `require is not defined`, a CommonJS package is missing from `vite.optimizeDeps.include` in `astro.config.ts`. Run with `DEBUG=vite:load` to see which. When an AI coding tool runs Astro, `dev` and `preview` start in the background: `npx astro dev stop` / `npx astro preview stop`.

## Addresses

`/` home, `/products` (`?page=2`), `/p/<name>-<code>`, the same under `/<extra language>/`, plus `/robots.txt` and `/sitemap.xml`.

## Deploy later (not tried yet)

The Astro adapter reads `cloudflare.config.ts`, not `wrangler.jsonc`, and writes the build to `.cloudflare/output/`. Cloudflare's tool for that output is the `cf` CLI (not installed): build with the two plain variables set, `npx cf deploy --prebuilt`, then store `DATABASE_URL` as a Worker secret.

## Still to do

- No CDN cache yet. Every page is revalidated (`ETag`, 304). Purging one store's cache on publish needs a real Cloudflare zone to build and test.
- A 304 still reads the database.
- **Hyperdrive is needed on Cloudflare.** Cloudflare's runtime refuses Supabase's own certificate (seen locally on 2026-12-23). Make a Hyperdrive link to the database and bind it as `HYPERDRIVE`; the code picks it up. On a laptop `npm run dev` uses `scripts/db-relay.mjs` instead.
