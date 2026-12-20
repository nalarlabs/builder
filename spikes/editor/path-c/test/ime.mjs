// Emulated IME composition (CDP Input.imeSetComposition + insertText) into the Tiptap editor inside the iframe, Thai locale.
import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.goto("http://127.0.0.1:3300/"); await p.waitForSelector("iframe"); await p.waitForTimeout(800);
await p.getByRole("button", { name: "TH", exact: true }).click();
const f = p.frameLocator("iframe"), h = f.locator('[data-section-id="s-hero"] h1');
await h.click(); await h.click(); await p.waitForTimeout(200);
await p.keyboard.press("Meta+a"); await p.keyboard.press("Backspace");
const cdp = await p.context().newCDPSession(p);
for (const c of ["ส", "สว", "สวั"]) await cdp.send("Input.imeSetComposition", { text: c, selectionStart: c.length, selectionEnd: c.length });
await cdp.send("Input.insertText", { text: "สวัสดี" });
await p.waitForTimeout(100);
console.log(JSON.stringify(await p.evaluate(() => window.__store.getState().page.sections[1].props.heading)));
await b.close();
