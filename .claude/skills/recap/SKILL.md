---
name: recap
description: Short project recap in 3 sections (what I can do, how we work, where we are), showing only what changed since the last recap. Use when the user types /recap or asks "where are we", "catch me up" or "recap".
---

# /recap: where the project stands, in seconds

## 1. Gather (silently, no narration)
1. `git pull --rebase`. If it fails, say so in one line and continue with the local copy.
2. Read:
   - `CLAUDE.md`: the Decisions log.
   - `docs/setup/*`: the phase plan (`2-KICKOFF-PROMPT.md`), the model plan, and the "what you need to do, and when" tables.
   - `docs/product/progress.md`, if it exists (Phase 3 progress, known issues).
   - `git log --oneline -40`.
   - `.claude/agents/`, `.claude/skills/`, `.claude/workflows/`.
   - The skills and plugins listed in this session.
   - `docs/recap-state.md`: the last commit shown. If missing, this is the first recap: "Changed since last recap" covers the last ~10 commits.
3. New commits = `git log --oneline <last-commit>..HEAD`, ignoring commits that only touch `docs/recap-state.md`.

## 2. Show exactly these 3 sections, in this order

Every section is a table. Keep cells short (a few words).

**What I can do**: table `Command | What it does`.
- One row per project skill and workflow (`/name`).
- One row for project agents (names, comma-separated).
- One row per plugin: its 3–5 most useful commands in the first column, the plugin's area in the second.

**How we work**: one flow line, e.g. `Research → ✋ → Design → ✋ → Build → ✋ → Launch` (✋ = checkpoint), then a table `Role | Who | Model`, at most 3 rows (plans and decides, builds, reviews).

**Where we are**
- Table: `Phase | Status | Note`. Status is ✅ done, ⏳ in progress or next, ❌ blocked or not started. One line per phase (include Phase 2 interviews and Phase 3 slices as their own rows when relevant).
- **Changed since last recap**: table `What changed | Area`, max 5 rows, from new commits and new decisions. None → "Nothing new".
- **Needs you**: table `What | Why it matters`, max 3 rows: approvals, accounts, interviews, decisions waiting on the founder. None → "Nothing new".

## 3. Save state
Write `docs/recap-state.md`:
```
# Recap state
Last recap: <YYYY-MM-DD>
Last commit shown: <short-hash> <subject>
```
Use the newest commit shown in the recap (not a later commit that only saves this file).

## Writing rules (strict)
- Readable in a few seconds. About 30 lines total.
- No intro, no closing, no filler, no jargon. Plain words.
- Tables only (plus the one flow line). One row per item.
- Empty section → "Nothing new".
- Follow-up questions: answer in 3 lines or fewer unless the user asks for more.
