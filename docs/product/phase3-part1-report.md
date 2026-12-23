# Phase 3, Part 1: report

2026-12-23. Branch `phase3-part1`. How it is built: [architecture.md](../engineering/architecture.md). Diary and all small choices: [progress.md](progress.md).

## What works
- Sign up with an email code, answer six questions, choose one of 3 suggested looks.
- Editor: move, add, hide, copy and delete sections; write on the page; layouts; colours and fonts; undo and redo; saves by itself; preview; all 24 templates.
- Phone editing: change only, second tap writes, ready-made sections can be switched on.
- Products: options, prices, stock, up to 9 photos, order, hide, delete.
- Publish, the last 10 versions with pictures, "Restore and publish".
- Live store: home, all products, product page, chat button to LINE or WhatsApp with the product name and link.
- Editor in English, Thai and Indonesian. A store can have one extra language.

## What was really tested
| What | How |
|---|---|
| The whole path, one Thai and one Indonesian seller | Chrome and WebKit (close to Safari), 1440 and 390 wide |
| Sections, layouts, style, templates, undo, two windows, lost connection | Browser tests, both browsers |
| 9 photos, options, stock, hide, delete, photo location removed | Browser tests, both browsers |
| Nothing public before Publish, versions, restore, fixed address, link previews | Browser tests, both browsers |
| Very long names, no photos, 1 and 100 products, slow network, another seller's store | Browser tests |
| Sign-in codes can't be printed in production | `npm run test:production` |
| The real dev database and photo bucket | One run with two made-up shops |
| A clean copy of the branch: install, checks, build, prototype build | Done by hand on this laptop |

## Speed of store pages
Built for production, as a mid-range phone on slow 4G. All inside the limits.

| Page | Size | Script | Biggest part shows after |
|---|---|---|---|
| Thai home | 289 KB | 2.7 KB | 0.9 s |
| Indonesian home | 413 KB | 2.7 KB | 2.0 s |
| Limit | 1,000 KB | 75 KB | 2.5 s |

Measured before the last review fixes, which only made pages lighter. Measured on this laptop, so without the trip to Cloudflare and the database.

## What doesn't work yet
- Nothing is online. No deploy was tried.
- No real emails: without an email service, codes appear only in the terminal.
- Real phones were not tested. WebKit on a computer is close to Safari, not the same.
- GitHub's own check results were not seen from here.
- On this laptop saving takes 3 to 6 seconds with `npm run dev`, because the dev database is far away (about 200 ms per question). It is quick with a database nearby.
- Buyers' pages are not kept in Cloudflare's cache yet; every visit reads the database.
- Old versions are never removed. Colours come from the 24 templates; no own colours yet.

## Reviews
| Review | Found | Now |
|---|---|---|
| Security (sign-in, uploads, store access) | No blockers | The 2 "should fix" and 3 small ones fixed; 3 small ones logged |
| Shop owner test (made-up Thai and Indonesian sellers) | 2 blockers, 8 to fix, 5 small | Blockers and the 8 fixed; 3 of the small ones fixed |
| Design review | 2 blockers, 6 to fix, 7 small | Blockers fixed; 5 of the 6 fixed; the "Order via LINE" wording is your choice |

The reviewers were AI helpers, not real sellers.

## Open it on your laptop
```bash
cd /Users/fandika/Documents/nalar/webbuilder && git switch phase3-part1 && npm install
```
```bash
npm run dev
```
Then open http://localhost:3000. Type any email; the code appears in the terminal. Two ready shops: `ploy@example.com` and `sekar@example.com`.

## What needs you, in order
1. **Vercel**: make the project from this repo, folder `apps/editor`, and add the variables. Only `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `STOREFRONT_URL` and the four `R2_` ones are needed to start.
2. **Email service** (Resend is built in): account, sender domain, then `RESEND_API_KEY` and `EMAIL_FROM`. Without it nobody can sign in on Vercel.
3. **Cloudflare store project** `builder-storefront`, folder `apps/storefront`, with a Hyperdrive link to the database named `HYPERDRIVE`. The store can't reach Supabase without it. Use a separate database login that may only read live stores.
4. **Photos**: a public address for the bucket (`R2_PUBLIC_URL`).
5. **Domain** for stores (`STORE_ROOT_DOMAIN`). Until then stores open at `/s/<address>`.
6. Add the new names to `.env.example`: `RESEND_API_KEY`, `EMAIL_FROM`, `STOREFRONT_URL`, `MEDIA_BASE_URL`, `STORE_ROOT_DOMAIN`, `R2_PUBLIC_URL`. I'm not allowed to open that file.
7. Try it on a real iPhone and a mid-range Android, and one native read of the Thai and Indonesian words.

## Choices to check
- Product and setting changes also wait for Publish.
- Restore brings back the old design but keeps today's products and prices.
- The store address can't change after the first publish. The country can't change after sign-up.
- One store per seller, at most 500 products.
- The footer says "Made with ProSeller", the prototype's working name.
- An "About us" part without text, and "Shop by type" without your own photos, stay hidden from buyers. The tiles open all products; there are no product groups yet.
- The chat button says "Order via LINE" / "Pesan via WhatsApp", as in the prototype.
