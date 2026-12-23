// The one thing Part 1 must do: from nothing to a live store a buyer can open.
import { expect, test } from '@playwright/test'
import { STORES, buyer, complaints, noSidewaysScroll, onboard, photo, publish, saved, signIn, type Shop } from './help'

const SHOPS: Shop[] = [
  { country: 'TH', name: 'ร้านดอกไม้ของพลอย', handle: '@ploybloom', also: true },
  { country: 'ID', name: 'Hijab Sekar', handle: '0812 3456 7890' },
]
for (const shop of SHOPS) {
  test(`${shop.country}: sign up, choose a look, edit, add a product, publish, buy by chat`, async ({ page, browser, isMobile }) => {
    const bad = complaints(page)
    await signIn(page)
    const id = await onboard(page, shop)

    // change the heading, right on the page
    const heading = page.locator('.cv-store .sf-hero [data-field=heading]').first(), words = shop.country === 'TH' ? 'ผิวสวยทุกวัน' : 'Cantik setiap hari'
    await heading.click()
    await heading.click()
    const box = page.locator('.cv-store [contenteditable=true]')
    await expect(box).toBeFocused()
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.insertText(words)
    await page.keyboard.press('Escape')
    await expect(heading).toHaveText(words)
    await saved(page)

    // one product with a photo
    await page.goto(`/stores/${id}/products/new`)
    await page.locator('input[type=file]').first().setInputFiles(await photo())
    await expect(page.locator('.d-ph img')).toHaveCount(1)
    await expect(page.locator('.d-ph-state')).toHaveCount(0, { timeout: 20_000 }) // uploaded
    const name = shop.country === 'TH' ? 'เซรั่มวิตามินซี 30 มล.' : 'Pashmina Ceruti'
    await page.locator('input[name=name]').fill(name)
    await page.locator('input[name=price]').fill(shop.country === 'TH' ? '390' : '89000')
    await page.locator('[data-save-product]').click()
    await page.waitForURL(/\/products$/)
    await expect(page.getByText(name)).toBeVisible()

    // nothing is public yet
    await page.goto(`/stores/${id}/editor`)
    await expect(page.locator('.cv-store').getByText(name).first()).toBeVisible()
    await noSidewaysScroll(page)
    const url = await publish(page)
    expect(url.startsWith(STORES + '/s/')).toBe(true)

    // the buyer
    const b = await buyer(browser, url, isMobile), seen = complaints(b.page)
    expect(b.status).toBe(200)
    await expect(b.page.locator('.sf-hero [data-field=heading], .sf-hero h1, .sf-hero h2').first()).toHaveText(words)
    await expect(b.page).toHaveTitle(new RegExp(shop.name))
    await noSidewaysScroll(b.page)
    await b.page.locator('.sf-card-name a, .sf-row a').getByText(name).first().click()
    await b.page.waitForURL(/\/p\//)
    await expect(b.page.locator('h1')).toHaveText(name)
    await expect(b.page.locator('main, body').getByText(shop.country === 'TH' ? '฿390' : /Rp\s?89[.,]000/).first()).toBeVisible()
    await expect.poll(() => b.page.locator('img[src*="/media/"]').first().evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0)
    const chat = b.page.locator('.sf-buy a[data-chat], a.sf-btn[data-chat]').first(), href = (await chat.getAttribute('href'))!
    expect(href).toMatch(shop.country === 'TH' ? /^https:\/\/line\.me\// : /^https:\/\/wa\.me\/6281234567890\?text=/)
    const said = shop.country === 'TH' ? (await chat.getAttribute('data-copy')) ?? decodeURIComponent(href) : decodeURIComponent(href)
    expect(said).toContain(name)
    expect(said).toContain('/p/')
    await b.ctx.close()
    expect([...bad, ...seen]).toEqual([])
  })
}
