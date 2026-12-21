export const meta = {
  name: 'synthetic-user-study',
  description: 'Overnight synthetic user study: 12 personas use the prototype, interviewer agents probe, then findings, PRDs and a brief',
  phases: [
    { title: 'Prep', detail: 'persona cards + interview guide' },
    { title: 'Interviews', detail: '12 sessions, 4 at a time, 6 blocks each (Sonnet, medium)' },
    { title: 'Findings', detail: 'synthesise all sessions by area' },
    { title: 'PRDs', detail: 'one draft PRD per area with real findings' },
    { title: 'Brief', detail: 'BRIEF.md, README.md, link line in prd.md, consistency check' },
  ],
}

const ROOT = '/Users/fandika/Documents/nalar/webbuilder'
const OUT = ROOT + '/docs/research/synthetic-study'
const SRV = 'http://127.0.0.1:4599'
const APP = 'http://localhost:4173/'
const IM = { model: 'sonnet', effort: 'medium' }

const BLOCKS = [
  { key: 'setup', areas: ['Onboarding', 'Language'] },
  { key: 'editor', areas: ['Editor', 'Templates/themes'] },
  { key: 'products-phone', areas: ['Products', 'Phone editing'] },
  { key: 'publish-checkout', areas: ['Publishing', 'Ordering modes + checkout'] },
  { key: 'pay-deliver', areas: ['Payments (QR, bank transfer, COD)', 'Delivery rates'] },
  { key: 'plans-trust', areas: ['Plans + pricing', 'Trust'] },
]

const BROWSER_HOWTO = `
## How you see and use the prototype
A browser is already running for you. You control it ONLY with curl to a local server, session id "SID":
  curl -s -X POST ${SRV}/s/SID -d '{"steps":[ ... ],"shot":"/abs/path.jpg"}'
Steps (run in order, stops at first failure): {"viewport":[390,844]} {"goto":"${APP}#/route"} {"click":N} (N = [index] from the last ELEMENTS list) {"clickText":"visible text"} {"fill":[N,"text"]} {"type":"text"} {"press":"Enter"} {"scroll":600} (negative = up) {"wait":800} {"hover":N} {"select":[N,"value"]}.
Indexes are re-numbered after every step, so when you need several clicks, do one click per call (or use clickText).
The reply gives URL, ELEMENTS (what can be tapped), and TEXT (what is on screen). "shot" saves a screenshot; look at it with the Read tool, that is the screen you see. Use "shot" with a scratch path like /private/tmp/claude-501/s/103228935137/scratchpad/shots/SID-now.jpg whenever you need to look; save KEY moments (first impression, stuck points, confusing screens) to the image folder you are given.
The browser keeps its state (local storage) between calls and between parts of the session.
Never edit any file in the repo except the ones you are told to write. Never type real personal data, bank details, ID numbers or passwords: the prototype is fake, use made-up values.`

// ---------------- Prep ----------------
phase('Prep')
const PERSONAS_SCHEMA = {
  type: 'object',
  properties: {
    personas: {
      type: 'array', minItems: 12, maxItems: 12,
      items: {
        type: 'object',
        properties: {
          key: { type: 'string' }, name: { type: 'string' }, country: { type: 'string', enum: ['TH', 'ID'] },
          device: { type: 'string', enum: ['phone', 'laptop'] }, product: { type: 'string' }, tech: { type: 'string', enum: ['low', 'medium', 'high'] },
          skeptic: { type: 'boolean' }, file: { type: 'string' }, card: { type: 'string', description: 'full markdown text of the card exactly as written to file' },
        },
        required: ['key', 'name', 'country', 'device', 'product', 'tech', 'skeptic', 'file', 'card'],
      },
    },
  },
  required: ['personas'],
}
const GUIDE_SCHEMA = {
  type: 'object',
  properties: {
    blocks: {
      type: 'array', minItems: 6, maxItems: 6,
      items: {
        type: 'object',
        properties: {
          key: { type: 'string' }, title: { type: 'string' },
          setup: { type: 'string', description: 'interviewer-only setup steps before the persona starts, using browser steps (e.g. goto a #/route, demo settings on the Start screen). Empty string if none.' },
          tasks: { type: 'array', items: { type: 'string' } },
          questions: { type: 'array', items: { type: 'string' } },
          followups: { type: 'array', items: { type: 'string' } },
        },
        required: ['key', 'title', 'setup', 'tasks', 'questions', 'followups'],
      },
    },
  },
  required: ['blocks'],
}

