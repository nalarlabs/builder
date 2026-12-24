# Merge plan: making `main` the real current version

Written 2026-12-23. **The real app and the interview pack are in `main` now** ([pull request 1](https://github.com/nalarlabs/builder/pull/1) and [2](https://github.com/nalarlabs/builder/pull/2)). Next: `landing-page`. The founder approves before each merge. Delete this file when every step is done.

## Why

`main` only had the prototype. The real app and the interview pack are in now; the landing page and these handover pages still sit on their own branches.

| Branch | What is in it | Goes in |
|---|---|---|
| `phase3-part1` | The real app: sign-up, editor, products, publish, live store | Done, with `nalar-photos` |
| `nalar-photos` | The real app plus our own sample photos for Indonesian stores | Done |
| `interview-pack` | Everything for the seller interviews | Done |
| `landing-page` | Landing page with the fee calculator | Third |
| `handover` | This folder, `START-HERE.md`, `/onboard`, new rules in `CLAUDE.md` | Last |
| `prototype-v1`, `template-gallery` | Already in `main` | Nothing to do |

**Your friend wants to start before the other merges?** They can read everything and run the app from this branch:

```bash
git clone --branch handover https://github.com/nalarlabs/builder.git
```

## Rehearsal

On 2026-12-23 the first four branches were merged in a throwaway copy, with the fix from step 1 added.

| Check | Result |
|---|---|
| Conflicts between branches | None |
| Types and lint | Pass |
| App and package tests | 242 pass |
| Landing page tests | 47 pass |
| Builds: both apps and the prototype | Pass |
| Sign-in codes can't be printed in production | Pass |
| Browser tests, Chrome and WebKit (close to Safari) | 76 pass, 20 skipped, 0 fail |

Not tested in the rehearsal: GitHub's own checks, real phones, and anything online.

## Steps

### 1. Fix GitHub's automatic checks (done on `nalar-photos`)

Every check of the real app on GitHub had failed after 0 seconds. The file `.github/workflows/ci.yml` couldn't be read, so no test ever started. The mistake was in its last lines. This:

```yaml
        with: { name: browser-tests-${{ matrix.browser }}, path: playwright-report, retention-days: 7 }
```

became this:

```yaml
        with:
          name: browser-tests-${{ matrix.browser }}
          path: playwright-report
          retention-days: 7
```

The first real runs on GitHub then found one real bug: on a slow phone, an email typed before the page was ready disappeared. Fixed, with a test. Three mistakes in the tests themselves were fixed too.

### 2. Save the go-live work (done on `nalar-photos`)

It existed only on the founder's laptop:

- `scripts/live-setup.mjs`, `scripts/live-deploy.mjs` and `scripts/live.json` (names and addresses, no keys)
- a change to `apps/storefront/cloudflare.config.ts`

Since then a first test version of the editor and the stores is online. It is updated by hand with `scripts/live-deploy.mjs`.

### 3. Merge, one pull request at a time

1. `nalar-photos` → `main`. Done, all four checks green.
2. `interview-pack` → `main`. Done, all four checks green.
3. `landing-page` → `main`. GitHub doesn't run this folder's own tests yet, so run `npm test` inside `landing/` by hand.
4. `handover` → `main`

**What goes live:** nothing, as far as we can see. No branch changes `prototype/`, and the online test version of the app is updated by hand, not from `main`. The first merge left the online prototype as it was. In Cloudflare, check that no other project is connected to this repo.

### 4. Tidy up

- Delete the merged branches, after the founder says yes. **Keep `template-gallery`** until the interviews use another link: its preview link is the one in the interview pack. Remove their extra folders on the laptop first (`git worktree remove`).
- In GitHub, protect `main`: changes only by pull request, and only with green checks.

## Undo

Each step is one pull request, so GitHub's **Revert** button on that pull request takes it back.
