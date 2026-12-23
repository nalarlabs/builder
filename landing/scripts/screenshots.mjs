// Takes the template screenshots used on this page from our clickable prototype.
// Run the prototype first (cd prototype && npx vite --port 5291), then: node scripts/screenshots.mjs http://localhost:5291/
// Products and photos in the pictures are our own samples.
import fs from 'node:fs'
import { chromium } from '@playwright/test'

const base = process.argv[2] ?? 'http://localhost:5291/'
const TEMPLATES = { 'sunday-market': 'fashion', 'front-row': 'fashion', jelly: 'beauty', 'warm-kitchen-food': 'food', 'primary-room': 'home', 'power-up': 'gadgets', 'jewel-box': 'modest' }
const VIEW = { width: 390, height: 780 }, OUT_WIDTH = 540
const out = new URL('../public/shots/', import.meta.url)
fs.mkdirSync(out, { recursive: true })
const jobs = Object.entries(TEMPLATES).flatMap(([id, cat]) => ['th', 'id', 'en'].map((lang) => ({ id, cat, lang })))
const browser = await chromium.launch()
await Promise.all([1, 2, 3, 4].map(async () => {
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  const page = await ctx.newPage(), tool = await ctx.newPage()
  for (let j; (j = jobs.shift());) {
    await page.goto(`${base}#/lab?theme=${j.id}&lang=${j.lang}&cat=${j.cat}&n=8&k=${Math.random()}`)
    await page.waitForSelector('.sf-root')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(250)
    const png = (await page.screenshot()).toString('base64')
    const webp = await tool.evaluate(async ({ png, w, h }) => {
      const i = new Image(); i.src = 'data:image/png;base64,' + png; await i.decode()
      const c = document.createElement('canvas'); c.width = w; c.height = h
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, w, h)
      return c.toDataURL('image/webp', 0.76)
    }, { png, w: OUT_WIDTH, h: (OUT_WIDTH * VIEW.height) / VIEW.width })
    fs.writeFileSync(new URL(`${j.id}-${j.lang}.webp`, out), Buffer.from(webp.split(',')[1], 'base64'))
  }
}))
await browser.close()