const [roster, guide] = await parallel([
  () => agent(`You write persona cards for a synthetic user study of our prototype (a store builder for Thai and Indonesian marketplace sellers).
Read: docs/research/personas.md, docs/research/synthetic-panel.md, market.md, payments.md, shipping.md, competitors.md (all in docs/research/) and the 7 persona agents .claude/agents/persona-*.md.
Write 12 cards to ${OUT}/personas/<key>.md: 6 Thailand, 6 Indonesia.
- Start from the 7 existing personas (keys: ploy, ning, pete, jay (the TH skeptic), sekar, rina, dewi (the ID skeptic)); condense each into a card, keeping their facts.
- Add 5 new ones (2 TH, 3 ID) so that across 12 there is a spread of product types (fashion, beauty, food, home, modest wear: each at least once per country where it makes sense, food and home in both countries), tech comfort (low/medium/high in each country), sales size (micro to large), chat-first vs marketplace-first, and at least 1 skeptic per country (Jay and Dewi). Ground new ones in our research (cite the section briefly in brackets); mark anything invented "(guess)".
- device: "phone" if they mainly work on a phone (phone-first sellers), else "laptop".
- Each card is SHORT (max ~35 lines): name, age, city, what they sell, orders/month and order value, channels, chat app, payments they take today (QR, transfer, COD), delivery, team, device, tech comfort, what they pay for tools today, goals, fears, how they talk (English with occasional Thai/Indonesian words), and a "how I behave in a test" line (e.g. gives up after 2 tries, skims text, reads every word). Write it in second person ("You are…") so it can be given to a role-play agent as its ONLY context. Do not mention our product, prices, plans or decisions in the card.
- Also write ${OUT}/personas/README.md: a table of all 12 (key, name, country, product, size, channel, tech, device, skeptic?) and a line on what is research vs guess.
If a card file already exists and is complete, keep it unchanged and return it.
Return the roster with the full card text in "card" and the absolute file path in "file".`, { label: 'personas', phase: 'Prep', schema: PERSONAS_SCHEMA }),

  () => agent(`You write the interview guide for a synthetic usability study of our clickable prototype.
Read: docs/research/interview-kit.md, docs/research/interview-prototype-guide.md, docs/product/prd.md, docs/design/flows.md, prototype/README.md, and the Decisions log in CLAUDE.md. You may skim prototype/src to learn what screens and controls exist (read only; never change code).
The prototype is served at ${APP} (routes in prototype/README.md). You may check that tasks are possible with this browser server (session id "guide-scout"):
  curl -s -X POST ${SRV}/s/guide-scout -d '{"steps":[{"viewport":[1440,900]},{"goto":"${APP}"}]}'  (steps: goto, click N, clickText, fill [N,text], press, scroll, wait; reply lists ELEMENTS with [index] and TEXT). Close it at the end: curl -s -X POST ${SRV}/s/guide-scout/close
If ${OUT}/guide.md already exists, do NOT rewrite or change it: read it and return its 6 blocks exactly as written there (setup, tasks, questions, follow-ups), and skip everything else below.
Otherwise: write ${OUT}/guide.md, grouped by these 12 areas: onboarding, editor, templates/themes, products, phone editing, language, publishing, ordering modes + checkout, payments (QR, bank transfer, COD), delivery rates, plans + pricing, trust. For each area: tasks to do in the prototype (task wording, not click instructions), 3–5 questions, and follow-up prompts ("why?", "what did you expect?", "what do you do today instead?" and area-specific ones). Questions must be neutral (no leading, no selling) and ask about past behaviour where possible. Add a short intro: how sessions run (persona agent does tasks thinking aloud; interviewer agent asks and follows up up to 3 times; persona sees only its card and the screen), and the run order in 6 blocks below.
Return the guide as exactly 6 blocks in this order and with these keys, each covering its areas:
${BLOCKS.map((b, i) => `${i + 1}. key "${b.key}": ${b.areas.join(' + ')}`).join('\n')}
For each block give: setup = interviewer-only steps before the persona starts. Block 1 setup: open ${APP}, choose the persona's country in the "Start an interview" card and press Start interview (this resets and opens onboarding, language follows country). Later blocks: which route to open (e.g. ${APP}#/editor) and any demo settings (ordering mode switch on the Start screen; "Turn on demo payments and delivery"); for the checkout block, have the persona buy once in Checkout + chat and then switch to Chat only; for phone editing, laptop personas use viewport [390,844] for the phone task and switch back to [1440,900] after. Say that publishing must have happened before the buyer-store block. tasks = 3–6 task lines; questions = 6–9 (3–5 per area); followups = 4–6 prompts.`, { label: 'guide', phase: 'Prep', schema: GUIDE_SCHEMA }),
])

