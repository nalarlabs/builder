// Screenshot the canvas iframe content and the Astro storefront at 390 and 1440, then diff.
import { chromium } from "playwright";
import { diffPng } from "../../scripts/diff.mjs";
const R = new URL("../../results/", import.meta.url).pathname;
const b = await chromium.launch(); const out = {};
for (const w of [390, 1440]) {
  const sf = await b.newPage({ viewport: { width: w, height: 6000 } });           // tall viewport: lazy images all load
  await sf.goto("http://127.0.0.1:3310/", { waitUntil: "networkidle" });
  await sf.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
  const H = await sf.evaluate(() => Math.round(document.querySelector('.store').getBoundingClientRect().height));
  await sf.screenshot({ path: `${R}pathc-storefront-${w}.png`, clip: { x: 0, y: 0, width: w, height: H } });
  const ed = await b.newPage({ viewport: { width: 2100, height: 6000 } });         // wide enough that the canvas scale is 1
  await ed.goto("http://127.0.0.1:3300/", { waitUntil: "networkidle" });
  if (w === 390) await ed.getByRole("button", { name: "Phone 390" }).click();
  await ed.waitForTimeout(800);
  await ed.evaluate(() => Promise.all([...document.querySelector("iframe").contentDocument.images].map((i) => i.decode().catch(() => {}))));
  await ed.locator("iframe").screenshot({ path: `${R}pathc-canvas-${w}.png` });
  out[w] = diffPng(`${R}pathc-storefront-${w}.png`, `${R}pathc-canvas-${w}.png`, `${R}pathc-diff-${w}.png`);
  console.log(w, JSON.stringify(out[w]));
}
await b.close();
