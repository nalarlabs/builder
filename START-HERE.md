# Start here

For a new teammate and their Claude. Five minutes. Last checked: 2026-12-24.

**Fastest way in:** open this folder in Claude Code and type `/onboard`. It asks what you'll work on, reads the right documents, checks your setup and suggests a first task.

## What we are building

A website builder for shop owners who can't code. They already sell on marketplaces such as Shopee and TikTok Shop. We give them **their own store next to the marketplace, not instead of it**.

- **Countries:** Thailand and Indonesia, in one shared product
- **How it feels:** Shopify's ready-made sections, with Figma's click-and-drag
- **How buyers order now:** through the seller's LINE or WhatsApp
- **Money:** we never hold it. The Free plan pays 1% on automatic payments; paid plans are monthly

"ProSeller" is a working name. The product has no final name yet.

## Where we are

| Part | Status |
|---|---|
| Research and product design | Done |
| Clickable prototype | [Online](https://template-gallery-builder-prototype.dika-460.workers.dev). Use this link: the shorter `builder-prototype` address still shows an older version |
| Real app, Part 1: sign-up (with product photos and colours), editor, own pages, products, publish, live store | Built and tested. A [first test version](https://builder-editor.vercel.app) is online, but only the founder can sign in: email codes don't reach anyone else yet |
| Rebuilt templates | 32 designs to look at and change, [online](https://nalar-templates.vercel.app). Separate from the web builder, and too close to the shops we learned from to give to sellers. Add more with `/rebuild-sites`; see [how it works](reference/rebuilt-templates/README.md) |
| Sample photos | Done for Indonesia. Thailand still has the older ones. Make or change one with `/render-photos`; see [how it works](docs/design/demo-photos.md) |
| Landing page with fee calculator | Built, not online. Its form saves nothing yet |
| Seller interviews | Everything is prepared. **No real seller interviewed yet** |
| Real app, Part 2: cart, payments, plans | Not started. Waits for about 15 interviews |

**The biggest open question** is whether sellers will move enough orders to their own store to pay for it. Only real interviews can answer that.

## What to read

Everyone: [CLAUDE.md](CLAUDE.md), then [why we did it this way](docs/handover/why.md). After that, only your part:

| You work on | Read |
|---|---|
| **Code** | [How the app is built](docs/engineering/architecture.md), [Part 1 report](docs/product/phase3-part1-report.md), the "Phase 3" half of [progress](docs/product/progress.md) |
| **Design** | [Design system](docs/design-system.md), [editor spec](docs/design/editor-spec.md), [templates](docs/design/template-framework.md), [languages](docs/design/localization.md) |
| **Research and business** | [Research summary](docs/research/summary.md), [personas](docs/research/personas.md), [business model](docs/strategy/business-model.md), [open decisions](docs/product/decisions-pending.md), and `docs/research/interviews/START-HERE.md` |

**Older documents can be out of date.** The newest entry in the Decisions log always wins, then the prototype. For example, older pages say "checkouts" where we now say "orders", and some items in the open decisions list are already settled. To run the app, use the steps below, not the ones in the Part 1 report: those are for the founder's laptop.

## Run the app on your computer

You need no cloud accounts and no keys from anyone. Install [Node.js 22.12 or newer](https://nodejs.org) and [Docker](https://www.docker.com), and have Docker open.

**1. Install**

```bash
npm install
```

**2. Start your own database**

```bash
docker run -d --name webbuilder-dev-db -p 127.0.0.1:54330:5432 -e POSTGRES_PASSWORD=postgres -v webbuilder-dev-db:/var/lib/postgresql/data postgres:17
```

**3. Make a file called `.env` in this folder** with these lines. They only work on your own computer, so they are not secret.

```
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:54330/postgres
DIRECT_URL=postgres://postgres:postgres@127.0.0.1:54330/postgres
BETTER_AUTH_SECRET=local-only-not-a-real-secret-0123456789abcdef
BETTER_AUTH_URL=http://localhost:3000
MEDIA_DRIVER=disk
MEDIA_DIR=.data/media
```

**4. Create the tables**

```bash
npm run db:migrate
```

**5. Start**

```bash
npm run dev
```

Open http://localhost:3000 and type any email address, such as `you@example.com`. The sign-in code appears in the terminal. After you publish, your store opens at `http://localhost:4321/s/<store address>`.

After restarting your computer, run `docker start webbuilder-dev-db` before step 5.

**Tests:** `npm run db:test:up`, then `npm test`. Run the first command again after every restart. Without it the database tests are skipped, so look for "skipped" in the result. For the browser tests, run `npx playwright install chromium webkit` once, then `npm run e2e`.

**Only the prototype?** `cd prototype && npm install && npm start`. It needs no database.

## Good first tasks

Putting the app online is not on this list: the founder has already started it.

| Part | Task |
|---|---|
| Code | Make GitHub also run the landing page's own tests. Today they only run by hand, with `npm test` inside `landing/` |
| Code | The small known problems in [progress](docs/product/progress.md): look for "Known, small, left for later" |
| Design | Try the app on a real iPhone and a mid-range Android, and list what feels wrong |
| Design | The Thai sample photos. First ask the founder whether Thailand comes now or later |
| Research | Get the Thai interview texts read by a native speaker, then plan the first interviews with the founder |
| Research | Go through the drafted emails to Stripe, Xendit and DOKU with the founder, who decides when they are sent. The answers decide how payments work |

## Working together

The rules are in [CLAUDE.md](CLAUDE.md) under "How to work in this repo". The three that matter most:

1. One branch per task, then a pull request. Nobody pushes straight to `main`. Merging can put things online, so the founder approves it.
2. The founder approves changes to the Decisions log.
3. Never put keys, customer names or interview notes in this repo.
