// Tiny Playwright session server for the synthetic study.
// One isolated browser context per session id (own localStorage), kept open between calls.
// POST http://127.0.0.1:4599/s/<id>  body: {"steps":[...], "shot":"/abs/path.png"}
// steps: {"viewport":[390,844]} {"goto":"http://..."} {"click":12} {"clickText":"Publish"}
//        {"clickSel":"css"} {"fill":[12,"text"]} {"press":"Enter"} {"scroll":600} {"wait":500}
//        {"hover":12} {"select":[12,"value"]}
// Response: url, list of visible interactive elements [idx] role "label", visible text (trimmed).
import { createRequire } from 'node:module';
import http from 'node:http';
const require = createRequire('/Users/fandika/Documents/nalar/webbuilder/spikes/editor/package.json');
const { chromium } = require('playwright');

const browser = await chromium.launch({ headless: true });
const sessions = new Map();

async function getPage(id, viewport, locale) {
  let s = sessions.get(id);
  if (!s) {
    const [w, h] = viewport || [1440, 900];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: locale || 'en-US', hasTouch: w < 768, isMobile: w < 768, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    s = { ctx, page };
    sessions.set(id, s);
  }
  return s.page;
}

async function describe(page) {
  return page.evaluate(() => {
    document.querySelectorAll('[data-bidx]').forEach(e => e.removeAttribute('data-bidx'));
    const sel = 'a,button,input,textarea,select,[role=button],[role=tab],[role=menuitem],[role=switch],[role=checkbox],[role=radio],[role=option],[contenteditable=true],[tabindex]:not([tabindex="-1"]),summary,label[for]';
    const out = [];
    let i = 0;
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      const st = getComputedStyle(el);
      if (r.width < 2 || r.height < 2 || st.visibility === 'hidden' || st.display === 'none') continue;
      if (r.bottom < 0 || r.top > innerHeight * 3) continue;
      i++;
      el.setAttribute('data-bidx', String(i));
      const role = el.getAttribute('role') || el.tagName.toLowerCase();
      const label = (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('placeholder') || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const extra = [];
      if (el.type && el.tagName === 'INPUT') extra.push(el.type);
      if (el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true' || el.checked) extra.push('on');
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') extra.push('disabled');
      if (r.top > innerHeight) extra.push('below-fold');
      out.push(`[${i}] ${role}${extra.length ? '(' + extra.join(',') + ')' : ''} "${label}"`);
      if (out.length >= 150) break;
    }
    const text = document.body.innerText.replace(/\n{3,}/g, '\n\n').slice(0, 7000);
    return { url: location.href, elements: out.join('\n'), text };
  });
}

async function run(id, body) {
  const steps = body.steps || [];
  const vp = steps.find(s => s.viewport)?.viewport;
  const page = await getPage(id, vp, body.locale);
  const log = [];
  for (const st of steps) {
    try {
      const loc = n => page.locator(`[data-bidx="${n}"]`).first();
      if (st.viewport) await page.setViewportSize({ width: st.viewport[0], height: st.viewport[1] });
      else if (st.goto) await page.goto(st.goto, { waitUntil: 'networkidle' });
      else if (st.click != null) await loc(st.click).click({ timeout: 5000 });
      else if (st.clickText) await page.getByText(st.clickText, { exact: false }).first().click({ timeout: 5000 });
      else if (st.clickSel) await page.locator(st.clickSel).first().click({ timeout: 5000 });
      else if (st.fill) await loc(st.fill[0]).fill(String(st.fill[1]), { timeout: 5000 });
      else if (st.type) await page.keyboard.type(String(st.type));
      else if (st.press) await page.keyboard.press(st.press);
      else if (st.scroll) await page.mouse.wheel(0, st.scroll);
      else if (st.hover != null) await loc(st.hover).hover({ timeout: 5000 });
      else if (st.select) await loc(st.select[0]).selectOption(String(st.select[1]), { timeout: 5000 });
      else if (st.wait) await page.waitForTimeout(Math.min(st.wait, 5000));
      await page.waitForTimeout(250);
      // re-index after each step so indexes in the same request refer to the fresh page
      await describe(page);
      log.push(`ok ${JSON.stringify(st)}`);
    } catch (e) {
      log.push(`FAILED ${JSON.stringify(st)}: ${String(e.message).split('\n')[0]}`);
      break;
    }
  }
  if (body.shot) { const fs = await import('node:fs'); fs.mkdirSync(body.shot.replace(/\/[^/]+$/, ''), { recursive: true }); }
  if (body.shot) await page.screenshot({ path: body.shot, fullPage: !!body.fullPage, ...(body.shot.endsWith('.jpg') ? { quality: 60 } : {}) });
  const d = await describe(page);
  return `STEPS:\n${log.join('\n')}\nURL: ${d.url}\n${body.shot ? 'SCREENSHOT: ' + body.shot + '\n' : ''}ELEMENTS:\n${d.elements}\nTEXT:\n${d.text}`;
}

http.createServer((req, res) => {
  let data = '';
  req.on('data', c => (data += c));
  req.on('end', async () => {
    const m = req.url.match(/^\/s\/([\w-]+)(\/close)?$/);
    if (!m) { res.writeHead(404); return res.end('use /s/<id>'); }
    try {
      if (m[2]) { await sessions.get(m[1])?.ctx.close(); sessions.delete(m[1]); res.end('closed'); return; }
      const out = await run(m[1], data ? JSON.parse(data) : {});
      res.end(out);
    } catch (e) { res.writeHead(500); res.end(String(e.stack || e)); }
  });
}).listen(4599, '127.0.0.1', () => console.log('browse server on 4599'));
