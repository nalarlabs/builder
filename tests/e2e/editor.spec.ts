import { expect, test, type Page } from '@playwright/test'
import { buyer, complaints, onboard, publish, saved, signIn } from './help'

const start = async (page: Page, products: [string, string][] = [['Serum', '390'], ['Sunscreen', '290']]) => { await signIn(page); return onboard(page, { country: 'TH', name: 'Ploy Bloom', handle: '@ploybloom', products }) }
const order = (page: Page) => page.locator('.cv-store [data-section-id]').evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.sectionType!))
const row = (page: Page, i: number) => page.locator('.outline .orow-wrap').nth(i)
const open = async (page: Page) => { await page.locator('.cv-store .sf-hdr').waitFor() }

test.describe('laptop', () => {
  test.skip(({ isMobile }) => isMobile, 'laptop screen')

  test('sections: drag, keyboard, hide, duplicate, delete, undo, redo, and it is still so after a reload', async ({ page }) => {
    const bad = complaints(page)
    await start(page)
    const first = await order(page)
    // rows: 0 announcement, 1 header, 2 hero, 3, 4, ...
    const grip = (i: number) => row(page, i).locator('.grip').first()
    const a = (await grip(2).boundingBox())!, b = (await grip(4).boundingBox())!
    await page.mouse.move(a.x + 8, a.y + 10); await page.mouse.down(); await page.mouse.move(a.x + 8, a.y + 30, { steps: 4 }); await page.mouse.move(b.x + 8, b.y + 16, { steps: 8 }); await page.mouse.up()
    await expect.poll(() => order(page)).toEqual([first[0], first[1], first[3], first[4], first[2], ...first.slice(5)])
    await page.waitForTimeout(120) // the drag library ignores clicks for 50 ms after a drop
    await page.locator('.tb button[title=Undo]').click()
    await expect.poll(() => order(page)).toEqual(first)
    await page.locator('.tb button[title=Redo]').click()
    await expect.poll(() => order(page)).not.toEqual(first)

    // alt + arrow moves the chosen section
    await row(page, 4).locator('.oname').first().click()
    await page.keyboard.press('Alt+ArrowUp'); await page.keyboard.press('Alt+ArrowUp')
    await expect.poll(() => order(page)).toEqual(first)

    // copy, then delete the copy and bring it back
    await page.locator('.insp-foot .btn').first().click()
    await expect.poll(async () => (await order(page)).length).toBe(first.length + 1)
    await page.locator('.insp-foot .btn-danger').click()
    await expect.poll(async () => (await order(page)).length).toBe(first.length)
    await page.locator('.toast button').last().click()
    await expect.poll(async () => (await order(page)).length).toBe(first.length + 1)

    await row(page, 2).locator('.mini').last().click()
    await expect(page.locator('.cv-store .sf-hero').first()).toHaveAttribute('data-hidden', /.*/)
    const last = await order(page)
    await saved(page)
    await page.reload(); await open(page)
    expect(await order(page)).toEqual(last)
    await expect(page.locator('.cv-store .sf-hero').first()).toHaveAttribute('data-hidden', /.*/)
    expect(bad).toEqual([])
  })

  test('add a section, pick a layout, colours and fonts', async ({ page }) => {
    await start(page)
    await page.locator('.outline > .btn').click()
    await page.locator('.add-search input').fill('คำถาม') // the search knows all three languages
    await page.locator('.add-tile[data-type=faq]').click()
    await expect(page.locator('.cv-store .sf-faq')).toHaveCount(2)
    const added = page.locator('.cv-store .sf-faq').last(), before = await added.getAttribute('class')
    await page.locator('.insp .lay-row .tile[aria-pressed=false]').first().click()
    await expect.poll(() => added.getAttribute('class')).not.toBe(before)
    const root = page.locator('.cv-store .sf-root'), look = () => root.evaluate((e) => [getComputedStyle(e).getPropertyValue('--t-font-heading'), e.querySelector('.sf-hero')!.getAttribute('style')].join('|'))
    const l0 = await look()
    await page.locator('#tab-style').click()
    await page.locator('.style .btn-sm').first().click(); await page.locator('.pal').nth(4).click()
    const l1 = await look(); expect(l1).not.toBe(l0)
    await page.locator('.style .btn-sm').nth(1).click(); await page.locator('.fontpick').nth(3).click()
    const l2 = await look(); expect(l2).not.toBe(l1)
    await saved(page); await page.reload(); await open(page)
    expect(await look()).toBe(l2)
  })

  test('bold and links in longer texts reach the store', async ({ page, browser }) => {
    await start(page)
    const text = page.locator('.cv-store .sf-hero [data-field=text]').first()
    await text.click(); await text.click()
    const box = page.locator('.cv-store [contenteditable=true]')
    await expect(box).toBeFocused()
    await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('Fresh every day')
    await page.keyboard.press('ControlOrMeta+a')
    await page.locator('.ov-editbar [title=Bold]').click()
    await page.locator('.ov-editbar [title=Link]').click()
    await page.locator('.ov-link input').fill('instagram.com/ploy'); await page.keyboard.press('Enter')
    await expect(box.locator('a')).toHaveAttribute('href', 'https://instagram.com/ploy')
    await box.press('Escape')
    await expect(box).toHaveCount(0)
    await saved(page)
    const b = await buyer(browser, await publish(page))
    await expect(b.page.locator('.sf-hero strong, .sf-hero b').first()).toHaveText('Fresh every day')
    await expect(b.page.locator('.sf-hero a[href="https://instagram.com/ploy"]')).toBeVisible()
    await b.ctx.close()
  })

  test('another template keeps words, photos and products, and buyers see it only after Publish', async ({ page, browser }) => {
    await start(page)
    const heading = page.locator('.cv-store .sf-hero [data-field=heading]').first()
    await heading.click(); await heading.click()
    await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('My own words'); await page.keyboard.press('Escape')
    await saved(page)
    const url = await publish(page)
    const b = await buyer(browser, url), was = await b.page.locator('.sf-root').getAttribute('style')
    await page.locator('#tab-style').click(); await page.locator('.tpl-now .btn').click()
    await page.locator('.gal-card').nth(5).click()
    await page.locator('.gal-use').first().click()
    await expect(heading).toHaveText('My own words')
    await expect(page.locator('.cv-store').getByText('Serum').first()).toBeVisible()
    await saved(page)
    await b.page.reload()
    expect(await b.page.locator('.sf-root').getAttribute('style')).toBe(was)
    await publish(page)
    await b.page.reload()
    expect(await b.page.locator('.sf-root').getAttribute('style')).not.toBe(was)
    await expect(b.page.getByText('My own words').first()).toBeVisible()
    await b.ctx.close()
  })

  test('two windows on two computers: nothing is overwritten without asking', async ({ page, browser }) => {
    const id = await start(page), state = await page.context().storageState()
    const other = await browser.newContext({ storageState: state, viewport: { width: 1440, height: 900 } }), p2 = await other.newPage()
    await p2.goto(`http://localhost:3100/stores/${id}/editor`); await open(p2)
    const say = async (p: Page, words: string) => { const h = p.locator('.cv-store .sf-hero [data-field=heading]').first(); await h.click(); await h.click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(words); await p.keyboard.press('Escape') }
    await say(page, 'From the first'); await saved(page)
    await say(p2, 'From the second')
    const ask = p2.locator('[role=dialog]')
    await expect(ask).toBeVisible()
    await ask.locator('.btn-secondary').click() // keep mine
    await saved(p2)
    // the first window is now behind: it takes the newer one when it comes back, its own stays in Undo
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await expect(page.locator('.cv-store .sf-hero [data-field=heading]').first()).toHaveText('From the second')
    await page.locator('.tb button[title=Undo]').click()
    await expect(page.locator('.cv-store .sf-hero [data-field=heading]').first()).toHaveText('From the first')
    await other.close()
  })

  test('lost connection: work stays, says so, and saves itself later', async ({ page, context }) => {
    await start(page); await saved(page)
    await context.setOffline(true)
    await row(page, 3).locator('.mini').last().click()
    await expect(page.locator('[data-save]')).toHaveAttribute('data-save', 'offline', { timeout: 15_000 })
    const last = await order(page)
    await row(page, 4).locator('.mini').last().click()
    await context.setOffline(false)
    await saved(page)
    await page.reload(); await open(page)
    expect(await order(page)).toEqual(last)
    await expect(page.locator('.cv-store [data-hidden]')).not.toHaveCount(0)
  })

  test('closing the window before anything was saved loses nothing', async ({ page, context }) => {
    const id = await start(page); await saved(page)
    await page.route('**/draft', (r) => r.abort())
    const h = page.locator('.cv-store .sf-hero [data-field=heading]').first()
    await h.click(); await h.click(); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('Almost lost'); await page.keyboard.press('Escape')
    await expect(page.locator('[data-save]')).toHaveAttribute('data-save', 'offline', { timeout: 15_000 })
    await page.close({ runBeforeUnload: false })
    const again = await context.newPage()
    await again.goto(`/stores/${id}/editor`); await open(again)
    await expect(again.locator('.cv-store .sf-hero [data-field=heading]').first()).toHaveText('Almost lost')
    await saved(again)
  })
})

