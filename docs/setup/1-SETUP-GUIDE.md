# Web Builder: Claude Code Setup Guide

Follow these steps once, in order. When you're done, paste the prompt from `2-KICKOFF-PROMPT.md`.

---

## Step 0: Install the prerequisites (about 15 min)

| Tool | Why | How |
|---|---|---|
| **Node.js LTS** (v22+) | Runs the web app and the Playwright browser tool | https://nodejs.org → download the LTS installer |
| **Git** | Version history; Claude commits its work | macOS: run `xcode-select --install` in Terminal |
| **GitHub account + `gh` CLI** | Repository, pull requests, code review | `brew install gh` then `gh auth login` |
| **Claude desktop app** (Code tab) | Where you run Claude Code | You already have this |

Check that everything works:

```bash
node -v && git --version && gh --version
```

---

## Step 1: Create the project folder

1. Create a folder for the project, e.g. `~/Documents/nalar/webbuilder`.
2. Copy **everything inside `starter-kit/`** into that folder, including the hidden `.claude/` folder and the `.mcp.json` file. In Finder, press `Cmd + Shift + .` to show hidden files.
3. Ask your friend for the **landing page** and put it in the project:
   - If it's code, copy it to `reference/landing-page/`.
   - If it's a live URL, write the URL in `CLAUDE.md` under "Reference material".
   - If it's a Figma file, put the Figma link there.
4. Turn the folder into a git repository:

```bash
cd ~/Documents/nalar/webbuilder && git init && git add -A && git commit -m "Starter kit"
```

5. In the Claude desktop app, start a **new Code session** and choose this folder.

Your folder should look like this:

```
webbuilder/
├── CLAUDE.md                  ← project memory: Claude reads this every session
├── .mcp.json                  ← project tools (Playwright browser, Figma)
├── .claude/
│   ├── settings.json          ← shared permissions
│   └── agents/                ← specialist subagents
│       ├── market-researcher.md
│       ├── ux-researcher.md
│       ├── ui-reviewer.md
│       └── qa-tester.md
├── docs/
│   └── design-system.md       ← colors, fonts and spacing from the reference style
└── reference/                 ← landing page, screenshots, anything to match
```

---

## Step 2: Choose the model and effort

In the Code session, open the **model picker** next to the message box:

| Phase | Model | Effort | Why |
|---|---|---|---|
| Research + PRD + design (phases 1–2) | **Claude Fable 5.2**, Anthropic's most capable widely released model | **High** | Deep reasoning, long research, fewer weak conclusions |
| Building (phase 3) | **Fable 5.2** or **Opus 5.5** | High | Fable is strongest. Opus 5.5 costs about half as much and is still excellent at coding. |
| Small fixes and tweaks | **Sonnet 5.5** | Medium | Fast and inexpensive |

- If Fable 5.2 doesn't appear in your picker, use **Opus 5.5** at **High** effort.
- Leave **Fast mode** off. It costs more and you don't need the speed here.
- Higher models use your team's usage limits faster. Check usage in Settings → Usage.

---

## Step 3: Install plugins (skills bundles)

In the Claude Code session, type `/plugin` and install these from the **official Anthropic marketplace**:

| Plugin | What it adds | Phase |
|---|---|---|
| **frontend-design** | Polished, non-generic UI. The most-installed Claude skill. | 2, 3 |
| **Product Management** | `write-spec` (PRD), `competitive-brief`, `synthesize-research`, `roadmap-update` | 1, 2 |
| **Design** | `design-system`, `design-critique`, `ux-copy`, `accessibility-review`, `design-handoff` | 2, 3 |
| **Engineering** | `architecture`, `system-design`, `testing-strategy`, `code-review`, `deploy-checklist` | 3 |
| **feature-dev** (optional) | A structured 7-step workflow for building each feature | 3 |

You may already have seen install cards for the first four in the chat. Installing from those cards works too.

Already built into Claude Code (nothing to install): **deep research**, `/code-review`, `/security-review`, `/simplify`, web search, the built-in browser, subagents, and Plan mode.

---

## Step 4: Connect connectors

Connectors on your claude.ai account (Settings → Connectors) are also available in your Claude Code sessions.

| Connector | Use | Status |
|---|---|---|
| **Figma** | Read designs, create wireframes, check that code matches the design | ✅ Connected |
| **Google Drive / Docs** | Read the landing page copy, share research docs | ✅ Connected. Use a work folder (see the earlier advice about personal accounts). |
| **Shopify** | Study how Shopify's theme editor structures sections and blocks; create a test store | ✅ Connected. Read-only use for research. |
| **GitHub** | Pull requests and issues | Use the `gh` CLI from Step 0 |
| **Supabase** | Database + login + storage (phase 3) | Connect later, when the build starts |
| **Vercel** | Deploy previews (phase 3) | Connect later |

**Project tools in `.mcp.json`** (already in the starter kit):
- **Playwright:** Claude opens your editor in a real browser, clicks, drags, and takes screenshots to test the user experience. Claude Code asks you to approve it the first time. Choose "Allow".
- **Figma (remote):** the same Figma access, shared with any teammate who opens this repo.

Type `/mcp` in the session to check that both show as **connected**.

---

## Step 5: Subagents (already in the starter kit)

Subagents are specialists the main Claude delegates to. Each works in its own context, so the main conversation stays focused.

| Agent | Job |
|---|---|
| `market-researcher` | Competitors, pricing, market data, with sources |
| `ux-researcher` | Personas, jobs-to-be-done, usability heuristics for non-technical users |
| `ui-reviewer` | Checks screens against `docs/design-system.md` and the simplicity rules |
| `qa-tester` | Uses Playwright to test flows like a real non-technical shop owner |

Type `/agents` to see them. You don't call them yourself; the kickoff prompt tells Claude when to use them.

---

## Step 6: Final check before pasting the prompt

- [ ] The session is open **in the project folder**, not a scratch folder
- [ ] The model is **Fable 5.2** (or Opus 5.5) at **High** effort
- [ ] `/plugin` shows frontend-design, Product Management, Design and Engineering installed
- [ ] `/mcp` shows Playwright and Figma connected
- [ ] `/agents` lists the 4 agents
- [ ] The landing page reference is in `reference/` or linked in `CLAUDE.md`

Now open `2-KICKOFF-PROMPT.md`, copy everything below the line, and paste it into the session.

---

## How to work with Claude during the project

- **Claude stops at 3 checkpoints**, after Research, after PRD + Design, and after the MVP build. Read what it made, then reply "approved" or give feedback.
- **Review files in the app's file pane.** Research and the PRD are saved in `docs/`.
- **Long sessions:** if a session gets slow or very long, start a new session. `CLAUDE.md` and the `docs/` folder carry the context over.
- **Team members:** push the repo to GitHub. Teammates who clone it get the same `CLAUDE.md`, agents, settings and tools automatically.
- **Testing (phase 3):** when the MVP is ready, come back to this conversation and I'll help you test it (step 3 of your plan).
