import { chromium, devices } from "playwright";
export const BASE = process.env.PUCK_URL ?? "http://127.0.0.1:3400";
export const RESULTS = new URL("../../results/", import.meta.url).pathname;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function open(opts = {}, qs = "") {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 2700, height: 1300 }, deviceScaleFactor: 1, ...opts });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("pageerror:", e.message));
  await page.goto(`${BASE}/${qs}`, { waitUntil: "networkidle" });
  await sleep(800);
  return { browser, ctx, page, frame: () => page.frames().find((f) => f !== page.mainFrame()) };
}
/** Section order as the user sees it (from the canvas DOM). */
export const order = (frame) => frame.evaluate(() => [...document.querySelectorAll("[data-section-type]")].map((e) => e.getAttribute("data-section-type")));
/** Current Puck data converted back to our Page by the adapter (window.__page set in onChange). */
export const pageNow = (page) => page.evaluate(() => window.__page);
export { chromium, devices };
