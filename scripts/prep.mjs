#!/usr/bin/env node
// Runs before dev, build, tests and type-check:
//  1. turns the store's words into small functions (Paraglide), so a store page ships only the words it uses
//  2. copies fonts and pictures into each app's public/_s/ and writes one CSS file per font
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@inlang/paraglide-js'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(root, ...p)
await compile({ project: at('packages/language/project.inlang'), outdir: at('packages/language/src/paraglide'), strategy: ['baseLocale'], emitTsDeclarations: true, outputStructure: 'message-modules', cleanOutdir: true })

const { FONTS, fontSlug } = await import(at('packages/templates/src/fonts.ts'))
const KEEP = new Set(['thai', 'latin', 'latin-ext'])
const out = at('packages/templates/.assets')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true })
const blocks = {}
for (const [name, f] of Object.entries(FONTS)) {
  for (const file of f.files) {
    blocks[file] ??= fs.readFileSync(at('node_modules/@fontsource', file + '.css'), 'utf8').split('@font-face').slice(1).flatMap((b) => {
      const woff = /url\(\.\/files\/([\w-]+)\.woff2\)/.exec(b)?.[1]
      const subset = woff && [...KEEP].sort((a, c) => c.length - a.length).find((s) => woff.includes(`-${s}-`))
      if (!woff || !subset) return []
      fs.copyFileSync(at('node_modules/@fontsource', file.split('/')[0], 'files', woff + '.woff2'), path.join(out, 'fonts', woff + '.woff2'))
      const get = (k) => new RegExp(`${k}:\\s*([^;}]+)`).exec(b)?.[1].trim()
      return [`@font-face{font-family:${get('font-family')};font-style:normal;font-weight:${get('font-weight')};font-display:swap;src:url(/_s/fonts/${woff}.woff2) format('woff2')${get('unicode-range') ? `;unicode-range:${get('unicode-range')}` : ''}}`]
    }).join('\n')
  }
  fs.writeFileSync(path.join(out, 'fonts', fontSlug(name) + '.css'), f.files.map((x) => blocks[x]).join('\n') + '\n')
}
// drawn pictures get a second, smaller size, so phones don't download the laptop one
fs.cpSync(at('packages/templates/assets/art'), path.join(out, 'art'), { recursive: true })
await Promise.all(fs.readdirSync(path.join(out, 'art')).map((f) => sharp(path.join(out, 'art', f)).resize({ width: 640 }).webp({ quality: 72 }).toFile(path.join(out, 'art', f.replace('.webp', '-640.webp')))))
for (const app of ['editor', 'storefront']) {
  if (!fs.existsSync(at('apps', app, 'package.json'))) continue
  const pub = at('apps', app, 'public/_s')
  fs.rmSync(pub, { recursive: true, force: true })
  fs.cpSync(path.join(out, 'fonts'), path.join(pub, 'fonts'), { recursive: true })
  fs.cpSync(path.join(out, 'art'), path.join(pub, 'art'), { recursive: true })
  // the gallery's stand-in photos and template pictures are for sellers only; the live store never needs them
  if (app === 'editor') for (const d of ['demo', 'templates']) fs.cpSync(at('packages/templates/assets', d), path.join(pub, d), { recursive: true })
}
console.log('Prepared: store words, fonts, pictures.')
