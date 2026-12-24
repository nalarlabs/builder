import { expect, test } from '@playwright/test'
import { buyer, complaints, noSidewaysScroll, onboard, publish, saved, signIn } from './help'

const origin = { origin: 'http://localhost:3100' }
const LONG = { TH: 'ครีมบำรุงผิวหน้าสูตรเข้มข้นพิเศษผสมวิตามินซีและไฮยาลูรอนสำหรับผิวแห้งมากและผิวแพ้ง่ายใช้ได้ทุกวันทั้งเช้าและก่อนนอนขนาดใหญ่', ID: 'PashminaCerutiBabydollPremiumAntiKusutUntukHijabHarianDanAcaraResmiUkuranJumboWarnaDustyPink Setelan Keluarga Lebaran' }
for (const [country, name] of [['TH', 'ร้านเสื้อผ้าแฟชั่นและเครื่องประดับทำมือของคุณพลอยสาขาจตุจักร'], ['ID', 'Toko Busana Muslim Keluarga Sekar Arum Wangi Nusantara']] as const) {
  test(`${country}: very long names, no photos, one product`, async ({ page, browser, isMobile }) => {
    const bad = complaints(page)
    await signIn(page)
    const id = await onboard(page, { country, name, handle: country === 'TH' ? '@ploy' : '081234567890' })
    const r = await page.request.post(`/api/stores/${id}/products`, { headers: origin, data: { name: LONG[country].slice(0, 120), price: 129000000, description: LONG[country].repeat(5), photos: [], hidden: false } })
    expect(r.status()).toBe(200)
    for (const at of ['', '/products', '/settings', '/editor']) { await page.goto(`/stores/${id}${at}`); await page.waitForTimeout(300); await noSidewaysScroll(page) }
    await page.locator('.cv-store .sf-hdr').waitFor()
    const url = await publish(page), b = await buyer(browser, url, isMobile), seen = complaints(b.page)
    await noSidewaysScroll(b.page)
    for (const at of ['/products']) { await b.page.goto(url + at); await noSidewaysScroll(b.page) }
    await b.page.locator('.sf-main a[href*="/p/"], main a[href*="/p/"]').first().click()
    await b.page.waitForURL(/\/p\//); await noSidewaysScroll(b.page)
    await b.page.screenshot({ path: `tests/e2e/.out/long-${country}-${isMobile ? 'phone' : 'laptop'}.png`, fullPage: true })
    await b.ctx.close()
    expect([...bad, ...seen]).toEqual([])
  })
}

test('100 products: the editor stays quick and buyers get pages', async ({ page, browser, isMobile }) => {
  await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'Hundred', handle: '@hundred' })
  for (let i = 0; i < 100; i += 10) {
    const rs = await Promise.all(Array.from({ length: 10 }, (_, k) => page.request.post(`/api/stores/${id}/products`, { headers: origin, data: { name: `Product ${i + k + 1}`, price: 10000 + i * 100, description: 'x', photos: [], hidden: false } })))
    for (const r of rs) expect(r.status()).toBe(200)
  }
  await page.goto(`/stores/${id}/products`)
  await expect(page.locator('.d-prow')).toHaveCount(100)
  await page.locator('input[type=search]').fill('Product 77'); await expect(page.locator('.d-prow')).toHaveCount(1)
  await page.goto(`/stores/${id}/editor`); await page.locator('.cv-store .sf-hdr').waitFor()
  const url = await publish(page), b = await buyer(browser, url + '/products', isMobile)
  const names = new Set<string>()
  for (let n = 0; n < 10; n++) {
    for (const x of await b.page.locator('.sf-card-name, .sf-row-name').allTextContents()) names.add(x.trim())
    const next = b.page.locator('a[rel=next]')
    if (!(await next.count())) break
    await next.first().click(); await b.page.waitForURL(new RegExp(`page=${n + 2}`))
  }
  expect(names.size).toBe(100)
  await b.ctx.close()
})

test('slow phone network: the store shows its words early', async ({ page, browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chrome can slow the network')
  await signIn(page)
  await onboard(page, { country: 'TH', name: 'Slow', handle: '@slow', products: [['Serum', '390']] })
  const url = await publish(page)
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), p = await ctx.newPage(), cdp = await ctx.newCDPSession(p)
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 50_000, uploadThroughput: 25_000 })
  const t0 = Date.now()
  await p.goto(url, { waitUntil: 'commit' })
  await expect(p.locator('.sf-hero [data-field=heading], .sf-hero h1, .sf-hero h2').first()).toBeVisible({ timeout: 8000 })
  expect(Date.now() - t0).toBeLessThan(5000)
  await ctx.close()
})

test('one seller can never open, read or change another seller\'s store', async ({ page, browser }) => {
  const mail = await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'Private shop', handle: '@private', products: [['Secret cream', '390']] })
  await saved(page)
  const ctx = await browser.newContext(), thief = await ctx.newPage()
  await signIn(thief)
  for (const at of ['', '/editor', '/products', '/products/new', '/settings', '/preview']) {
    const r = await thief.goto(`http://localhost:3100/stores/${id}${at}`)
    const html = await thief.content()
    expect(r!.status(), at).toBe(404)
    for (const x of ['Private shop', 'Secret cream', '@private', mail]) expect(html).not.toContain(x)
  }
  const api = `http://localhost:3100/api/stores/${id}`, any = '00000000-0000-4000-8000-000000000000'
  const tries: [string, string, unknown?][] = [
    ['GET', '/state'], ['PUT', '/draft', { doc: {}, base: 1 }], ['PATCH', '', { chatHandle: '@thief' }], ['GET', '/slug?value=abc-def'], ['POST', '/products', { name: 'x', price: 100, description: '', photos: [], hidden: false }],
    ['PUT', `/products/${any}`, {}], ['PATCH', `/products/${any}`, { hidden: true }], ['DELETE', `/products/${any}`], ['PUT', '/products/order', { ids: [] }], ['POST', '/publish', { base: 1, summary: [] }],
    ['GET', '/versions'], ['GET', '/versions/1'], ['POST', '/versions/1/restore', { base: 1 }],
  ]
  for (const signedIn of [true, false]) {
    const c = signedIn ? ctx : await browser.newContext()
    for (const [method, at, data] of tries) {
      const r = await c.request.fetch(api + at, { method, headers: origin, ...(data ? { data } : {}) })
      expect([401, 404, 405, 422], `${signedIn} ${method} ${at} ${r.status()}`).toContain(r.status())
      expect(await r.text()).not.toMatch(/Private|Secret|@private/)
    }
    const up = await c.request.post(api + '/images', { headers: { ...origin, 'content-type': 'image/png' }, data: Buffer.from('x') })
    expect([401, 404]).toContain(up.status())
  }
  // a request from another website, with the owner's own cookies
  expect((await page.request.patch(`/api/stores/${id}`, { headers: { origin: 'https://evil.example.com' }, data: { chatHandle: '@thief' } })).status()).toBe(403)
  await page.goto(`/stores/${id}/settings`)
  await expect(page.locator('input[placeholder="@yourshop"]')).toHaveValue('@private')
  await ctx.close()
})
