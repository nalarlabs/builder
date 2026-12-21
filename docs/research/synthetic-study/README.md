# Synthetic user study: status and method

> **Synthetic feedback — confirm with real sellers.** None of these sellers is real.

## Status (2026-12-21): stopped partway, usage limit

The run stopped when the account's **weekly usage limit** ran out. The limit resets on **Dec 24, 3 pm New York time**.

| Step | Status |
|---|---|
| 1. Personas (`personas/`, 12 cards, 6 TH and 6 ID) | Done |
| 2. Interview guide (`guide.md`) | Done |
| 3. Interviews (`sessions/`) | **4 of 12 started, none finished**, all from Thailand: ploy, pete and jay did 4 of 6 blocks, ning did 3 of 6. Payments + delivery and plans + trust were not reached. No Indonesian sessions ran. |
| 4. Findings | Not started |
| 5. Area PRDs (`docs/product/prd/`) | Not started |
| 6. BRIEF.md | Not started |

No findings, PRDs or brief were written from this partial data on purpose. Only 4 Thai personas got as far as checkout, so a brief written now would ignore Indonesia, payments, pricing and trust.

Block 3 for ning (publish + checkout) was recorded but never saved to her file. A resumed run gets it back from the workflow cache.

## How to resume (after the limit resets)

1. Build and serve the prototype: `cd prototype && npx vite build && npx vite preview --port 4173 --strictPort`.
2. Start the browser server: `node docs/research/synthetic-study/tools/browse-server.mjs` (it uses Playwright from `spikes/editor/node_modules`).
3. In Claude Code, re-run the workflow script `tools/study-workflow.js`. If the original run is still available, resume it (run id `wf_558b274b-c51`). Otherwise run it fresh. Each session reads its file first and skips the blocks already marked `<!-- block:KEY done -->`, so finished work is not repeated. Persona cards and the guide are kept if they already exist.

Cost note: the stopped run used about 14.6M subagent tokens for 165 agent calls. That covered roughly 15 session blocks out of 72. Before finishing the remaining 57 blocks, think about cutting cost: fewer follow-up rounds, or 3 blocks per session instead of 6.

## Method and choices made overnight

- **Local build, not the live link.** The deployed `workers.dev` address isn't written down in `docs/setup/5-DEPLOYMENT.md`, so the study used a local build of `prototype/` (served by `vite preview`). No prototype code was changed.
- **Its own browser per persona.** Parallel agents can't share one browser, so a small headless Playwright server (`tools/browse-server.mjs`) gives each persona its own isolated browser context, with its own local storage. Laptop personas used 1440px and phone-first personas 390px. The screen language was Thai or Indonesian, following the persona's country.
- **What the persona sees.** The persona agent got only its card text plus the screen: screenshots, visible text and the list of things it could tap. It was told not to read any repo file.
- **Setup clicks.** The persona agent also did the interviewer's setup clicks (Start an interview, demo settings, jumping to a step), and was told they aren't part of the product. `guide.md` says the interviewer does these; in practice the persona agent did them.
- **Blocks.** Sessions grouped the 12 areas into 6 blocks: setup (onboarding + language), editor (+ templates), products + phone editing, publishing + checkout, payments + delivery, plans + trust.
- **Interviewer and persona were separate agents.** For each block the persona did the tasks and thought aloud. The interviewer then picked 5–8 neutral questions and asked up to 3 rounds of follow-ups.
- **Scale and model.** 4 sessions ran at a time, on Sonnet at medium effort.
- **Data.** No real data, photos, accounts or paid services were used.
