// Screenshots of the test bench. Usage: node shoot.cjs <outDir> <baseUrl> <spec>...   spec: name=query  (e.g. cover-th="sec=hero&v=cover&lang=th")
// Shoots each at 390 and 1440, and reports sideways scroll, cut-off words and script errors.
const { chromium } = require('../editor/node_modules/playwright'), path = require('path'), fs = require('fs')
const [, , out, base, ...specs] = process.argv; fs.mkdirSync(out, { recursive: true })
;(async () => {
  const b = await chromium.launch(), jobs = specs.flatMap((s) => [390, 1440].map((w) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1), w])); let bad = 0
  await Promise.all(Array.from({ length: 6 }, async () => { const c = await b.newContext(); let j; while ((j = jobs.shift())) { const [n, q, w] = j, p = await c.newPage(); const err = []
    p.on('pageerror', (e) => err.push(e.message)); await p.setViewportSize({ width: w, height: w === 390 ? 844 : 900 })
    await p.goto(`${base}#/lab?${q}`); await p.waitForSelector('.sf-root'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(350)
    const issues = await p.evaluate(() => { const r = []; const d = document.documentElement; if (d.scrollWidth > innerWidth + 1) r.push('page scrolls sideways ' + d.scrollWidth)
      for (const e of document.querySelectorAll('.sf-root .sf-h, .sf-root p, .sf-root .sf-btn, .sf-root .sf-btn2, .sf-root .hv-shelf-name')) { const b = e.getBoundingClientRect(); if (b.width && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')) r.push('text wider than its box: ' + e.className + ' ' + e.textContent.slice(0, 24)) }
      return r })
    if (err.length || issues.length) { bad++; console.log(`${n}-${w}`, [...err, ...issues].join(' | ')) }
    await p.screenshot({ path: path.join(out, `${n}-${w}.png`), fullPage: true }); await p.close() } }))
  await b.close(); console.log(`${specs.length * 2} pictures, ${bad} with problems`) })()
