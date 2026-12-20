import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
p.on("console", (m) => m.type() === "error" && console.log("console:", m.text())); p.on("pageerror", (e) => console.log("pageerror:", e.message));
await p.goto("http://127.0.0.1:3300/"); await p.waitForTimeout(1000);
await p.screenshot({ path: "/private/tmp/claude-501/s/827088451661/scratchpad/s1.png" });
await b.close();
