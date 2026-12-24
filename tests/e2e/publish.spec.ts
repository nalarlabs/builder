import { expect, test, type Page } from '@playwright/test'
import { buyer, complaints, onboard, publish, saved, selectAll, signIn, STORES } from './help'

const say = async (p: Page, words: string) => {
  const h = p.locator('.cv-store .sf-hero [data-field=heading]').first()
  await h.click(); await h.click()
  await expect(p.locator('.cv-store [contenteditable=true]')).toBeFocused()
  await selectAll(p); await p.keyboard.insertText(words); await p.keyboard.press('Escape')
  await expect(h).toHaveText(words); await saved(p)
}

test('nothing is public before Publish; versions, restore, and the address stays', async ({ page, browser, isMobile }) => {
  const bad = complaints(page)
  const email = await signIn(page)
  const id = await onboard(page, { country: 'TH', name: 'Ploy Bloom', handle: '@ploybloom', products: [['Serum', '390']] })

  // choose an address before the first publish
  const slug = `ploy-${id.slice(0, 8)}`
  await page.goto(`/stores/${id}/settings`)
  const address = page.locator('form').nth(1)
  await address.locator('input').fill('ab')
  await expect(address.locator('.err')).toBeVisible()
  await address.locator('input').fill(slug)
  await expect(address.locator('.btn-primary')).toBeEnabled()
  await address.locator('.btn-primary').click()
  await expect(page.locator('.toast')).toBeVisible()
  await expect(address.locator('[role=status]')).toHaveCount(0) // "this address is free" goes away once it is really saved

  // "Coming soon", the same words for every shop, and nothing about this one
  const before = await buyer(browser, `${STORES}/s/${slug}`), secret = await before.page.content()
  await expect(before.page.locator('h2').first()).toHaveText('Coming soon')
  await expect(before.page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex')
  for (const x of ['Ploy Bloom', 'ploybloom', 'Serum', email, id]) expect(secret).not.toContain(x)

  await page.goto(`/stores/${id}/editor`); await page.locator('.cv-store .sf-hdr').waitFor()
  await say(page, 'Version one')
  const url = await publish(page)
  expect(url).toBe(`${STORES}/s/${slug}`)
  const b = await buyer(browser, url, isMobile), h = b.page.locator('.sf-hero').first()
  await expect(h).toContainText('Version one')
  const html = await b.page.content()
  for (const x of [email, id + '"', 'stock', 'content_rev']) expect(html).not.toContain(x)

  // link previews
  const meta = (n: string) => b.page.locator(`meta[property="${n}"]`).getAttribute('content')
  expect(await meta('og:title')).toContain('Ploy Bloom'); expect(await meta('og:url')).toBe(url)
  const picture = (await meta('og:image'))!
  const got = await b.ctx.request.get(picture)
  expect(got.status()).toBe(200); expect(got.headers()['content-type']).toMatch(/^image\/(jpeg|png|webp)/)

  await say(page, 'Version two')
  await b.page.reload(); await expect(h).toContainText('Version one') // still the old one
  await publish(page)
  await b.page.reload(); await expect(h).toContainText('Version two')

  // a product added later goes live with the next publish, and stays after a restore
  const add = await page.request.post(`/api/stores/${id}/products`, { headers: { origin: 'http://localhost:3100' }, data: { name: 'Later Cream', price: 25000, description: '', photos: [], hidden: false } })
  expect(add.status(), await add.text()).toBe(200)
  await b.page.goto(`${url}/products`); await expect(b.page.getByText('Later Cream')).toHaveCount(0)
  await page.reload(); await page.locator('.cv-store .sf-hdr').waitFor()

  await page.locator('.morewrap button').first().click()
  await page.locator('.morewrap [role=menuitem], .morewrap .more-menu button, .more button').first().click()
  await expect(page.locator('.vcard')).toHaveCount(2)
  await expect(page.locator('.vcard').nth(1).locator('.sf-hero')).toContainText('Version one') // the picture is the old design
  await page.locator('.vcard').nth(1).locator('.btn-secondary').click()
  await page.locator('.modal-foot .btn-primary').last().click()
  await expect(page.locator('.cv-store .sf-hero [data-field=heading]').first()).toHaveText('Version one')
  await b.page.goto(url); await expect(h).toContainText('Version one')
  await b.page.goto(`${url}/products`); await expect(b.page.getByText('Later Cream').first()).toBeVisible()

  // the address is now fixed, also for someone who asks the server directly
  await page.goto(`/stores/${id}/settings`)
  await expect(page.getByText(url).first()).toBeVisible()
  const r = await page.request.patch(`/api/stores/${id}`, { headers: { origin: 'http://localhost:3100' }, data: { slug: 'other-address' } })
  expect(r.status()).toBeGreaterThanOrEqual(400)
  await b.ctx.close(); await before.ctx.close()
  expect(bad).toEqual([])
})
