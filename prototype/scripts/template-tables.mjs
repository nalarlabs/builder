// Writes the 24-template tables, phone sketches and comparison table into docs/design/template-framework.md.
// Run after build-templates.mjs:  node scripts/template-tables.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TEMPLATES } from './templates.mjs'
const here = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(here, '../../docs/design/themes'), doc = path.join(here, '../../docs/design/template-framework.md')
const T = TEMPLATES.map((t) => JSON.parse(fs.readFileSync(path.join(dir, t.id + '.json'), 'utf8')))
const TYPE = { fashion: 'Fashion', streetwear: 'Streetwear and accessories', modest: 'Modest wear', beauty: 'Beauty', food: 'Food and snacks', home: 'Home and living', gadgets: 'Gadgets and electronics', general: 'General shops and resellers' }
const NAME = { 'announcement-bar': 'promo', header: 'header', hero: 'hero', 'collection-list': 'categories', 'product-grid': 'products', 'featured-product': 'one product', 'image-with-text': 'story', 'trust-strip': 'reasons', gallery: 'photos', footer: 'footer' }
const COLS = [['header', 'Header'], ['hero', 'Hero'], ['collection-list', 'Categories'], ['product-grid', 'Products'], ['card', 'Card'], ['featured-product', 'One product'], ['image-with-text', 'Story'], ['product-page', 'Product page'], ['footer', 'Footer']]
// left and right photo is the same layout for this comparison
const same = (a, b) => a.replace('image-right', 'image-left') === b.replace('image-right', 'image-left')
const diff = (a, b) => COLS.filter(([k]) => !same(a.layouts[k], b.layouts[k])).length
let min = 99; const near = T.map((a) => { let best = [99, '']; for (const b of T) if (b !== a) { const d = diff(a, b); if (d < best[0]) best = [d, b.name.en] } min = Math.min(min, best[0]); return best })

const W = 14, pad = (s) => (s + ' '.repeat(W)).slice(0, W)
const SK = {
  hero: { half: ['▒▒▒▒▒▒▒▒▒▒▒▒▒▒', '▒▒▒ photo ▒▒▒', 'Heading', '[Buy]'], cover: ['▒▒▒ photo ▒▒▒', '▒▒▒▒▒▒▒▒▒▒▒▒▒▒', '▓Heading▓▓▓▓▓▓', '▓[Buy]▓▓▓▓▓▓▓▓'], frame: [' ┌──────────┐', ' │▒▒photo▒▒▒│', ' └──────────┘', ' Heading [Buy]'], shelf: ['Heading', '[Buy]', '┌───┐┌───┐┌──', '└───┘└───┘└──'], words: ['BIG', 'WORDS', '[Buy]'], 'product-spotlight': ['     ▄▄▄▄', '    ██████', '     ▀▀▀▀', 'Heading  [Buy]'] },
  'collection-list': { tiles: ['┌───┐┌───┐┌──', '└───┘└───┘└──'], panels: ['▒▒▒▒▒▒▒ Name', ' Name  ▒▒▒▒▒▒▒'], circles: [' ◯  ◯  ◯  ◯'] },
  'product-grid': { campaign: ['██████████████', '█Heading██████', '█┌─────┐┌─────', '█└─────┘└─────'], grid: ['┌────┐ ┌────┐', '└────┘ └────┘', '┌────┐ ┌────┐', '└────┘ └────┘'], 'grid-large': ['┌───────────┐', '│           │', '└───────────┘'], carousel: ['┌──────┐ ┌────', '│      │ │', '└──────┘ └────'], lead: ['┌───────────┐', '└───────────┘', '┌────┐ ┌────┐', '└────┘ └────┘'], list: ['▫ name      ○', '▫ name      ○', '▫ name      ○'] },
  'featured-product': { 'side-by-side': ['▒▒ product ▒▒', 'Name    [Buy]'], stacked: ['  ▒▒▒▒▒▒▒▒', '    [Buy]'], band: ['▒▒▒▒▒▒▒▒', '█▒▒▒▒▒▒▒██████', '█Name [Buy]███'], poster: ['BIG NAME', '▒▒▒▒▒▒▒▒▒ (฿)'] },
  'image-with-text': { 'image-left': ['▒▒▒ photo ▒▒▒', 'Our story'], 'image-right': ['▒▒▒ photo ▒▒▒', 'Our story'], overlay: ['▒▒▒▒▒▒▒▒▒▒▒▒▒▒', '▒┌Our story ┐▒'], overlap: ['▒▒▒▒▒▒▒▒▒▒', '  ┌Our story ┐'], window: ['    ▄▒▒▄', '    ▒▒▒▒', '  Our story'], letter: ['  “Our story', '    — Shop”'] },
}
const HEAD = { 'logo-left': 'Shop      ≡ ⊡', 'logo-center': '≡   Shop    ⊡', stacked: 'Shop         ⊡' }
const sketch = (t) => {
  const out = ['┌' + '─'.repeat(W) + '┐']
  const add = (s) => out.push('│' + pad(s) + '│')
  for (const { section: s } of t.home) {
    if (s === 'announcement-bar') add('▔ promo ▔▔▔▔▔▔')
    else if (s === 'header') { add(HEAD[t.layouts.header]); if (t.layouts.header === 'stacked') add('link link link→'); add('') }
    else if (s === 'trust-strip') { add('✓ · ✓ · ✓'); add('') }
    else if (s === 'footer') add('▁ ' + t.layouts.footer + ' ▁▁▁▁▁▁')
    else { for (const l of SK[s]?.[t.layouts[s]] ?? [s]) add(l); add('') }
  }
  out.push('└' + '─'.repeat(W) + '┘'); return out
}
const side = (list) => { const s = list.map(sketch), h = Math.max(...s.map((x) => x.length)); const L = [list.map((t) => (t.name.en + ' '.repeat(20)).slice(0, W + 5)).join('')]; for (let i = 0; i < h; i++) L.push(s.map((x) => (x[i] ?? ' '.repeat(W + 2)) + '   ').join('').trimEnd()); return L.join('\n') }

