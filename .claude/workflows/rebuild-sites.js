export const meta = {
  name: 'rebuild-sites',
  description: 'Rebuild websites as customizable Nalar pages: one agent builds each site, another compares it with the original, a third fixes it',
  whenToUse: 'Called by the /rebuild-sites skill after the sites are captured. args: {root, scratch, sites:[{id,url,order,note,state}]}; state after an interruption: started = go on from its files, built = straight to comparing',
  phases: [{ title: 'Build' }, { title: 'Compare' }, { title: 'Fix' }],
}
const { sites, scratch, root } = args // root: full path of this project on this computer
const K = root + '/reference/rebuilt-templates/kit'
const REVIEW = { type: 'object', required: ['likeness', 'finish', 'checkerProblems', 'problems'], properties: {
  likeness: { type: 'number' }, finish: { type: 'number' }, checkerProblems: { type: 'number' },
  problems: { type: 'array', items: { type: 'object', required: ['weight', 'where', 'wrong', 'shouldBe'], properties: {
    weight: { type: 'string', enum: ['must', 'should', 'small'] }, where: { type: 'string' }, wrong: { type: 'string' }, shouldBe: { type: 'string' } } } } } }
const about = s => `Site id: ${s.id}\nOriginal: ${s.url}\nNumber on the list page ("order" in design.json): ${s.order}\nScratch folder: ${scratch}/ref-${s.id}/\n${s.note ? 'About this site: ' + s.note + '\n' : ''}`
const review = (s, n) => agent(`Read ${K}/REVIEW.md and do what it says.\n${about(s)}`, { label: `compare ${s.id} ${n}`, phase: 'Compare', schema: REVIEW })
const good = r => r && !r.checkerProblems && r.likeness >= 8.5 && r.finish >= 8.5 && !r.problems.some(p => p.weight !== 'small')

const done = await pipeline(sites,
  // A stage that gives nothing drops the site from the pipeline, so replacing a stopped builder has to happen inside this first stage.
  async s => {
    if (s.state === 'built') return 'built in an earlier run'
    const goOn = ` Another helper started this site and was interrupted: look first at what is in sites/${s.id}/, photo-studio/sets/ref-${s.id}.js, final/ref-${s.id}* and your scratch folder, and go on from there.`
    for (let n = 1; n <= 3; n++) {
      const built = await agent(`Read ${K}/HELPER.md and do what it says.${s.state === 'started' || n > 1 ? goOn : ''}\n${about(s)}`, { label: `build ${s.id}${n > 1 ? ' again ' + n : ''}`, phase: 'Build' })
      if (built) return built
      log(`${s.id}: builder ${n} stopped`)
    }
    return null
  },
  async (built, s) => {
    const reviews = []
    for (let n = 1; n <= 4; n++) {
      const r = await review(s, n) || await review(s, `${n} again`); reviews.push(r && { likeness: r.likeness, finish: r.finish, checker: r.checkerProblems, open: r.problems })
      if (!r) { log(`${s.id}: comparison ${n} gave no answer`); break }
      log(`${s.id} round ${n}: likeness ${r.likeness}, finish ${r.finish}, checker ${r.checkerProblems}, ${r.problems.length} notes`)
      if (good(r) || n === 4) break
      await agent(`Read ${K}/HELPER.md for the rules. The site is already built in sites/${s.id}/. Someone with fresh eyes compared it with the original and found the problems below. Check each one yourself, fix every real one (all "must" and "should", "small" when quick), then compare again with kit/compare.cjs, run kit/check.cjs until 0 problems, and look at the pictures. New photos only if a problem needs one.\n${about(s)}\nProblems:\n${JSON.stringify(r.problems, null, 1)}`, { label: `fix ${s.id} ${n}`, phase: 'Fix' })
    }
    return { id: s.id, passed: !!good(reviews.at(-1) && { ...reviews.at(-1), checkerProblems: reviews.at(-1).checker, problems: reviews.at(-1).open }), report: built, reviews }
  })
const open = done.filter(d => d && !d.passed).map(d => d.id)
if (open.length) log('Still has open notes: ' + open.join(', '))
const lost = sites.filter((s, i) => !done[i]).map(s => s.id)
if (lost.length) log('Not finished: ' + lost.join(', '))
return { done: done.filter(Boolean), open, lost }