if (!roster || !guide) throw new Error('Prep failed: ' + (!roster ? 'personas ' : '') + (!guide ? 'guide' : ''))
const personas = roster.personas
log(`Personas: ${personas.map(p => `${p.key}(${p.country},${p.device})`).join(', ')}`)

// ---------------- Interviews ----------------
const ACT_SCHEMA = {
  type: 'object',
  properties: {
    thinkAloud: { type: 'string', description: 'first-person think-aloud log in markdown, step by step: what I see, what I tap, what I expect, where I get stuck' },
    taskResults: { type: 'array', items: { type: 'object', properties: { task: { type: 'string' }, outcome: { type: 'string', enum: ['done', 'done-with-hint', 'gave-up', 'not-possible'] }, note: { type: 'string' } }, required: ['task', 'outcome', 'note'] } },
    screenshots: { type: 'array', items: { type: 'object', properties: { file: { type: 'string', description: 'file name only' }, caption: { type: 'string' } }, required: ['file', 'caption'] } },
    bugs: { type: 'array', items: { type: 'string' } },
  },
  required: ['thinkAloud', 'taskResults', 'screenshots', 'bugs'],
}
const Q_SCHEMA = { type: 'object', properties: { questions: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 9 } }, required: ['questions'] }
const A_SCHEMA = { type: 'object', properties: { answers: { type: 'array', items: { type: 'object', properties: { q: { type: 'string' }, a: { type: 'string' } }, required: ['q', 'a'] } } }, required: ['answers'] }
const FU_SCHEMA = { type: 'object', properties: { followups: { type: 'array', items: { type: 'string' }, maxItems: 3 }, why: { type: 'string' } }, required: ['followups', 'why'] }
const STATUS_SCHEMA = { type: 'object', properties: { doneBlocks: { type: 'array', items: { type: 'string' } }, memory: { type: 'string' } }, required: ['doneBlocks', 'memory'] }

const personaRules = p => `You are role-playing a seller in a usability test. Your card below is your ONLY knowledge about yourself. You know nothing about the product, its prices or plans beyond what is on screen or what the interviewer says. Stay in character: be concrete, not polite, and say no when you'd say no. Write in English; you may use single Thai/Indonesian words. Behave at your tech comfort level (${p.tech}). If a detail you give is a guess beyond your card, that's fine, but don't invent facts about the product.

=== YOUR CARD ===
${p.card}
=== END CARD ===`

