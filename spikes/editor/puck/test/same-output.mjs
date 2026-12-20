// Same-output check: Puck canvas iframe content vs renderPage (reference) vs Day-1 storefront screenshots.
import { chromium } from "playwright";
import { diffPng } from "../../scripts/diff.mjs";
import { BASE, RESULTS, sleep } from "./lib.mjs";

async function settle(frame) {
  await frame.evaluate(async () => {
    document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
    await Promise.all([...document.querySelectorAll("img")].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
    await document.fonts.ready;
    const s = document.createElement("style"); s.textContent = "*{animation:none!important;transition:none!important}"; document.head.appendChild(s);
  });
  await sleep(300);
}
const browser = await chromium.launch();
const out = {};
for (const w of [390, 1440]) {
  // 1. reference: renderPage client-rendered in the same Vite app (no editor)
  let p = await browser.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(`${BASE}/?ref=1`, { waitUntil: "networkidle" }); await settle(p);
  await p.locator(".store").screenshot({ path: `${RESULTS}day3-puck-ref-${w}.png` }); await p.close();
  // 2. Puck <Render> (no editor)
  p = await browser.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(`${BASE}/?render=1`, { waitUntil: "networkidle" }); await settle(p);
  await p.locator(".store").screenshot({ path: `${RESULTS}day3-puck-render-${w}.png` });
  out[`render-vs-ref-${w}`] = diffPng(`${RESULTS}day3-puck-render-${w}.png`, `${RESULTS}day3-puck-ref-${w}.png`, `${RESULTS}day3-puck-diff-render-${w}.png`);
  await p.close();
  // 3. Puck editor canvas, edit mode and Puck's "preview" (interactive) mode
  for (const [mode, qs] of [["edit", ""], ["preview", "?preview=1"]]) {
    p = await browser.newPage({ viewport: { width: 2700, height: 3400 } });
    await p.goto(`${BASE}/${qs}`, { waitUntil: "networkidle" }); await sleep(800);
    const vb = p.locator(w === 390 ? 'button[title="Switch to Phone 390 viewport"]' : 'button[title="Switch to Desktop 1440 viewport"]');
    if (await vb.isEnabled()) await vb.click();
    await sleep(800);
    const f = p.frames().find((x) => x !== p.mainFrame());
    await settle(f);
    const iw = await f.evaluate(() => innerWidth);
    await f.locator(".store").screenshot({ path: `${RESULTS}day3-puck-canvas-${mode}-${w}.png` });
    out[`canvas-${mode}-${w}`] = { iframeInnerWidth: iw,
      vsRef: diffPng(`${RESULTS}day3-puck-canvas-${mode}-${w}.png`, `${RESULTS}day3-puck-ref-${w}.png`, `${RESULTS}day3-puck-diff-canvas-${mode}-${w}.png`),
      vsDay1Next: diffPng(`${RESULTS}day3-puck-canvas-${mode}-${w}.png`, `${RESULTS}next-${w}.png`, `${RESULTS}day3-puck-diff-canvas-vs-next-${mode}-${w}.png`) };
    await p.close();
  }
}
out["ref-vs-day1-next"] = {};
for (const w of [390, 1440]) out["ref-vs-day1-next"][w] = diffPng(`${RESULTS}day3-puck-ref-${w}.png`, `${RESULTS}next-${w}.png`);
console.log(JSON.stringify(out, null, 1));
await browser.close();
