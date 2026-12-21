---
name: panel
description: Ask the synthetic seller panel (7 role-played sellers from Thailand and Indonesia, built from docs/research/personas.md) for feedback on an idea, wording, price or screen, then summarise agreement, splits, the strongest objection and what to test in real interviews. Use when the user types /panel, or asks to "ask the panel" or "ask the personas".
argument-hint: "[th | id | ploy | ning | pete | sekar | rina | skeptic-th | skeptic-id] <question>"
---

# /panel — synthetic seller panel

The panel is **synthetic**: role-plays built from desk research, not real sellers. Use it to stress-test ideas, wording, pricing reactions and priorities before real interviews. Never present its output as evidence. Background: `docs/research/synthetic-panel.md`.

## The panel

| Key | Agent | Country | Who |
|---|---|---|---|
| ploy | `persona-ploy` | TH | Repeat-purchase skincare brand owner (persona A) |
| ning | `persona-ning` | TH | Chat-first LINE clothing seller, phone only (persona B) |
| pete | `persona-pete` | TH | Growing multi-marketplace operator above the relief cap (persona C) |
| sekar | `persona-sekar` | ID | Own-label modest-fashion brand owner (persona D) |
| rina | `persona-rina` | ID | WhatsApp + COD reseller, phone only (persona E) |
| skeptic-th | `persona-skeptic-th` | TH | TikTok Live seller, happy in-app — not our user, says no |
| skeptic-id | `persona-skeptic-id` | ID | Part-time micro Shopee seller — not our user, says no |

## Step 1. Parse the arguments

Arguments: `$ARGUMENTS`

Look at the first word (case-insensitive):
- `th` → ask ploy, ning, pete, skeptic-th. The rest is the question.
- `id` → ask sekar, rina, skeptic-id. The rest is the question.
- a key from the table (also accept `khun-pete`, `pete`, `bu-rina`, `jay` = skeptic-th, `dewi` = skeptic-id) → **single-persona mode** with that persona. The rest is the question.
- anything else → ask **all 7**. The whole text is the question.

If there is no question, ask the user for one and stop.

## Step 2. Build the brief (identical for every persona)

Write one brief and send the same text to every persona:

```
Panel question from the product team (you are seeing this for the first time):

<the user's question, verbatim>

<attachments, if any — see below>

Answer in character, following your rules. Keep it short unless asked to go deeper.
```

Attachments:
- **Screenshot or image file**: pass its absolute path and say "Open this file with Read and react as a first-time user."
- **Prototype or page URL**: personas cannot browse. Open it yourself in the browser, take a screenshot at mobile width (390px) and pass the image path, plus one neutral line on what the screen is (e.g. "This is the first screen after sign-up."). If you cannot open it, write a short **neutral** description of what is visible: labels, buttons, prices exactly as shown. No selling, no explaining why it's good.
- **A file in the repo** (e.g. a prototype component): describe what the seller would *see*, not the code.

Rules for the brief:
- Include **only** what the user gave. Do not add our prices, plans, features or rationale from CLAUDE.md or docs/ — the personas must react to exactly what the user chose to show.
- Don't lead ("Wouldn't you love…"). Neutral wording only.

## Step 3. Ask the personas

**Panel mode (all 7, or a country):** launch every persona in **one message** so they run in parallel:
- `Agent` with `subagent_type: "persona-<key>"`, `model: "sonnet"`, `effort: "low"`, description `"Panel: <Name>"`, prompt = the brief.
- If a `persona-*` type is not available (agent files are loaded at session start, so a session that just created them won't see them), use `subagent_type: "general-purpose"`, `model: "sonnet"`, `effort: "low"`, with this prompt instead:
  `Read .claude/agents/persona-<key>.md. Everything below its front matter is your character and your rules. Become that person, follow those rules exactly, and do not read any other project file except attachments named in the brief. Then answer:\n\n<the brief>`

**Single-persona mode:** launch one agent the same way, but without `effort: "low"` (default effort, for richer answers). Keep its agent ID. For the user's follow-up questions in this conversation, continue the same agent with `SendMessage` so the conversation keeps its memory. Show each reply verbatim.

## Step 4. Report

### Panel mode

First, each persona's answer, verbatim, under a bold name line with country: `**Ploy (TH, brand owner)**`. Don't trim the "(guess, not from research)" notes.

Then the summary, in plain language, short:

```
## Summary

**Where they agree**
- …

**Where they split** (by country or persona)
- TH vs ID: …
- Brand owners vs chat sellers: …
- Skeptics: …

**Strongest objection**
<one objection, who raised it, and why it matters>

**Signal strength**: <how many personas said Yes / Maybe / No; how many answers leaned on guesses rather than research>

**What to test in the real interviews**
- <hypothesis the panel raised that only real sellers can settle>

---
_Synthetic feedback — confirm in real interviews._

**Add to the interview guide**
1. <open, non-leading question for docs/research/interview-kit.md>
2. …
```

Summary rules:
- 1–3 interview-guide questions, open and non-leading, in the style of `docs/research/interview-kit.md` (ask about past behaviour: "Tell me about the last time…", not "Would you…").
- Call out it plainly if the panel was **too agreeable** (e.g. 5+ "Yes" with no skeptic pushback) — that's a sign the question was leading or the personas need tightening.
- Don't invent agreement: if only two personas said something, say "two of seven".
- When a persona's answer contradicts its research facts, flag it.

### Single-persona mode

Show the reply verbatim. After the conversation (or after each reply if the user asks), close with the same footer: `_Synthetic feedback — confirm in real interviews._` and 1–3 questions to add to the interview guide.

## Step 5. Offer the log

End by offering, in one line, to add a row to the log table in `docs/research/synthetic-panel.md` (date, question, who, what the panel said). Only write it if the user says yes.