async function session(p) {
  const sid = 'study-' + p.key
  const file = `${OUT}/sessions/${p.key}.md`
  const imgDir = `${OUT}/sessions/img/${p.key}`
  const vp = p.device === 'phone' ? '[390,844]' : '[1440,900]'
  const lang = p.country === 'TH' ? 'Thai' : 'Indonesian'

  const status = await agent(`Check ${file}. If it does not exist, create it with this header and return doneBlocks [] and memory "":
# Session: ${p.name} (${p.key}, ${p.country})
> Synthetic feedback — confirm with real sellers. Persona card: ../personas/${p.key}.md. Device: ${p.device} (${p.device === 'phone' ? '390' : '1440'}px). Screen language: ${lang}. Prototype: local build of prototype/ (${APP}).

If it exists, return the block keys that have a line "<!-- block:KEY done -->" and, as memory, a 5–10 line summary of what the persona did and said so far.`, { label: `${p.key}:status`, phase: 'Interviews', model: 'haiku', effort: 'low', schema: STATUS_SCHEMA })
  const done = new Set(status ? status.doneBlocks : [])
  let memory = status ? status.memory : ''

  let browserFresh = true
  for (let bi = 0; bi < guide.blocks.length; bi++) {
    const b = guide.blocks[bi]
    if (done.has(b.key)) { log(`${p.key}: skip ${b.key} (already on disk)`); continue }
    const L = `${p.key}:${b.key}`
    const restore = (browserFresh && bi > 0) ? `IMPORTANT, interviewer prep before anything else: the browser was restarted, so the demo is empty. Quietly rebuild the state first (this is NOT part of the test; do not narrate it in the think-aloud or count it in task results): set the viewport {"viewport":${vp}}, open ${APP}, choose your country in the "Start an interview" card and press Start interview, finish onboarding quickly (made-up phone number, code 123456, your shop's name and type, skip optional steps)${bi >= 4 ? ', publish the store (open ' + APP + '#/editor?publish=1 and confirm), and place one demo order at ' + APP + '#/shop' : bi >= 3 ? '' : ''}. Then do the interviewer setup below.\n` : ''
    browserFresh = false

    const act = await agent(`${personaRules(p)}

${BROWSER_HOWTO.replace(/SID/g, sid)}

## This part of the session: ${b.title}
${bi === 0 ? `First call must set the viewport: {"viewport":${vp}}.` : `Your viewport is ${vp}${p.device === 'phone' ? '' : ' (unless the setup says to change it)'}.`}
${restore}Interviewer setup (done by the interviewer, not you; do it quietly first, it is not part of the product; screens marked "Demo" or the Start/interviewer menu are not the product). Screen language: ${lang} (country ${p.country}).
${b.setup || '(none: continue from where the browser is)'}

Your tasks (the interviewer reads them out; do them as YOU would, thinking aloud):
${b.tasks.map((t, i) => `${i + 1}. ${t}`).join('\n')}

What you did earlier in the session: ${memory || '(nothing yet)'}

Rules: do NOT type URLs or #routes yourself (only during interviewer setup). Look at the screen (screenshots) before deciding; ${p.tech === 'low' ? 'you skim, tap the biggest or most familiar thing, and give up after about 2 failed tries' : p.tech === 'medium' ? 'you read headings and buttons, try about 3 times before giving up' : 'you explore menus and read details'}. If stuck for real, say what you were looking for and mark the task gave-up (or done-with-hint if a nudge from the interviewer's task wording got you there). Note anything broken as a bug.
Save 1–3 key screenshots to ${imgDir}/${b.key}-1.jpg, -2.jpg, -3.jpg (the server creates the folder). Return the think-aloud log, task results, screenshots (file names only) and bugs.`, { ...IM, label: `${L}:do`, phase: 'Interviews', schema: ACT_SCHEMA })
    if (!act) { log(`${L}: persona task agent failed; skipping block`); continue }

    const actSummary = `Think-aloud:\n${act.thinkAloud}\n\nTask results:\n${act.taskResults.map(t => `- ${t.task}: ${t.outcome} (${t.note})`).join('\n')}`

    const q = await agent(`You are a careful UX interviewer (not a salesperson; never defend the design, never lead). Area: ${b.title}.
Guide questions for this block:\n${b.questions.map(x => '- ' + x).join('\n')}
Follow-up prompts available:\n${b.followups.map(x => '- ' + x).join('\n')}
What the seller (${p.name}, ${p.country}, ${p.product}, tech ${p.tech}) just did:\n${actSummary}
Pick and adapt 5–8 questions for this seller: the guide questions that matter here (cover both areas of the block) plus questions about the exact moments they hesitated or got stuck. Keep them short and neutral. Return the questions.`, { ...IM, label: `${L}:ask`, phase: 'Interviews', schema: Q_SCHEMA })
    const transcript = []
    let questions = q ? q.questions : b.questions.slice(0, 6)
    for (let round = 0; round <= 3 && questions.length; round++) {
      const ans = await agent(`${personaRules(p)}

You just did this in the prototype (your own think-aloud):\n${actSummary}
Earlier in the session: ${memory || '(nothing)'}
${transcript.length ? 'Interview so far in this part:\n' + transcript.map(t => `Q: ${t.q}\nA: ${t.a}`).join('\n') + '\n' : ''}
The interviewer asks:\n${questions.map((x, i) => `${i + 1}. ${x}`).join('\n')}
Answer each in 1–4 sentences, in character, concrete (what you do today, with which app, how often). Answer yes/no questions with Yes / Maybe, if… / No first. Return q (verbatim) and a for each.`, { ...IM, label: `${L}:answer${round}`, phase: 'Interviews', schema: A_SCHEMA })
      if (!ans) break
      transcript.push(...ans.answers.map(a => ({ ...a, round })))
      if (round === 3) break
      const fu = await agent(`You are a careful UX interviewer. Area: ${b.title}. Seller: ${p.name} (${p.country}). What they did:\n${actSummary}\nInterview so far:\n${transcript.map(t => `Q: ${t.q}\nA: ${t.a}`).join('\n')}
Follow-up round ${round + 1} of at most 3. Ask 0–3 follow-ups ONLY where an answer was vague, surprising, contradicted what they did, or hides a reason ("why?", "what did you expect?", "what do you do today instead?", "tell me about the last time…"). Neutral, short, no leading. Return [] if nothing needs digging.`, { ...IM, label: `${L}:followup${round + 1}`, phase: 'Interviews', schema: FU_SCHEMA })
      questions = fu ? fu.followups : []
    }

    const md = [
      `\n## ${bi + 1}. ${b.title}\n`,
      `**Tasks**\n${b.tasks.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`,
      `**Results**\n\n| Task | Outcome | Note |\n|---|---|---|\n${act.taskResults.map(t => `| ${t.task.replace(/\|/g, '/')} | ${t.outcome} | ${t.note.replace(/\|/g, '/').replace(/\n/g, ' ')} |`).join('\n')}\n`,
      `**Think-aloud**\n\n${act.thinkAloud}\n`,
      act.screenshots.length ? `**Screenshots**\n\n${act.screenshots.map(s => `![${s.caption.replace(/[\[\]]/g, '')}](img/${p.key}/${s.file.split('/').pop()})\n*${s.caption}*`).join('\n\n')}\n` : '',
      `**Interview**\n\n${transcript.map(t => `**Q${t.round ? ' (follow-up)' : ''}:** ${t.q}\n\n**${p.name}:** ${t.a}`).join('\n\n')}\n`,
      act.bugs.length ? `**Prototype bugs seen**\n${act.bugs.map(x => '- ' + x).join('\n')}\n` : '',
      `<!-- block:${b.key} done -->\n`,
    ].join('\n')

    await agent(`Append the text between the markers below to the END of ${file}, exactly as given (no edits, no summaries). Use Bash: cat >> '${file}' <<'ZZ_END_BLOCK_ZZ' ... ZZ_END_BLOCK_ZZ. Then check that the file's last line is "<!-- block:${b.key} done -->". Return "ok".
<<<BEGIN>>>
${md}
<<<END>>>`, { label: `${L}:save`, phase: 'Interviews', model: 'haiku', effort: 'low' })

    memory += `\n[${b.title}] ` + act.taskResults.map(t => `${t.task.slice(0, 60)}: ${t.outcome}`).join('; ') + '. Said: ' + transcript.slice(0, 3).map(t => t.a.slice(0, 140)).join(' / ')
    if (memory.length > 3000) memory = memory.slice(-3000)
  }
  return p.key
}

