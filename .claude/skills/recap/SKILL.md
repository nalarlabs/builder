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

**What I can do**
- Project skills and workflows, one line each: `/name` → what it does.
- Project agents as one line (names, comma-separated).
- Plugin skills: one line per plugin, its 3–5 most useful commands.

**How we work**
- One flow line, e.g. `Research → Design → Build → Test → Launch`, with checkpoints marked.
- At most 3 bullets on sessions: model per role, who builds, who reviews.

**Where we are**
- Table: `Phase | Status | Note`. Status is ✅ done, ⏳ in progress or next, ❌ blocked or not started. One line per phase (include Phase 2 interviews and Phase 3 slices as their own rows when relevant).
- **Changed since last recap**: max 5 bullets, from new commits and new decisions. None → "Nothing new".
- **Needs you**: max 3 bullets: approvals, accounts, interviews, decisions waiting on the founder. None → "Nothing new".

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
- One line per item. Bullets and tables only.
- Empty section → "Nothing new".
- Follow-up questions: answer in 3 lines or fewer unless the user asks for more.
