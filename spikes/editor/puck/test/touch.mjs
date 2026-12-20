// Emulated touch drag (Pixel 7 profile, hasTouch) via CDP Input.dispatchTouchEvent. NOT a real device.
import { chromium, devices } from "playwright";
import { BASE, RESULTS, sleep } from "./lib.mjs";
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices["Pixel 7"] });
const page = await ctx.newPage();
page.on("pageerror", (e) => console.log("pageerror:", e.message));
await page.goto(BASE + "/", { waitUntil: "networkidle" }); await sleep(1000);
await page.screenshot({ path: RESULTS + "day3-puck-phone-editor.png" });
const cdp = await ctx.newCDPSession(page);
const frame = () => page.frames().find((f) => f !== page.mainFrame());
const order = () => frame().evaluate(() => [...document.querySelectorAll("[data-section-type]")].map((e) => e.dataset.sectionType));
const touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] });
async function touchDrag(from, to, holdMs, label) {
  await touch("touchStart", from.x, from.y); await sleep(holdMs);
  const steps = 25;
  for (let i = 1; i <= steps; i++) { await touch("touchMove", from.x + (to.x - from.x) * i / steps, from.y + (to.y - from.y) * i / steps); await sleep(16); }
  await sleep(150); await touch("touchEnd");
  await sleep(700);
  console.log(label, "hold", holdMs, "ms ->", await order());
}
console.log("start", await order());
// pick hero image area in the iframe (non-text), drop at the bottom of the product grid
const centre = async (sel) => { const b = await frame().locator(sel).first().boundingBox(); return b; };
let hero = await centre("[data-puck-component=s-hero] img"); const grid = await centre("[data-puck-component=s-grid]");
console.log("hero img", hero, "grid", grid, "viewport", page.viewportSize());
const from = { x: hero.x + hero.width / 2, y: hero.y + hero.height / 2 };
const vh = page.viewportSize().height;
// 1) no hold: expected to scroll the canvas, not reorder
const scrollBefore = await frame().evaluate(() => document.scrollingElement.scrollTop + (document.getElementById("frame-root").parentElement.scrollTop || 0));
await touchDrag(from, { x: from.x, y: Math.max(40, from.y - 150) }, 0, "no-hold swipe (scroll test)");
console.log("scroll changed:", scrollBefore !== await frame().evaluate(() => document.scrollingElement.scrollTop + (document.getElementById("frame-root").parentElement.scrollTop || 0)));
// 2) no hold, drag toward the grid (any reorder?)
hero = await centre("[data-puck-component=s-hero] img");
await touchDrag({ x: hero.x + hero.width / 2, y: hero.y + hero.height / 2 }, { x: hero.x + hero.width / 2, y: vh - 60 }, 0, "no-hold drag");
// 2b) tap to select first, then no-hold drag
hero = await centre("[data-puck-component=s-hero] img");
const hp = { x: hero.x + hero.width / 2, y: hero.y + hero.height / 2 };
await touch("touchStart", hp.x, hp.y); await sleep(60); await touch("touchEnd"); await sleep(600);
console.log("selected via tap:", await frame().evaluate(() => !!document.querySelector("[data-puck-component=s-hero] ~ *, [data-puck-overlay]")), (await page.locator("body").innerText()).includes("Colour scheme"));
await touchDrag(hp, { x: hp.x, y: vh - 60 }, 0, "selected + no-hold drag");
// 3) hold 300 ms then drag
hero = await centre("[data-puck-component=s-hero] img");
await touchDrag({ x: hero.x + hero.width / 2, y: hero.y + hero.height / 2 }, { x: hero.x + hero.width / 2, y: vh - 60 }, 300, "long-press drag");
await page.screenshot({ path: RESULTS + "day3-puck-phone-after-touch.png" });
await browser.close();
