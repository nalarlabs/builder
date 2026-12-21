# Synthetic user study: how it was run

> **Synthetic feedback — confirm with real sellers.** None of these sellers is real.

Start with [BRIEF.md](BRIEF.md) (a few minutes), then [findings.md](findings.md) for detail.

## Status (2026-12-21): complete

| Step | Output | Status |
|---|---|---|
| 1. Personas | [personas/](personas/README.md): 12 cards, 6 Thailand and 6 Indonesia | Done |
| 2. Interview guide | [guide.md](guide.md) | Done |
| 3. Interviews | [sessions/](sessions/): one file per persona, with screenshots in `sessions/img/` | Done: all 12 sessions have all 6 blocks |
| 4. Findings | [findings.md](findings.md) | Done |
| 5. Area PRDs | [docs/product/prd/](../../product/prd/) (12 areas), linked from the end of [prd.md](../../product/prd.md) | Done, all marked "Draft — based on synthetic feedback" |
| 6. Brief | [BRIEF.md](BRIEF.md) | Done |

Incomplete sessions: none. Every file in `sessions/` has all six `<!-- block:... done -->` markers (setup, editor, products-phone, publish-checkout, pay-deliver, plans-trust). Areas without a PRD: none; all 12 areas had real findings.

**History.** The first run stopped on 2026-12-21 at the weekly usage limit, after 4 partial Thai sessions (ploy, pete, jay, ning). It then resumed in a fresh run that skipped every block already saved. For blocks after a restart, the persona agent first rebuilt the demo state so the next block started from a store like the one it had left.

## How the study was run

- **Local build, not the live link.** The deployed `workers.dev` address is not recorded in `docs/setup/5-DEPLOYMENT.md`, so the study used a local build of `prototype/` (`npm` build, then `vite preview` at http://localhost:4173/). No prototype code was changed.
- **One browser per persona.** Parallel agents can't share one browser, so a small headless Playwright session server ([tools/browse-server.mjs](tools/browse-server.mjs)) gave each persona its own isolated browser context with its own local storage. Phone-first personas ran at 390px, laptop personas at 1440px. The screen language was Thai or Indonesian, following the persona's country.
- **What the persona saw.** The persona agent got only its card text plus the screen: screenshots, visible text and the list of things it could tap. It was told not to read any repo file, so it never saw our docs, plans or decisions.
- **Setup clicks.** The persona agent also did the interviewer's setup clicks (Start an interview, demo settings, jumping to a step). These were interviewer-only steps: the sessions mark them as setup or prep, and they are not counted as product use. `guide.md` says the interviewer does them; in practice the persona agent did.
- **Blocks.** Each session grouped the 12 guide areas into 6 blocks: setup (onboarding + language), editor (+ templates), products + phone editing, publishing + checkout, payments + delivery, plans + trust. Each block was written to the session file as soon as it finished, so the run could resume after a stop.
- **Interviewer and persona were separate agents.** In each block the persona did the tasks and thought aloud. The interviewer then asked the guide questions and followed up, up to 3 rounds, when an answer was vague or surprising.
- **Scale and model.** 4 sessions ran at a time. Interviews used Sonnet at medium effort. The workflow script is [tools/study-workflow.js](tools/study-workflow.js).
- **Data.** Only the prototype's own demo data and stock pictures. No real seller data or photos, no accounts, no paid services.

## Caveats

- These are AI role-plays built from our own research. They can echo our assumptions. Counts say how many personas hit something, not how many sellers would.
- Some test-rig quirks look like product bugs (for example "View store" opens a new tab the rig did not follow). They are labelled in [findings.md](findings.md).
- The store state carried over between blocks, so a few tasks started from a different state than the guide expected. Details are in the method note at the top of [findings.md](findings.md).
- One task ("change the price text in the first section") was badly worded. Re-word it before the real interviews.
