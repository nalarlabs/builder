// Test feedback 2026-12-24: photos and colours at sign-up, and pages of the seller's own.
import { expect, test } from '@playwright/test'
import { onboard, publish, saved, signIn } from './help'

const next = '.onb-foot button[type=submit]'
/** Photos made on the spot, one plain colour each. */
const photo = async (page: import('@playwright/test').Page, colour: string, w: number, h: number) => ({
  name: `${colour}.jpg`, mimeType: 'image/jpeg',
  buffer: Buffer.from(await page.evaluate(([c, w, h]) => { const x = document.createElement('canvas'); x.width = w as number; x.height = h as number; const g = x.getContext('2d')!; g.fillStyle = c as string; g.fillRect(0, 0, x.width, x.height); return x.toDataURL('image/jpeg').split(',')[1] }, [colour, w, h]), 'base64'),
})

test('sign-up: photos become products, and the chosen colours are the store\'s colours', async ({ page }) => {
  await signIn(page)
  await page.locator('input[name=store-name]').fill('Foto Rina')
  await page.locator('.seg button').nth(1).click()
  for (let i = 0; i < 5; i++) await page.locator(next).click() // the kind of shop, where, chat and language can wait
  await page.locator('input[name=photos]').setInputFiles([await photo(page, 'tomato', 900, 1200), await photo(page, 'teal', 1200, 900), { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('no photo') }])
  const rows = page.locator('.onb-prod')
  await expect(rows).toHaveCount(2)
  await expect(page.locator('.onb-card [role=alert]')).toBeVisible() // the file that is no photo
  await expect(rows.locator('img')).toHaveCount(2)
  await page.locator(next).click()
  await expect(rows).toHaveCount(2) // a photo without a name does not go on
  for (const [i, x] of [['Baju Merah', '125000'], ['Baju Hijau', '99000']].entries()) for (const k of [0, 1]) await rows.nth(i).locator('input:not([type=file])').nth(k).fill(x[k])
  // a phone may reload the page after its photo list was open
  await page.reload()
  await expect(rows.locator('img')).toHaveCount(2)
  await expect(rows.nth(1).locator('input:not([type=file])').first()).toHaveValue('Baju Hijau')
  await page.locator(next).click()
  const sample = page.locator('.onb-sample .sf-root')
  await expect(sample).toContainText('Foto Rina')
  await expect(sample).toContainText('Baju Merah')
  const paper = () => sample.evaluate((e) => getComputedStyle(e).getPropertyValue('--t-page').trim())
  const before = await paper()
  await page.locator('[data-palette=loud-tee]').click()
  await expect.poll(paper).not.toBe(before)
  const mine = await paper()
  await page.locator(next).click()
  await expect(page.locator('.onb-look .sf-root')).toHaveCount(3)
  for (const x of await page.locator('.onb-look .sf-root').all()) expect(await x.evaluate((e) => getComputedStyle(e).getPropertyValue('--t-page').trim())).toBe(mine)
  await page.locator('.onb-look-foot .btn-primary').click()
  await page.waitForURL(/\/stores\/[\w-]+\/editor/, { timeout: 40_000 })
  const root = page.locator('.cv-store .sf-root')
  await expect(root).toBeVisible({ timeout: 20_000 })
  expect(await root.evaluate((e) => getComputedStyle(e).getPropertyValue('--t-page').trim())).toBe(mine)
  const cards = root.locator('.sf-product-grid .sf-card')
  await expect(cards).toHaveCount(2)
  await expect(cards.first()).toContainText('Baju Merah')
  await expect(cards.locator('.sf-card-media img').first()).toHaveAttribute('src', /\/media\/stores\//)
})

test('a page: add, write, publish, rename, hide, delete', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone edits pages but does not add them')
  await signIn(page)
  await onboard(page, { country: 'ID', name: 'Halaman', handle: '081234567890', products: [['Baju', '125000']] })
  await page.locator('#tab-pages').click()
  await page.locator('[data-add-page]').click()
  await expect(page.locator('[data-page-kind]').first()).toHaveAttribute('data-page-kind', 'size-guide') // what fits a clothes shop comes first
  await page.locator('[data-page-kind=size-guide]').click()
  const canvas = page.locator('.cv-store'), name = page.locator('input[name=page-name]')
  await expect(canvas.locator('.sf-title h1')).toBeVisible()
  await expect(page.locator('[data-page-waiting]')).toBeVisible()
  await expect(canvas.locator('main [data-section-type]')).toHaveCount(2) // words and questions
  // write on it like on Home
  await canvas.locator('.sf-iwt [data-field=text]').dblclick()
  await page.keyboard.type('S: dada 86 cm')
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.keyboard.press('Escape')
  await expect(page.locator('[data-page-waiting]')).toHaveCount(0)
  await name.fill('Ukuran Baju'); await name.blur()
  await expect(canvas.locator('.sf-title h1')).toHaveText('Ukuran Baju')
  // sections go on this page, not on Home
  await page.locator('#tab-sections').click()
  await page.locator('.outline > .btn-block').click()
  await page.locator('.add-tile[data-type=product-grid]').click()
  await expect(canvas.locator('main [data-section-type]')).toHaveCount(3)
  await saved(page)
  const url = await publish(page)
  await page.goto(url + '/pages/ukuran-baju')
  await expect(page.locator('h1')).toHaveText('Ukuran Baju')
  await expect(page.locator('main')).toContainText('S: dada 86 cm')
  await expect(page.locator('main .sf-card')).toHaveCount(1)
  await page.goto(url)
  await expect(page.locator('.sf-footer a[href$="/pages/ukuran-baju"]')).toHaveCount(1)
  await expect(page.locator('main')).not.toContainText('S: dada 86 cm')
  // a new name keeps the link that is already shared
  await page.goBack(); await page.goBack()
  await page.waitForURL(/\/editor/)
  await page.locator('#tab-pages').click()
  await page.locator('.prow', { hasText: 'Ukuran Baju' }).click()
  await name.fill('Tabel Ukuran'); await name.blur()
  await expect(page.locator('.page-path')).toHaveText('/pages/ukuran-baju')
  // delete, and take it back
  await page.locator('.insp-foot .foot-danger').click()
  await expect(page.locator('.prow', { hasText: 'Tabel Ukuran' })).toHaveCount(0)
  await page.locator('.toast button').last().click()
  await page.locator('.prow', { hasText: 'Tabel Ukuran' }).click()
  // hidden: buyers get "not found" after the next publish
  await page.locator('.insp .toggle').nth(1).click()
  await saved(page)
  await publish(page)
  expect((await page.request.get(url + '/pages/ukuran-baju')).status()).toBe(404)
})

test('a blank page starts empty and asks for a section', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone edits pages but does not add them')
  await signIn(page)
  await onboard(page, { country: 'TH', name: 'Blank', handle: '' })
  await page.locator('#tab-pages').click()
  await page.locator('[data-add-page]').click()
  await page.locator('[data-page-kind=blank]').click()
  await expect(page.locator('input[name=page-name]')).toBeFocused()
  await page.locator('.cv-start button').click()
  await page.locator('.add-tile[data-type=image-with-text]').click()
  await expect(page.locator('.cv-store main [data-section-type]')).toHaveCount(1)
  await expect(page.locator('.cv-start')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  await expect(page.locator('input[name=page-name]')).not.toBeFocused() // it asks for the name once, or Undo would go into this box
  await page.keyboard.press('ControlOrMeta+z'); await page.keyboard.press('ControlOrMeta+z')
  await expect(page.locator('.cv-store .sf-hero')).toBeVisible() // the page is gone again, so Home is back
  await saved(page)
})
