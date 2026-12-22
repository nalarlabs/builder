// Layout study: visit public pages at 390px and 1440px, screenshot them, and list what is in the first screen.
// Usage: node capture.cjs <pages.json> [slug...]   pages.json: [{ slug, url, page?: 'home' | 'list' | 'product' }]
// Rules: public pages only, one visit per page and width, optional cookies declined, no forms, no sign-in.
// A blocked page or CAPTCHA is reported as BLOCKED and skipped; never worked around.
const path = require('path'), fs = require('fs')
const { chromium } = require('../editor/node_modules/playwright')
const OUT = path.join(__dirname, '../../reference/layout-study/shots')
const [, , file, ...only] = process.argv
const pages = JSON.parse(fs.readFileSync(file, 'utf8')).filter((p) => !only.length || only.includes(p.slug))
const SIZES = [['390', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }], ['1440', { viewport: { width: 1440, height: 900 } }]]
const DECLINE = /^(reject( all)?( cookies)?|decline( all)?( cookies)?|refuse( all)?|only (necessary|essential|required)( cookies)?|(use )?necessary( cookies)? only|essential only|deny( all)?|no,? thanks?|afvis( alle)?|kun nødvendige|tolak( semua)?|ปฏิเสธ(ทั้งหมด)?)$/i
const BLOCK = /captcha|verify you are human|are you a robot|access denied|attention required|just a moment|unusual traffic/i

async function decline(page) {
  for (const f of page.frames()) for (const b of await f.locator('button, a[role=button], [type=button]').all().catch(() => [])) {
    const t = ((await b.innerText({ timeout: 300 }).catch(() => '')) || '').trim()
    if (DECLINE.test(t) && await b.isVisible().catch(() => false)) { await b.click({ timeout: 1500 }).catch(() => {}); return t }
  }
  return ''
}
/** What sits in the first 1.3 screens: headings, texts, buttons and pictures with their boxes. */
const inventory = () => {
  const H = innerHeight * 1.3, out = []
  const vis = (e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 8 && r.height > 8 && r.top < H && r.bottom > 0 && r.left < innerWidth && r.right > 0 && c.visibility !== 'hidden' && +c.opacity > 0.1 ? r : null }
  const box = (r) => [r.left, r.top, r.width, r.height].map(Math.round).join(',')
  for (const e of document.querySelectorAll('h1,h2,h3,p,a,button')) { const r = vis(e), t = (e.innerText || '').replace(/\s+/g, ' ').trim(); if (r && t && t.length < 300) out.push(`${e.tagName.toLowerCase()} [${box(r)}] ${getComputedStyle(e).fontSize} len=${t.length} "${t.slice(0, 60)}"`) }
  for (const e of document.querySelectorAll('img,video')) { const r = vis(e); if (r && r.width > 100 && r.height > 100) out.push(`${e.tagName.toLowerCase()} [${box(r)}] ratio=${(r.width / r.height).toFixed(2)}`) }
  return out.slice(0, 60)
}
/** Hides cookie boxes and newsletter pop-ups that cover the page. */
const hideOverlays = () => {
  for (const e of document.querySelectorAll('body *')) {
    const c = getComputedStyle(e); if (c.position !== 'fixed') continue
    const r = e.getBoundingClientRect(), t = (e.innerText || '') + e.id + e.className
    const header = r.top <= 60 && r.height < 200
    if (!header && (r.height > innerHeight * 0.5 || /cookie|consent|privacy|newsletter|subscribe|% off|language|sign up/i.test(t))) e.style.setProperty('display', 'none', 'important')
  }
  document.documentElement.style.overflow = document.body.style.overflow = 'visible'
}
/** One product-list link and one product link from the page's own public links. */
const findLinks = () => {
  const L = [...document.querySelectorAll('a[href]')].map((a) => a.href.split('#')[0]).filter((h) => h.startsWith(location.origin) && !/login|account|cart|checkout|gift-?card|blog|journal|policy|page\/|\.(jpg|png|pdf)/i.test(h))
  const isProduct = (h) => /\/(products?|p|item|produk|dp)\/[^/?]{4,}/i.test(new URL(h).pathname) && !/\/products?\/(all|category|cat|list)/i.test(h)
  const product = L.find(isProduct)
  const list = L.find((h) => !isProduct(h) && /\/(collections?|category|categories|shop|c|kategori|product-category|catalog|koleksi|products?)(\/|$)/i.test(new URL(h).pathname) && new URL(h).pathname.length > 4)
  return { product, list }
}
async function visit(browser, p, [name, opt]) {
  const ctx = await browser.newContext(opt), page = await ctx.newPage(), id = `${p.slug}-${p.page || 'home'}-${name}`
  try {
    const res = await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(3500)
    const body = await page.innerText('body').catch(() => '')
    if ((res && res.status() >= 400) || (body.length < 1500 && BLOCK.test(body))) return `BLOCKED ${id} status=${res && res.status()}`
    const cookie = await decline(page)
    await page.keyboard.press('Escape'); await page.waitForTimeout(900)
    await page.evaluate(hideOverlays) // only hidden in our picture: nothing is accepted or filled in
    await page.screenshot({ path: path.join(OUT, id + '.png') })
    const inv = await page.evaluate(inventory)
    for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(350) }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(500)
    await page.screenshot({ path: path.join(OUT, id + '-long.jpg'), type: 'jpeg', quality: 60, fullPage: true, clip: { x: 0, y: 0, width: opt.viewport.width, height: Math.min(5200, await page.evaluate(() => document.documentElement.scrollHeight)) } }).catch(() => {})
    fs.writeFileSync(path.join(OUT, id + '.txt'), `${p.url}\ntitle: ${await page.title()}\ncookies: ${cookie || 'no decline button found'}\n${inv.join('\n')}\n`)
    if (p.grab) p.grab.found ??= (await page.evaluate(findLinks)).product
    if (p.find && !p.page) Object.assign(p.links ??= {}, Object.fromEntries(Object.entries(await page.evaluate(findLinks)).filter(([, v]) => v)))
    return `OK ${id}`
  } catch (e) { return `FAILED ${id} ${e.message.split('\n')[0].slice(0, 100)}` } finally { await ctx.close() }
}
// A page that hangs must not hold up the run.
const limited = (...a) => Promise.race([visit(...a), new Promise((r) => setTimeout(() => r(`BLOCKED ${a[1].slug} no answer in 75 s`), 75000))])
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch(), queue = [...pages]
  // Different sites run side by side; one site's visits run one after the other.
  await Promise.all(Array.from({ length: 8 }, async () => { let p; while ((p = queue.shift())) {
    if (p.find && fs.existsSync(path.join(OUT, p.slug + '-done'))) { console.log('SKIP ' + p.slug); continue } // already visited: a run can resume
    let last = ''
    for (const s of SIZES) { last = await limited(browser, p, s); console.log(last); if (last.startsWith('BLOCKED')) break }
    if (p.find && !last.startsWith('BLOCKED')) {
      for (const kind of ['list', 'product']) {
        const url = p.links?.[kind] ?? (kind === 'product' && p.found); if (!url) { console.log(`NOLINK ${p.slug} ${kind}`); continue }
        for (const s of SIZES) { const sub = { slug: p.slug, url, page: kind, find: true }; if (kind === 'list') sub.grab = p; last = await limited(browser, sub, s); console.log(last); if (last.startsWith('BLOCKED')) break }
      }
      fs.writeFileSync(path.join(OUT, p.slug + '-done'), '')
    }
  } }))
  await browser.close(); process.exit(0)
})()
