import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const LANGS = ['th', 'id', 'en'] as const
const total = (page: Page) => page.locator('[data-total]')
// The radio itself is invisible on top of its label, so click it the way a finger would.
const pick = (page: Page, name: string, value: string) => page.locator(`input[name="${name}"][value="${value}"]`).click()

for (const lang of LANGS) {
  test.describe(lang, () => {
    test('loads cleanly: right language, no sideways scroll, no outside requests, no cookies', async ({ page, context }) => {
      const problems: string[] = [], outside: string[] = []
      page.on('console', (m) => m.type() === 'error' && problems.push(m.text()))
      page.on('pageerror', (e) => problems.push(String(e)))
      page.on('request', (r) => { if (!/^(http:\/\/localhost:4400|data:)/.test(r.url())) outside.push(r.url()) })
      await page.goto(`/${lang}/`)
      await page.evaluate(() => { for (const i of document.images) i.loading = 'eager' })
      await page.waitForLoadState('networkidle')
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('h1')).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
      expect(await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src))).toEqual([])
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0)
      expect(await context.cookies()).toEqual([])
      expect(outside).toEqual([])
      expect(problems).toEqual([])
    })

    test('no accessibility problems, also with everything open and errors showing', async ({ page }) => {
      await page.goto(`/${lang}/`)
      const scan = async () => (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze())
        .violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)
      expect(await scan()).toEqual([])
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true }))
      await pick(page, 'marketplace', 'lazada')
      await page.locator('#c-own').fill('200')
      await page.locator('#c-price').fill('abc')
      await page.locator('[data-join] button').click()
      expect(await scan()).toEqual([])
    })

    test('buttons and fields are at least 44px tall', async ({ page }) => {
      await page.goto(`/${lang}/`)
      const small = await page.locator('.button:visible, .running:visible, .small a:visible, .choices label, .options label, summary, .box:visible, select, header nav a').evaluateAll((els) =>
        els.map((e) => [e.textContent!.trim().slice(0, 30), Math.round(e.getBoundingClientRect().height)] as const).filter(([, h]) => h < 44))
      expect(small).toEqual([])
    })
  })
}

test('calculator: hand-worked examples from docs/fees.md', async ({ page }) => {
  await page.goto('/en/')
  await expect(total(page)).toHaveText('฿8,666') // example 1 is what the page opens with
  await pick(page, 'marketplace', 'tiktok')
  await page.locator('#c-category').selectOption('shoesBags')
  await page.locator('#c-price').fill('3,000')
  await page.locator('#c-orders').fill('200')
  await expect(total(page)).toHaveText('฿129,894') // example 3
  await expect(page.locator('[data-notes]')).toContainText('maximum per item')
  await pick(page, 'country', 'ID')
  await expect(page.locator('#c-price')).toHaveValue('120,000')
  await expect(page.locator('[data-market="tiktok"]')).toHaveText('TikTok Shop / Tokopedia')
  await page.locator('#c-category').selectOption('beauty')
  await page.locator('#c-price').fill('1.000.000')
  await page.locator('#c-orders').fill('10')
  await expect(total(page)).toHaveText('Rp1,537,500') // example 5
})

test('calculator: Lazada asks for the seller’s own rate and shows no guess', async ({ page }) => {
  await page.goto('/th/')
  await pick(page, 'marketplace', 'lazada')
  await expect(total(page)).toHaveText('–')
  await expect(page.locator('[data-unconfirmed]')).toBeVisible()
  await expect(page.locator('[data-category]')).toBeHidden()
  await expect(page.locator('[data-sources-box]')).toBeHidden()
  await page.locator('#c-price').fill('500')
  await page.locator('#c-orders').fill('80')
  await page.locator('#c-own').fill('12,5')
  await expect(total(page)).toHaveText('฿5,000') // example 7
})

test('calculator: wrong numbers get a message, not a result', async ({ page }) => {
  await page.goto('/id/')
  await page.locator('#c-orders').fill('0')
  await expect(page.locator('#c-orders-err')).toBeVisible()
  await expect(page.locator('#c-orders')).toHaveAttribute('aria-invalid', 'true')
  await expect(total(page)).toHaveText('–')
  await page.locator('#c-orders').fill('120')
  await expect(page.locator('#c-orders-err')).toBeHidden()
  await expect(total(page)).toHaveText('Rp1.338.000') // example 4
})

test('huge numbers stay inside the page', async ({ page }) => {
  await page.goto('/id/')
  await pick(page, 'marketplace', 'tiktok')
  await page.locator('#c-price').fill('100jt')
  await page.locator('#c-orders').fill('100000')
  await expect(total(page)).toHaveText('Rp931.125.000.000') // 925 + 6 + 0.125 billion
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
  await page.locator('#c-price').fill('100000001')
  await expect(page.locator('#c-price-err')).toBeVisible()
})

test('on phones the running total follows the seller and never covers the field in use', async ({ page, viewport }) => {
  test.skip(viewport!.width > 900, 'phones only')
  await page.goto('/id/')
  const bar = page.locator('.running')
  for (const id of ['#c-price', '#c-orders', '#c-extra']) {
    await page.evaluate(() => scrollTo(0, 0))
    await page.locator(id).focus()
    const [field, strip] = [await page.locator(id).boundingBox(), await bar.boundingBox()]
    expect(field!.y + field!.height, id).toBeLessThanOrEqual(strip!.y)
    expect(strip!.y + strip!.height).toBeLessThanOrEqual(viewport!.height + 1)
  }
  await page.locator('#c-price').fill('85rb')
  await expect(bar).toContainText('Rp991.500') // 85,000 x 120 x 8.25% + 1,250 x 120
  await bar.click()
  await expect(total(page)).toBeInViewport()
})

