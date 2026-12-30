// Takes the gallery pictures: every template on a phone (p), a laptop (d) and a taller laptop page (t), in Thai and Indonesian.
// Usage (dev server running): node scripts/template-pictures.mjs http://localhost:5190/ [template id...]
// Only one kind: KIND=t node scripts/template-pictures.mjs ...
// Writes public/templates/<id>-<th|id>-<p|d|t>.webp. Uses only our own stand-in products and photos.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '../../node_modules/playwright')
const here = path.dirname(fileURLToPath(import.meta.url))
const [base, ...only] = process.argv.slice(2)
const OUT = path.join(here, '../public/templates'); fs.mkdirSync(OUT, { recursive: true })
const CAT = { fashion: 'fashion', streetwear: 'streetwear', modest: 'modest', beauty: 'beauty', food: 'food', home: 'home', gadgets: 'gadgets', general: 'other' }
const SIZE = { p: { w: 390, h: 1170, out: 340 }, d: { w: 1280, h: 1120, out: 720 }, t: { w: 1280, h: 1600, out: 640 } }
const data = path.join(here, '../src/themes/data')
const jobs = fs.readdirSync(data).map((f) => JSON.parse(fs.readFileSync(path.join(data, f)))).filter((t) => !only.length || only.includes(t.id)).flatMap((t) => ['th', 'id'].flatMap((l) => Object.keys(SIZE).filter((d) => !process.env.KIND || d === process.env.KIND).map((d) => ({ t, l, d }))))
const b = await chromium.launch()
let bytes = 0
await Promise.all([0, 1, 2, 3].map(async () => {
  const ctx = await b.newContext({ reducedMotion: 'reduce' }), page = await ctx.newPage(), tool = await ctx.newPage()
  for (let j; (j = jobs.shift());) {
    const s = SIZE[j.d]
    await page.setViewportSize({ width: s.w, height: s.h })
    await page.goto(`${base}#/lab?theme=${j.t.id}&lang=${j.l}&cat=${CAT[j.t.type]}&n=8&k=${Math.random()}`); await page.waitForSelector('.sf-root'); await page.evaluate(() => document.fonts.ready)
    await page.waitForLoadState('networkidle'); await page.waitForTimeout(250)
    const png = (await page.screenshot({ clip: { x: 0, y: 0, width: s.w, height: s.h } })).toString('base64')
    const webp = await tool.evaluate(async ({ png, w, r }) => { const i = new Image(); i.src = 'data:image/png;base64,' + png; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * r); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/webp', 0.72) }, { png, w: s.out, r: s.h / s.w })
    const buf = Buffer.from(webp.split(',')[1], 'base64'); bytes += buf.length
    fs.writeFileSync(path.join(OUT, `${j.t.id}-${j.l}-${j.d}.webp`), buf)
  }
}))
await b.close()
console.log(`${fs.readdirSync(OUT).length} pictures in public/templates, ${Math.round(bytes / 1024)} KB written`)
