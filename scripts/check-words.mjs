// Every word the seller's screens ask for exists in all three languages, and none lies around unused.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dir = join(root, 'packages/language/messages/app')
const all = {}
for (const l of ['en', 'th', 'id']) all[l] = Object.assign({}, ...readdirSync(dir).filter((f) => f.endsWith(`.${l}.json`)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))))

const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) ? [p] : [] })
const src = files(join(root, 'apps/editor/src')).map((f) => readFileSync(f, 'utf8')).join('\n')
const PREFIX = 'core|onb|in|err|gone|crash|editor|dash|pub|gal'
const flat = (k) => k.replace(/[.-]/g, '_')
const used = new Set(), starts = new Set()
for (const m of src.matchAll(new RegExp(`(['"\`])((?:${PREFIX})[._][\\w.$\\-{}() ?:'!=+]*?)\\1`, 'g'))) {
  const k = m[2]
  if (k.includes('${')) starts.add(flat(k.slice(0, k.indexOf('${')))); else if (/[._]$/.test(k)) starts.add(flat(k)); else used.add(flat(k))
}
// names built from two parts, like `editor.${setting}.${value}`
for (const k of ['corners_', 'buttons_', 'spacing_', 'spaceAbove', 'spaceBelow', 'height']) starts.add('editor_' + k)
starts.delete('editor_')
const have = Object.keys(all.en)
const isTheme = (k) => /^editor_(theme|suits)_/.test(k)
export const missing = [...used].filter((k) => !(k in all.en) && !isTheme(k)).sort()
export const emptyStarts = [...starts].filter((s) => !have.some((k) => k.startsWith(s)) && !isTheme(s)).sort()
export const unused = have.filter((k) => !used.has(k) && ![...starts].some((s) => k.startsWith(s))).sort()
export const uneven = ['th', 'id'].flatMap((l) => [...have.filter((k) => !(k in all[l])), ...Object.keys(all[l]).filter((k) => !(k in all.en))].map((k) => `${l}: ${k}`))
if (process.argv[1] === import.meta.filename) {
  console.log(JSON.stringify({ missing, emptyStarts, uneven, unused: process.argv.includes('--unused') ? unused : unused.length }, null, 1))
  process.exitCode = missing.length || emptyStarts.length || uneven.length ? 1 : 0
}
