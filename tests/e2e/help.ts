import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { expect, type Browser, type Page } from '@playwright/test'
import sharp from 'sharp'

export const STORES = 'http://localhost:4322'
const LOG = process.env.E2E_LOG ?? path.join(import.meta.dirname, '.out/editor.log')
export const newEmail = () => `seller-${randomUUID().slice(0, 8)}@example.com`

/** The code the development server printed for this address. */
export async function codeFor(email: string): Promise<string> {
  let code = ''
  await expect.poll(() => (code = [...fs.readFileSync(LOG, 'utf8').matchAll(new RegExp(`dev-sign-in-code\\] ${email.replace(/[.+]/g, '\\$&')}\\s+(\\d{6})`, 'g'))].at(-1)?.[1] ?? ''), { timeout: 15_000 }).toMatch(/^\d{6}$/)
  return code
}
export async function signIn(page: Page, email = newEmail()) {
  // each test counts as its own visitor: the limit per address is real, and tested in the unit tests
  await page.setExtraHTTPHeaders({ 'x-real-ip': `test-${randomUUID()}` })
  await page.goto('/signin')
  await page.locator('input[name=email]').fill(email)
  await page.locator('form button').click()
  const boxes = page.locator('.onb-code input')
  await expect(boxes).toHaveCount(6, { timeout: 20_000 })
  await boxes.first().fill(await codeFor(email))
  await page.waitForURL(/\/(onboarding|stores)/)
  await page.setExtraHTTPHeaders({})
  return email
}
export interface Shop { country: 'TH' | 'ID'; name: string; handle: string; category?: string; also?: boolean; products?: [string, string][] }
/** The seven questions, then the first look. Works in any screen language: it goes by position, not words. */
export async function onboard(page: Page, s: Shop) {
  const next = () => page.locator('.onb-foot button[type=submit]').click()
  await page.locator('input[name=store-name]').fill(s.name)
  await page.locator('.seg button').nth(s.country === 'TH' ? 0 : 1).click()
  await next()
  await page.locator('.onb-cat').nth(s.country === 'TH' ? 0 : 5).click()
  await next()
  await page.locator('.onb-chip').first().click()
  await next()
  if (s.handle) await page.locator('input[name=chat]').fill(s.handle); else await page.locator('.onb-chip').click()
  await next()
  if (s.also) await page.locator('.onb-chip').click()
  await next()
  for (const [i, [name, price]] of (s.products ?? []).entries()) {
    if (i) await page.locator('.onb-stack > button').click()
    const row = page.locator('.onb-prod').nth(i).locator('input:not([type=file])')
    await row.nth(0).fill(name); await row.nth(1).fill(price)
  }
  await next()
  await expect(page.locator('.onb-pal')).toHaveCount(9)
  await next()
  await expect(page.locator('.onb-look')).toHaveCount(3)
  await page.locator('.onb-look-foot .btn-primary').click()
  await page.waitForURL(/\/stores\/[\w-]+\/editor/)
  await expect(page.locator('.cv-store .sf-hdr')).toBeVisible({ timeout: 20_000 })
  return /stores\/([\w-]+)/.exec(page.url())![1]
}
/**
 * Selects all the words being edited, the way the device does it: with the keys on a computer, and on an iPhone
 * like "Select All" in its menu. (An iPhone has no such key, and Ctrl+A there only goes to the start.)
 */
export async function selectAll(page: Page) {
  if (!(await page.evaluate(() => navigator.userAgent.includes('iPhone')))) return page.keyboard.press('ControlOrMeta+a')
  await page.evaluate(() => new Promise<void>((done) => {
    getSelection()!.selectAllChildren(document.activeElement!)
    requestAnimationFrame(() => requestAnimationFrame(() => done())) // the text editor hears about it a moment later
  }))
}
export const saved = (page: Page) => expect(page.locator('[data-save]')).toHaveAttribute('data-save', 'saved', { timeout: 20_000 })
/** Publishes from the editor and gives back the store's address. */
export async function publish(page: Page) {
  await page.locator('[data-publish]').click()
  const go = page.locator('[role=dialog] .modal-foot .btn-primary')
  await expect(go).toBeEnabled({ timeout: 20_000 })
  await go.click()
  const link = page.locator('[role=dialog] a[href*="/s/"]').first()
  await expect(link).toBeVisible({ timeout: 20_000 })
  const url = (await link.getAttribute('href'))!
  await page.keyboard.press('Escape')
  return url
}
export const photo = async (color = '#c2410c', w = 1600, h = 1200) => ({ name: 'photo.jpg', mimeType: 'image/jpeg', buffer: await sharp({ create: { width: w, height: h, channels: 3, background: color } }).composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><circle cx="${w / 2}" cy="${h / 2}" r="${h / 3}" fill="#fff"/></svg>`) }]).jpeg().toBuffer() })
/** What a buyer sees: a fresh browser, never signed in. */
export async function buyer(browser: Browser, url: string, phone = false) {
  const ctx = await browser.newContext(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true } : { viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const res = await page.goto(url)
  return { ctx, page, status: res?.status() }
}
/** Anything the browser complained about: used to fail a test on hidden errors. */
export function complaints(page: Page) {
  const out: string[] = []
  page.on('pageerror', (e) => out.push('error: ' + e.message))
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_INTERNET|net::/.test(m.text())) out.push('console: ' + m.text().slice(0, 400)) })
  return out
}
export const noSidewaysScroll = (page: Page) => expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
