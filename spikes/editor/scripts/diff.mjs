// usage: node scripts/diff.mjs a.png b.png [out-diff.png]  -> prints % of differing pixels (pixelmatch threshold 0.1)
// Images of different height are padded with white to the larger size; the size mismatch is reported separately.
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import { readFileSync, writeFileSync } from "node:fs";
export function diffPng(aPath, bPath, outPath) {
  const a = PNG.sync.read(readFileSync(aPath)), b = PNG.sync.read(readFileSync(bPath));
  const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
  const pad = (p) => { const o = new PNG({ width: w, height: h }); o.data.fill(255); PNG.bitblt(p, o, 0, 0, p.width, p.height, 0, 0); return o; };
  const A = pad(a), B = pad(b), D = new PNG({ width: w, height: h });
  const n = pixelmatch(A.data, B.data, D.data, w, h, { threshold: 0.1 });
  if (outPath) writeFileSync(outPath, PNG.sync.write(D));
  return { diffPct: +((n / (w * h)) * 100).toFixed(3), sizeA: [a.width, a.height], sizeB: [b.width, b.height] };
}
if (process.argv[1].endsWith("diff.mjs")) console.log(JSON.stringify(diffPng(...process.argv.slice(2))));
