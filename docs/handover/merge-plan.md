# Merge plan: making `main` the real current version

Written 2026-12-23. **Nothing here has been done yet.** The founder approves before each merge. Delete this file when every step is done.

## Why

`main` only has the prototype. The real app and three other pieces of work sit on their own branches, so a newcomer who clones the repo sees an old version.

| Branch | What is in it | Goes in |
|---|---|---|
| `phase3-part1` | The real app: sign-up, editor, products, publish, live store | With `nalar-photos`, which contains all of it |
| `nalar-photos` | The real app plus our own sample photos for Indonesian stores | First |
| `interview-pack` | Everything for the seller interviews | Second |
| `landing-page` | Landing page with the fee calculator | Third |
| `handover` | This folder, `START-HERE.md`, `/onboard`, new rules in `CLAUDE.md` | Last |
| `prototype-v1`, `template-gallery` | Already in `main` | Nothing to do |

**Your friend wants to start before the merges?** They can read everything and run the app from this branch:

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

Not tested: GitHub's own checks, real phones, and anything online.

## Steps

### 1. Fix GitHub's automatic checks

Every check of the real app on GitHub has failed after 0 seconds. The file `.github/workflows/ci.yml` can't be read, so no test ever started. The mistake is in its last lines. Replace this:

```yaml
        with: { name: browser-tests-${{ matrix.browser }}, path: playwright-report, retention-days: 7 }
```

with this:

```yaml
        with:
          name: browser-tests-${{ matrix.browser }}
          path: playwright-report
          retention-days: 7
```

Do it on `nalar-photos`. The first real run on GitHub may still find problems that don't show on a laptop.

### 2. Save the go-live work

It exists only on the founder's laptop, in the `webbuilder-photos` folder, not committed:

- `scripts/live-setup.mjs`, `scripts/live-deploy.mjs` and `scripts/live.json` (names and addresses, no keys)
- a change to `apps/storefront/cloudflare.config.ts`

Commit these on `nalar-photos` too.

### 3. Merge, one pull request at a time

1. `nalar-photos` → `main`. Wait for green checks.
2. `interview-pack` → `main`
3. `landing-page` → `main`. GitHub doesn't run this folder's own tests yet, so run `npm test` inside `landing/` by hand.
4. `handover` → `main`

**What goes live:** nothing, as far as we can see. No branch changes `prototype/`, the Vercel project `builder-editor` is not connected to GitHub (checked 2026-12-23), and the store app is not online. In Cloudflare, check that no other project is connected to this repo.

### 4. Tidy up

- Delete the merged branches, after the founder says yes. **Keep `template-gallery`** until the interviews use another link: its preview link is the one in the interview pack. Remove their extra folders on the laptop first (`git worktree remove`).
- In GitHub, protect `main`: changes only by pull request, and only with green checks.

## Undo

Each step is one pull request, so GitHub's **Revert** button on that pull request takes it back.