const fonts = (t) => [...new Set([t.style.heading.font, t.style.body.font])].join(' + ')
const wave = (i) => (i % 3 === 0 || [1, 5, 13, 20].includes(i) ? 1 : 2)
let md = `\n## The 24 templates\nWave 1 = check and show these 12 first: the calm one of each type (the safest pick) plus 4 that try the boldest ideas.\n\n| Seller type | Template | Mood | Suits | Fonts | Wave |\n|---|---|---|---|---|---|\n`
T.forEach((t, i) => { md += `| ${i % 3 ? '' : '**' + TYPE[t.type] + '**'} | ${t.name.en} (\`${t.id}\`) | ${t.mood} | ${t.suits.en} | ${fonts(t)} | ${wave(i)} |\n` })
md += `\nAll fonts are free Google Fonts. A font without Thai letters always has a Thai partner font behind it.\n\n## Section order\n| Template | Home page, top to bottom |\n|---|---|\n`
for (const t of T) md += `| ${t.name.en} | ${t.home.map((x) => NAME[x.section]).join(' → ')} |\n`
md += `\nEvery other section (reviews, questions, photos…) is there but hidden, ready to switch on.\n\n## Comparison: every template differs from every other in at least ${min} section layouts\nLast column: the most similar other template and how many of these 9 layouts differ. The rule is at least 3. Photo left and photo right count as the same.\n\n| Template | ${COLS.map((c) => c[1]).join(' | ')} | Closest |\n|---|${COLS.map(() => '---|').join('')}---|\n`
T.forEach((t, i) => { md += `| ${t.name.en} | ${COLS.map(([k]) => t.layouts[k]).join(' | ')} | ${near[i][1]}: ${near[i][0]} |\n` })
md += `\n## Phone sketches\n`
for (let i = 0; i < T.length; i += 3) md += `\n**${TYPE[T[i].type]}**\n\`\`\`\n${side(T.slice(i, i + 3))}\n\`\`\`\n`
const s = fs.readFileSync(doc, 'utf8')
fs.writeFileSync(doc, s.replace(/(<!-- tables:start -->)[\s\S]*(<!-- tables:end -->)/, (_, a, b) => a + md + b))
console.log('templates', T.length, 'closest pair differs in', min)
if (min < 3) process.exit(1)