phase('Interviews')
// max 4 sessions at once: 4 fixed lanes, each runs its personas in order
const lanes = [0, 1, 2, 3].map(l => personas.filter((_, i) => i % 4 === l))
await parallel(lanes.map(lane => async () => {
  for (const p of lane) {
    try { await session(p); log(`session done: ${p.key}`) } catch (e) { log(`session ${p.key} failed: ${e.message}`) }
  }
}))

// ---------------- Findings ----------------
phase('Findings')
const AREAS = ['onboarding', 'editor', 'templates', 'products', 'phone-editing', 'language', 'publishing', 'checkout', 'payments', 'delivery', 'pricing', 'trust']
const FIND_SCHEMA = {
  type: 'object',
  properties: {
    areas: { type: 'array', items: { type: 'object', properties: {
      key: { type: 'string', enum: AREAS }, title: { type: 'string' }, realFindings: { type: 'boolean' }, impact: { type: 'string', enum: ['High', 'Med', 'Low'] },
      summary: { type: 'string', description: 'the findings for this area in 3-8 lines, with counts TH/ID and severity' },
    }, required: ['key', 'title', 'realFindings', 'impact', 'summary'] } },
    top5: { type: 'array', items: { type: 'string' } },
  },
  required: ['areas', 'top5'],
}
const findings = await agent(`Synthesise the synthetic study. Read every session in ${OUT}/sessions/*.md (12 personas; cards in ${OUT}/personas/), the guide ${OUT}/guide.md, and the Decisions log in CLAUDE.md. Some sessions may be incomplete; say which.
Write ${OUT}/findings.md:
- Top line: "Synthetic feedback — confirm with real sellers." and a short method note (12 role-played personas, Sonnet, local prototype build, persona saw only its card and the screen; these are not real users).
- Sorted by area in this order: ${AREAS.join(', ')}.
- For each finding: an ID (e.g. ONB-1), what happened, how many personas hit it (n TH / n ID, with persona keys), severity (blocker / painful / minor), and one short quote with the persona key, linked to its session file (sessions/<key>.md).
- Separate prototype bugs (things broken in the demo) from design findings.
- A "Where personas disagree" section (by country, tech level, size, skeptic vs not).
- A "Conflicts with the Decisions log" section: where feedback pushes against an approved decision (cite the decision date and topic). Do NOT edit CLAUDE.md.
- Be honest: don't inflate counts; a finding hit by 1 persona is weak; flag where the skeptics' "no" is about fit, not design.
Return per area whether it has real findings (at least one painful/blocker finding, or a minor one hit by 3+ personas), an impact rating, a summary, and the top 5 findings in one line each.`, { label: 'findings', phase: 'Findings', schema: FIND_SCHEMA })
if (!findings) throw new Error('findings failed')

