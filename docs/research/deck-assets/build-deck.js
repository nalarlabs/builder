// Builds docs/research/phase1-deck-v2.pptx
// Run from the repo root: node docs/research/deck-assets/build-deck.js
const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.resolve(__dirname, "../../..");
const OUT = path.join(ROOT, "docs/research/phase1-deck-v2.pptx");
const IMG = (n) => path.join(__dirname, "png", n + ".png");
const APPLY_THEME = process.env.APPLY_THEME; // path to the pptx skill's apply_theme.js

const K = {
  navy: "02093A", blue: "0075DE", tint: "E6F3FE", warm: "615D59", muted: "757575",
  canvas: "F6F5F4", peach: "F6D5B8", white: "FFFFFF", rule: "E6E6E6",
};
const FONT = "Inter";
const THEME = {
  name: "Phase 1 v2",
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: K.navy, lt1: K.white, dk2: K.warm, lt2: K.canvas,
    accent1: K.blue, accent2: K.tint, accent3: K.muted, accent4: K.peach, accent5: K.warm, accent6: K.navy,
    hlink: K.blue, folHlink: K.warm,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
pres.title = "Phase 1 research, v2";
pres.author = "Nalar Labs";

const W = 13.333, M = 0.5, CW = W - 2 * M; // content width 12.333
const COL = CW / 12; // 12-column grid
const TITLE = { x: M, y: 0.7, w: CW, h: 1.05 };
const SLIDE_NO = { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 9, color: K.muted, align: "right" };

// ---------------- layouts ----------------
const titlePh = (size = 28) => ({
  placeholder: {
    options: { name: "title", type: "title", ...TITLE, fontFace: FONT, fontSize: size, bold: true, color: K.navy, align: "left", valign: "top", margin: 0 },
    text: "",
  },
});
pres.defineSlideMaster({
  title: "Cover",
  background: { color: K.navy },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 2.0, w: 6.6, h: 2.6, fontFace: FONT, fontSize: 40, bold: true, color: K.white, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 4.8, w: 6.6, h: 0.5, fontFace: FONT, fontSize: 16, color: K.peach, margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Section divider",
  background: { color: K.navy },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 3.0, w: CW, h: 1.2, fontFace: FONT, fontSize: 54, bold: true, color: K.white, align: "left", valign: "middle", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 4.2, w: CW, h: 0.6, fontFace: FONT, fontSize: 18, color: K.peach, margin: 0 }, text: "" } },
  ],
  slideNumber: { ...SLIDE_NO, color: K.peach },
});
const contentLayout = (name, extra = [], size = 28) =>
  pres.defineSlideMaster({ title: name, background: { color: K.white }, objects: [titlePh(size), ...extra], slideNumber: SLIDE_NO });
contentLayout("Title and body", [
  { placeholder: { options: { name: "body", type: "body", x: M, y: 2.0, w: CW, h: 4.4, fontFace: FONT, fontSize: 18, color: K.navy, valign: "top", margin: 0 }, text: "" } },
]);
contentLayout("Title and illustration", [
  { placeholder: { options: { name: "body", type: "body", x: M, y: 2.0, w: COL * 5, h: 4.4, fontFace: FONT, fontSize: 18, color: K.navy, valign: "top", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "pic", type: "pic", x: M + COL * 5.5, y: 2.0, w: COL * 6.5, h: 4.4, color: K.navy }, text: "" } },
]);
contentLayout("Title and chart", [
  { placeholder: { options: { name: "body", type: "body", x: M, y: 2.0, w: COL * 4.5, h: 4.4, fontFace: FONT, fontSize: 18, color: K.navy, valign: "top", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "chart", type: "chart", x: M + COL * 5, y: 2.0, w: COL * 7, h: 4.4, color: K.navy }, text: "" } },
]);
contentLayout("Title and table");
contentLayout("Two columns", [
  { placeholder: { options: { name: "left", type: "body", x: M, y: 2.0, w: COL * 6 - 0.2, h: 4.4, fontFace: FONT, fontSize: 18, color: K.navy, valign: "top", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "right", type: "body", x: M + COL * 6 + 0.2, y: 2.0, w: COL * 6 - 0.2, h: 4.4, fontFace: FONT, fontSize: 18, color: K.navy, valign: "top", margin: 0 }, text: "" } },
]);
contentLayout("Appendix dense", [], 22);

// ---------------- helpers ----------------
const SECTIONS = ["Summary", "Market", "Customers", "Product", "Plan"];
let n = 0;
const nameIt = (o, name) => ({ ...o, objectName: `${name}-${++n}` });

function chrome(slide, { section, source, link }) {
  if (section) {
    const runs = [];
    SECTIONS.forEach((s, i) => {
      runs.push({ text: s, options: { color: s === section ? K.blue : K.muted, bold: s === section } });
      if (i < SECTIONS.length - 1) runs.push({ text: "  ·  ", options: { color: K.muted } });
    });
    slide.addText(runs, nameIt({ x: W - M - 6, y: 0.25, w: 6, h: 0.3, fontFace: FONT, fontSize: 11, align: "right", margin: 0, isTextBox: true }, "tracker"));
  } else {
    slide.addText("Appendix", nameIt({ x: W - M - 3, y: 0.25, w: 3, h: 0.3, fontFace: FONT, fontSize: 11, color: K.muted, align: "right", margin: 0, isTextBox: true }, "tracker"));
  }
  if (link) slide.addText(link, nameIt({ x: M, y: 6.62, w: 8, h: 0.25, fontFace: FONT, fontSize: 10, color: K.muted, margin: 0, isTextBox: true }, "link"));
  if (source) slide.addText(source, nameIt({ x: M, y: 7.0, w: CW - 1, h: 0.3, fontFace: FONT, fontSize: 9, color: K.muted, margin: 0, valign: "top", isTextBox: true }, "source"));
}

function txt(slide, text, o) {
  slide.addText(text, nameIt({ fontFace: FONT, color: K.navy, margin: 0, valign: "top", isTextBox: true, ...o }, o.name || "body"));
}

function card(slide, x, y, w, h, fill = K.white) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, nameIt({ x, y, w, h, rectRadius: 0.1, fill: { color: fill }, line: { color: K.rule, width: 1 } }, "card"));
}

function img(slide, name, x, y, w, h, alt) {
  slide.addImage(nameIt({ path: IMG(name), x, y, w, h, altText: alt }, "illustration"));
}

function arrow(slide, x1, y, x2, color = K.muted) {
  slide.addShape(pres.shapes.LINE, nameIt({ x: x1, y, w: x2 - x1, h: 0, line: { color, width: 2.25, endArrowType: "triangle" } }, "arrow"));
}

// table helpers: no vertical borders, thin light-grey horizontal rules
const NONE = { type: "none" };
const RULE = { type: "solid", pt: 0.75, color: K.rule };
function table(slide, header, rows, { x = M, y = 2.0, w = CW, colW, fontSize = 11, highlight = [], rowH, headerFill = K.canvas, firstBold = true, valign = "middle" } = {}) {
  const cell = (t, o = {}) => ({ text: t, options: { border: [NONE, NONE, RULE, NONE], fontFace: FONT, fontSize, color: K.navy, valign, margin: [3, 6, 3, 6], ...o } });
  const data = [];
  if (header) data.push(header.map((h) => (typeof h === "object" ? { text: h.text, options: { ...cell("").options, bold: true, fill: { color: headerFill }, ...h.options } } : cell(h, { bold: true, fill: { color: headerFill } }))));
  rows.forEach((r, i) => {
    const hl = highlight.includes(i);
    data.push(r.map((c, j) => {
      if (c && typeof c === "object" && !Array.isArray(c)) return { text: c.text, options: { ...cell("").options, ...(hl ? { fill: { color: K.tint } } : {}), bold: j === 0 && firstBold, ...c.options } };
      return cell(c, { bold: j === 0 && firstBold, ...(hl ? { fill: { color: K.tint } } : {}) });
    }));
  });
  slide.addTable(data, nameIt({ x, y, w, colW, rowH, autoPage: false }, "table"));
}

// Native charts are added afterwards by add-charts.py; this marks where.
function slot(slide, key, x, y, w, h) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: K.white, transparency: 100 }, line: { color: K.white, transparency: 100 }, objectName: "chartslot:" + key });
}

const addSlide = (layout, sectionTitle) => pres.addSlide({ masterName: layout, sectionTitle });

// =====================================================================
// MAIN DECK
// =====================================================================
pres.addSection({ title: "Main" });

// 1. Cover -------------------------------------------------------------
{
  const s = addSlide("Cover", "Main");
  s.addText("PHASE 1 RESEARCH", nameIt({ x: 0.6, y: 1.4, w: 6, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: K.peach, charSpacing: 2, margin: 0, isTextBox: true }, "kicker"));
  s.addText("A store that sits next to Shopee, for sellers in Thailand and Indonesia", { placeholder: "title" });
  s.addText("Findings and decisions  ·  19 December 2026", { placeholder: "body" });
  img(s, "cover", 7.5, 1.1, 5.4, 4.5, "A phone showing the seller's own small shop next to a generic marketplace app");
}