test.describe('phone', () => {
  test.skip(({ isMobile }) => !isMobile, 'phone screen')

  test('change only: tap twice to write, switch on what is ready, drag without a long press', async ({ page, browserName }) => {
    const bad = complaints(page)
    await start(page)
    const n = (await order(page)).length
    const h = page.locator('.cv-store .sf-hero [data-field=heading]').first()
    await h.tap()
    await expect(page.locator('.sheet-peek')).toBeVisible()
    await expect(page.locator('.cv-store [contenteditable=true]')).toHaveCount(0)
    await h.tap()
    await expect(page.locator('.cv-store [contenteditable=true]')).toBeFocused()
    await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('Written by thumb')
    await page.locator('.ov-done').tap()
    await expect(h).toHaveText('Written by thumb')

    await page.locator('.btoolbar button').nth(1).tap()
    await expect(page.locator('.outline .orow-wrap').first()).toBeVisible()
    await expect(page.locator('.outline > .btn')).toHaveCount(0) // no "Add section" on phones
    await page.locator('.switch-on').first().tap()
    await expect(page.locator('.sheet-peek')).toBeVisible()
    expect((await order(page)).length).toBe(n)

    if (browserName === 'chromium') { // Playwright can only send raw touches to Chrome
      const was = await order(page)
      await page.locator('.btoolbar button').nth(1).tap()
      await page.waitForTimeout(500) // the sheet slides up
      const a = (await page.locator('.outline .orow-wrap').nth(2).locator('.grip').first().boundingBox())!, b = (await page.locator('.outline .orow-wrap').nth(3).locator('.grip').first().boundingBox())!
      const cdp = await page.context().newCDPSession(page), at = (type: string, y: number) => cdp.send('Input.dispatchTouchEvent', { type: type as 'touchStart', touchPoints: type === 'touchEnd' ? [] : [{ x: a.x + 14, y }] })
      await at('touchStart', a.y + 20)
      for (let y = a.y + 20; y <= b.y + 30; y += 6) await at('touchMove', y)
      await at('touchEnd', 0)
      await expect.poll(() => order(page)).toEqual([was[0], was[1], was[3], was[2], ...was.slice(4)])
    }
    await saved(page)
    expect(bad).toEqual([])
  })
})