// ---------------- PRDs ----------------
phase('PRDs')
const prdAreas = findings.areas.filter(a => a.realFindings)
const dropped = findings.areas.filter(a => !a.realFindings).map(a => a.key)
if (dropped.length) log(`No PRD (no real findings): ${dropped.join(', ')}`)
const PRD_SCHEMA = { type: 'object', properties: { file: { type: 'string' }, oneLine: { type: 'string' }, impact: { type: 'string', enum: ['High', 'Med', 'Low'] }, effort: { type: 'string', enum: ['S', 'M', 'L'] }, priority: { type: 'string', description: 'e.g. P1 / P2 / P3' }, decisions: { type: 'array', items: { type: 'string' } } }, required: ['file', 'oneLine', 'impact', 'effort', 'priority', 'decisions'] }
const prds = (await parallel(prdAreas.map(a => () => agent(`Write a draft PRD for the area "${a.title}" at ${ROOT}/docs/product/prd/${a.key}.md (create the folder if needed).
Inputs: ${OUT}/findings.md (the ${a.title} section; summary: ${a.summary}), the related sessions in ${OUT}/sessions/, docs/product/prd.md (the main PRD: read for context and stay consistent; do NOT edit it), docs/design/flows.md, and the Decisions log in CLAUDE.md (do not contradict approved decisions; if the evidence pushes against one, put it under Open questions as a decision for the founder).
Structure: title; status line "Draft — based on synthetic feedback" plus "Synthetic feedback — confirm with real sellers."; Problem; Evidence (bullets linking to finding IDs in ../../research/synthetic-study/findings.md and sessions); What to build (concrete, in plain words); Acceptance criteria (testable); What we're not doing; Open questions; Rough effort (S/M/L, with one line why). Keep it tight: no filler, no jargon. Only fix what the findings support; say how this relates to the section of prd.md it refines.
Return file path, a one-line summary, impact, effort, a suggested priority, and decisions the founder must make (if any).`, { label: `prd:${a.key}`, phase: 'PRDs', schema: PRD_SCHEMA })))).filter(Boolean)

