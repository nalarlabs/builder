// How heavy and how fast is a store page? A mid-range phone: 4 times slower processor, 1.6 Mbit/s, 150 ms away (Lighthouse's mobile settings).
// Usage: node tests/speed.ts <store address> [...more]   Fails when a page is over the limits in docs/research/tech-options.md.
import { chromium } from '@playwright/test'

const LIMITS = { js: 75, total: 1000, lcpImage: 150, lcp: 2500 } // KB, KB, KB, ms
const kb = (n: number) => Math.round(n / 102.4) / 10
const browser = await chromium.launch()
let over = 0
async function look(url: string) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1_600_000 / 8, uploadThroughput: 750_000 / 8 })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const kinds: Record<string, number> = {}, types = new Map<string, string>(), sizes = new Map<string, number>()
  cdp.on('Network.responseReceived', (e) => { types.set(e.requestId, e.type); sizes.set(e.response.url, 0); urls.set(e.requestId, e.response.url) })
  const urls = new Map<string, string>()
  cdp.on('Network.loadingFinished', (e) => { const t = types.get(e.requestId) ?? 'Other'; kinds[t] = (kinds[t] ?? 0) + e.encodedDataLength; sizes.set(urls.get(e.requestId) ?? '', e.encodedDataLength) })
  await page.addInitScript(() => {
    const w = window as unknown as { lcp: { t: number; url: string }; cls: number }
    w.lcp = { t: 0, url: '' }; w.cls = 0
    new PerformanceObserver((l) => { for (const e of l.getEntries() as (PerformanceEntry & { url?: string })[]) w.lcp = { t: e.startTime, url: e.url ?? '' } }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!e.hadRecentInput) w.cls += e.value }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1200)
  const m = await page.evaluate(() => { const w = window as unknown as { lcp: { t: number; url: string }; cls: number }, n = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming; return { lcp: w.lcp, cls: w.cls, first: performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0, server: n.responseStart - n.requestStart } })
  await ctx.close()
  return { js: kb(kinds.Script ?? 0), css: kb(kinds.Stylesheet ?? 0), fonts: kb(kinds.Font ?? 0), images: kb(kinds.Image ?? 0), html: kb(kinds.Document ?? 0), total: kb(Object.values(kinds).reduce((a, b) => a + b, 0)), first: Math.round(m.first), lcp: Math.round(m.lcp.t), lcpImage: kb(m.lcp.url ? sizes.get(m.lcp.url) ?? 0 : 0), cls: Math.round(m.cls * 1000) / 1000 }
}
for (const url of process.argv.slice(2)) {
  const runs = [await look(url), await look(url), await look(url)].sort((a, b) => a.lcp - b.lcp), r = runs[1] // the middle one of three
  const bad = Object.entries(LIMITS).filter(([k, max]) => r[k as keyof typeof LIMITS] > max).map(([k]) => k)
  if (bad.length) over++
  console.log(`${new URL(url).pathname}\n  text ${r.html} · style ${r.css} · script ${r.js} · fonts ${r.fonts} · pictures ${r.images} · all ${r.total} KB\n  first words ${r.first} ms · biggest part ${r.lcp} ms (picture ${r.lcpImage} KB) · jumps ${r.cls}${bad.length ? `\n  OVER THE LIMIT: ${bad.join(', ')}` : ''}`)
}
await browser.close()
process.exitCode = over ? 1 : 0
