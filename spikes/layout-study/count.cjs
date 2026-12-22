// Counts labels over all site notes. Usage: node count.cjs [--since slug,slug]  Prints per section: label, sites (TH+ID part).
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../../docs/design/layout-study'), L = JSON.parse(fs.readFileSync(D + '/labels.json'))
const N = [], bad = []
for (const f of fs.readdirSync(D + '/sites').filter((f) => f.endsWith('.md'))) { try { const j = JSON.parse(/```json\n([\s\S]*?)```/.exec(fs.readFileSync(`${D}/sites/${f}`, 'utf8'))[1]); for (const k in L) for (const x of j[k] ?? []) if (!L[k].includes(x)) bad.push(`${f}: ${k}=${x}`); N.push(j) } catch (e) { bad.push(f + ' ' + e.message) } }
const U = N.filter((n) => n.usable); console.log(`${N.length} notes, ${U.length} usable`); if (bad.length) console.log('FIX:', bad.join('; '))
const by = {}; for (const n of U) by[n.type] = (by[n.type] ?? 0) + 1; console.log('per type', by, 'TH/ID', U.filter((n) => /TH|ID/.test(n.country)).length); console.log('photos', ['studio', 'mixed', 'ordinary'].map((p) => p + ' ' + U.filter((n) => n.photos === p).length).join(', '))
for (const k in L) { const seen = U.filter((n) => (n[k] ?? []).length).length; console.log(`\n${k} (seen on ${seen})`); for (const x of L[k]) { const s = U.filter((n) => (n[k] ?? []).includes(x)); if (s.length) console.log(`  ${String(s.length).padStart(3)}${s.length < 5 ? ' early' : ''}  ${x}  (TH/ID ${s.filter((n) => /TH|ID/.test(n.country)).length})`) } }
if (process.argv.includes('--order')) for (const t in by) { console.log('\n' + t); for (const n of U.filter((n) => n.type === t)) console.log('  ' + n.slug + ': ' + (n.order ?? []).join(' > ')) }
if (process.argv.includes('--new')) for (const n of U) for (const x of n.new ?? []) console.log(`NEW ${n.slug}${/TH|ID/.test(n.country) ? '*' : ''}: ${x}`)
