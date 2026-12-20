import { open, order, sleep } from "./lib.mjs";
const { browser, page, frame } = await open({ viewport: { width: 1600, height: 1000 } });
const o0 = await order(frame());
// Outline (layers) item: focus, then try dnd-kit-style keyboard drag (Space, ArrowDown, Space) and also Enter
const layer = page.locator("[class*=Layer-clickable]:visible").nth(1);
const tab = async (n) => { for (let i = 0; i < n; i++) await page.keyboard.press("Tab"); };
await page.getByText("Outline", { exact: true }).first().click().catch(() => {}); await sleep(500);
await layer.focus();
console.log("focused element:", await page.evaluate(() => document.activeElement?.className?.slice(0, 40) + " | " + document.activeElement?.textContent?.slice(0, 20)));
for (const seq of [["Space", "ArrowDown", "Space"], ["Enter", "ArrowDown", "Enter"], ["Alt+ArrowDown"], ["Control+ArrowDown"], ["Shift+ArrowDown"], ["ArrowDown"]]) {
  await layer.focus();
  for (const k of seq) { await page.keyboard.press(k); await sleep(150); }
  await sleep(300);
  console.log("keys", seq.join(" "), "->", JSON.stringify(await order(frame())));
}
// Canvas: select hero, check for tabindex/ aria on the component wrapper and keyboard handlers
const info = await frame().evaluate(() => { const c = document.querySelector("[data-puck-component=s-hero]"); return { tabindex: c.getAttribute("tabindex"), role: c.getAttribute("role") }; });
console.log("canvas component attrs", info);
await frame().locator("[data-section-type=hero]").first().click(); await sleep(300);
for (const seq of [["Space", "ArrowDown", "Space"], ["Delete"]]) { for (const k of seq) { await page.keyboard.press(k); await sleep(150);} console.log("canvas keys", seq.join(" "), JSON.stringify(await order(frame()))); }
console.log("initial", JSON.stringify(o0));
await browser.close();