// 2. Executive summary ------------------------------------------------
{
  const s = addSlide("Title and table", "Main");
  s.addText("Sellers want their own store next to the marketplace, not instead of it", { placeholder: "title" });
  const qa = [
    ["Is our idea right?", "Fees hurt, but sellers stay on marketplaces"],
    ["So what do we build?", "A good-looking store next to the marketplace"],
    ["Where do we start?", "Thailand and Indonesia, with one shared product"],
    ["How do customers pay?", "QR, transfer or cash, straight to the seller"],
    ["How do we build it?", "Our own editor, from proven free parts"],
    ["What's the biggest risk?", "Demand, so we interview 30 sellers first"],
  ];
  table(s, ["Question", "Answer"], qa, { y: 2.0, colW: [4.1, CW - 4.1], fontSize: 18, rowH: 0.62, highlight: [1] });
  chrome(s, { section: "Summary", link: "Detail: Appendix A1 to A10", source: "Source: summary.md; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 3. What we learned ---------------------------------------------------
{
  const s = addSlide("Title and illustration", "Main");
  s.addText("Fees doubled, but sellers aren't leaving the marketplaces", { placeholder: "title" });
  txt(s, "2x", { x: M, y: 2.05, w: 4.6, h: 0.9, fontSize: 54, bold: true, color: K.blue });
  txt(s, "Marketplace fees since 2023, in Thailand and Indonesia", { x: M, y: 2.95, w: 4.4, h: 0.7, fontSize: 18 });
  txt(s, "2 in 100", { x: M, y: 3.85, w: 4.6, h: 0.6, fontSize: 32, bold: true });
  txt(s, "Indonesian online businesses sell on their own website", { x: M, y: 4.45, w: 4.4, h: 0.7, fontSize: 18 });
  txt(s, "Sellers reprice, complain, or move to TikTok Shop and chat instead.", { x: M, y: 5.45, w: 4.6, h: 0.8, fontSize: 18, color: K.warm });
  img(s, "stay", 5.55, 2.4, 7.27, 2.91, "A seller stays next to the marketplace building while fees go up; the road to an own website is empty");
  chrome(s, { section: "Market", link: "Detail: Appendix A2", source: "Source: market.md table 3a-2, researcher calculations for a small Shopee fashion seller [S1][S5]; BPS 2022/23 via Databoks [S4]" });
}

// 4. What sellers actually do ------------------------------------------
{
  const s = addSlide("Title and illustration", "Main");
  s.addText("Sellers already sell in chat, but orders and payments are a mess", { placeholder: "title" });
  img(s, "chat", M, 2.05, 5.6, 3.97, "A chat turns into an order, but the payment slip the buyer sends may be fake; orders are copied by hand onto a list");
  const x = M + COL * 6.5, w = CW - COL * 6.5;
  txt(s, "95 in 100", { x, y: 2.05, w, h: 0.85, fontSize: 48, bold: true, color: K.blue });
  txt(s, "Indonesian online businesses sell through chat apps", { x, y: 2.9, w, h: 0.75, fontSize: 18 });
  txt(s, "Orders are typed by hand, one chat at a time", { x, y: 3.95, w, h: 0.45, fontSize: 18 });
  txt(s, "Banks in both countries warn about fake payment slips", { x, y: 4.65, w, h: 0.75, fontSize: 18 });
  txt(s, "Thailand chats on LINE. Indonesia chats on WhatsApp.", { x, y: 5.7, w, h: 0.75, fontSize: 18, color: K.warm });
  chrome(s, { section: "Customers", link: "Detail: Appendix A4, A7", source: "Source: BPS e-commerce statistics 2023 via GoodStats [S3]; Krungsri on fake slips [S29]; payments.md 1.4" });
}

// 5. What we'll build --------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("We build a good-looking store that turns chats into paid orders", { placeholder: "title" });
  const steps = [
    ["seller", "Seller", "Set up in an afternoon"],
    ["store", "Good-looking store", "Design can't break"],
    ["chat", "Chat order", "On LINE or WhatsApp"],
    ["paid", "Paid order", "Payment confirms itself"],
    ["courier", "Courier", "Ships as usual"],
  ];
  const size = 1.6, gap = (CW - 5 * size) / 4, y = 2.15;
  steps.forEach(([icon, label, sub], i) => {
    const x = M + i * (size + gap);
    img(s, "icon-" + icon, x, y, size, size, label);
    txt(s, label, { x: x - 0.4, y: y + size + 0.2, w: size + 0.8, h: 0.4, fontSize: 18, bold: true, align: "center", color: icon === "paid" ? K.blue : K.navy });
    txt(s, sub, { x: x - 0.45, y: y + size + 0.62, w: size + 0.9, h: 0.6, fontSize: 14, align: "center", color: K.warm });
    if (i < 4) arrow(s, x + size + 0.18, y + size / 2, x + size + gap - 0.18);
  });
  card(s, M, 5.45, CW, 0.85, K.canvas);
  txt(s, "Sold as \"your own store next to the marketplace\", not an exit.", { x: M + 0.3, y: 5.45, w: CW - 0.6, h: 0.85, fontSize: 18, valign: "middle" });
  chrome(s, { section: "Product", link: "Detail: Appendix A8", source: "Source: summary.md sections 3 and 6; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 6. Who it's for ------------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("We design for brand owners and chat sellers in both countries", { placeholder: "title" });
  const P = [
    ["avatar-ploy", "Ploy", "Own skincare brand", "Marketplace owns the customers"],
    ["avatar-ning", "Ning", "Sells clothes in LINE chats", "Copying orders, checking slips"],
    ["avatar-sekar", "Sekar", "Own-label fashion brand", "Fees keep rising"],
    ["avatar-rina", "Bu Rina", "WhatsApp seller, cash on delivery", "Fake orders, typing by hand"],
  ];
  const gap = 0.33, w = (CW - 3 * gap) / 4, y = 2.5, h = 3.85;
  txt(s, "Thailand", { x: M, y: 2.0, w: 2 * w + gap, h: 0.35, fontSize: 16, bold: true, color: K.blue });
  txt(s, "Indonesia", { x: M + 2 * (w + gap), y: 2.0, w: 2 * w + gap, h: 0.35, fontSize: 16, bold: true, color: K.blue });
  P.forEach(([av, name, sit, pain], i) => {
    const x = M + i * (w + gap);
    card(s, x, y, w, h);
    img(s, av, x + (w - 1.3) / 2, y + 0.25, 1.3, 1.3, `Illustrated avatar for persona ${name}`);
    txt(s, name, { x: x + 0.25, y: y + 1.7, w: w - 0.5, h: 0.4, fontSize: 20, bold: true, align: "center" });
    txt(s, sit, { x: x + 0.25, y: y + 2.15, w: w - 0.5, h: 0.65, fontSize: 16, align: "center" });
    s.addShape(pres.shapes.LINE, nameIt({ x: x + 0.5, y: y + 2.9, w: w - 1, h: 0, line: { color: K.rule, width: 1 } }, "rule"));
    txt(s, pain, { x: x + 0.25, y: y + 3.0, w: w - 0.5, h: 0.65, fontSize: 16, align: "center", color: K.warm });
  });
  chrome(s, { section: "Customers", link: "Detail: Appendix A7", source: "Source: personas.md (composite personas; interviews come in Phase 2)" });
}

// 7. Where we start ----------------------------------------------------
{
  const s = addSlide("Title and illustration", "Main");
  s.addText("We start in Thailand and Indonesia with one product for both", { placeholder: "title" });
  const mw = 6.6, mh = mw / 1.788, mx = M, my = 2.15;
  img(s, "map", mx, my, mw, mh, "Map of Southeast Asia with Thailand and Indonesia in blue and the other countries in light grey");
  txt(s, "Thailand", { x: mx + mw * 0.205, y: my + mh * 0.47, w: 1.4, h: 0.3, fontSize: 14, bold: true });
  txt(s, "Indonesia", { x: mx + mw * 0.02, y: my + mh * 0.84, w: 1.6, h: 0.3, fontSize: 14, bold: true });
  const x = M + COL * 7, w = CW - COL * 7;
  const pw = (w - 0.25) / 2;
  [["Thailand pack", "Thai · LINE · PromptPay · baht"], ["Indonesia pack", "Bahasa · WhatsApp · QRIS · cash on delivery · rupiah"]].forEach(([t, b], i) => {
    const px = x + i * (pw + 0.25);
    card(s, px, 2.15, pw, 1.75);
    txt(s, t, { x: px + 0.2, y: 2.3, w: pw - 0.4, h: 0.35, fontSize: 16, bold: true });
    txt(s, b, { x: px + 0.2, y: 2.7, w: pw - 0.4, h: 1.1, fontSize: 15, color: K.warm });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, nameIt({ x, y: 4.1, w, h: 1.0, rectRadius: 0.1, fill: { color: K.tint }, line: { color: K.tint } }, "base"));
  txt(s, [{ text: "One shared product", options: { bold: true, color: K.blue, breakLine: true } }, { text: "Editor, store, orders, customers", options: { color: K.navy } }], { x: x + 0.2, y: 4.1, w: w - 0.4, h: 1.0, fontSize: 16, valign: "middle" });
  txt(s, "Our team knows both; they rank first and second.", { x, y: 5.4, w, h: 0.8, fontSize: 16, color: K.warm });
  chrome(s, { section: "Market", link: "Detail: Appendix A1", source: "Source: market.md 5c and 5e; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 8. How customers pay -------------------------------------------------
{
  const s = addSlide("Two columns", "Main");
  s.addText("Customers pay the seller directly, and we charge one flat monthly fee", { placeholder: "title" });
  img(s, "money", M, 2.0, 6.2, 2.75, "Money goes straight from the customer to the seller; the route through us is crossed out");
  const methods = [["qr", "QR code"], ["bank", "Bank transfer"], ["cash", "Cash on delivery"]];
  methods.forEach(([ic, label], i) => {
    const x = M + 0.3 + i * 2.0;
    img(s, "icon-" + ic, x, 5.0, 0.95, 0.95, label);
    txt(s, label, { x: x - 0.4, y: 6.0, w: 1.75, h: 0.35, fontSize: 14, bold: true, align: "center" });
  });
  const x = M + COL * 7, w = CW - COL * 7;
  txt(s, "Money goes straight to the seller, never through us.", { x, y: 2.05, w, h: 0.8, fontSize: 20, bold: true });
  txt(s, "0%", { x, y: 3.0, w: 1.7, h: 0.9, fontSize: 54, bold: true, color: K.blue });
  txt(s, "of the seller's sales goes to us", { x: x + 1.75, y: 3.2, w: w - 1.75, h: 0.6, fontSize: 18, valign: "middle" });
  txt(s, "One flat monthly fee, in baht or rupiah", { x, y: 4.2, w, h: 0.45, fontSize: 18 });
  txt(s, "QR payments confirm themselves: no screenshots", { x, y: 4.85, w, h: 0.45, fontSize: 18 });
  chrome(s, { section: "Product", link: "Detail: Appendix A4", source: "Source: payments.md 3.4 and 4.2; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 9. How we build it and what it costs --------------------------------
{
  const s = addSlide("Title and chart", "Main");
  s.addText("We build our own editor from free parts, and hosting stays cheap", { placeholder: "title" });
  const lines = [
    ["Our own editor, built from proven free parts", false],
    ["A 3-day test build confirms the plan", false],
    ["Hosting stays under $1,000 a month", true],
    ["up to 1,000 stores", true],
    ["We move to cheaper hosting as traffic grows", false],
  ];
  let y = 2.1;
  lines.forEach(([t, key], i) => {
    const cont = i === 3;
    txt(s, t, { x: M, y: cont ? y - 0.18 : y, w: COL * 4.5, h: 0.5, fontSize: 18, bold: key, color: key ? K.blue : K.navy });
    y += cont ? 0.55 : 0.8;
  });
  slot(s, "hosting", M + COL * 5, 2.0, COL * 7, 4.4);
  chrome(s, { section: "Product", link: "Detail: Appendix A5, A6", source: "Source: tech-options.md sections 4 and 7; list prices of 16 Dec 2026, 5,000 page views per store a month [S52]" });
}

// 10. Why we can win -----------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("No competitor offers a hard-to-break store with local payments and chat", { placeholder: "title" });
  const px = M + 0.55, py = 2.05, pw = 7.3, ph = 4.0;
  // quadrant panel and faint midlines
  s.addShape(pres.shapes.RECTANGLE, nameIt({ x: px, y: py, w: pw, h: ph, fill: { color: K.white }, line: { color: K.rule, width: 1 } }, "plot"));
  s.addShape(pres.shapes.RECTANGLE, nameIt({ x: px + pw / 2, y: py, w: pw / 2, h: ph / 2, fill: { color: K.tint }, line: { color: K.tint, width: 0 } }, "target-quadrant"));
  s.addShape(pres.shapes.LINE, nameIt({ x: px + pw / 2, y: py, w: 0, h: ph, line: { color: K.rule, width: 1 } }, "mid"));
  s.addShape(pres.shapes.LINE, nameIt({ x: px, y: py + ph / 2, w: pw, h: 0, line: { color: K.rule, width: 1 } }, "mid"));
  txt(s, "Hard-to-break design  →", { x: px, y: py + ph + 0.08, w: pw, h: 0.35, fontSize: 14, bold: true, align: "right", color: K.warm });
  s.addText("Local payment + chat  →", nameIt({ x: px - 2.3, y: py + ph / 2 - 0.18, w: 4.0, h: 0.35, fontFace: FONT, fontSize: 14, bold: true, color: K.warm, align: "right", rotate: 270, margin: 0, isTextBox: true }, "axis"));
  const pts = [
    ["Shopify", 0.72, 0.22], ["Wix", 0.40, 0.10], ["LINE MyShop", 0.10, 0.86], ["Order-form tools", 0.16, 0.66],
    ["LnwShop, Desty", 0.30, 0.52], ["EasyStore", 0.56, 0.40], ["Us", 0.86, 0.84],
  ];
  pts.forEach(([label, fx, fy]) => {
    const us = label === "Us";
    const d = us ? 0.34 : 0.22;
    const cx = px + fx * pw, cy = py + (1 - fy) * ph;
    s.addShape(pres.shapes.OVAL, nameIt({ x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: us ? K.blue : K.muted }, line: { color: K.white, width: 1 } }, "dot"));
    txt(s, label, { x: cx + d / 2 + 0.08, y: cy - 0.18, w: 2.2, h: 0.36, fontSize: us ? 16 : 14, bold: us, color: us ? K.blue : K.navy, valign: "middle" });
  });
  const x = M + COL * 8.2, w = CW - COL * 8.2;
  txt(s, "What they miss", { x, y: 2.05, w, h: 0.45, fontSize: 18, bold: true });
  const miss = ["Can't-break design", "Phone editing", "Self-confirming QR payment", "Flat price, no cut"];
  miss.forEach((m, i) => {
    const y = 2.7 + i * 0.85;
    s.addShape(pres.shapes.OVAL, nameIt({ x, y: y + 0.05, w: 0.36, h: 0.36, fill: { color: K.tint }, line: { color: K.tint } }, "bullet"));
    txt(s, String(i + 1), { x, y: y + 0.05, w: 0.36, h: 0.36, fontSize: 14, bold: true, color: K.blue, align: "center", valign: "middle", name: "num" });
    txt(s, m, { x: x + 0.45, y, w: w - 0.45, h: 0.5, fontSize: 18, valign: "middle" });
  });
  chrome(s, { section: "Market", link: "Detail: Appendix A3", source: "Source: competitors.md master table and gaps; placement is our reading of official pages, not hands-on trials" });
}

// 11. Risks ---------------------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("The biggest risk is demand, so we test it before we build", { placeholder: "title" });
  const R = [
    ["demand", "Sellers don't switch orders", "15 interviews per country, fixed pass marks"],
    ["price", "Sellers won't pay", "Test the price in every interview"],
    ["rules", "Fee relief eases pain", "Sell owning customers, not lower fees"],
    ["platform", "Platforms change rules", "File import first; apply to Shopee now"],
  ];
  const gap = 0.33, w = (CW - 3 * gap) / 4, y = 2.05, h = 4.0;
  R.forEach(([ic, risk, check], i) => {
    const x = M + i * (w + gap);
    card(s, x, y, w, h);
    img(s, "icon-" + ic, x + 0.3, y + 0.3, 1.1, 1.1, risk);
    txt(s, risk, { x: x + 0.3, y: y + 1.6, w: w - 0.6, h: 0.85, fontSize: 18, bold: true, color: i === 0 ? K.blue : K.navy });
    s.addShape(pres.shapes.LINE, nameIt({ x: x + 0.3, y: y + 2.55, w: w - 0.6, h: 0, line: { color: K.rule, width: 1 } }, "rule"));
    txt(s, check, { x: x + 0.3, y: y + 2.7, w: w - 0.6, h: 1.2, fontSize: 16, color: K.warm });
  });
  chrome(s, { section: "Plan", link: "Detail: Appendix A9, A10", source: "Source: summary.md section 5; interview-kit.md section 2" });
}

// 12. Next 30 days ---------------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("Next month we interview 30 sellers and line up partners", { placeholder: "title" });
  const A = [
    ["interviews", "Interview 15 sellers in each country", "Weeks 1–5"],
    ["email", "Email payment providers about seller accounts", "Week 1"],
    ["apply", "Apply for Shopee partner access", "Weeks 1–2"],
    ["trials", "Try competitor stores hands-on", "Weeks 1–3"],
    ["design", "Design the first version (Phase 2)", "Weeks 1–5"],
  ];
  const rowH = 0.86;
  A.forEach(([ic, act, when], i) => {
    const y = 2.0 + i * rowH;
    img(s, "icon-" + ic, M, y + 0.06, 0.7, 0.7, act);
    txt(s, act, { x: M + 1.0, y, w: 8.5, h: 0.82, fontSize: 18, bold: i === 0, color: i === 0 ? K.blue : K.navy, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, nameIt({ x: W - M - 1.9, y: y + 0.2, w: 1.9, h: 0.42, rectRadius: 0.21, fill: { color: i === 0 ? K.tint : K.canvas }, line: { color: i === 0 ? K.tint : K.canvas } }, "pill"));
    txt(s, when, { x: W - M - 1.9, y: y + 0.2, w: 1.9, h: 0.42, fontSize: 14, align: "center", valign: "middle", color: i === 0 ? K.blue : K.warm, bold: i === 0 });
    if (i < A.length - 1) s.addShape(pres.shapes.LINE, nameIt({ x: M + 1.0, y: y + rowH - 0.02, w: CW - 1.0, h: 0, line: { color: K.rule, width: 1 } }, "rule"));
  });
  chrome(s, { section: "Plan", link: "Detail: Appendix A9", source: "Source: team-actions.md summary table; interview-kit.md 6b" });
}

// =====================================================================
// APPENDIX
// =====================================================================
pres.addSection({ title: "Appendix" });
{
  const s = addSlide("Section divider", "Appendix");
  s.addText("Appendix", { placeholder: "title" });
  s.addText("Numbers, tables and sources behind the main slides", { placeholder: "body" });
}
const appx = (title, source) => {
  const s = addSlide("Appendix dense", "Appendix");
  s.addText(title, { placeholder: "title" });
  chrome(s, { source });
  return s;
};
const note = (s, text, o) => txt(s, text, { fontSize: 11, color: K.warm, ...o });

// A1 Country comparison ---------------------------------------------------
{
  const s = appx("A1  Country comparison: scores and weights", "Source: market.md 5a, 5c, 5d, 5e (scores are researcher judgments, 1–5, H/M/L confidence); CLAUDE.md Decisions log, 19 Dec 2026");
  const rows = [
    ["Thailand", "5 (H)", "3.5 (M)", "4 (H)", "3 (M)", "4 (M)", "2.5 (M)", "2.5 (L)", "3.53", "1", "3.675"],
    ["Indonesia", "5 (H)", "2.5 (M)", "5 (H)", "2.5 (M)", "3.5 (M)", "2.5 (M)", "3 (L)", "3.43", "2", "3.575"],
    ["Malaysia", "4.5 (M)", "3.5 (M)", "2 (L)", "3.5 (M)", "4 (M)", "2 (M)", "4 (M)", "3.40", "3", "–"],
    ["Vietnam", "5 (H)", "3 (M)", "4 (H)", "3 (M)", "3.5 (M)", "2 (M)", "2.5 (M)", "3.33", "4", "–"],
    ["Singapore", "3 (M)", "3.5 (M)", "1.5 (H)", "4.5 (M)", "4.5 (M)", "2 (M)", "4 (M)", "3.30", "5", "–"],
    ["Philippines", "4 (M)", "2 (M)", "3.5 (M)", "2 (L)", "3 (M)", "3.5 (M)", "4 (M)", "3.08", "6", "–"],
  ];
  table(s, ["Country", "Fee pain (15)", "Own-store pull (20)", "Size (15)", "Will pay (15)", "Payments, logistics (10)", "Room vs rivals (10)", "Ease of entry (15)", "Total (of 5)", "Rank", "With team fit"], rows,
    { y: 1.9, colW: [1.45, 1.05, 1.2, 0.95, 1.0, 1.25, 1.15, 1.15, 1.0, 0.7, 1.43], fontSize: 12, rowH: 0.4, highlight: [0, 1] });
  note(s, [
    { text: "How to read it. ", options: { bold: true, color: K.navy } },
    { text: "Weights in brackets add to 100. Total = sum of score × weight ÷ 100. The top four sit within 0.20 of each other, which is inside the uncertainty of the scores.", options: { breakLine: true } },
    { text: "Sensitivity. ", options: { bold: true, color: K.navy } },
    { text: "Thailand stays in the top two under every weighting except ease-of-entry-heavy (3rd). Indonesia wins when size dominates (3.78 vs 3.63).", options: { breakLine: true } },
    { text: "Team fit (Checkpoint 1). ", options: { bold: true, color: K.navy } },
    { text: "Our team can serve both countries: +1 ease of entry adds 0.15 to each, so Thailand 3.675 and Indonesia 3.575. Decision: start in both, one product with a country pack each, 15 interviews per country.", options: {} },
  ], { x: M, y: 5.05, w: CW, h: 1.6, fontSize: 12, paraSpaceAfter: 6 });
}

// A2 Fee increases ------------------------------------------------------------
{
  const s = appx("A2  Marketplace fee increases by country", "Source: market.md table 3a-2 [S1][S2][S5]; researcher calculations, partly assumed 2023 baselines (VN, TH); Singapore baseline c.2024; ads, affiliates and returns excluded");
  const countries = ["Thailand", "Indonesia", "Vietnam", "Malaysia", "Singapore", "Philippines"];
  slot(s, "fees", M, 1.95, 7.1, 4.6);
  table(s, ["Country", "Then", "Now (2026)", "Change"], [
    ["Thailand", "7.5–8.6%", "19.4–20.7% (Aug peak); 15.3% in rollback", "2.3–2.7x"],
    ["Indonesia", "9–11%", "~21% before ads; ~26% with ads", "~2x"],
    ["Vietnam", "~4% core", "~19.5% core (16.5–24%)", "~5x core"],
    ["Malaysia", "6.36%", "19.98–23.22%", "3–4x"],
    ["Singapore", "5.8% (c.2024)", "15.7–17.4%", "2.7–3.4x"],
    ["Philippines", "10.3–11.8%", "14.7–20.8%", "1.4–1.8x"],
  ], { x: 7.85, y: 1.95, w: W - M - 7.85, colW: [1.05, 0.95, 2.05, 0.93], fontSize: 10, rowH: 0.5, highlight: [0, 1] });
  note(s, "Relief: Thailand rolls fees back to 1 Jan 2026 rates from 1 Dec 2026 to 31 May 2027 [S7]. Indonesia gives verified micro and small sellers at least 50% off service fees from 25 Oct 2026 [S14].", { x: 7.85, y: 5.6, w: W - M - 7.85, h: 0.9, fontSize: 10 });
}

// A3 Competitors (two slides) ------------------------------------------------
{
  const hdr = ["Player", "Market", "Entry price / month", "Editor", "Phone design editing", "Local payment, shipping", "Marketplace sync", "Map position"];
  const colW = [1.35, 0.8, 1.75, 1.75, 1.2, 2.2, 1.55, 1.733];
  const us = ["Us (planned)", "TH, ID", "Flat monthly fee, small free tier", "Sections with guardrails", "Yes", "PromptPay / QRIS auto-confirm, transfer, COD", "File import; Shopee later", "Top right"];
  const s1 = appx("A3  Competitors: global and Thailand (1 of 2)", "Source: competitors.md master table (prices checked 15–16 Dec 2026; US$ in brackets); n/v = not verified. Map: x = hard-to-break design, y = local payment + chat built in (our reading, not hands-on)");
  table(s1, hdr, [
    ["Shopify", "All 6", "฿690–790; Rp389–445k (US$20–24)", "Sections and blocks", "Not shown (n/v)", "Apps, plus 2% third-party fee; PromptPay needs an app", "Apps, US$5–49", "Right, low"],
    ["Wix", "Global", "US$17–159 (snippet)", "Free-form canvas + AI", "n/v", "No Wix Payments in SEA", "None native", "Middle, low"],
    ["LINE MyShop", "TH", "Free + 3.21% on payments", "Form-based, no templates", "Inside LINE", "PromptPay, LINE Pay, COD", "LINE only", "Left, top"],
    ["LnwShop", "TH", "฿242–742 (US$7–22)", "Visual editor, themes", "No editing app", "PromptPay, bank QR, cards 3.4%, COD", "Shopee, Lazada, TikTok", "Left, middle"],
    ["Page365", "TH, PH", "฿799–5,999 (US$24–177)", "Store built from FB products", "Chat app only", "Cards; own courier", "n/v", "Left, middle"],
    ["MakeWebEasy", "TH", "฿5,400–26,500 a year", "Drag and drop", "n/v", "OPN, 2C2P; Flash, Kerry", "Shopee (paid add-on)", "Middle, middle"],
    us,
  ], { y: 1.9, colW, fontSize: 10, rowH: 0.56, highlight: [6] });
  const s2 = appx("A3  Competitors: Indonesia and region (2 of 2)", "Source: competitors.md master table (prices checked 15–16 Dec 2026; US$ in brackets); n/v = not verified. \"Order-form tools\" on the map = Scalev, OrderOnline, Berdu, Mayar");
  table(s2, hdr, [
    ["Mekari Desty", "ID", "Store free; omnichannel Rp25–150 per order", "\"No coding\" store (n/v)", "No app found", "Methods unnamed", "Shopee, Tokopedia, TikTok, Lazada", "Left, middle"],
    ["Scalev", "ID", "Free to Ultimate (n/v)", "Funnel builder, HTML mode", "n/v", "SingaPay, Durianpay", "Not mentioned", "Left, upper"],
    ["OrderOnline.id", "ID", "Rp149–499k + 1–3% (US$8–27)", "Landing and checkout funnels", "Web only", "COD via J&T, JNE, SAP", "Manual only", "Left, upper"],
    ["Berdu", "ID", "Rp75–795k (US$4–43)", "Store + landing", "n/v", "COD; courier discounts", "n/v", "Left, upper"],
    ["Mayar", "ID", "Free (3% fee); Rp349k (US$19)", "Checkout links, AI landing", "n/v", "VA, QRIS, e-wallets", "None", "Left, upper"],
    ["EasyStore", "MY, SG, PH", "RM249 (US$60); 0% fee", "Drag and drop, 50+ templates", "Not stated", "FPX, DuitNow; GCash, Maya", "Shopee, Lazada, TikTok at entry", "Middle"],
    us,
  ], { y: 1.9, colW, fontSize: 10, rowH: 0.56, highlight: [6] });
}

// A4 Payments --------------------------------------------------------------
{
  const s = appx("A4  Payment methods and providers: Thailand and Indonesia", "Source: payments.md 1.1, 1.4, 2.1, 4.1–4.2 [S6][S25][S28][S31][S32][S33]; CLAUDE.md Decisions log, 19 Dec 2026. Fees are published list prices");
  table(s, ["", "Thailand", "Indonesia"], [
    ["How shoppers pay", "Bank transfer about 44% of e-commerce value; COD 7.92% of B2C payments (2023)", "Small online businesses: COD and cash about 75% (BPS 2024); wallets lead on marketplaces"],
    ["National QR", "PromptPay", "QRIS (0% fee for micro merchants up to Rp500k at the licensed provider)"],
    ["First version: methods", "Dynamic PromptPay QR per order, confirmed automatically; bank transfer with slip upload (labelled); COD", "QRIS and virtual accounts, confirmed automatically; COD with WhatsApp reconfirmation; manual transfer (labelled)"],
    ["Seller connects own account", "Pay Solutions: individuals yes, channel limits, PromptPay 1.35%. Stripe TH: individual type, PromptPay 1.65%. Omise: conditional, 1.65%. Slip check: SlipOK, EasySlip", "Midtrans: KTP alone for transfer, GoPay, QRIS (cards need NPWP). DOKU Personal: individuals, capped at IDR 1M before verification. QRIS about 0.7% at a gateway"],
    ["Refuses individuals", "Xendit TH direct (search snippet)", "Xendit direct (as of 4 Dec 2026)"],
    ["Later, about 1,000 merchants", "Stripe Connect TH or xenPlatform TH", "xenPlatform or DOKU sub-accounts"],
    ["Our money model", { text: "Subscription only, no cut of sales. We never hold funds: no payout-freeze risk for sellers, no payment licence needed for us (legal opinion pending in both countries).", options: { colspan: 2 } }],
  ], { y: 1.9, colW: [2.3, 5.0, 5.033], fontSize: 11, rowH: [0.4, 0.62, 0.45, 0.7, 0.95, 0.4, 0.4, 0.62], highlight: [2] });
}

// A5 Editor build options ------------------------------------------------------
{
  const s = appx("A5  Editor build options: scoring", "Source: tech-options.md 4.1–4.3 (scores 1–5 are researcher judgments; weighted total = sum of score × weight ÷ 5, max 100) [S50][S51]");
  table(s, ["Option", "Same look in editor and live (15)", "Control over simplicity (15)", "Time to first version (20)", "Upkeep, lock-in (10)", "Licence (5)", "Many stores, domains (5)", "Speed on Android 4G (15)", "Languages (10)", "Templates (5)", "Total"], [
    ["C: hybrid (our own core + MIT parts)", "5", "5", "3", "4", "5", "4", "5", "5", "5", "89"],
    ["A1: Puck", "5", "3", "5", "3", "5", "4", "4", "3", "4", "81"],
    ["B: fully custom", "5", "5", "1", "2", "5", "4", "5", "5", "5", "77"],
    ["A2: GrapesJS core", "3", "2", "3", "2", "5", "4", "5", "2", "2", "61"],
  ], { y: 1.9, colW: [2.6, 1.15, 1.1, 1.05, 0.95, 0.8, 0.95, 1.0, 0.95, 0.9, 0.883], fontSize: 11, rowH: [0.75, 0.45, 0.38, 0.38, 0.38], highlight: [0] });
  note(s, [
    { text: "What C means. ", options: { bold: true, color: K.navy } },
    { text: "We own the data format (schema) and the page renderer, and assemble the editor from MIT parts: dnd-kit (drag), Tiptap 3 (text), Zustand + Immer (state, undo), Zod 4 (validation).", options: { breakLine: true } },
    { text: "Why not Puck outright. ", options: { bold: true, color: K.navy } },
    { text: "Puck is pre-1.0 with breaking changes each minor release, and its editor shell is where our guardrails live. Puck wins only if time to first version weighs 30 instead of 20.", options: { breakLine: true } },
    { text: "How we settle it. ", options: { bold: true, color: K.navy } },
    { text: "A 3-day test build (spike) in Phase 2 with pass/fail rules (tech-options section 10). Fallback: Puck on top of our own schema, tokens and renderer, so little work is lost.", options: { breakLine: true } },
    { text: "Stack. ", options: { bold: true, color: K.navy } },
    { text: "Next.js editor and dashboard on Vercel; lean, Workers-compatible storefront; Supabase Postgres (Singapore) as plain Postgres; Better Auth; images pre-generated into Cloudflare R2; next-intl (editor), Paraglide (storefront).", options: {} },
  ], { x: M, y: 4.6, w: CW, h: 2.0, fontSize: 11, paraSpaceAfter: 5 });
}

// A6 Hosting ---------------------------------------------------------------------
{
  const s = appx("A6  Hosting cost: both setups, and when to move off Vercel", "Source: tech-options.md section 7; list prices accessed 16 Dec 2026, US$ a month ex-tax [S52][S53][S54]. All figures are estimates; traffic per store is a guess");
  table(s, ["Setup (US$ a month)", "100 stores", "1,000 stores", "10,000 stores"], [
    ["H1 (start here): Vercel Pro + Supabase Pro + Resend email", "$129", "$706", "$9,001"],
    ["H1 with Amazon SES email", "$111", "$601", "$8,116"],
    ["H2: Cloudflare Workers + Supabase (DB only) + R2 + Resend", "$60", "$242", "$1,664"],
    ["H2 with Amazon SES email", "$42", "$137", "$779"],
  ], { y: 1.9, w: 7.4, colW: [4.0, 1.1, 1.15, 1.15], fontSize: 12, rowH: 0.5, highlight: [0] });
  note(s, [
    { text: "Assumptions per store per month: ", options: { bold: true, color: K.navy } },
    { text: "5,000 page views, 0.5 MB and 15 CDN requests per view, 95% of HTML from cache, 200 images, 200 emails, 30% on a custom domain.", options: { breakLine: true } },
    { text: "At 1,000 page views per store, ", options: { bold: true, color: K.navy } },
    { text: "10,000 stores cost about $3,300 (H1) and $1,620 (H2).", options: { breakLine: true } },
    { text: "Not included: ", options: { bold: true, color: K.navy } },
    { text: "phone login SMS (Thailand $0.0305 per message), payment fees, backups, monitoring, support tools, tax.", options: {} },
  ], { x: M, y: 4.6, w: 7.4, h: 1.9, fontSize: 11, paraSpaceAfter: 6 });
  const x = M + 7.8, w = CW - 7.8;
  card(s, x, 1.9, w, 4.6, K.canvas);
  txt(s, "When to move the storefront off Vercel", { x: x + 0.25, y: 2.1, w: w - 0.5, h: 0.6, fontSize: 14, bold: true });
  txt(s, [
    { text: "Watch monthly CDN requests, not store count. Alert at about 100M; Vercel's top Flat Rate tier is 150M.", options: { bullet: true, breakLine: true } },
    { text: "At 5,000 views per store that is about 2,000 stores; at 1,000 views, about 10,000 stores.", options: { bullet: true, breakLine: true } },
    { text: "Then move the storefront to Cloudflare (H2) or negotiate Vercel Enterprise (price not public).", options: { bullet: true, breakLine: true } },
    { text: "Two cheap choices now avoid an expensive move later: pre-generate image sizes at upload, and keep the storefront portable.", options: { bullet: true } },
  ], { x: x + 0.25, y: 2.75, w: w - 0.5, h: 3.6, fontSize: 11, color: K.navy, paraSpaceAfter: 8 });
}

// A7 Personas (two slides) -------------------------------------------------------
{
  const rowsLabels = ["In one line", "Business", "Channels today", "Fee exposure", "Fears", "Success moment", "Fit"];
  const personaSlide = (title, source, people, colW) => {
    const s = appx(title, source);
    const x0 = M + colW[0];
    people.forEach((p, i) => {
      const cx = x0 + colW.slice(1, i + 1).reduce((a, b) => a + b, 0);
      img(s, p.av, cx + 0.06, 1.85, 0.5, 0.5, `Avatar for ${p.name}`);
      txt(s, p.name, { x: cx + 0.65, y: 1.85, w: colW[i + 1] - 0.7, h: 0.5, fontSize: 12, bold: true, valign: "middle" });
    });
    table(s, null, rowsLabels.map((l, r) => [l, ...people.map((p) => p.rows[r])]), { y: 2.45, colW, fontSize: 10, valign: "top" });
  };
  personaSlide("A7  Personas in full: Thailand (1 of 2)", "Source: personas.md sections 2–5 [TH1][TH10][TH13][TH14][TH16]; composites built from desk research, not interviews. Fee figures are researcher calculations",
    [
      { av: "avatar-ploy", name: "A: Ploy, brand owner (primary)", rows: [
        "\"The marketplace owns my customers, and now it takes a quarter of every sale.\"",
        "Own-label skincare, supplements or fashion basics; a few hundred orders a month; owner + 1–3 helpers; likely registered",
        "Shopee, TikTok Shop for discovery; LINE OA, Facebook, Instagram for repeat buyers",
        "Mandatory fees ~19–21% at the Aug 2026 peak; 25–29% with the free-shipping programme",
        "Store looks cheap; no traffic; buyers trust the marketplace more",
        "Repeat buyer orders from her own link and pays by PromptPay, no marketplace fee",
        "High"] },
      { av: "avatar-ning", name: "B: Ning, LINE seller (primary)", rows: [
        "\"My customers already talk to me on LINE. I just want it to stop being copy and paste.\"",
        "Clothing, accessories or home goods; solo or family; 30–150 orders a month; often an individual",
        "Marketplace for volume; LINE chats and Facebook live for regulars; transfer + slip photo",
        "Bobae seller: ~60 of 180 baht goes to fees, keeps ~20 baht",
        "\"I'll break it\"; too technical; fake slips",
        "An order arrives in LINE, already paid and confirmed, no copying",
        "High for a chat-order store"] },
      { av: "avatar-pete", name: "C: Khun Pete, operator (secondary)", rows: [
        "\"I'm over the cap, so I got no relief. I need a channel with no per-order fees.\"",
        "Reseller or small brand; 2–5 staff; hundreds to thousands of orders a month; above the ฿1.8M / ฿3.5M relief caps",
        "Shopee, Lazada, TikTok Shop; spreadsheet or order tool; maybe LnwShop or Shopify",
        "~19–21% mandatory; courier surcharge ~฿9,000 a month at 100 parcels a day",
        "Another tool to run; no sync with what he uses",
        "Orders from own channel land next to marketplace orders, no per-order fee",
        "Medium: best payer, weakest fit for a design-led editor"] },
    ], [1.5, 3.611, 3.611, 3.611]);
  personaSlide("A7  Personas in full: Indonesia (2 of 2)", "Source: personas.md section 5b [ID17][ID18][ID26][PM-S44][PM-S49]; composites built from desk research, not interviews. Fee figures are researcher calculations",
    [
      { av: "avatar-sekar", name: "D: Sekar, own-label brand owner (primary)", rows: [
        "\"Every month the marketplace takes a bigger cut. I want my own link for the buyers who already know my brand.\"",
        "Own-label fashion or beauty; owner + a few helpers; phone-first",
        "TikTok Shop, Tokopedia, Shopee; promotes on Instagram",
        "Shopee opt-in fashion ~21% before ads, ~26% with ads (vs 12–14% in 2023); TikTok Shop beauty ~26–28%",
        "Looks cheap next to her brand; buyers trust Shopee vouchers; no traffic",
        "Repeat buyer pays by QRIS from her Instagram or WhatsApp link (~0.7% vs 21–26%)",
        "High"] },
      { av: "avatar-rina", name: "E: Bu Rina, WhatsApp and COD seller (primary)", rows: [
        "\"My customers already ask me on WhatsApp. I want orders to stop being typed by hand, and COD to stop coming back.\"",
        "Reseller or small maker (clothes, food, home goods); solo or family; phone is her only tool (unverified)",
        "Marketplace for volume; WhatsApp groups and Instagram for regulars; ~75% cash or COD",
        "~Rp2,000 left on a Rp20,000 item after fees (essay); may qualify for the 50% fee discount",
        "\"Ribet\" (complicated); a stranger's site won't be trusted; another monthly bill",
        "Order arrives in WhatsApp fully filled in; COD reconfirmed before shipping; QRIS confirms itself",
        "High for a chat-order store; price anchors ~Rp75–149k"] },
    ], [1.5, 5.417, 5.416]);
}

// A8 Scope -------------------------------------------------------------------------
{
  const s = appx("A8  First version: in scope and out of scope", "Source: summary.md section 6, extended to Indonesia per the CLAUDE.md Decisions log (19 Dec 2026); editor-ux.md R1–R15; tech-options.md");
  const w = (CW - 0.4) / 2;
  table(s, [{ text: "In scope: first version (Thailand and Indonesia)", options: { colspan: 2 } }], [
    ["Editor core", "Sections and blocks; click to select on the page; \"+\" between sections; simple inspector with \"More options\""],
    ["Guardrails", "Brand palette → fixed colour schemes; font pairs; automatic contrast check; one layout that adapts to phones"],
    ["Safety net", "Autosave draft; Publish with change summary; undo that survives publishing; version history"],
    ["Phone editing", "Edit text, photos and prices; reorder and hide sections; preview; publish; undo"],
    ["Templates", "3–5 presets from reference/styles; switching never loses content"],
    ["Catalog", "Products, variants, THB and IDR prices; manual add plus CSV/Excel import"],
    ["Checkout", "Mobile guest checkout; PromptPay (TH) or QRIS/VA (ID) per order, auto-confirmed via the seller's own provider; transfer + slip; COD"],
    ["Chat hand-off", "\"Order via LINE\" (TH) or WhatsApp (ID); share product, cart, order links; owner notifications"],
    ["Orders, customers", "Paid / unpaid / shipped list; simple customer records (shared data for later products)"],
    ["Hosting, language", "Subdomain + custom domain; storefront ≤100 KiB JS; Thai, Bahasa Indonesia, English"],
  ], { x: M, y: 1.9, w, colW: [1.45, w - 1.45], fontSize: 10, firstBold: true });
  table(s, [{ text: "If time allows, else right after launch", options: { colspan: 2 } }], [
    ["Shopee import", "One-tap catalog import once partner access is approved; then Lazada, TikTok Shop"],
    ["Couriers", "Booking and labels via an aggregator (SHIPPOP in TH; Biteship or KiriminAja in ID)"],
    ["Extras", "Fee check from a marketplace statement; layers panel; chat-style onboarding; AI \"describe it\""],
  ], { x: M + w + 0.4, y: 1.9, w, colW: [1.45, w - 1.45], fontSize: 10 });
  table(s, [{ text: "Out of scope for now", options: { colspan: 2 } }], [
    ["Payments", "Sub-merchant payments (about 1,000 merchants); holding funds (never)"],
    ["Markets", "Malaysia next; Vietnam, Philippines, Singapore not now"],
    ["Other products", "Marketplace stock and order sync (omnichannel); sales tools"],
    ["Editor", "Real-time collaboration, multi-store, raw CSS, free positioning (never)"],
  ], { x: M + w + 0.4, y: 4.15, w, colW: [1.45, w - 1.45], fontSize: 10, headerFill: K.canvas });
}

// A9 Interview plan (two slides) ------------------------------------------------------
{
  const s = appx("A9  Interview plan: what we measure and the pass marks (1 of 2)", "Source: interview-kit.md 2a–2c (thresholds set before fieldwork; do not change after it starts); market.md 7d");
  table(s, ["Metric", "Counts as \"yes\" when the seller…"], [
    ["M1  Off-marketplace share", "took 10% or more of last month's orders through chat, links, a website or offline"],
    ["M2  Moved buyers", "actively tried to move buyers off-platform in the last 12 months and can say what happened"],
    ["M3  Pays", "pays ฿390+ a month (TH) or about Rp150,000+ (ID) for any seller software today"],
    ["M4  Knows the pain", "can state fees in money or percent, ideally from a statement"],
    ["M5  Commits", "agrees to a 30-minute prototype test with their real catalog, or a paid pre-order"],
  ], { y: 1.9, w: 5.9, colW: [2.0, 3.9], fontSize: 11 });
  table(s, ["Result (of 15, per country)", "Verdict and action"], [
    ["M1 ≥ 8, M3 ≥ 6, M5 ≥ 4, same chat-order chore in ≥ 5 interviews; survey: ≥ 30% sell >10% off-marketplace", "Confirms: start product design with that country's pack"],
    ["M1 4–7, or M3 3–5, or M5 1–3", "Weakens: narrow to the segment where signals cluster; 5–10 more interviews"],
    ["M1 ≤ 3, or M3 ≤ 2, or M5 = 0", "Kills: no own-store product in that country"],
    ["M4 high but M1 and M2 low", "Pain without action: treat as Weakens"],
  ], { x: M + 6.3, y: 1.9, w: CW - 6.3, colW: [3.3, CW - 6.3 - 3.3], fontSize: 11, highlight: [0] });
  note(s, [
    { text: "Two countries together. ", options: { bold: true, color: K.navy } },
    { text: "Both confirm: build both packs, order them by M3 and M5. One confirms, one weakens: launch the confirmed one, re-test the other. Both weaken: no full Phase 3 build; one narrowing round. Both kill: revisit the product line. The harsher verdict wins when rows overlap.", options: { breakLine: true } },
    { text: "Country triggers. ", options: { bold: true, color: K.navy } },
    { text: "TH: rollback extended past 31 May 2027 or fees capped → weigh Indonesia first; 5+ of 15 on LINE MyShop, Tellsell or LnwShop and won't switch → re-test design with prototypes. ID: sellers say the 50% fee discount solved it → weaken Indonesia; 5+ of 15 on Scalev, OrderOnline, Berdu, Mayar or Desty → re-test design.", options: {} },
  ], { x: M, y: 4.95, w: CW, h: 1.6, fontSize: 11, paraSpaceAfter: 6 });
}
{
  const s = appx("A9  Interview plan: who we recruit and when (2 of 2)", "Source: interview-kit.md 3a–3b, 6a–6b (quota, incentives and timeline are our proposals; Phase 2 dates not fixed yet)");
  table(s, ["Segment (per country)", "Persona", "Target"], [
    ["Brands and repeat-purchase sellers (beauty, skincare, supplements, fashion basics)", "Ploy (TH), Sekar (ID)", "5"],
    ["Chat-first sellers (LINE / Facebook in TH; WhatsApp / Instagram in ID)", "Ning (TH), Bu Rina (ID)", "5"],
    ["Growing marketplace operators near or above the fee-relief limits", "Khun Pete (TH)", "5"],
    ["Excluded: micro and casual sellers, pure TikTok Live sellers, agencies, competitor staff", "–", "0"],
  ], { y: 1.9, w: 6.2, colW: [3.9, 1.6, 0.7], fontSize: 11 });
  note(s, "Each segment may be 4–6 as long as the total is 15. Incentives: 15 × ฿500 (TH) and 15 × Rp150,000 (ID). Two people per interview (interviewer and note-taker), native speakers, audio recorded only with consent.", { x: M, y: 4.75, w: 6.2, h: 1.2, fontSize: 11 });
  table(s, ["Step", "When", "Output"], [
    ["Native-speaker review of Thai and Indonesian scripts; price card", "Week 1", "Final scripts"],
    ["Start recruiting in both countries; run the 12-question survey", "Week 1 on", "Candidate list"],
    ["Pilot: 2 interviews (not counted in the 15)", "End of week 1", "Fixed questions"],
    ["15 interviews per country, 3–4 a week each", "Weeks 2–5", "Scoring sheets"],
    ["Weekly 30-minute tally review (no early verdict)", "Weekly", "Pattern notes"],
    ["Verdict meeting per country, signed off by founders", "Week 5–6", "Written verdict"],
  ], { x: M + 6.6, y: 1.9, w: CW - 6.6, colW: [3.13, 1.2, 1.403], fontSize: 11, highlight: [5] });
  note(s, "Rule: Phase 3 build does not start until both countries have a verdict.", { x: M + 6.6, y: 5.6, w: CW - 6.6, h: 0.5, fontSize: 11, bold: true, color: K.navy });
}

// A10 Open questions -----------------------------------------------------------------
{
  const s = appx("A10  Open questions and gaps", "Source: summary.md section 9; team-actions.md; interview-kit.md; payments.md section 6");
  table(s, ["Open question", "Why it matters", "How we close it", "When"], [
    ["Do small sellers move enough orders off-marketplace?", "No seller interviewed yet; off-platform conversion is unmeasured (one Vietnamese anecdote)", "15 interviews + 50-seller survey per country", "Phase 2, weeks 2–6"],
    ["What will sellers pay each month?", "No seller software spend survey in any country; free tools everywhere", "M3 and the price card in interviews", "Phase 2"],
    ["Do competitor editors really break easily?", "\"Nobody has a guardrailed editor\" rests on official pages", "Trial sign-ups: LnwShop, Tellsell, LINE MyShop, Desty, EasyStore", "Weeks 1–3"],
    ["Can we get Shopee Open Platform access?", "Official guide not fetched; seller and ISV eligibility unverified", "Partner application", "Weeks 1–2"],
    ["Which providers accept individual sellers, in writing?", "Xendit refuses individuals; Omise, Midtrans pages conflict; bank QR APIs (SCB, KBank) unverified", "Emails to Pay Solutions, Omise, Stripe TH, Xendit, Midtrans, DOKU", "Week 1"],
    ["Is the \"seller brings own provider\" model legal for us?", "Thai Foreign Business Act, data rules; Indonesian PSE registration (law-firm claim)", "Legal briefs to Thai and Indonesian counsel", "Before Phase 3 build"],
    ["Phone or laptop?", "Seller devices unknown in all countries; drives the phone-editing scope", "Interview screener and observation", "Phase 2"],
    ["How much traffic does a store get?", "5,000 views a month is a guess; it drives hosting cost and the Vercel trigger", "Measure in the pilot stores", "After launch"],
    ["LINE Login as a sign-in option?", "Not researched", "Short technical check", "Phase 2"],
  ], { y: 1.9, colW: [3.0, 4.2, 3.4, 1.733], fontSize: 10 });
}

// A11 Sources (numbered, several slides) -----------------------------------------------
{
  const S = [
    ["S1", "Cube Asia, \"Shopee take rate tracker\", updated 2026-11-01. https://cube.asia/shopee-take-rate-tracker/"],
    ["S2", "Sapo blog, Shopee fees overview (VN), 14 Dec 2026. https://www.sapo.vn/blog/phi-dich-vu-shopee-la-gi-tinh-phi-dich-vu-shopee"],
    ["S3", "GoodStats, citing BPS Statistik E-Commerce 2023, 2025-02-28. https://goodstats.id/article/mayoritas-usaha-e-commerce-berjualan-lewat-aplikasi-pesan-instan-HmFph"],
    ["S4", "Databoks (Katadata), citing BPS eCommerce Statistics 2022/2023, 2023-09-19. https://databoks.katadata.co.id/en/technology-telecommunications/statistics/753fabbff289ee3/few-local-e-commerce-players-sell-on-new-marketplaces"],
    ["S5", "Positioning Magazine, e-commerce GP up 400% since 2022, 30 Oct 2026. https://positioningmag.com/digital/116741"],
    ["S6", "ETDA, Value of e-Commerce Survey 2023, 31 May 2024. https://www.etda.or.th/th/pr-news/Dgt_ecom_survey2024.aspx"],
    ["S7", "The Nation Thailand, Commerce Ministry and 3 platforms cut SME fees, 28 Oct 2026. https://www.nationthailand.com/business/economy/40072839"],
    ["S8", "Posttoday (Smart SME), THECA survey of 500+ operators, 14 May 2026. https://www.posttoday.com/smart-sme/742381"],
    ["S9", "Google, Temasek, Bain, e-Conomy SEA 2025 Thailand, Nov 2025. https://services.google.com/fh/files/misc/thailand_e_conomy_sea_2025_report.pdf"],
    ["S10", "DataReportal, Digital 2026: Thailand, 8 Nov 2025. https://datareportal.com/reports/digital-2026-thailand"],
    ["S11", "Momentum Works, 2025 SEA platform e-commerce report, 2026-04-14. https://thelowdown.momentum.asia/new-report-southeast-asias-platform-ecommerce-reaches-us157-6b-in-2025-with-top-platforms-expanding-share-to-98-8/"],
    ["S12", "CafeF, why sellers complain about fees but don't leave, 2026-10-12. https://cafef.vn/vi-sao-nha-ban-than-phi-nhung-khong-dam-roi-san-188261012151233405.chn"],
    ["S13", "Google, Temasek, Bain, e-Conomy SEA 2026 Indonesia, late 2026. https://services.google.com/fh/files/misc/indonesia_e_conomy_sea_2026_report.pdf"],
    ["S14", "ANTARA, UMKM get 50% off marketplace fees from 25 Oct, 16 Oct 2026. https://www.antaranews.com/berita/5792173/umkm-dapat-potongan-biaya-marketplace-50-persen-mulai-25-oktober"],
    ["S15", "StoreLeads, Shopify country reports (e.g. PH), updated 2026-12-11. https://storeleads.app/reports/shopify/PH/top-stores"],
    ["S16", "LnwShop pricing, accessed 2026-12-15. https://www.lnwshop.com/pricing"],
    ["S17", "Tellsell homepage/pricing, accessed 2026-12-15. https://tellsell.app/"],
    ["S18", "LINE for Business TH, MyShop (fee 3.21%). https://lineforbusiness.com/th/service/myshop"],
    ["S19", "DealStreetAsia, Lummo voluntary liquidation, 2023-09-02. https://media.dealstreetasia.com/stories/indonesia-lummo-liquidation-360554"],
    ["S20", "Smartlegal.id, PSE registration for own stores, 18 May 2026 (law firm). https://smartlegal.id/perizinan-berusaha/2026/05/18/tren-tinggalkan-marketplace-bikin-toko-sendiri-wajib-daftar-pse-website/"],
    ["S21", "EF English Proficiency Index, Thailand, accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/thailand/"],
    ["S22", "Omise (Opn) Thailand pricing, accessed 2026-12-15. https://www.omise.co/en/pricing/thailand"],
    ["S24", "Sotros Infotech, paid social ads benchmarks SEA 2026 (vendor data), 2026-06-12. https://sotrosinfotech.com/blog/paid-social-ads-benchmarks-india-southeast-asia-2026/"],
    ["S25", "GoodStats, citing BPS Statistik E-Commerce 2024, 2025-12-13. https://data.goodstats.id/statistic/metode-pembayaran-tunai-dominasi-transaksi-e-commerce-2024-smjEM"],
    ["S26", "MAS, Payment Services Act FAQ, 2024-04-19. https://www.mas.gov.sg/-/media/mas-media-library/regulation/faqs/pd/faqs-on-payment-services-act-2019/payment-services-act-faq--19-april-2024.pdf"],
    ["S27", "PayMongo docs, doing business in the Philippines, updated 2026-11-13. https://docs.paymongo.com/docs/account-settings-doing-business-in-the-philippines.md"],
    ["S28", "The Nation Thailand (Worldpay GPR 2026 shares), 2026-11-10. https://www.nationthailand.com/business/banking-finance/40073328"],
    ["S29", "Krungsri, how to check a fake slip, accessed 2026-12-16. https://www.krungsri.com/th/plearn-plearn/lifestyle/living/how-to-check-fake-slip"],
    ["S30", "SlipOK (AIS) and EasySlip docs, accessed 2026-12-16. https://www.ais.th/consumers/package/postpaid/rsme/slip-ok ; https://document.easyslip.com/th/v1/verify/bank/payload"],
    ["S31", "Pay Solutions pricing and eligibility, accessed 2026-12-16. https://payso.co/en/pricing ; https://payso.co/en/service-eligibility-policy"],
    ["S32", "Stripe Thailand pricing; requirement selections, accessed 2026-12-16. https://stripe.com/th/pricing"],
    ["S33", "DOKU docs, business account activation, accessed 2026-12-16. https://docs.doku.com/get-started/activate-business/business-account"],
    ["S35", "payOS, accessed 2026-12-16. https://payos.vn/"],
    ["S36", "Katadata, seller balances held by platforms, 2026-09-11. https://katadata.co.id/digital/e-commerce/6aa3a8e90578c/asosiasi-e-commerce-minta-platfom-tak-asal-tahan-saldo-seller-atas-dugaan-fraud"],
    ["S37", "Shopify Help Center, Shopify Payments countries; third-party providers, accessed 2026-12-16. https://help.shopify.com/en/manual/payments/third-party-providers"],
    ["S38", "Tilleke & Gibbins, Thailand regulates COD logistics, 2024-07-09. https://www.tilleke.com/insights/thailand-regulates-cash-on-delivery-logistics-services/4/"],
    ["S39", "Shopify Community, \"PromptPay Thailand\", 2024-12 to 2025-01. https://community.shopify.com/t/promptpay-thailand/380859"],
    ["S40", "Trustpilot, Wix reviews, 2026-10 to 2026-12. https://www.trustpilot.com/review/www.wix.com"],
    ["S41", "Mayar pricing, 2026-11-10. https://mayar.id/pricing"],
    ["S42", "Katadata, own online stores for MSMEs as commissions rise, 2026-09-28 (promotional). https://katadata.co.id/digital/e-commerce/6abcce81d3f7b/komisi-marketplace-makin-mahal-bisnison-kembangkan-toko-online-untuk-umkm"],
    ["S43", "EasyStore pricing (MY), accessed 2026-12-15/16. https://www.easystore.co/en-my/pricing"],
    ["S44", "Shoppego pricing, accessed 2026-12-15/16. https://shoppego.my/pricing"],
    ["S45", "Shopify Changelog, online store editor on mobile, 17 Jun 2026. https://changelog.shopify.com/posts/online-store-editor-with-sidekick-on-mobile"],
    ["S46", "Ask Phill, Shopify Canvas Editor review, 7 Oct 2026. https://askphill.com/blogs/blog/shopify-canvas"],
    ["S48", "Wix Help Center, alignment issues on the live mobile site, 2026-02-13. https://support.wix.com/en/article/wix-editor-alignment-issues-on-your-live-mobile-site"],
    ["S49", "Shopify Help Center, customizing colors in the theme editor, accessed 2026-12-16. https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/color-settings"],
    ["S50", "GitHub REST API and npm registry (Puck, dnd-kit, Tiptap and others), accessed 2026-12-16. https://api.github.com ; https://registry.npmjs.org"],
    ["S51", "Puck docs and blog, 2023-09-07 to 2026-12-10, accessed 2026-12-16. https://puckeditor.com/docs"],
    ["S52", "Vercel, Flat Rate CDN, updated 2026-09-14. https://vercel.com/docs/pricing/flat-rate-cdn (cost totals: tech-options.md section 7)"],
    ["S53", "Cloudflare, R2 pricing, updated 2026-12-15. https://developers.cloudflare.com/r2/pricing/"],
    ["S54", "Twilio SMS pricing, Thailand, Nov 2026. https://www.twilio.com/en-us/sms/pricing/th"],
    ["S55", "Alex Russell, \"The Performance Inequality Gap, 2024\", 2024-01-31. https://infrequently.org/2024/01/performance-inequality-gap-2024/"],
    ["S57", "The Nation Thailand, LINE VOOM shutdown, 3 Aug 2026. https://www.nationthailand.com/news/general/40069339"],
    ["S58", "Marketeer Online, four new LINE MyShop features, 17 Oct 2025. https://marketeeronline.co/archives/440046"],
    ["S59", "go-shopee (unofficial Shopee Open Platform v2 client), v0.2.0, 25 May 2026. https://pkg.go.dev/github.com/ultramcu/go-shopee"],
  ];
  const per = 20, pages = Math.ceil(S.length / per);
  const colW2 = (CW - 0.4) / 2;
  for (let p = 0; p < pages; p++) {
    const s = appx(`A11  Sources (${p + 1} of ${pages})`, "Numbers match [S#] in summary.md. Tags such as [TH1], [ID17], [PM-S44] point to personas.md and payments.md source lists. Gaps in numbering are sources not used in the deck");
    const chunk = S.slice(p * per, (p + 1) * per);
    [chunk.slice(0, Math.ceil(chunk.length / 2)), chunk.slice(Math.ceil(chunk.length / 2))].forEach((col, c) => {
      const runs = [];
      col.forEach(([id, t], i) => {
        runs.push({ text: id + "  ", options: { bold: true, color: K.navy } });
        runs.push({ text: t, options: { color: K.warm, breakLine: i < col.length - 1 } });
      });
      txt(s, runs, { x: M + c * (colW2 + 0.4), y: 1.85, w: colW2, h: 4.9, fontSize: 9, paraSpaceAfter: 5 });
    });
  }
}

// ---------------- write ----------------
(async () => {
  await pres.writeFile({ fileName: OUT });
  if (APPLY_THEME) {
    const { applyTheme } = require(APPLY_THEME);
    await applyTheme(OUT, THEME);
  }
  console.log("wrote", OUT);
})();
