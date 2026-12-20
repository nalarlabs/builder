// usage: node scripts/measure.mjs <url> [label]
// Loads the page at 390px in Chromium, records every response. JS/CSS/HTML are re-compressed locally (gzip -9, brotli q11)
// so numbers do not depend on the server's compression settings. Images/fonts counted as raw bytes.
import { chromium } from "playwright";
import zlib from "node:zlib";
const [url, label = url] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const rows = [];
page.on("response", async (r) => {
  try {
    const body = await r.body();
    const ct = r.headers()["content-type"] || "";
    const kind = /javascript/.test(ct) ? "js" : /css/.test(ct) ? "css" : /html/.test(ct) ? "html" : /image/.test(ct) ? "img" : "other";
    rows.push({ url: r.url(), kind, raw: body.length,
      gz: kind === "img" ? body.length : zlib.gzipSync(body, { level: 9 }).length,
      br: kind === "img" ? body.length : zlib.brotliCompressSync(body).length });
  } catch {}
});
await page.goto(url, { waitUntil: "networkidle" });
const sum = (k, f) => rows.filter((r) => k.includes(r.kind)).reduce((a, r) => a + r[f], 0);
const snap = () => ({ js: { raw: sum(["js"], "raw"), gz: sum(["js"], "gz"), br: sum(["js"], "br"), files: rows.filter((r) => r.kind === "js").length },
  totalGz: sum(["js", "css", "html", "img", "other"], "gz"), totalBr: sum(["js", "css", "html", "img", "other"], "br"), imgCount: rows.filter((r) => r.kind === "img").length, htmlGz: sum(["html"], "gz"), htmlBr: sum(["html"], "br"), cssRequests: rows.filter((r) => r.kind === "css").length, totalRaw: rows.reduce((a, r) => a + r.raw, 0) });
const before = snap();
const lcp = await page.evaluate(() => new Promise((res) => new PerformanceObserver((l) => { const e = l.getEntries().at(-1); res({ t: Math.round(e.startTime), url: e.url, size: e.size }); }).observe({ type: "largest-contentful-paint", buffered: true })));
await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
await page.waitForLoadState("networkidle");
const after = snap();
const heroRow = rows.find((r) => lcp.url && r.url === lcp.url);
const hydrated = await page.evaluate(() => !!document.querySelector("[data-reactroot]") || Object.keys(window).filter((k) => k.startsWith("__next") || k.startsWith("$R")).join(","));
console.log(JSON.stringify({ label, before_scroll: before, after_scroll_all_lazy_images: after, lcp: { ...lcp, imageBytes: heroRow?.raw }, jsFiles: rows.filter((r) => r.kind === "js").map((r) => ({ f: r.url.split("/").slice(-1)[0], raw: r.raw, gz: r.gz, br: r.br })), windowMarkers: hydrated }, null, 2));
await browser.close();
