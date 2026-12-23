import { expect, test, type Page } from '@playwright/test'
import { buyer, complaints, onboard, publish, saved, signIn } from './help'

test('a second store language: written in the editor, read by a buyer who switches', async ({ page, browser, isMobile }) => {
  await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'ร้านพลอย', handle: '@ploy', also: true, products: [['เซรั่ม', '390']] })
  const heading = page.locator('.cv-store .sf-hero [data-field=heading]').first()
  const write = async (words: string) => { await heading.click(); await heading.click(); await expect(page.locator('.cv-store [contenteditable=true]')).toBeFocused(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.insertText(words); await page.keyboard.press('Escape'); await expect(heading).toHaveText(words) }
  await write('ผิวสวย')
  if (!isMobile) {
    await page.locator('.tb select').last().selectOption('en')
    await write('Lovely skin')
    await page.locator('.tb select').last().selectOption('th')
    await expect(heading).toHaveText('ผิวสวย')
  }
  await saved(page)
  await page.goto(`/stores/${id}/products`); await page.locator('.d-plink').first().click()
  await page.locator('input[lang=en]').fill('Serum'); await page.locator('[data-save-product]').click(); await page.waitForURL(/\/products$/)
  await page.goto(`/stores/${id}/editor`); await page.locator('.cv-store .sf-hdr').waitFor()
  const b = await buyer(browser, await publish(page))
  await expect(b.page.locator('html')).toHaveAttribute('lang', 'th')
  await expect(b.page.locator('.sf-hero').first()).toContainText('ผิวสวย')
  if (!(await b.page.locator('a.sf-lang:visible').count())) await b.page.locator('.sf-hdr summary, .sf-hdr button').first().click() // in the menu on a phone
  await b.page.locator('a.sf-lang:visible').first().click()
  await expect(b.page.locator('html')).toHaveAttribute('lang', 'en')
  if (!isMobile) await expect(b.page.locator('.sf-hero').first()).toContainText('Lovely skin')
  await expect(b.page.getByText('Serum').first()).toBeVisible()
  await b.ctx.close()
})

// names people know as they are, and things the seller typed
const FINE = /[\w.-]+@example\.com|LINE|WhatsApp|ProSeller|English|Indonesia|Bahasa|localhost|https?|example|seller-|yourshop|Instagram|Facebook|TikTok|Shopee|Lazada|Google|SPF|JPG|PNG|HEIC|Word|Ctrl|Alt|Shift|Esc|Tab|shop-[\w-]+/g
/** Every word on the screen, also the ones only read aloud or shown on hover. */
const english = (page: Page) => page.evaluate(() => {
  const out: string[] = [], skip = '.cv-store, .sf-root, [data-user], iframe, script, style, .linkbox, option, .gal-name, .tpl-now b'
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let n = walk.nextNode(); n; n = walk.nextNode()) { const e = n.parentElement!; if (!e.closest(skip) && (e as HTMLElement).checkVisibility()) out.push(n.textContent ?? '') }
  for (const e of document.querySelectorAll('[aria-label], [title], [placeholder]')) if (!e.closest(skip)) for (const a of ['aria-label', 'title', 'placeholder']) out.push(e.getAttribute(a) ?? '')
  return out
})
test('Thai screens have no leftover English', async ({ page, isMobile }) => {
  const bad = complaints(page), found = new Set<string>()
  const look = async (where: string) => { await page.waitForTimeout(250); for (const t of await english(page)) if (/[A-Za-z]{3,}/.test(t.replace(FINE, ''))) found.add(`${where}: ${t.trim().slice(0, 80)}`) }
  await page.context().addCookies([{ name: 'ui-locale', value: 'th', url: 'http://localhost:3100' }])
  await page.goto('/signin'); await look('sign in')
  await signIn(page)
  await expect(page.locator('html')).toHaveAttribute('lang', 'th')
  await look('first question')
  const id = await onboard(page, { country: 'TH', name: 'พลอย', handle: '@ploy', products: [['เซรั่ม', '390']] })
  await look('editor')
  if (!isMobile) {
    for (const tab of ['#tab-pages', '#tab-style', '#tab-sections']) { await page.locator(tab).click(); await look(tab) }
    for (let i = 0; i < 11; i++) { await page.locator('.outline .oname').nth(i).click(); await look(`section ${i}`) }
    await page.locator('.outline > .btn').click(); await look('add section'); await page.keyboard.press('Escape')
  } else for (const i of [0, 1, 2]) { await page.locator('.btoolbar button').nth(i).tap(); await look(`sheet ${i}`) }
  await page.keyboard.press('Escape'); await page.reload(); await page.locator('.cv-store .sf-hdr').waitFor()
  await page.locator('[data-publish]').click(); await expect(page.locator('[role=dialog] .btn-primary').last()).toBeEnabled(); await look('publish')
  await page.goto(`/stores/${id}/editor`); await page.locator('.cv-store .sf-hdr').waitFor(); await publish(page)
  for (const at of ['', '/products', '/products/new', '/settings', '/preview', '/editor?gallery=1', '/nothing']) { await page.goto(`/stores/${id}${at}`); await page.waitForTimeout(300); await look(at || 'home') }
  expect([...found]).toEqual([]); expect(bad).toEqual([])
})
