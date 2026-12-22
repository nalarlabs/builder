// Two study sheets per shop: <slug>-A.jpg (home, phone then laptop) and <slug>-B.jpg (list and product page).
// Usage: node site-sheets.cjs <batch.json>
const { chromium } = require('../editor/node_modules/playwright'), path = require('path'), fs = require('fs')
const S = path.join(__dirname, '../../reference/layout-study/shots'), batch = JSON.parse(fs.readFileSync(process.argv[2]))
const cut = (f, w, src, from, h) => { const p = path.join(S, f); return fs.existsSync(p) ? `<div style="width:${w}px;height:880px;overflow:hidden;border:1px solid #888;flex:none"><img src="file://${p}" style="width:${w}px;margin-top:-${Math.round(from * w / src)}px"></div>` : `<div style="width:${w}px;border:1px dashed #c00">no page</div>` }
;(async () => { const b = await chromium.launch(); const q = [...batch]
  await Promise.all([1, 2, 3, 4].map(async () => { let s; while ((s = q.shift())) { const n = s.slug, page = await b.newPage({ viewport: { width: 1560, height: 884 } })
    const A = [0, 1, 2].map((i) => cut(`${n}-home-390-long.jpg`, 196, 390, i * 1740)).join('') + [0, 1].map((i) => cut(`${n}-home-1440-long.jpg`, 474, 1440, i * 2620)).join('')
    const B = cut(`${n}-list-390-long.jpg`, 196, 390, 0) + cut(`${n}-list-1440-long.jpg`, 474, 1440, 0) + [0, 1].map((i) => cut(`${n}-product-390-long.jpg`, 196, 390, i * 1740)).join('') + cut(`${n}-product-1440-long.jpg`, 474, 1440, 0)
    for (const [k, x] of [['A', A], ['B', B]]) { const t = path.join(S, `${n}-${k}.html`); fs.writeFileSync(t, `<body style="margin:0;display:flex;gap:4px">${x}`); await page.goto('file://' + t); await page.waitForTimeout(150); await page.screenshot({ path: path.join(S, `${n}-${k}.jpg`), type: 'jpeg', quality: 72 }); fs.unlinkSync(t) }
    await page.close() } })); await b.close(); console.log('sheets done', batch.length) })()
