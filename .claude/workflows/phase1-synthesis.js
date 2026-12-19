export const meta = {
  name: 'phase1-synthesis',
  description: 'Turn docs/research/notes into the 7 Phase 1 documents, using cheaper models for synthesis and the top model only for the big decisions',
  whenToUse: 'After the Phase 1 research notes exist in docs/research/notes/. Safe to re-run: documents that are already finished are skipped.',
  phases: [
    { title: 'Synthesize', detail: 'one writer per document, reading only its own notes' },
    { title: 'Fact-check', detail: 'opt-in: Sonnet checks the claims that drive decisions' },
    { title: 'Summary', detail: 'one top-model agent reads only the finished documents' },
  ],
}

// Model plan (why this does not burn the usage limit):
// - Sonnet at medium effort writes the documents that are mostly organizing facts.
// - Opus is used only where judgment matters: the market scorecard + beachhead,
//   the build-vs-open-source decision, and the final summary.
// - Every writer reads ONLY its own notes, never all 90k+ words of them.
// - New web searches are capped. The notes are the research; this is synthesis.
//
// Optional args: { only: ['payments', 'competitors'] } to run just some documents.
// Fact-checks are opt-in only (they never run by default):
//   { only: ['factcheck-market', 'factcheck-tech', ...] }
// They run at the same time as the writers, and always before the summary.

const N = 'docs/research/notes/'
const DOCS = [
  {
    key: 'market', out: 'docs/research/market.md', model: 'opus', effort: 'high', section: '1. Market validation & beachhead',
    notes: ['country-id.md', 'country-vn.md', 'country-my.md', 'country-th.md', 'country-ph.md', 'country-sg.md', 'thesis-skeptic.md'],
    extra: 'Include the weighted country scorecard (same criteria for every country, with a confidence level per score), the beachhead recommendation (1 primary + 1-2 next) and what evidence would change it, plus the user-validation kit (15-minute interview guide, short survey, where to find 10-20 sellers). Weigh thesis-skeptic.md seriously: if the thesis is weak somewhere, say so plainly.',
  },
  {
    key: 'payments', out: 'docs/research/payments.md', model: 'sonnet', effort: 'medium', section: '2. Payments',
    notes: ['payments-methods-id-ph.md', 'payments-methods-vn-th.md', 'payments-methods-my-sg.md', 'payments-gateways-regional.md', 'payments-gateways-id-ph.md', 'payments-gateways-vn-th-my-sg.md', 'payments-platform-model.md'],
    extra: 'Note that payments-gateways-vn-th-my-sg.md is thin, so flag those gaps clearly. Compare the platform models (a) merchant connects own account, (b) sub-merchant/platform product, (c) we collect and pay out. End with an MVP payment strategy per beachhead candidate.',
  },
  {
    key: 'competitors', out: 'docs/research/competitors.md', model: 'sonnet', effort: 'medium', section: '3. Competitors',
    notes: ['competitors-global.md', 'competitors-id.md', 'competitors-vn-th.md', 'competitors-my-sg-ph-regional.md'],
    extra: 'Use ONE comparison table with the same columns for every player, then a short "gaps we can win on" section grounded in the real user complaints.',
  },
  {
    key: 'editor-ux', out: 'docs/research/editor-ux.md', model: 'sonnet', effort: 'medium', section: '4. Editor UX deep-dive',
    notes: ['editor-ux-shopify-wix-squarespace.md', 'editor-ux-framer-canva-figma-mobile.md'],
    extra: 'End with "Patterns to borrow" and "Patterns to avoid" for non-technical shop owners.',
  },
  {
    key: 'tech', out: 'docs/research/tech-options.md', model: 'opus', effort: 'medium', section: '6. Technology options: build vs open source',
    notes: ['tech-oss-editors.md', 'tech-stack-hosting.md'],
    extra: 'Score paths A (open-source editor), B (fully custom) and C (hybrid) on every criterion in the kickoff prompt, including support for templates generated from reference/styles/*.md. Recommend a path and stack, and give hosting costs at 100 / 1,000 / 10,000 stores. If the decision is close, propose a 1-3 day spike.',
  },
]

const RESULT = {
  type: 'object',
  properties: {
    path: { type: 'string' },
    skipped: { type: 'boolean', description: 'true if the document already existed and was complete' },
    decisions: { type: 'array', items: { type: 'string' }, description: 'decisions the founder must make, each with your recommendation' },
    gaps: { type: 'array', items: { type: 'string' }, description: 'important unverified or missing evidence' },
  },
  required: ['path', 'skipped', 'decisions', 'gaps'],
}

