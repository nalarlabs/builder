# Landing page

Static page in Thai, Indonesian and English with a marketplace fee calculator. Draft: not live.

```bash
npm install
npm start
```

Then open http://localhost:4400/ (or `/th/`, `/id/`, `/en/`).

| To do this | Look here |
|---|---|
| Change the product name, draft strip or site address | `src/site.config.ts` |
| Change words | `src/i18n/th.ts`, `id.ts`, `en.ts` |
| Change a fee | `src/data/fees.ts` and `docs/fees.md` |
| See the message choices | `docs/angles.md` |
| See what must be decided before launch | `docs/before-launch.md` |
| Retake template screenshots | `scripts/screenshots.mjs` |

Checks: `npm test` (calculator), `npm run check` (types), `npm run test:browser` (Chrome and WebKit; run `npx playwright install chromium webkit` once).

Fonts: Inter and Noto Sans Thai, both SIL Open Font License, served from this site.
