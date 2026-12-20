import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
p.on("console", (m) => m.type() === "error" && console.log("console:", m.text())); p.on("pageerror", (e) => console.log("pageerror:", e.message));
await p.goto("http://127.0.0.1:3300/"); await p.waitForSelector("iframe"); await p.waitForTimeout(800);
const f = p.frameLocator("iframe"), S = () => p.evaluate(() => { const s = window.__store.getState(); return { order: s.page.sections.map((x) => x.id), sel: s.selected, editing: s.editing, past: s.past.length, hero: s.page.sections[1].props }; });
const ok = (n, c, x = "") => console.log(c ? "PASS" : "FAIL", n, x);
// 1 select
await f.locator('[data-section-id="s-hero"] h1').click();
ok("select by click", (await S()).sel === "s-hero");
// 2 inline edit
await f.locator('[data-section-id="s-hero"] h1').click(); await p.waitForTimeout(200);
ok("edit mode", (await S()).editing?.field === "heading");
await p.keyboard.press("Meta+a"); await p.keyboard.type("Fresh skin daily");
ok("inline text en", (await S()).hero.heading.en === "Fresh skin daily", (await S()).hero.heading.en);
await p.keyboard.press("Enter"); await p.waitForTimeout(100);
ok("editor closed", (await S()).editing === null);
ok("render updated", (await f.locator('[data-section-id="s-hero"] h1').innerText()) === "Fresh skin daily");
ok("one undo step for typing", (await S()).past === 1, String((await S()).past));
await p.keyboard.press("Meta+z"); ok("undo text", (await S()).hero.heading.en.startsWith("Gentle"));
await p.keyboard.press("Meta+Shift+z"); ok("redo text", (await S()).hero.heading.en === "Fresh skin daily");
// Thai
await p.getByRole("button", { name: "TH", exact: true }).click(); await p.waitForTimeout(200);
await f.locator('[data-section-id="s-hero"] h1').click(); await p.waitForTimeout(200);
await p.keyboard.press("Meta+a"); await p.keyboard.type("ผิวใสทุกวัน"); await p.keyboard.press("Enter");
ok("inline text th", (await S()).hero.heading.th === "ผิวใสทุกวัน" && (await S()).hero.heading.en === "Fresh skin daily", (await S()).hero.heading.th);
await p.getByRole("button", { name: "EN", exact: true }).click();
// 3 inspector
await p.locator('input[name="s-hero.eyebrow"]').fill("Hello eyebrow");
ok("inspector text", (await S()).hero.eyebrow.en === "Hello eyebrow" && (await f.locator('[data-section-id="s-hero"] .eyebrow').innerText()).toLowerCase().includes("hello eyebrow"));
await p.locator('select[name="s-hero.variant"]').selectOption("centered-text");
ok("inspector select", (await S()).hero.variant === "centered-text");
await p.locator('select[name="s-hero.variant"]').selectOption("split");
await p.screenshot({ path: new URL("../../results/day2-path-c-select-1500.png", import.meta.url).pathname });
// 4 mouse drag in list: move Hero (idx1) below Product grid
const h = (id) => p.locator(`li[data-id="${id}"] .handle`);
const box = async (id) => (await h(id).boundingBox());
let a = await box("s-hero"), c = await box("s-grid");
await p.mouse.move(a.x + 16, a.y + 16); await p.mouse.down(); await p.mouse.move(a.x + 16, a.y + 40, { steps: 4 }); await p.mouse.move(c.x + 16, c.y + 40, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(200);
ok("mouse drag reorder (list)", (await S()).order.join() === "s-header,s-grid,s-hero,s-iwt,s-footer", (await S()).order.join());
await p.keyboard.press("Meta+z"); ok("undo reorder", (await S()).order.join() === "s-header,s-hero,s-grid,s-iwt,s-footer");
// 5 keyboard reorder
await h("s-footer").focus(); for (const k of ["Space","ArrowUp","ArrowUp","Space"]) { await p.keyboard.press(k); await p.waitForTimeout(150); } await p.waitForTimeout(200);
ok("keyboard reorder", (await S()).order.join() === "s-header,s-hero,s-footer,s-grid,s-iwt", (await S()).order.join());
await p.keyboard.press("Meta+z");
// 6 canvas grip drag: select header, drag grip to below hero
await p.locator('li[data-id="s-header"]').click(); await p.waitForTimeout(100);
const g = await p.locator(".grip").boundingBox(); const hero = await p.frameLocator("iframe").locator('[data-section-id="s-grid"]').boundingBox();
await p.mouse.move(g.x + 16, g.y + 16); await p.mouse.down(); await p.mouse.move(g.x + 16, g.y + 40, { steps: 4 });
await p.screenshot({ path: new URL("../../results/day2-path-c-canvas-drag.png", import.meta.url).pathname });
await p.mouse.move(g.x + 16, hero.y + 60, { steps: 12 }); await p.screenshot({ path: new URL("../../results/day2-path-c-canvas-drag.png", import.meta.url).pathname }); await p.mouse.up(); await p.waitForTimeout(200);
ok("canvas grip drag", (await S()).order.join() !== "s-header,s-hero,s-grid,s-iwt,s-footer", (await S()).order.join());
await b.close();
