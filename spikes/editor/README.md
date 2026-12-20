# Editor spike (tech-options.md section 10)

Install once: `cd spikes/editor && npm install && npx playwright install chromium && npm run images`

| Part | Command |
|---|---|
| Check schemas/theme | `npx -w shared tsx src/check.ts` |
| Next storefront | `cd storefront-next && npm run build && npm start` (port 3100; routes `/`, `/th`, `/s/store-a`) |
| Astro storefront | `cd storefront-astro && npm run build && npm run preview` (port 3200) |
| JS/total bytes | `node scripts/measure.mjs http://localhost:3100/ next` |
| Lighthouse mobile | `node scripts/lh.mjs http://localhost:3100/ next 3` |
| Screenshots 390/1440 | `node scripts/screens.mjs <url> <name> [css-selector]` -> `results/<name>-390.png`, `-1440.png` |
| Pixel diff | `node scripts/diff.mjs a.png b.png [diff.png]` (prints `{diffPct}`; also `import { diffPng } from "./scripts/diff.mjs"`) |
| OpenNext local | `cd storefront-next && npx opennextjs-cloudflare build && npx opennextjs-cloudflare populateCache local && npx wrangler dev --local --port 8788`, then `curl -XPOST "localhost:8788/api/revalidate?store=store-a"` |

Results: `results/day1.md`. Ports used: 3100, 3101, 3200, 8788 (not 5173-5175).
