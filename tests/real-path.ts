// Walks the made-up sellers of sellers.json through the real start command (npm run dev), its database and its photo storage.
// Usage: npm run dev > dev.log   then   E2E_LOG=dev.log node tests/real-path.ts
// Only adds: a seller who already has a shop is left alone.
import { chromium, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import * as H from './e2e/help.ts'

const sellers = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'sellers.json'), 'utf8')) as (H.Shop & { email: string; heading: string })[]
const browser = await chromium.launch()
const step = async <T,>(who: string, what: string, f: () => Promise<T>) => { const t = Date.now(), r = await f(); console.log(`${who}: ${what} (${((Date.now() - t) / 1000).toFixed(1)} s)`); return r }
async function walk(s: (typeof sellers)[number]) {
  const ctx = await browser.newContext({ baseURL: 'http://localhost:3000', viewport: { width: 1440, height: 900 } }), page: Page = await ctx.newPage(), bad = H.complaints(page)
  ctx.setDefaultTimeout(30_000)
  await step(s.country, 'signed in', () => H.signIn(page, s.email))
  if (!page.url().includes('/onboarding')) return console.log(`${s.country}: already has a shop, left as it is`)
  const id = await step(s.country, 'shop made', () => H.onboard(page, s))
  const h = page.locator('.cv-store .sf-hero [data-field=heading]').first()
  await h.click(); await h.click(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(s.heading); await page.keyboard.press('Escape')
  await step(s.country, 'heading saved', () => H.saved(page))
  await page.goto(`/stores/${id}/products`)
  await page.locator('.d-plink').first().click()
  await page.locator('input[type=file]').first().setInputFiles(await H.photo('#7a4b5c'))
  await page.locator('.d-ph img').waitFor()
  await step(s.country, 'photo in storage', () => page.locator('.d-ph-state').waitFor({ state: 'detached' }))
  await page.locator('[data-save-product]').click(); await page.waitForURL(/\/products$/)
  await page.goto(`/stores/${id}/editor`); await page.locator('.cv-store .sf-hdr').waitFor()
  const url = await step(s.country, 'published', () => H.publish(page))
  const b = await step(s.country, 'opened as a buyer', () => H.buyer(browser, url))
  if (b.status !== 200 || !(await b.page.locator('.sf-hero').first().innerText()).includes(s.heading)) throw new Error('the live store does not show the heading')
  const size = await b.page.locator('img[src*="/media/"], img[src*="r2"]').first().evaluate(async (i: HTMLImageElement) => { i.loading = 'eager'; await i.decode(); return i.naturalWidth })
  console.log(`${s.country}: ${url} · photo ${size}px · complaints: ${bad.length ? bad.join(' | ') : 'none'}`)
}
const done = await Promise.allSettled(sellers.map(walk))
await browser.close()
for (const d of done) if (d.status === 'rejected') { console.error(String(d.reason).split('\n').slice(0, 4).join('\n')); process.exitCode = 1 }
