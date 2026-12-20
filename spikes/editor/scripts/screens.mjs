// usage: node scripts/screens.mjs <url> <name> [selector]   -> results/<name>-390.png and results/<name>-1440.png (full page)
// optional selector: screenshot only that element (e.g. an iframe's body is not reachable; use for same-page comparisons)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const [url, name, selector] = process.argv.slice(2);
if (!url || !name) { console.error("usage: node scripts/screens.mjs <url> <name> [selector]"); process.exit(1); }
mkdirSync(new URL("../results/", import.meta.url), { recursive: true });
const browser = await chromium.launch();
for (const w of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
  await page.evaluate(() => document.fonts.ready);
  const file = new URL(`../results/${name}-${w}.png`, import.meta.url).pathname;
  if (selector) await page.locator(selector).first().screenshot({ path: file });
  else await page.screenshot({ path: file, fullPage: true });
  console.log(file);
  await page.close();
}
await browser.close();