test('links choose the matching option in the form', async ({ page }) => {
  await page.goto('/en/')
  await expect(page.locator('input[name="want"][value="wait"]')).toBeChecked()
  await page.locator('.status a').click()
  await expect(page.locator('input[name="want"][value="talk"]')).toBeChecked()
  await page.locator('.hero .primary').click()
  await expect(page.locator('input[name="want"][value="wait"]')).toBeChecked()
})

test('Thai words are never split across lines', async ({ page }) => {
  const words = ['ค่าธรรมเนียม', 'ออเดอร์', 'แอฟฟิลิเอต', 'คอมมิชชั่น', 'เทมเพลต', 'แพลตฟอร์ม', 'สกินแคร์', 'โปรแกรม', 'พร้อมเพย์', 'อัตโนมัติ', 'สต๊อก', 'ที่อยู่']
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/th/')
    await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true }); return document.fonts.ready })
    const split = await page.evaluate((words) => {
      const found: string[] = [], walk = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
      for (let n; (n = walk.nextNode());) {
        const raw = n.textContent!, at: number[] = []
        const plain = [...raw].filter((c, i) => c !== '\u2060' && (at.push(i), true)).join('')
        for (const w of words) for (let i = plain.indexOf(w); i >= 0; i = plain.indexOf(w, i + 1)) {
          const r = document.createRange(); r.setStart(n, at[i]); r.setEnd(n, at[i + w.length - 1] + 1)
          const rects = [...r.getClientRects()].filter((x) => x.width > 1)
          if (rects.length && Math.max(...rects.map((x) => x.top)) - Math.min(...rects.map((x) => x.top)) > 10) found.push(w)
        }
      }
      return found
    }, words)
    expect(split, `${width}px`).toEqual([])
  }
})

test('sign-up preview says nothing was sent, sends nothing and keeps nothing', async ({ page }) => {
  await page.goto('/en/')
  await page.waitForLoadState('networkidle')
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  const form = page.locator('[data-join]')
  await expect(form).toContainText('sends nothing and saves nothing')
  await form.locator('button').click()
  await expect(page.locator('#j-name')).toBeFocused()
  await page.locator('#j-name').fill('Test shop')
  await page.locator('#j-contact').fill('test-id')
  await page.keyboard.press('Enter')
  await expect(form.locator('[data-done]')).toContainText('nothing was sent or saved')
  await expect(page.locator('#j-name')).toHaveValue('')
  expect(page.url()).not.toContain('test')
  expect(requests.filter((u) => !/\/(shots|_astro)\//.test(u))).toEqual([])
})

test('the whole page works from the keyboard', async ({ page, browserName }) => {
  await page.goto('/en/')
  // Safari skips links on Tab unless a Mac setting is on; Alt+Tab visits everything.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab'
  await page.keyboard.press(tab)
  await expect(page.locator('.skip')).toBeFocused()
  await expect(page.locator('.skip')).toBeInViewport()
  const seen: string[] = []
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press(tab)
    const at = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement
      if (!e || e === document.body) return null
      const target = e.closest('.box, .choices label, .options label') ?? e
      const painted = [e, target, e.nextElementSibling].some((x) => x && getComputedStyle(x).outlineStyle !== 'none' && parseFloat(getComputedStyle(x).outlineWidth) >= 2)
      return { id: e.id || e.getAttribute('name') || e.textContent!.trim().slice(0, 24) || e.className, painted }
    })
    if (!at) break
    expect(at.painted, `focus ring on ${at.id}`).toBe(true)
    seen.push(at.id)
    if (at.id === 'Try the form') break
  }
  for (const id of ['country', 'marketplace', 'c-category', 'c-price', 'c-orders', 'want', 'j-name', 'j-contact', 'Try the form']) expect(seen).toContain(id)
  await page.locator('input[name="marketplace"][value="shopee"]').focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('input[name="marketplace"][value="tiktok"]')).toBeChecked()
  await expect(total(page)).toHaveText('฿9,792')
})

test('no text is cut off when text is much larger', async ({ page }) => {
  for (const lang of LANGS) {
    await page.goto(`/${lang}/`)
    await page.addStyleTag({ content: '' }).catch(() => {}) // the page policy blocks added styles; use the DOM instead
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; document.body.style.zoom = '1.5' })
    const cut = await page.locator('.button, .choices span, h1, h2, legend, label').evaluateAll((els) =>
      els.filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' && e.clientWidth > 0).map((e) => e.textContent!.trim().slice(0, 40)))
    expect(cut, lang).toEqual([])
  }
})

test('the front door opens the browser’s own language', async ({ browser, baseURL }) => {
  for (const [locale, path] of [['th-TH', '/th/'], ['id-ID', '/id/'], ['fr-FR', '/']]) {
    const ctx = await browser.newContext({ locale, baseURL })
    const page = await ctx.newPage()
    await page.goto('/')
    await page.waitForURL(`**${path}`)
    if (path === '/') await expect(page.locator('main a')).toHaveCount(3)
    await ctx.close()
  }
})
