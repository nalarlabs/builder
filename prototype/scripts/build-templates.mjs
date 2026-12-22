// Turns scripts/templates.mjs into one JSON file per template (docs/design/themes + src/themes/data),
// and fails if a colour pair is hard to read or two templates are too alike.
//   node scripts/build-templates.mjs          write the files
//   node scripts/build-templates.mjs --check  only check
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { schemes, failures } from './colour.mjs'
import { TEMPLATES } from './templates.mjs'

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..')
const out = [path.join(root, '../docs/design/themes'), path.join(root, 'src/themes/data')]
const LAYOUT_SRC = fs.readFileSync(path.join(root, 'src/storefront/layouts.ts'), 'utf8')
const known = (id) => LAYOUT_SRC.includes(`'${id}'`)
const l3 = ([en, th, id]) => ({ en, th, id })
let bad = 0
const err = (m) => { bad++; console.log('PROBLEM ' + m) }

const built = TEMPLATES.map((t) => {
  const s = schemes(t.pal)
  for (const f of failures(s)) err(`${t.id}: ${f}`)
  for (const [k, v] of Object.entries(t.l)) if (!known(v)) err(`${t.id}: no layout ${k} ${v}`)
  const layouts = { 'announcement-bar': t.id.length % 2 ? 'rotating' : 'static', ...t.l, 'trust-strip': t.spacing === 'compact' ? 'compact-bar' : 'icons-row', testimonials: { calm: 'quote-single', bold: 'carousel' }[t.mood] ?? 'cards', faq: t.titles === 'center' ? 'accordion' : 'two-column', gallery: { calm: 'grid', bold: 'mosaic' }[t.mood] ?? 'strip' }
  const strip = ({ autoFixedButton, contrast, ...x }) => x
  return {
    schemaVersion: 2, id: t.id, name: l3(t.name), type: t.type, mood: t.mood, suits: l3(t.suits),
    style: { palette: { primary: t.pal.primary, accent: t.pal.accent, background: t.pal.background, text: t.pal.text, sale: t.pal.sale }, heading: { font: t.head[0], weight: t.head[1], scale: t.scale ?? 1 }, body: { font: t.body }, corners: t.corners, spacing: t.spacing, photos: t.photos, titles: t.titles, line: t.line, pattern: t.pattern ?? 'none', edge: t.edge ?? 'none' },
    layouts, home: t.home.map(([section, scheme]) => ({ section, scheme })), schemes: s.map(strip),
  }
})

// Every template must differ from every other in at least 3 section layouts. Strict count: a section
// only counts when BOTH templates show it (card and product page always show). Photo left/right = the same layout.
const same = (x) => (x === 'image-right' ? 'image-left' : x)
const shown = (t) => new Set([...t.home.map((h) => h.section), 'card', 'product-page', 'chat-order-banner'])
const KEYS = Object.keys(TEMPLATES[0].l)
export const diff = (a, b) => KEYS.filter((k) => shown(a).has(k) && shown(b).has(k) && same(a.layouts[k]) !== same(b.layouts[k]))
let min = 99
const pairs = []
for (let i = 0; i < built.length; i++) for (let j = i + 1; j < built.length; j++) { const d = diff(built[i], built[j]); pairs.push([d.length, built[i].id, built[j].id]); min = Math.min(min, d.length); if (d.length < 3) err(`${built[i].id} and ${built[j].id} differ in only ${d.length}`) }
pairs.sort((a, b) => a[0] - b[0])
const names = new Set(built.map((b) => b.style.heading.font + '|' + b.style.body.font)); if (names.size < built.length) console.log('note: some font pairs repeat', built.length - names.size)
console.log(`${built.length} templates, closest pairs:`, pairs.slice(0, 6).map((p) => p.join(' ')).join(' ; '))
for (const k of KEYS) { const c = {}; built.forEach((b) => (c[b.layouts[k]] = (c[b.layouts[k]] ?? 0) + 1)); console.log(' ', k, JSON.stringify(c)) }

if (!process.argv.includes('--check') && !bad) for (const dir of out) { fs.mkdirSync(dir, { recursive: true }); for (const t of built) fs.writeFileSync(path.join(dir, t.id + '.json'), JSON.stringify(t, null, 1) + '\n') }
fs.writeFileSync(path.join(root, 'node_modules/.templates-diff.json'), JSON.stringify({ min, built: built.map((b) => ({ id: b.id, name: b.name.en, type: b.type, mood: b.mood, layouts: b.layouts, home: b.home })), matrix: built.map((a) => built.map((b) => (a === b ? null : diff(a, b).length))) }))
process.exit(bad ? 1 : 0)
