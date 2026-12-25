---
name: rebuild-sites
description: Use when the user types /rebuild-sites, or gives one or more website addresses and wants them rebuilt as Nalar pages, studied as references, or added to the reference template page. Also for "do the same for these sites" or "here are the next websites".
---

# /rebuild-sites: turn a list of websites into customizable Nalar pages

**Input:** website addresses. **Result:** each site rebuilt with the same design, our brand, words and photos, switchable colours, letters and layouts, and the action pages it lacks, on the reference template page (`http://localhost:5200`).

**The one rule: keep the design as it is.** The founder's words: "Keep as-is, no need to revamp the design into a template. Just make it customizable." A redesign, a simplified version or an existing store template is the wrong answer, however good it looks.

Everything lives in `reference/rebuilt-templates/` (shared through GitHub, which is public). Paths below start there.

| File | What it is |
|---|---|
| `kit/README.md` | Contract for one site: files, what is customizable, never-take rules, lessons |
| `kit/HELPER.md`, `kit/REVIEW.md` | Briefs for the building and the comparing agent |
| `kit/capture.cjs`, `sheet.cjs`, `compare.cjs`, `check.cjs`, `walk.cjs`, `try.cjs`, `all.sh`, `cards.mjs`, `publish.mjs`, `public-test.cjs` | Tools; the first line of each says how to use it |
| `.claude/workflows/rebuild-sites.js` (repo root) | Build, compare, fix: up to 4 comparisons per site |

## Steps
1. **Set up.** Is `http://localhost:5200` answering? If not, start `node kit/serve.mjs` in the background and leave it running. First time on this computer: `npm install` in the project folder, `npx playwright install chromium`, and `npm install` in `photo-studio/` (new photos: finish them with the `/render-photos` skill, on any computer with Blender). Give each site an id that is free in `sites/`: a two-word name for its look, such as `plum-sofa`, never the shop's name, because the repository is public. `order` numbers come after step 3: highest `order` in `sites/*/design.json` + 1, only for the sites you will build.
2. **Capture.** `node kit/capture.cjs <id> <url> <id> <url> ...` in the background (about 1 minute per 5 sites). Read-only: decline cookies, close newsletter windows.
3. **Look at the pictures yourself**, `node kit/sheet.cjs <id> ...`, plus `stop` in each `.captures/<id>/info.json`. For each site decide:
   - *Refuses automated visitors, or needs a login*: leave it out, tell the user, offer to work from their own full-page screenshots. Do not try another browser or disguise. If they send some: save them as `.captures/<id>/home-top.jpg`, `home-see-01.jpg` ... and `phone-top.jpg`, and say in the `note` that the live site must not be opened.
   - *Asks for age*: do not answer it. If the page still shows behind the question, build from that and say so. If the question hides the page, leave the site out as above.
   - *Popup or half-loaded motion in the pictures*: capture again (`WAIT=9000 node kit/capture.cjs ...`).
   - *Sells something we should not show* (vapes, alcohol, medicine, weapons, adult): keep the design, change the products to something harmless, and say so.
   - *Is about people* (artists, models): still life in their place.
   Write these choices as a one- or two-sentence `note` per site, with the kind of business, what is special in its motion, and which buttons it probably lacks.
4. **Build with agents.** Calling this skill is the user's yes to many agents. Run the Workflow tool with `name: 'rebuild-sites'` and `args: {root:'<full path of the project folder>', scratch:'<scratchpad>', sites:[{id,url,order,note}]}` (real JSON). For 1 or 2 sites it is the same call. Expect the photo queue (about 1 picture a minute) to set the pace. If it stops halfway (usage limit), run `kit/check.cjs` for each site and start it again with `state:'built'` for sites where every page exists and `state:'started'` for sites with some files, unfinished ones first; nothing is lost. No Workflow tool in the session: start one agent per site with the same three briefs, build then compare then fix, at most 13 at a time.
5. **Look yourself.** Agents grade kindly. Read `open`, `lost` and the last `reviews` in the result: those sites are not done until you have fixed their notes. For every site open `shots/<id>-home-*.jpg`, `shots/<id>-phone-*.jpg` and `shots/<id>-pages.jpg`, and fix what still looks off.
6. **Add and test.** `node kit/cards.mjs` (list page), then `bash kit/all.sh <ids>`: every site needs "0 problems" and 0 fails. Look at the list page at 1440, 820 and 390. After any change in `kit/`, run `bash kit/all.sh` for all sites.
7. **Report** simply: the link, a table with one line per site (name, what it does, how close), sites left out and why, what is not the same, and that these pages are too close to their originals to give to sellers. Add new lessons to `kit/README.md`.
8. **Share.** Work on a branch and open a pull request (rules in `CLAUDE.md`). Add only your own `sites/<id>/`, `thumbs/<id>.webp`, `templates.js`, new photo sets and kit changes. `.captures/`, `shots/`, `final/` and `drafts/` are ignored by git and must stay so: they show other shops.
9. **Online copy** (https://nalar-templates.vercel.app, open to anyone with the link, hidden from search engines). Ask the founder first, unless their message already asks for it. It needs access to the founder's Vercel account; without it, stop at the pull request and ask them to update it. No agent may be changing a site you publish: leave those out with `SKIP=id,id`.
   - `node kit/publish.mjs` makes the clean copy in `.public/`. It must report no leftovers. Never deploy the whole folder.
   - `ROOT=$PWD/.public PORT=5210 node kit/serve.mjs` in the background, then `node kit/public-test.cjs http://localhost:5210`: 0 problems before going on. Stop that server afterwards.
   - `cd .public && vercel deploy --prod --yes --project nalar-templates --scope fandika-ikhsans-projects`, then `node kit/public-test.cjs https://nalar-templates.vercel.app`.

## Mistakes to avoid
| Tempting | Do instead |
|---|---|
| "I'll improve it a little" | Same sections, order, sizes, motion |
| Adding our existing store templates to the page | Only rebuilt references go there |
| Trusting "ALL OK" from the checker | It cannot see ugliness: look at the pictures |
| Inventing reviews, awards, client names to fill a section | Honest placeholder in the same shape |
| Calling a half-done motion in a test picture a bug | `kit/walk.cjs` first |
