import { expect, test } from '@playwright/test'
import sharp from 'sharp'
import { buyer, complaints, noSidewaysScroll, onboard, photo, publish, signIn } from './help'

test('products: 9 photos, order, options with their own price and stock, sold out, hide, delete', async ({ page, browser, isMobile }) => {
  const bad = complaints(page)
  await signIn(page)
  const id = await onboard(page, { country: 'ID', name: 'Hijab Sekar', handle: '081234567890', products: [['Bergo', '45000'], ['Ciput', '15000']] })
  await page.goto(`/stores/${id}/products/new`)

  // 10 chosen: 9 kept, and it says so
  await page.locator('input[type=file]').first().setInputFiles(await Promise.all(Array.from({ length: 10 }, (_, i) => photo(`hsl(${i * 36} 70% 45%)`, 900, 900))))
  await expect(page.locator('.d-ph img')).toHaveCount(9)
  await expect(page.locator('.d-photogrid + input + .t-helper')).toHaveAttribute('role', 'alert')
  await expect(page.locator('.d-ph-state')).toHaveCount(0, { timeout: 40_000 })
  const src = () => page.locator('.d-ph img').evaluateAll((x) => x.map((i) => (i as HTMLImageElement).src)), was = await src()
  await page.locator('.d-ph').nth(1).locator('.d-ph-foot button').first().click() // the second becomes the cover
  expect(await src()).toEqual([was[1], was[0], ...was.slice(2)])
  await page.locator('.d-ph-x').nth(8).click()
  await expect(page.locator('.d-ph img')).toHaveCount(8)

  // saving with nothing filled in says what is missing
  await page.locator('[data-save-product]').click()
  await expect(page.locator('input[name=name]')).toBeFocused()
  await page.locator('input[name=name]').fill('Pashmina Ceruti')
  await page.locator('input[name=price]').fill('89000')

  await page.locator('.d-acts .btn-text').first().click() // "Size"
  const values = page.locator('.d-opt').first().locator('input').last()
  for (const v of ['S', 'L']) { await values.fill(v); await values.press('Enter') }
  await page.locator('.d-switchrow input, .d-switchrow [role=switch]').nth(1).click() // count stock
  await page.locator('.d-vrow').nth(1).locator('input').first().fill('99000')
  await page.locator('.d-vrow').nth(0).locator('.d-qty').fill('0')
  await page.locator('.d-vrow').nth(1).locator('.d-qty').fill('4')
  await noSidewaysScroll(page)
  await page.locator('[data-save-product]').click()
  await page.waitForURL(/\/products$/)
  await expect(page.locator('.d-prow')).toHaveCount(3)

  // hide one, delete one
  await page.locator('.d-prow', { hasText: 'Ciput' }).locator('input, [role=switch]').last().click()
  await expect(page.locator('.d-prow', { hasText: 'Ciput' }).locator('.badge-neutral')).toBeVisible()
  await page.locator('.d-plink', { hasText: 'Bergo' }).click()
  await page.waitForURL(/products\/[\w-]{36}/)
  await page.locator('.d-savebar .btn-danger').click()
  await page.locator('[role=dialog] .btn-danger').click()
  await page.waitForURL(/\/products$/)
  await expect(page.locator('.d-prow')).toHaveCount(2)
  await page.reload()
  await expect(page.locator('.d-prow')).toHaveCount(2)

  await page.goto(`/stores/${id}/editor`)
  const b = await buyer(browser, await publish(page), isMobile)
  const html = await b.page.content()
  expect(html).not.toContain('Ciput'); expect(html).not.toContain('Bergo')
  await b.page.goto((await b.page.locator('a[href*="/p/"]').first().getAttribute('href'))!.replace(/^\//, 'http://localhost:4322/'))
  await expect(b.page.locator('h1')).toHaveText('Pashmina Ceruti')
  // S is sold out, L costs more
  const options = b.page.locator('.sf-buybox input[type=radio]')
  await expect(options).toHaveCount(2)
  await expect(b.page.getByText(/Rp\s?99[.,]000/).first()).toBeVisible()
  expect(await b.page.content()).not.toMatch(/"stock"|variantStock/) // how many are left is the seller's business
  await b.ctx.close()
  expect(bad).toEqual([])
})

test('photos: no place inside, a see-through logo stays see-through, files that are not photos are refused', async ({ page }) => {
  await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'Ploy', handle: '@ploy' })
  await page.goto(`/stores/${id}/products/new`)
  const withPlace = await sharp({ create: { width: 800, height: 600, channels: 3, background: '#357' } }).withExif({ IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '13/1 45/1 0/1', GPSLongitudeRef: 'E', GPSLongitude: '100/1 30/1 0/1' }, IFD0: { Make: 'SecretCam' } }).jpeg().toBuffer()
  expect(withPlace.includes('SecretCam')).toBe(true)
  const sent = async (f: { name: string; mimeType: string; buffer: Buffer }) => {
    const [r] = await Promise.all([page.waitForResponse((x) => x.url().endsWith('/images') && x.request().method() === 'POST'), page.locator('input[type=file]').first().setInputFiles(f)])
    return { type: r.request().headers()['content-type'], key: (await r.json()).key as string }
  }
  const get = async (key: string) => { const r = await page.request.get(`/media/stores/${id}/${key.split(':')[1]}/320.webp`); return { status: r.status(), body: await r.body() } }
  const a = await sent({ name: 'a.jpg', mimeType: 'image/jpeg', buffer: withPlace })
  await expect(page.locator('.d-ph-state')).toHaveCount(0)
  const pa = await get(a.key)
  expect(pa.status).toBe(200)
  expect((await sharp(pa.body).metadata()).exif).toBeUndefined()
  const logo = await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><circle cx="300" cy="300" r="200" fill="#c00"/></svg>')).png().toBuffer()
  const l = await sent({ name: 'logo.png', mimeType: 'image/png', buffer: logo })
  expect(l.type).toBe('image/png')
  expect((await sharp((await get(l.key)).body).stats()).isOpaque).toBe(false)

  // the server looks inside the file, whatever it is called
  const origin = { origin: 'http://localhost:3100' }
  const post = (data: Buffer, type: string) => page.request.post(`/api/stores/${id}/images`, { headers: { ...origin, 'content-type': type }, data })
  expect((await post(Buffer.from('<script>alert(1)</script>'), 'image/png')).status()).toBe(415)
  expect((await post(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="99" height="99"/>'), 'image/png')).status()).toBe(415)
  expect((await post(logo, 'text/html')).status()).toBe(415)
  expect((await post(Buffer.alloc(4_400_000), 'image/jpeg')).status()).toBe(413)
})
