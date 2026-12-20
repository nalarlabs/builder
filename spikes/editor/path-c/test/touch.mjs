// Emulated Android Chrome (Pixel 7, hasTouch): real touch events through CDP Input.dispatchTouchEvent, no long-press.
import { chromium, devices } from "playwright";
const b = await chromium.launch(); const ctx = await b.newContext({ ...devices["Pixel 7"] }); const p = await ctx.newPage();
p.on("pageerror", (e) => console.log("pageerror:", e.message));
await p.goto("http://127.0.0.1:3300/"); await p.waitForSelector("iframe"); await p.waitForTimeout(800);
console.log("ua", await p.evaluate(() => navigator.userAgent.slice(0, 60)), "touch", await p.evaluate(() => navigator.maxTouchPoints));
const order = () => p.evaluate(() => window.__store.getState().page.sections.map((s) => s.id).join());
const cdp = await ctx.newCDPSession(p);
const touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] });
async function drag(sel, dy) {
  await p.locator(sel).scrollIntoViewIfNeeded(); const r = await p.locator(sel).boundingBox(); const x = r.x + r.width / 2, y = r.y + r.height / 2;
  await touch("touchStart", x, y);
  for (let i = 1; i <= 12; i++) { await touch("touchMove", x, y + (dy * i) / 12); await p.waitForTimeout(16); }  // ~200 ms total, well under any long-press
  await touch("touchEnd"); await p.waitForTimeout(300);
}
const before = await order();
await drag('li[data-id="s-header"] .handle', 110);
const after = await order(); console.log("before", before, "\nafter ", after);
console.log("touch drag list:", after !== before && after.split(",")[0] !== "s-header" ? "PASS (emulated)" : "FAIL");
console.log("page scrolled during drag (should be same y as before drag unless scrollIntoView):", await p.evaluate(() => scrollY));
// Tap to select + canvas grip drag by touch
await p.evaluate(() => scrollTo(0, 0)); await p.locator('li[data-id="s-hero"]').scrollIntoViewIfNeeded();
await p.locator('li[data-id="s-hero"]').tap(); await p.waitForTimeout(200);
console.log("tap select:", await p.evaluate(() => window.__store.getState().selected));
await p.screenshot({ path: new URL("../../results/day2-path-c-pixel7.png", import.meta.url).pathname });
// Canvas: tap text of selected section opens inline editor?
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200);
const h = await p.frameLocator("iframe").locator('[data-section-id="s-hero"] h1').boundingBox();
await touch("touchStart", h.x + 20, h.y + 10); await touch("touchEnd"); await p.waitForTimeout(100);
console.log("touch tap on canvas text (section selected) ->", JSON.stringify(await p.evaluate(() => window.__store.getState().editing)));
await b.close();
