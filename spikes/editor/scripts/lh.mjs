// usage: node scripts/lh.mjs <url> <label> [runs=3]  -> prints median metrics, writes results/lh-<label>-N.json
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const [url, label, runs = "3"] = process.argv.slice(2);
const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox"] });
const out = [];
for (let i = 0; i < +runs; i++) {
  // default config = mobile: Moto G Power emulation, simulated slow 4G, 4x CPU slowdown
  const r = await lighthouse(url, { port: chrome.port, onlyCategories: ["performance"], logLevel: "error" });
  const a = r.lhr.audits;
  writeFileSync(`results/lh-${label}-${i + 1}.json`, JSON.stringify(r.lhr));
  out.push({ score: Math.round(r.lhr.categories.performance.score * 100), lcpMs: Math.round(a["largest-contentful-paint"].numericValue), tbtMs: Math.round(a["total-blocking-time"].numericValue), fcpMs: Math.round(a["first-contentful-paint"].numericValue), cls: +a["cumulative-layout-shift"].numericValue.toFixed(3), totalBytes: a["total-byte-weight"].numericValue, jsBytesTransferred: r.lhr.audits["network-requests"].details.items.filter((x) => x.resourceType === "Script").reduce((s, x) => s + x.transferSize, 0) });
}
await chrome.kill();
const med = (k) => out.map((o) => o[k]).sort((x, y) => x - y)[Math.floor(out.length / 2)];
console.log(JSON.stringify({ label, url, runs: out, median: Object.fromEntries(Object.keys(out[0]).map((k) => [k, med(k)])) }, null, 1));
