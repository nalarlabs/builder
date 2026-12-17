# Model plan: finishing big work without hitting usage limits

## Why the research kept hitting the limit
1. **"ultracode" means token cost doesn't matter.** It tells Claude to orchestrate with many agents and to verify adversarially. Every agent it starts inherits the main model, so many Opus agents run at once.
2. **Every subagent was a top-model agent.** The project agents were set to `model: inherit`, so they copied Opus 5.5 at its highest effort. Most research work is reading and note-taking, which a cheaper model does well.
3. **One huge task.** Phase 1 covers 6 countries × 7 topics. Done in one go, it reaches the limit before the synthesis step.

## The fix: a "smart lead + cheaper team" setup
| Role | Model | Effort | Used for |
|---|---|---|---|
| **Main session (lead)** | Opus 5.5, or Fable 5.2 | **High** (not Extra/Max) | Planning, judgment, the beachhead scorecard, build vs open source, checkpoint decisions |
| **Research/reading subagents** | **Sonnet 5.5** | Medium | Web sweeps, reading sources, writing notes, organizing facts into documents |
| **Mechanical subagents** | **Haiku 5.5** | Low | Link checks, reformatting tables, extracting numbers from pages |
| **Decision documents** | Opus | High | Market scorecard + beachhead, tech decision, final summary |

**What's already changed in the project:**
- All 4 project agents (`.claude/agents/*.md`) now use `model: sonnet`.
- The kickoff prompt has a new "Model & usage budget" section that tells the lead to delegate reading to Sonnet or Haiku and keep fan-out small.
- New saved workflow: `.claude/workflows/phase1-synthesis.js`. It turns the notes into the 7 final documents. 4 writers run on Sonnet; Opus is used only for market, tech options and the summary. It skips any document that's already finished.

## Practical rules
1. **Don't use "ultracode" for research.** Save it for short, high-stakes checks, like a final review of a finished document.
2. **Set the main session to High effort, not Extra or Max.** The higher levels think longer and use more of your limit on every turn.
3. **Split big work into sessions:** research notes → synthesis → review. Each step saves files, so a new session can continue from the files.
4. **Use the files, not the chat history.** If a session hits the limit, start a new one and say: *"Continue Phase 1. Check docs/research/ and docs/research/notes/ for what's done, and don't redo it."*
5. **Check usage before a big run:** see Settings → Usage in the app.

## How to finish Phase 1 now
Your research notes are about 90% done: 22 notes, about 94,000 words. What's left is mostly synthesis.

1. **Wait until the other session finishes writing notes**, or stop it. Its files were still changing.
2. Open a new Code session in `~/Documents/nalar/webbuilder` with **Opus 5.5 at High** effort.
3. Paste:

   > Run the saved workflow `phase1-synthesis` (`.claude/workflows/phase1-synthesis.js`). Then show me the Checkpoint 1 decisions from `docs/research/summary.md`.

   To run only some documents, say: *"Run phase1-synthesis with args `{ "only": ["payments", "competitors"] }`"*.

4. If the usage limit stops it partway, open a new session later and run it again. Finished documents are skipped automatically.
