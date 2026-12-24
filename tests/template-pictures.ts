// Takes the gallery pictures again: every template on a phone and a laptop, in Thai and Indonesian.
// Start `node tests/e2e/serve.mjs` first, then: node tests/template-pictures.ts [template id...]
// Uses the gallery's own demo, so a picture shows what the demo shows. Only our own stand-in products and photos.
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { signIn } from './e2e/help.ts'

const root = path.join(import.meta.dirname, '../packages/templates'), only = process.argv.slice(2)
const CAT: Record<string, string> = { general: 'other' }
const SIZE = { p: { w: 390, h: 1170, out: 340 }, d: { w: 1280, h: 1120, out: 720 } }
const themes = fs.readdirSync(path.join(root, 'src/data')).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(root, 'src/data', f), 'utf8')) as { id: string; type: string }).filter((t) => t.id && (!only.length || only.includes(t.id)))
const jobs = themes.flatMap((t) => (['th', 'id'] as const).flatMap((l) => (['p', 'd'] as const).map((d) => ({ t, l, d }))))
const total = jobs.length, b = await chromium.launch()
await Promise.all([0, 1, 2, 3].map(async () => {
  const ctx = await b.newContext({ baseURL: 'http://localhost:3100' }), page = await ctx.newPage()
  await signIn(page)
  for (let j; (j = jobs.shift());) {
    const s = SIZE[j.d], th = j.l === 'th'
    await page.setViewportSize({ width: s.w, height: s.h })
    const a = { country: th ? 'TH' : 'ID', name: th ? 'ร้านบ้านริน' : 'Rumah Rin', cats: [CAT[j.t.type] ?? j.t.type], where: [], handle: th ? '@baanrin' : '081234567890', noChat: false, lang: j.l, alsoEn: false, prods: [{ name: '', price: '' }], palette: null }
    await page.evaluate((x) => sessionStorage.setItem('onboarding', x), JSON.stringify({ a, step: 'look' }))
    await page.goto('/onboarding')
    await page.locator('.onb-look-foot .btn-secondary').click()
    await page.locator(`.gal-card[data-theme-id="${j.t.id}"]`).click()
    const view = page.locator('.fr-page')
    await view.locator('.sf-root').waitFor()
    await view.evaluate((el, { w, h }) => { el.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;transform:none;z-index:99999;overflow:hidden;border-radius:0;--fr-h:${h}px`; for (let p = el.parentElement; p && p.tagName !== 'DIALOG'; p = p.parentElement) { p.style.transform = 'none'; p.style.overflow = 'visible'; p.style.contain = 'none' } }, s)
    await page.evaluate(() => document.fonts.ready); await page.waitForLoadState('networkidle'); await page.waitForTimeout(250)
    await sharp(await page.screenshot({ clip: { x: 0, y: 0, width: s.w, height: s.h } })).resize(s.out).webp({ quality: 78 }).toFile(path.join(root, `assets/templates/${j.t.id}-${j.l}-${j.d}.webp`))
  }
}))
await b.close()
console.log(`${total} pictures taken`)
