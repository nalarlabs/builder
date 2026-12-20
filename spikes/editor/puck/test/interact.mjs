import { open, order, pageNow, sleep, RESULTS } from "./lib.mjs";
const log = (...a) => console.log(...a);
const { browser, page, frame } = await open({ viewport: { width: 1600, height: 1000 } });
const f = () => frame();
const heroText = async () => (await pageNow(page)).sections.find((s) => s.type === "hero").props.heading;
const undo = () => page.locator('button[title="undo"]').click().then(() => sleep(400));
const redo = () => page.locator('button[title="redo"]').click().then(() => sleep(400));
const canUndo = () => page.locator('button[title="undo"]').isEnabled();
// ---- select
await f().locator("[data-section-type=hero]").first().click(); await sleep(400);
log("SELECT inspector shows hero fields:", (await page.locator("body").innerText()).includes("Colour scheme"));
// ---- mouse drag reorder on canvas
const drag = async (fromSel, toSel) => {
  const a = await f().locator(fromSel).first().boundingBox(), b = await f().locator(toSel).first().boundingBox();
  const sx = a.x + a.width - 100, sy = a.y + 250;
  await page.mouse.move(sx, sy); await page.mouse.down();
  await page.mouse.move(sx, sy + 40, { steps: 5 }); await page.mouse.move(b.x + 100, b.y + b.height - 40, { steps: 15 }); await sleep(200);
  await page.mouse.up(); await sleep(600);
};
await drag("[data-puck-component=s-hero]", "[data-puck-component=s-grid]");
log("DRAG order:", await order(f()));
await undo(); log("UNDO after drag:", await order(f()));
await redo(); log("REDO after drag:", await order(f()));
await undo();
// ---- inspector field edit (select layout)
await f().locator("[data-section-type=hero]").first().click(); await sleep(300);
const sel = page.locator("select").first();
// edit heading via inspector textarea/input: find input with current heading
const inp = page.locator('input[name="heading.en"]:visible');
await inp.fill("Inspector edited heading"); await sleep(500);
log("FIELD edit ->", JSON.stringify(await heroText()), "canvas:", await f().locator("h1").first().innerText());
await undo(); log("UNDO field ->", JSON.stringify(await heroText()), "canUndo", await canUndo());
await redo(); log("REDO field ->", (await heroText()).en);
await undo();
// ---- inline text edit on canvas
const h1 = f().locator("h1").first();
await h1.hover(); await sleep(200); await h1.click(); await sleep(300);
await page.keyboard.type("INLINE ", { delay: 20 }); await sleep(800);
log("INLINE edit ->", (await heroText()).en, "| inspector:", await page.locator('input[name="heading.en"]:visible').inputValue());
await page.screenshot({ path: RESULTS + "day3-puck-inline.png" });
await undo(); log("UNDO inline ->", (await heroText()).en);
await redo(); log("REDO inline ->", (await heroText()).en);
await undo();
// ---- switch to Thai, inline + field
await page.locator("[data-locale=th]").click(); await sleep(800);
log("TH canvas h1:", await f().locator("h1").first().innerText());
await f().locator("[data-section-type=hero]").first().click(); await sleep(400);
const th = page.locator('input[name="heading.th"]:visible');
log("TH inspector field present:", await th.count());
await th.click(); await page.keyboard.press("End"); await page.keyboard.insertText(" สวัสดีร้านใหม่"); await sleep(600);
log("TH FIELD edit ->", JSON.stringify((await heroText()).th), "canvas:", await f().locator("h1").first().innerText());
await f().locator("h1").first().hover(); await sleep(200); await f().locator("h1").first().click(); await page.keyboard.insertText("ทดสอบพิมพ์ "); await sleep(700);
log("TH INLINE edit ->", JSON.stringify((await heroText()).th), "en kept:", (await heroText()).en);
await page.screenshot({ path: RESULTS + "day3-puck-thai.png" });
await undo(); log("UNDO th ->", (await heroText()).th);
log("history persisted across locale switch? canUndo", await canUndo());
import { writeFileSync } from "node:fs";
writeFileSync(RESULTS + "day3-puck-edited-page.json", JSON.stringify(await pageNow(page), null, 1));
await browser.close();