// ---------------- Brief ----------------
phase('Brief')
const brief = await agent(`Finish the synthetic study write-up.
1. Write ${OUT}/BRIEF.md for a founder who will read it in a few minutes. First line exactly: "Synthetic feedback — confirm with real sellers." Then, simple words, no filler, no jargon:
 - Top 5 findings, one line each (start from: ${JSON.stringify(findings.top5)}; check them against findings.md).
 - A table: Area | One-line summary | Impact (High/Med/Low) | Effort (S/M/L) | Suggested priority, one row per PRD, each area linked to its file. PRDs: ${JSON.stringify(prds)}
 - Decisions I need to make (max 5), the most important first.
 - What to check in the real interviews (max 5).
 - One line linking findings.md, guide.md, personas/, sessions/, README.md.
2. Rewrite ${OUT}/README.md (it holds an older status note; keep a one-line history: the first run stopped on 2026-12-21 at the weekly usage limit after 4 partial Thai sessions, then resumed in a fresh run that skipped blocks already saved; for blocks after a restart the persona agent rebuilt the demo state first). Describe how the study was run and the choices made while the founder was asleep. Include these choices: ran on a local build of the prototype (npm build + vite preview) rather than the live Cloudflare link, because the workers.dev address is not recorded in docs/setup/5-DEPLOYMENT.md; a small headless Playwright session server (one isolated browser context per persona) drove the browser, since parallel agents cannot share one browser; each persona agent got only its card text plus the screen (screenshots, visible text, tappable elements) and was told not to read repo files; the persona agent also did the interviewer setup clicks (Start an interview, demo settings, jumping to a step), which are marked as interviewer-only; sessions grouped the 12 areas into 6 blocks; interviewer and persona were separate agents, with up to 3 follow-up rounds per block; 4 sessions at a time; Sonnet at medium effort for interviews; prototype photos and real data not used. Add any incomplete sessions and their reason (check sessions/*.md for missing "<!-- block:... done -->" markers; there are 6 blocks: ${BLOCKS.map(b => b.key).join(', ')}). Areas without a PRD: ${dropped.join(', ') || 'none'}.
3. In docs/product/prd.md add ONE short section at the very end (do not change anything else): "## Area PRDs (draft, synthetic feedback)" with one line linking to docs/product/prd/ files (relative links prd/<area>.md) and to the brief. If such a section already exists, update only it.
4. Consistency check: open each PRD in docs/product/prd/ and findings.md; fix broken relative links, counts that disagree with findings.md, and any PRD that contradicts the Decisions log without flagging it as an open question. Do not edit CLAUDE.md or anything outside docs/research/synthetic-study/, docs/product/prd/ and that one section of prd.md.
Return a short report: files written, what you fixed, and anything the founder should know.`, { label: 'brief', phase: 'Brief' })

return { personas: personas.map(p => p.key), prds, dropped, brief }