const RULES = `Rules:
- The research is already done. Read ONLY the files listed below. Do not read the other notes.
- Do at most 5 new web searches, and only to close a gap that changes a recommendation. Otherwise list the gap.
- Keep every source URL and date from the notes next to the claim it supports. Keep "unverified" labels. Never invent numbers.
- Write for a busy founder: start with a 5-10 bullet executive summary, use tables for comparisons, and aim for 2,500-4,000 words.
- If the output file already exists and is complete (it has an executive summary or "Bottom line" section near the top, and a Sources section), do not rewrite it: return skipped=true.
- Do not edit or delete anything in docs/research/notes/. Do not commit.`

const only = args && Array.isArray(args.only) ? args.only : null
const selected = DOCS.filter(d => !only || only.includes(d.key))
const runPersonas = !only || only.includes('personas')
const runSummary = !only || only.includes('summary')
if (only) log(`Running only: ${only.join(', ')}`)

const writeDoc = d => agent(
  `Write ${d.out}: section "${d.section}" of Phase 1 in docs/setup/2-KICKOFF-PROMPT.md. Read that section first for the exact requirements.\n\n${d.extra}\n\nNotes to read:\n${d.notes.map(n => '- ' + N + n).join('\n')}\n\n${RULES}`,
  { label: d.key, phase: 'Synthesize', model: d.model, effort: d.effort, schema: RESULT },
)

const writePersonas = () => agent(
  `Write docs/research/personas.md: section "5. Personas & jobs-to-be-done" of Phase 1 in docs/setup/2-KICKOFF-PROMPT.md. Base it on the beachhead recommended in docs/research/market.md. Read market.md, plus the country note(s) in docs/research/notes/ for the recommended beachhead and next countries, plus docs/research/editor-ux.md if it exists. Create 2-3 personas with their jobs, fears and success moments, plus notes on how they differ in the next countries.\n\n${RULES}`,
  { label: 'personas', phase: 'Synthesize', model: 'sonnet', effort: 'medium', schema: RESULT },
)

const FACTCHECKS = [
  { key: 'factcheck-market', doc: 'docs/research/market.md', focus: 'the country scorecard inputs (fee changes, own-store shares, market sizes, payment shares, survey figures) and every number in "Bottom line" and "Beachhead recommendation"' },
  { key: 'factcheck-tech', doc: 'docs/research/tech-options.md', focus: 'framework facts (license, activity, versions) and the hosting price inputs behind the 100 / 1,000 / 10,000-store cost table' },
].filter(f => only && only.includes(f.key))

const factCheck = f => agent(
  `Fact-check ${f.doc}. Do not rewrite the document. Focus only on the claims that drive decisions: ${f.focus}. Check at most 40 claims. For each one, open the cited source (or the matching note in docs/research/notes/) and confirm the number, date and wording. If a claim is wrong, correct it in place and keep the citation. If a correction changes a score, a ranking or a recommendation, update that part too and say so clearly. Append a "## Fact-check log" section listing each claim checked: OK / corrected (old → new) / unverifiable. Do not touch docs/research/notes/. Do not commit.`,
  { label: f.key, phase: 'Fact-check', model: 'sonnet', effort: 'medium', schema: RESULT },
)

phase('Synthesize')
// Writers and fact-checkers touch different files, so they run at the same time.
// Personas depends only on market.md, so it chains right after market without waiting for the rest.
const [results, checks] = await Promise.all([
  pipeline(
    selected,
    d => writeDoc(d),
    (r, d) => (d.key === 'market' && runPersonas)
      ? writePersonas().then(p => [r, p])
      : [r],
  ),
  pipeline(FACTCHECKS, f => factCheck(f)),
])
const docs = results.filter(Boolean).flat().filter(Boolean)
if (only && runPersonas && !selected.some(d => d.key === 'market')) docs.push(await writePersonas())
docs.push(...checks.filter(Boolean))
log(`${docs.length} documents ready: ${docs.map(r => r.path + (r.skipped ? ' (skipped)' : '')).join(', ')}`)

let summary = null
if (runSummary) {
  // Barrier on purpose: the summary needs every finished document.
  phase('Summary')
  summary = await agent(
    `Write docs/research/summary.md: section "7. Synthesis" of Phase 1 in docs/setup/2-KICKOFF-PROMPT.md. Read ONLY the finished documents in docs/research/ (market, payments, competitors, editor-ux, personas, tech-options), not the notes. Cover the top 10 insights, the beachhead recommendation, positioning in one sentence, the 3 biggest opportunities competitors miss, the biggest risks, and the MVP scope (must / should / later). End with a "Checkpoint 1 decisions" section: beachhead country, MVP payment strategy, tech path A/B/C and MVP scope, each as options with your recommendation.\n\nOpen decisions and gaps reported by the writers:\n${JSON.stringify(docs.map(r => ({ path: r.path, decisions: r.decisions, gaps: r.gaps })), null, 1)}\n\n${RULES}`,
    { label: 'summary', phase: 'Summary', model: 'opus', effort: 'high', schema: RESULT },
  )
}

return { docs, summary }
