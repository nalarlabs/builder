---
name: onboard
description: Get a new teammate ready to work on this project. Asks what they'll work on, reads only the documents for that part, checks their setup and suggests a first task. Use when the user types /onboard, or says they are new here, just joined, or asks how to get started. For a returning teammate who asks "where are we", use /recap instead.
---

# /onboard: from fresh clone to first task

The person may not be technical. Use plain words and explain any term you can't avoid.

## 1. Check the version (silently)
1. Run `git status` and `git branch --show-current`. Never switch branches, pull or stash if there are uncommitted changes; say so instead.
2. Run `git fetch`, then read `START-HERE.md`.
3. If `landing/` or `docs/research/interviews/` is missing, the branches are not merged yet. Read `docs/handover/merge-plan.md`, and use the branch it names for the part they choose. Files that are only on another branch can be read with `git show origin/<branch>:<path>`.

## 2. Ask, in one go
- **What will you work on?** Code / Design / Research and business / Not sure yet
- **How do you like explanations?** Plain words / Technical is fine

If they already told you, don't ask again.

## 3. Read for their part
Always: the Decisions log in `CLAUDE.md`, and `docs/handover/why.md`. Then the row for their part in the "What to read" table of `START-HERE.md`. "Not sure yet": `docs/product/phase3-part1-report.md` and `docs/product/decisions-pending.md`.

Also run `git log --oneline -20 --all`. If it shows work newer than the "Last checked" date in `START-HERE.md`, trust the log and tell them which status lines look old.

## 4. Check their setup
Only check. Ask before installing, starting or creating anything.

| Check | How | Needed for |
|---|---|---|
| Node 22.12 or newer | `node -v` | Code, design |
| Docker is running | `docker info` | The app |
| `.env` exists | `test -f .env`. **Never open or print it** | The app |
| Packages installed | `test -d node_modules` | The app |
| Can push | `gh auth status`, if `gh` is installed | Everyone |
| Plugins | Compare this session's skills with step 3 of `docs/setup/1-SETUP-GUIDE.md` | Optional |

If `.env` is missing, point to "Run the app on your computer" in `START-HERE.md`. They make the file themselves. Never ask them to paste a key in the chat.

## 5. Show the result
At most 30 lines, in this order:
1. **The project**: 2 sentences.
2. **Where we are**: 3 to 5 bullets, for their part.
3. **Easy to get wrong**: 3 decisions or rules that matter for their part, each with its date from the log.
4. **Your setup**: a table, `Check | Status | What to do`. Only rows that need something. All fine → "Ready".
5. **First tasks**: 3 options for their part, your pick first, with one line on why. Leave out anything that is already done, or that someone has a branch or pull request for.

End by asking which task they want. Don't start one before they answer.

## Rules
- Change no files in the repo. Personal preferences go in your own memory, not in `CLAUDE.md`.
- Never present AI persona results as real seller evidence.
- Something is unclear or contradicts the log → say so. Don't guess.
