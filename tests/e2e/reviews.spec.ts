// One test for each problem the overnight reviews found, so none of them comes back.
import { expect, test } from '@playwright/test'
import { buyer, codeFor, complaints, newEmail, onboard, publish, saved, signIn } from './help'

test('sign-up: pictures have a normal size, Back goes one question back, and a chat contact is not needed', async ({ page, browser, isMobile }) => {
  await signIn(page)
  await page.locator('input[name=store-name]').fill('No Chat')
  await page.locator('.seg button').first().click()
  await page.locator('.onb-foot button[type=submit]').click()
  const card = (await page.locator('.onb-cat').first().boundingBox())!
  expect(card.height).toBeLessThan(card.width * 1.6)
  await page.goBack()
  await expect(page.locator('input[name=store-name]')).toHaveValue('No Chat')
  await onboard(page, { country: 'TH', name: 'No Chat', handle: '', products: [['Soap', '120']] })
  const url = await publish(page), b = await buyer(browser, url, isMobile)
  await expect(b.page.locator('.sf-hdr')).toBeVisible()
  await expect(b.page.locator('body')).not.toContainText(/ทักแชท|LINE/)
  await expect(b.page.locator('.sf-coltile')).toHaveCount(0) // sample groups are not for buyers
  // an address typed with capitals still opens the shop
  await b.page.goto(url.replace(/[^/]+$/, (s) => s.toUpperCase()))
  await expect(b.page).toHaveURL(url)
  await b.ctx.close()
})

test('text pasted from Word with tabs is saved', async ({ page, isMobile }) => {
  test.skip(isMobile, 'same code on a phone')
  await signIn(page)
  await onboard(page, { country: 'TH', name: 'Tabs', handle: '@tabs' })
  const h = page.locator('.cv-store .sf-hero h1, .cv-store .sf-hero h2').first()
  await h.click(); await h.click()
  await expect(page.locator('.cv-store .tx')).toBeVisible()
  await page.evaluate(() => { const d = new DataTransfer(); d.setData('text/plain', '•\tGlow\tup'); document.activeElement!.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) })
  await page.keyboard.press('Escape')
  await expect(h).toContainText('• Glow up')
  await saved(page)
})

test('Back asks before unsaved product text is lost', async ({ page }) => {
  const bad = complaints(page)
  await signIn(page)
  const id = await onboard(page, { country: 'ID', name: 'Kembali', handle: '081234567890' })
  await page.goto(`/stores/${id}/products`)
  await page.locator('a[href$="/products/new"]').first().click()
  const name = page.locator('input[name=name]')
  await name.fill('Hijab')
  await page.goBack()
  const ask = page.locator('[role=dialog], dialog[open]')
  await expect(ask).toBeVisible()
  await ask.locator('.btn-primary').click()
  await expect(name).toHaveValue('Hijab')
  await page.goBack()
  await ask.locator('.btn-danger').click()
  await expect(page).toHaveURL(/\/products$/)
  expect(bad).toEqual([])
})

test('phone: Back closes the open sheet first', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone only')
  await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'Sheets', handle: '@sheets' })
  await page.goto(`/stores/${id}`)
  await page.locator('.d-top a[href$="/editor"]').click()
  await page.locator('.btoolbar button').nth(2).click()
  await expect(page.locator('.sheet')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.sheet')).toHaveCount(0)
  await expect(page).toHaveURL(/\/editor$/)
  // closed with its own button: the next Back leaves the editor at once
  await page.locator('.btoolbar button').nth(2).click()
  await page.locator('.sheet-grip .btn-icon').click()
  await expect(page.locator('.sheet')).toHaveCount(0)
  await page.goBack()
  await expect(page).toHaveURL(new RegExp(`/stores/${id}$`))
})

test('slow phone: words typed before the page is ready are kept, at sign-in and at the shop name', async ({ page }) => {
  // hold back the app's code, so the page can be seen and typed in but does not work yet
  const slow = async (typeEarly: () => Promise<void>) => {
    let go = () => {}
    const wait = new Promise<void>((ok) => { go = ok })
    await page.route(/\/_next\/static\/.*\.js/, async (r) => { await wait; await r.continue() })
    try { await typeEarly() } finally { go() }
    await page.unrouteAll({ behavior: 'wait' })
  }
  const email = newEmail(), field = page.locator('input[name=email]')
  await page.setExtraHTTPHeaders({ 'x-real-ip': `test-${email}` })
  await slow(async () => {
    await page.goto('/signin', { waitUntil: 'commit' })
    await field.fill(email)
    await expect.soft(page.locator('form button')).toBeDisabled() // pressing it now would reload the page with the address in the link
  })
  await page.locator('form button').click()
  await expect(page.locator('.onb-code input')).toHaveCount(6)
  await page.locator('.onb-code input').first().fill(await codeFor(email))
  await page.waitForURL(/\/onboarding/)
  const name = page.locator('input[name=store-name]')
  await slow(async () => {
    await page.goto('/onboarding', { waitUntil: 'commit' })
    await name.fill('Typed Early')
  })
  await page.locator('.onb-foot button[type=submit]').click()
  await expect(page.locator('.onb-cat').first()).toBeVisible()
  await page.goBack()
  await expect(name).toHaveValue('Typed Early')
})

test('sign-up: every kind of shop has a picture', async ({ page }) => {
  await signIn(page)
  await page.locator('input[name=store-name]').fill('Pictures')
  await page.locator('.seg button').first().click()
  await page.locator('.onb-foot button[type=submit]').click()
  await expect(page.locator('.onb-cat')).toHaveCount(9)
  await expect.poll(() => page.locator('.onb-cat').evaluateAll((all) => all.filter((c) => (c.querySelector('img')?.naturalWidth ?? 0) < 100).length)).toBe(0)
})

test('"First one big": the big photo ends where the photos beside it end', async ({ page, isMobile }) => {
  test.skip(isMobile, 'on a phone nothing stands beside the big photo')
  await signIn(page)
  await onboard(page, { country: 'ID', name: 'Rata', handle: '081234567890', products: [['Baju Satu', '125000'], ['Baju dengan nama yang panjang sekali sampai dua baris penuh di kartu', '145000'], ['Baju Tiga', '175000']] })
  const grid = page.locator('.cv-store .sf-product-grid')
  await grid.locator('.sf-sec-title').click(); await page.keyboard.press('Escape')
  await page.locator('[data-layout=lead]').click()
  await expect(grid.locator('.g-lead .sf-card')).toHaveCount(3)
  const ends = await grid.locator('.sf-card .sf-img').evaluateAll((all) => all.map((e) => e.getBoundingClientRect().bottom))
  expect(Math.abs(ends[0] - ends[2])).toBeLessThan(1)
  await saved(page)
})
