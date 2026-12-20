// Builds docs/research/phase1-deck-v3.pptx (v2 plus business model, payments, go-to-market and cost model)
// Run from the repo root: node docs/research/deck-assets/build-deck-v3.js
// then: python docs/research/deck-assets/add-charts-v3.py docs/research/phase1-deck-v3.pptx
const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.resolve(__dirname, "../../..");
const OUT = path.join(ROOT, "docs/research/phase1-deck-v3.pptx");
const IMG = (n) => path.join(__dirname, "png", n + ".png");
const APPLY_THEME = process.env.APPLY_THEME; // path to the pptx skill's apply_theme.js

const K = {
  navy: "02093A", blue: "0075DE", tint: "E6F3FE", warm: "615D59", muted: "757575",
  canvas: "F6F5F4", peach: "F6D5B8", white: "FFFFFF", rule: "E6E6E6",
};
const FONT = "Inter";
const THEME = {
  name: "Phase 1 v3",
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
pres.title = "Phase 1 research, v3";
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
const SECTIONS = ["Summary", "Market", "Customers", "Product", "Money", "Plan"];
let n = 0;
const nameIt = (o, name) => ({ ...o, objectName: `${name}-${++n}` });

function chrome(slide, { section, source, link }) {
  if (section) {
    const runs = [];
    SECTIONS.forEach((s, i) => {
      runs.push({ text: s, options: { color: s === section ? K.blue : K.muted, bold: s === section } });
      if (i < SECTIONS.length - 1) runs.push({ text: "  ·  ", options: { color: K.muted } });
    });
    slide.addText(runs, nameIt({ x: W - M - 7, y: 0.25, w: 7, h: 0.3, fontFace: FONT, fontSize: 11, align: "right", margin: 0, isTextBox: true }, "tracker"));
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
  s.addText("Findings, business model and costs  ·  19 December 2026", { placeholder: "body" });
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
    ["How do we make money?", "A monthly plan priced by checkouts, no cut of sales"],
    ["How do we build it?", "Our own editor, from proven free parts"],
    ["How much do we need?", "About $1.0 million; break-even in August 2030"],
    ["What's the biggest risk?", "Demand, so we interview 30 sellers first"],
  ];
  table(s, ["Question", "Answer"], qa, { y: 1.95, colW: [4.1, CW - 4.1], fontSize: 16, rowH: 0.5, highlight: [1] });
  chrome(s, { section: "Summary", link: "Detail: Appendix A1 to A25", source: "Source: summary.md; docs/strategy (business model, payments, go-to-market, cost model); CLAUDE.md Decisions log, 19 Dec 2026" });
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

// 8. How we make money -------------------------------------------------
{
  const s = addSlide("Two columns", "Main");
  s.addText("Customers pay the seller, and the seller pays us a monthly plan", { placeholder: "title" });
  img(s, "plan", M, 2.05, 6.4, 6.4 * 310 / 760, "The customer pays the seller directly; the seller pays us a monthly plan shown as a checkout meter, 112 of 150");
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
  txt(s, "One monthly plan, priced by checkouts", { x, y: 4.2, w, h: 0.45, fontSize: 18 });
  txt(s, "A checkout is a confirmed order", { x, y: 4.85, w, h: 0.45, fontSize: 18 });
  chrome(s, { section: "Money", link: "Detail: Appendix A4, A12, A13, A15", source: "Source: business-model.md sections 1 to 3; payments-partnership.md section 2; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 9. Pricing against the marketplace ----------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("At 150 orders a month, our plan costs a fraction of marketplace fees", { placeholder: "title" });
  const plans = [["Free", "15", "฿0", "Rp0"], ["Starter", "150", "฿390", "Rp149,000"], ["Pro", "600", "฿890", "Rp349,000"], ["Growth", "2,000", "฿1,890", "Rp749,000"]];
  const gap = 0.3, w = (CW - 3 * gap) / 4, y = 2.0, h = 1.95;
  plans.forEach(([name, lim, th, id], i) => {
    const x = M + i * (w + gap), hl = i === 1;
    card(s, x, y, w, h, hl ? K.tint : K.white);
    txt(s, name, { x: x + 0.25, y: y + 0.18, w: w - 0.5, h: 0.4, fontSize: 18, bold: true, color: hl ? K.blue : K.navy });
    txt(s, lim + " checkouts", { x: x + 0.25, y: y + 0.6, w: w - 0.5, h: 0.35, fontSize: 16, color: K.warm });
    txt(s, th, { x: x + 0.25, y: y + 1.0, w: w - 0.5, h: 0.45, fontSize: 22, bold: true });
    txt(s, id, { x: x + 0.25, y: y + 1.48, w: w - 0.5, h: 0.35, fontSize: 16 });
  });
  const cmp = [
    ["Thailand", "฿6,900+", 6900, "฿1,133", 1133],
    ["Indonesia", "Rp3,150,000", 3150000, "Rp254,000", 254000],
  ];
  const pw = (CW - 0.5) / 2, py = 4.3;
  cmp.forEach(([head, v1, n1, v2, n2], i) => {
    const px = M + i * (pw + 0.5);
    txt(s, head, { x: px, y: py, w: pw, h: 0.4, fontSize: 16, bold: true });
    const bx = px + 2.25, bmax = pw - 2.25 - 1.75;
    [["Marketplace", v1, 1, K.muted], ["Our plan + QR fees", v2, n2 / n1, K.blue]].forEach(([lab, val, f, col], j) => {
      const by = py + 0.55 + j * 0.7, bw = Math.max(bmax * f, 0.08);
      txt(s, lab, { x: px, y: by, w: 2.15, h: 0.5, fontSize: 14, valign: "middle", color: K.warm });
      s.addShape(pres.shapes.RECTANGLE, nameIt({ x: bx, y: by + 0.1, w: bw, h: 0.3, fill: { color: col }, line: { color: col, width: 0 } }, "bar"));
      txt(s, val, { x: bx + bw + 0.12, y: by, w: 1.75, h: 0.5, fontSize: 16, bold: true, valign: "middle", color: j ? K.blue : K.navy });
    });
  });
  chrome(s, { section: "Money", link: "Detail: Appendix A12, A13", source: "Source: business-model.md 3 and 4a. Marketplace: Shopee small fashion seller, ~20% (TH, ฿300 order), ~21% (ID, Rp100,000 order), market.md 3a-2; PromptPay 1.65%, QRIS 0.7%, payments.md" });
}

// 10. QR payment flow ----------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("QR payments confirm themselves, so sellers stop checking slips", { placeholder: "title" });
  const steps = [
    ["phone", "Buyer scans the QR", "Per order"],
    ["bank", "Pays in a bank app", "Into the seller's account"],
    ["bell", "Payment confirmed", "Automatically"],
    ["paid", "Order marked paid", "No slip check"],
    ["chat", "Seller is told", "LINE or WhatsApp"],
  ];
  const size = 1.6, gap = (CW - 5 * size) / 4, y = 2.15;
  steps.forEach(([icon, label, sub], i) => {
    const x = M + i * (size + gap);
    img(s, "icon-" + icon, x, y, size, size, label);
    txt(s, label, { x: x - 0.45, y: y + size + 0.2, w: size + 0.9, h: 0.4, fontSize: 18, bold: true, align: "center", color: icon === "paid" ? K.blue : K.navy });
    txt(s, sub, { x: x - 0.45, y: y + size + 0.62, w: size + 0.9, h: 0.6, fontSize: 14, align: "center", color: K.warm });
    if (i < 4) arrow(s, x + size + 0.18, y + size / 2, x + size + gap - 0.18);
  });
  card(s, M, 5.45, CW, 0.85, K.canvas);
  txt(s, "We never hold the money: it stays with the seller.", { x: M + 0.3, y: 5.45, w: CW - 0.6, h: 0.85, fontSize: 18, valign: "middle" });
  chrome(s, { section: "Product", link: "Detail: Appendix A17, A19", source: "Source: payments-partnership.md 3a to 3d; payments.md 4.2; CLAUDE.md Decisions log, 19 Dec 2026" });
}

// 11. Payment partners per country ----------------------------------------
{
  const s = addSlide("Title and table", "Main");
  s.addText("We start with sellers' own accounts, then partner sub-accounts at 1,000 stores", { placeholder: "title" });
  const lw = 1.55, gap = 0.25, x0 = M + lw + 0.15, cw = (CW - lw - 0.15 - 2 * gap) / 3;
  const heads = [["wallet", "Launch", "Seller's own account"], ["partner", "1,000 stores", "Partner sub-account"], ["rules", "Never", "We hold the money"]];
  heads.forEach(([ic, stage, sub], i) => {
    const x = x0 + i * (cw + gap), hl = i === 0;
    card(s, x, 2.0, cw, 1.2, hl ? K.tint : K.canvas);
    img(s, "icon-" + ic, x + 0.18, 2.17, 0.85, 0.85, stage);
    txt(s, stage, { x: x + 1.2, y: 2.2, w: cw - 1.35, h: 0.4, fontSize: 18, bold: true, color: hl ? K.blue : K.navy });
    txt(s, sub, { x: x + 1.2, y: 2.62, w: cw - 1.35, h: 0.45, fontSize: 15, color: K.warm });
  });
  const rows = [["Thailand", "Omise, Stripe or Pay Solutions", "Stripe Connect"], ["Indonesia", "Midtrans or DOKU", "Xendit or DOKU, if they accept individuals"]];
  rows.forEach(([c, a, b], r) => {
    const y = 3.45 + r * 1.45;
    txt(s, c, { x: M, y, w: lw, h: 1.25, fontSize: 18, bold: true, valign: "middle" });
    [a, b].forEach((t, i) => {
      const x = x0 + i * (cw + gap);
      card(s, x, y, cw, 1.25);
      txt(s, t, { x: x + 0.25, y, w: cw - 0.5, h: 1.25, fontSize: 16, valign: "middle" });
    });
  });
  const nx = x0 + 2 * (cw + gap);
  card(s, nx, 3.45, cw, 2.7, K.canvas);
  txt(s, "Needs a payment licence. We stay out.", { x: nx + 0.25, y: 3.45, w: cw - 0.5, h: 2.7, fontSize: 16, color: K.warm, valign: "middle" });
  chrome(s, { section: "Money", link: "Detail: Appendix A15, A16, A18", source: "Source: payments-partnership.md 2 and 4; Stripe Connect pricing, Thailand [S60]; Xendit and DOKU docs [S62][S65]; CLAUDE.md Decisions log, 19 Dec 2026" });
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
  const miss = ["Can't-break design", "Phone editing", "Self-confirming QR payment", "Monthly plan, no cut"];
  miss.forEach((m, i) => {
    const y = 2.7 + i * 0.85;
    s.addShape(pres.shapes.OVAL, nameIt({ x, y: y + 0.05, w: 0.36, h: 0.36, fill: { color: K.tint }, line: { color: K.tint } }, "bullet"));
    txt(s, String(i + 1), { x, y: y + 0.05, w: 0.36, h: 0.36, fontSize: 14, bold: true, color: K.blue, align: "center", valign: "middle", name: "num" });
    txt(s, m, { x: x + 0.45, y, w: w - 0.45, h: 0.5, fontSize: 18, valign: "middle" });
  });
  chrome(s, { section: "Market", link: "Detail: Appendix A3", source: "Source: competitors.md master table and gaps; placement is our reading of official pages, not hands-on trials" });
}

// 14. First 100 sellers ---------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("Our first 100 paying sellers per country come from people, not ads", { placeholder: "title" });
  const ch = [
    ["interviews", "8", "Design partners"], ["flag", "30", "Waitlist and beta"], ["community", "20", "Seller groups"],
    ["coach", "15", "Coaches"], ["referral", "10", "Referrals"], ["partner", "10", "Payment, courier partners"], ["content", "7", "Local content"],
  ];
  const gap = 0.2, w = (CW - 6 * gap) / 7, y = 2.05, isz = 1.1;
  ch.forEach(([ic, num, label], i) => {
    const x = M + i * (w + gap), hl = i === 1;
    img(s, "icon-" + ic, x + (w - isz) / 2, y, isz, isz, label);
    txt(s, num, { x, y: y + 1.25, w, h: 0.6, fontSize: 32, bold: true, align: "center", color: hl ? K.blue : K.navy });
    txt(s, label, { x: x - 0.05, y: y + 1.9, w: w + 0.1, h: 0.7, fontSize: 14, align: "center", color: K.warm });
  });
  card(s, M, 5.05, CW, 1.2, K.canvas);
  txt(s, [
    { text: "Founding offer: Pro free for three months", options: { bold: true, breakLine: true } },
    { text: "then 30% off for as long as they stay", options: { color: K.warm } },
  ], { x: M + 0.3, y: 5.05, w: CW - 0.6, h: 1.2, fontSize: 18, valign: "middle" });
  chrome(s, { section: "Plan", link: "Detail: Appendix A20, A21", source: "Source: gtm.md 4 and 4a (our proposal; per-channel counts and costs are our estimates)" });
}

// 15. How much money we need ---------------------------------------------------
{
  const s = addSlide("Title and chart", "Main");
  s.addText("We need about $1.0 million to reach break-even in the base case", { placeholder: "title" });
  const w = COL * 4.5;
  txt(s, "$1.0M", { x: M, y: 2.0, w, h: 0.95, fontSize: 54, bold: true, color: K.blue });
  txt(s, "What we raise: the base case plus a buffer", { x: M, y: 2.95, w, h: 0.75, fontSize: 18 });
  txt(s, "$855k", { x: M, y: 3.9, w, h: 0.6, fontSize: 32, bold: true });
  txt(s, "Lowest cash point, base case", { x: M, y: 4.5, w, h: 0.4, fontSize: 16 });
  txt(s, "Lean case: $751k", { x: M, y: 5.2, w, h: 0.4, fontSize: 16, color: K.warm });
  txt(s, "Fast case: $805k", { x: M, y: 5.65, w, h: 0.4, fontSize: 16, color: K.warm });
  slot(s, "spend", M + COL * 5, 2.0, COL * 7, 4.45);
  chrome(s, { section: "Money", link: "Detail: Appendix A22, A23, A24", source: "Source: cost-model.xlsx, Summary and Costs tabs (15% contingency included; inputs are our estimates). Full model: docs/strategy/cost-model.xlsx" });
}

// 16. Break-even -------------------------------------------------------------
{
  const s = addSlide("Title and chart", "Main");
  s.addText("In the base case, we break even in August 2030 with 3,250 sellers", { placeholder: "title" });
  const w = COL * 4.5;
  txt(s, "Aug 2030", { x: M, y: 2.0, w, h: 0.9, fontSize: 48, bold: true, color: K.blue });
  txt(s, "Base-case break-even, 32 months after launch", { x: M, y: 2.9, w, h: 0.75, fontSize: 18 });
  txt(s, "3,250", { x: M, y: 3.85, w, h: 0.6, fontSize: 32, bold: true });
  txt(s, "paying sellers needed", { x: M, y: 4.45, w, h: 0.4, fontSize: 16 });
  txt(s, "Fast case: Sep 2029", { x: M, y: 5.2, w, h: 0.4, fontSize: 16, color: K.warm });
  txt(s, "Lean case: Oct 2031", { x: M, y: 5.65, w, h: 0.4, fontSize: 16, color: K.warm });
  slot(s, "cash", M + COL * 5, 2.0, COL * 7, 4.45);
  chrome(s, { section: "Money", link: "Detail: Appendix A24, A25", source: "Source: cost-model.xlsx, Cash flow and Scenarios tabs (inputs are our estimates). Full model: docs/strategy/cost-model.xlsx" });
}

// 17. Launch timeline and the four numbers -------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("We launch in January 2028 and watch four numbers every week", { placeholder: "title" });
  const ms = [
    ["interviews", "Jan 2027", "Interviews"], ["design", "Apr 2027", "Build"], ["flag", "Oct 2027", "Beta"],
    ["rocket", "Jan 2028", "Launch"], ["partner", "Oct 2028", "Sub-accounts"], ["paid", "Aug 2030", "Break-even"],
  ];
  const cw = CW / 6, iy = 2.0, isz = 0.85;
  s.addShape(pres.shapes.LINE, nameIt({ x: M + cw / 2, y: iy + isz / 2, w: CW - cw, h: 0, line: { color: K.rule, width: 2 } }, "timeline"));
  ms.forEach(([ic, date, label], i) => {
    const x = M + i * cw, hl = i === 3;
    img(s, "icon-" + ic, x + (cw - isz) / 2, iy, isz, isz, label);
    txt(s, date, { x, y: iy + 0.98, w: cw, h: 0.38, fontSize: 16, bold: true, align: "center", color: hl ? K.blue : K.navy });
    txt(s, label, { x, y: iy + 1.36, w: cw, h: 0.36, fontSize: 14, align: "center", color: K.warm });
  });
  const N = [["40%", "of sign-ups publish"], ["50%", "of stores sell within a month"], ["100", "paying sellers per country"], ["4%", "monthly churn, or less"]];
  const gap = 0.3, w = (CW - 3 * gap) / 4, y = 4.05, h = 2.3;
  N.forEach(([num, label], i) => {
    const x = M + i * (w + gap);
    card(s, x, y, w, h);
    txt(s, num, { x: x + 0.25, y: y + 0.25, w: w - 0.5, h: 0.7, fontSize: 36, bold: true });
    txt(s, label, { x: x + 0.25, y: y + 1.05, w: w - 0.5, h: 1.0, fontSize: 16, color: K.warm });
  });
  chrome(s, { section: "Plan", link: "Detail: Appendix A21", source: "Source: roadmap.md; gtm.md 5 and 6 (targets are our proposal; dates are the base case). Full model: docs/strategy/cost-model.xlsx" });
}

// 18. Risks ---------------------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("The biggest risk is demand, so we test it before we build", { placeholder: "title" });
  const R = [
    ["demand", "Sellers don't switch orders", "Fixed pass marks in 30 interviews"],
    ["price", "Sellers won't pay per checkout", "Test prices in every interview"],
    ["meter", "Orders bypass our checkout", "Payment matching only on paid plans"],
    ["platform", "Platforms cut fees or rules", "Sell owning customers; import files"],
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
  chrome(s, { section: "Plan", link: "Detail: Appendix A9, A10, A13", source: "Source: summary.md section 5; interview-kit.md section 2; business-model.md section 1" });
}

// 19. Next 30 days ---------------------------------------------------------
{
  const s = addSlide("Title and body", "Main");
  s.addText("Next month we interview 30 sellers, test prices and call partners", { placeholder: "title" });
  const A = [
    ["interviews", "Interview 15 sellers per country", "Weeks 1–5"],
    ["price", "Test prices and checkout limits", "Weeks 2–5"],
    ["email", "Call payment partners", "Weeks 1–2"],
    ["rules", "Get legal advice on setup", "Weeks 2–4"],
    ["apply", "Apply for Shopee partner access", "Weeks 1–2"],
    ["design", "Design the first version", "Weeks 1–5"],
  ];
  const rowH = 0.74;
  A.forEach(([ic, act, when], i) => {
    const y = 2.0 + i * rowH;
    img(s, "icon-" + ic, M, y + 0.07, 0.6, 0.6, act);
    txt(s, act, { x: M + 0.9, y, w: 8.5, h: rowH - 0.04, fontSize: 18, bold: i === 0, color: i === 0 ? K.blue : K.navy, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, nameIt({ x: W - M - 1.9, y: y + 0.15, w: 1.9, h: 0.42, rectRadius: 0.21, fill: { color: i === 0 ? K.tint : K.canvas }, line: { color: i === 0 ? K.tint : K.canvas } }, "pill"));
    txt(s, when, { x: W - M - 1.9, y: y + 0.15, w: 1.9, h: 0.42, fontSize: 14, align: "center", valign: "middle", color: i === 0 ? K.blue : K.warm, bold: i === 0 });
    if (i < A.length - 1) s.addShape(pres.shapes.LINE, nameIt({ x: M + 0.9, y: y + rowH - 0.02, w: CW - 0.9, h: 0, line: { color: K.rule, width: 1 } }, "rule"));
  });
  chrome(s, { section: "Plan", link: "Detail: Appendix A9, A16, A18", source: "Source: team-actions.md; interview-kit.md 6b; payments-partnership.md 7; legal-setup.md" });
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
  const us = ["Us (planned)", "TH, ID", "Monthly plan by checkouts, free tier", "Sections with guardrails", "Yes", "PromptPay / QRIS auto-confirm, transfer, COD", "File import; Shopee later", "Top right"];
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
    ["Our money model", { text: "Monthly plan priced by checkouts, no cut of sales (A12). We never hold funds: no payout-freeze risk for sellers, no payment licence needed for us (legal opinion pending in both countries).", options: { colspan: 2 } }],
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
    ["S60", "Stripe, Connect pricing, Thailand, accessed 2026-12-19. https://stripe.com/en-th/connect/pricing"],
    ["S61", "Stripe docs, PromptPay payments, accessed 2026-12-19. https://docs.stripe.com/payments/promptpay"],
    ["S62", "Xendit docs, xenPlatform overview and sub-accounts, accessed 2026-12-19. https://docs.xendit.co/docs/xenplatform-overview ; https://docs.xendit.co/docs/sub-accounts.md"],
    ["S63", "Xendit, xenPlatform fees and pricing policy (search summaries), accessed 2026-12-19. https://docs.xendit.co/docs/xenplatform-fees ; https://help.xendit.co/hc/en-us/articles/59516240127129-Xendit-Pricing-Policy"],
    ["S64", "Xendit docs, QR codes, accessed 2026-12-19. https://docs.xendit.co/docs/qr-codes"],
    ["S65", "DOKU developers, Sub-Account v2, accessed 2026-12-19. https://developers.doku.com/wallet-as-a-service/sub-account/sub-account-v2"],
    ["S66", "Omise docs, PromptPay and Charges API, accessed 2026-12-19. https://docs.omise.co/promptpay ; https://docs.omise.co/charges-api"],
    ["S67", "Xendit, Recurring docs and product page, accessed 2026-12-19. https://docs.xendit.co/recurring ; https://www.xendit.co/en/products/recurring/"],
    ["S68", "Midtrans docs, GoPay tokenization, accessed 2026-12-19. https://docs.midtrans.com/reference/gopay-tokenization-1"],
    ["S69", "Shopify Help Center, frozen store, accessed 2026-12-19. https://help.shopify.com/en/manual/your-account/frozen-store"],
    ["S70", "XPND, PSE registration for digital companies, 2026, accessed 2026-12-19. https://xpnd.co.id/guides/pse-registration-foreign-digital-companies-2026/"],
    ["S71", "Tilleke & Gibbins, Thailand's Payment Systems Act, accessed 2026-12-19. https://www.tilleke.com/insights/thailand-new-payment-systems-act"],
    ["S72", "Tilleke & Gibbins, PDPC notification on data breaches, accessed 2026-12-19. https://www.tilleke.com/insights/thailand-pdpc-notification-on-data-breaches/7/"],
    ["S73", "Biteship, platform partner page, accessed 2026-12-19. https://biteship.com/en/kolaborasi"],
    ["S74", "Mayar docs, affiliate feature, accessed 2026-12-19. https://docs.mayar.id/features/affiliate"],
    ["S75", "Meta CPM by country (third party): Adligator; Stackmatix 2026, accessed 2026-12-19. https://adligator.com/blog/meta-ads-cpm-by-country-benchmarks ; https://stackmatix.com/blog/facebook-ads-cpm-by-country-2026"],
    ["S76", "The Jakarta Post, how Indonesian sellers help each other in online groups, 2022-01-16. https://www.thejakartapost.com/culture/2022/01/16/online-groups-how-indonesian-digital-sellers-help-each-other-during-pandemic.html"],
    ["S77", "Tradelle pricing, Thailand (unverified), accessed 2026-12-19. https://www.tradelle.io/th/pricing/"],
    ["S78", "Quasa, Lynk.id and S.id fees (unverified), accessed 2026-12-19. https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan"],
    ["S79", "Salaries and on-costs: Payscale and levels.fyi (Bangkok); BPJS Ketenagakerjaan rates; Baker McKenzie on Thai social security, accessed 2026-12-19. https://www.payscale.com/research/TH/Job=Software_Engineer/Salary/93a044c8/Bangkok ; https://www.bpjsketenagakerjaan.go.id ; https://www.bakermckenzie.com/en/insight/publications/alerts/2025/12/thailand-higher-wage-base-for-ssf-contributions"],
    ["S80", "Company capital: XPND on PT PMA 2026; Tilleke on Thai minimum capital, accessed 2026-12-19. https://xpnd.co.id/regulatory/pt-pma-minimum-capital-2026/ ; https://www.tilleke.com/insights/updated-minimum-capital-provisions-foreign-companies-thailand/10/"],
    ["S81", "LINE Developers, Messaging API pricing; Relevant Audience, LINE OA pricing Thailand, accessed 2026-12-19. https://developers.line.biz/en/docs/messaging-api/pricing/ ; https://www.relevantaudience.com/social-media-marketing/line-oa-pricing-thailand/"],
    ["S82", "Meta, WhatsApp Business pricing, accessed 2026-12-19. https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"],
  ];
  const per = 20, pages = Math.ceil(S.length / per);
  const colW2 = (CW - 0.4) / 2;
  for (let p = 0; p < pages; p++) {
    const s = appx(`A11  Sources (${p + 1} of ${pages})`, "S1–S59 match [S#] in summary.md; S60–S82 come from docs/strategy notes (19 Dec 2026). Tags such as [TH1], [PM-S44] point to personas.md and payments.md. Gaps are sources not used in the deck");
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

// =====================================================================
// NEW IN V3: business model, payments, go-to-market, cost model
// =====================================================================

// A12 Plans and prices (two slides) -------------------------------------------
{
  const s = appx("A12  Plans and prices, and the marketplace comparison (1 of 2)", "Source: business-model.md 3 and 4a (our proposal, to test in interviews); market.md table 3a-2 (illustrative Shopee take rates); payments.md (PromptPay 1.65%, QRIS 0.7%). USD at ฿33.5 and Rp16,500");
  table(s, ["Plan", "Checkouts a month", "Thailand", "Indonesia", "About USD (TH / ID)", "What else you get"], [
    ["Free", "up to 15", "฿0", "Rp0", "0", "Store on our subdomain, small badge, QR and COD checkout, chat-order link"],
    ["Starter", "up to 150", "฿390", "Rp149,000", "11.6 / 9.0", "Custom domain, no badge, automatic payment matching, 1 staff account"],
    ["Pro", "up to 600", "฿890", "Rp349,000", "26.6 / 21.2", "Premium templates, 3 staff accounts, discount codes"],
    ["Growth", "up to 2,000", "฿1,890", "Rp749,000", "56.4 / 45.4", "10 staff accounts, priority support"],
    ["Above Growth", "each extra checkout", "฿0.90", "Rp300", "0.027 / 0.018", ""],
  ], { y: 1.9, colW: [1.4, 1.6, 1.0, 1.2, 1.5, 5.633], fontSize: 11, rowH: 0.4, highlight: [1] });
  table(s, ["150 orders a month", "Thailand (฿300 order)", "Indonesia (Rp100,000 order)"], [
    ["Marketplace take per order", "~15.3% in the rollback to ~20%: ฿46 to ฿60", "~21% before ads: about Rp21,000"],
    ["On the marketplace", "฿6,900 to ฿9,000 a month", "Rp3,150,000 a month"],
    ["On our Starter plan", "฿390 + ฿743 PromptPay fees = ฿1,133", "Rp149,000 + Rp105,000 QRIS fees = Rp254,000"],
    ["Our plan per order", "฿2.60 (0.9% of the order)", "Rp993 (1.0%)"],
  ], { y: 4.45, w: 8.2, colW: [2.3, 2.95, 2.95], fontSize: 11, rowH: 0.38, highlight: [2] });
  note(s, [
    { text: "Why these prices. ", options: { bold: true, color: K.navy } },
    { text: "Starter matches the pay threshold in the interview kit (M3). Limits follow personas: Ning 30 to 150 orders (Starter), Ploy a few hundred (Pro), Khun Pete more (Growth). Annual prepay: pay 10 months, get 12.", options: { breakLine: true } },
    { text: "Fair warning. ", options: { bold: true, color: K.navy } },
    { text: "The marketplace also brings buyers. The saving is real only for orders the seller already has.", options: {} },
  ], { x: M + 8.5, y: 4.45, w: CW - 8.5, h: 2.1, fontSize: 11, paraSpaceAfter: 6 });
}
{
  const s = appx("A12  Prices of other seller tools (2 of 2)", "Source: business-model.md 4b; competitors.md source keys [V28][V31][V40][I2][I4][I7a][I9][I12]; Tradelle and Lynk.id from third-party pages, unverified [S77][S78]");
  const half = (CW - 0.4) / 2;
  const hdr = ["Tool", "Country", "Price", "Pricing basis"];
  table(s, hdr, [
    ["LINE MyShop", "TH", "Free + 3% on payments", "% of sales"],
    ["LnwShop", "TH", "฿290 to ฿890 (฿242 to ฿742 annual)", "Flat"],
    ["Page365", "TH", "฿799 to ฿5,999", "Flat"],
    ["Tellsell", "TH", "Not found", "–"],
    ["Tradelle", "TH", "USD 32.50 for 500 orders (unverified)", "Order-capped"],
    ["Shopify Basic", "both", "฿690 to ฿790; Rp389k to Rp445k; +2% on third-party gateways", "Flat + %"],
    ["Wix", "both", "USD 17 to 159; no Wix Payments in SEA", "Flat"],
    ["Us (proposal)", "both", "Free; ฿390 to ฿1,890; Rp149k to Rp749k", "Checkouts a month"],
  ], { x: M, y: 1.9, w: half, colW: [1.4, 0.75, 2.6, half - 4.75], fontSize: 10, rowH: 0.42, highlight: [7] });
  table(s, hdr, [
    ["Mayar", "ID", "Free + 3% on physical goods; Business Rp349k", "% or flat"],
    ["Lynk.id", "ID", "Free + 5% + Rp5,000 per withdrawal; Pro ~Rp99k + 3% (unverified)", "% of sales"],
    ["Desty", "ID", "Store free; omnichannel Rp25 to Rp150 per order", "Per order"],
    ["Jubelio", "ID", "Rp150 per order; store free", "Per order"],
    ["Berdu", "ID", "Rp75k to Rp795k", "Flat"],
    ["OrderOnline", "ID", "Rp149k to Rp499k + 1 to 3% on e-payments", "Flat + %"],
    ["Sirclo", "ID", "No small-seller price (enterprise now)", "–"],
  ], { x: M + half + 0.4, y: 1.9, w: half, colW: [1.4, 0.75, 2.6, half - 4.75], fontSize: 10, rowH: 0.42 });
  note(s, "Where we sit: priced like the local flat-fee builders at the low end, no cut of sales, cheaper than Shopify. Per-order pricing exists today only in operations tools (Jubelio, Desty), not in store builders: sellers have no habit of it yet.", { x: M, y: 6.15, w: CW, h: 0.6, fontSize: 11 });
}

// A13 Checkout definition and overage -------------------------------------------
{
  const s = appx("A13  What counts as a checkout, and the overage rule", "Source: business-model.md 2, 3a, 3b (our proposal). Take App and Wix auto-upgrade complaints: competitors.md");
  table(s, ["Case", "Counted?", "When"], [
    ["Paid online (QRIS, PromptPay, card, e-wallet, virtual account)", "Yes", "When the payment firm confirms (webhook)"],
    ["Bank transfer matched to the order", "Yes", "When matched"],
    ["COD order", "Yes", "At WhatsApp or LINE reconfirmation, not delivery"],
    ["COD refused or returned", "Credited back", "Next month; capped at 20% of COD checkouts"],
    ["Cancelled before shipping, within 7 days", "Credited back", ""],
    ["Unpaid order that expires; abandoned cart; test order", "No", ""],
    ["Manual \"record only\" order typed in by the seller", "No, free", "Keeps all orders in one place"],
    ["Manual order paid through our QR or link", "Yes", "When paid"],
    ["Refund after payment", "Still counted", "The checkout happened"],
  ], { y: 1.9, w: 7.6, colW: [3.6, 1.2, 2.8], fontSize: 10, rowH: 0.42, highlight: [0] });
  const x = M + 7.9, w = CW - 7.9;
  card(s, x, 1.9, w, 4.65, K.canvas);
  txt(s, "Overage and usage", { x: x + 0.25, y: 2.05, w: w - 0.5, h: 0.4, fontSize: 14, bold: true });
  txt(s, [
    { text: "We never stop a checkout. A store over its limit keeps selling.", options: { bullet: true, breakLine: true } },
    { text: "Extra checkouts cost ฿3 / Rp1,000 each, and a month never costs more than the next plan up. Example: Starter with 200 checkouts pays ฿390 + 50 × ฿3 = ฿540.", options: { bullet: true, breakLine: true } },
    { text: "After two months over the limit, we suggest the next plan. No upgrade without the seller's yes.", options: { bullet: true, breakLine: true } },
    { text: "Free plan over 15: the store stays online; buyers can still order by chat; payment matching asks for an upgrade.", options: { bullet: true, breakLine: true } },
    { text: "Usage bar on the dashboard (\"112 of 150 this month\"), a LINE or WhatsApp message at 80% and 100%, and a monthly statement of counted checkouts.", options: { bullet: true } },
  ], { x: x + 0.25, y: 2.5, w: w - 0.5, h: 3.9, fontSize: 11, paraSpaceAfter: 6 });
}

// A14 Collecting our fee -------------------------------------------------------
{
  const s = appx("A14  How we collect our fee, and what happens when a seller doesn't pay", "Source: business-model.md 6 [S61][S66][S67][S68][S69]; Xendit Recurring fee about Rp2,500 per plan a month is unverified. Collection cost and unpaid share are our estimates");
  table(s, ["Method", "Thailand", "Indonesia", "Automatic?"], [
    ["Card auto-charge", "Stripe Billing or Omise", "Xendit Recurring, Midtrans", "Yes"],
    ["E-wallet auto-debit", "Not confirmed", "Xendit; Midtrans GoPay (needs enabling)", "Yes"],
    ["Bank direct debit", "Not researched", "Xendit; DOKU (BRI)", "Yes"],
    ["QR invoice each month", "PromptPay invoice (Stripe send_invoice)", "QRIS invoice", "No, seller pays by hand"],
    ["Annual prepay", "Yes: 10 months for 12", "Yes: 10 months for 12", "Once a year"],
  ], { y: 1.9, w: 7.3, colW: [1.7, 2.2, 2.2, 1.2], fontSize: 10, rowH: 0.42 });
  note(s, [
    { text: "Recommendation. ", options: { bold: true, color: K.navy } },
    { text: "Thailand: PromptPay invoice by LINE as the default, card auto-pay as the option. Indonesia: Xendit Recurring (our company is registered, so its rule on individuals does not affect us), QRIS invoice as fallback. Push annual prepay in both. Modelled cost: 2.5% + $0.10 per paying seller a month; 5% of fees never paid.", options: {} },
  ], { x: M, y: 4.6, w: 7.3, h: 1.9, fontSize: 11 });
  table(s, ["Day after due date", "What happens"], [
    ["0", "Invoice by LINE or WhatsApp and email; one tap to pay"],
    ["3 and 7", "Reminders"],
    ["1 to 14", "Store stays fully online; banner in the editor"],
    ["15 to 30", "Store keeps taking orders; editor read-only; paid features pause"],
    ["31", "Store moves to Free plan limits (15 checkouts)"],
    ["90", "Data kept; pay to restore everything"],
  ], { x: M + 7.6, y: 1.9, w: CW - 7.6, colW: [1.3, CW - 7.6 - 1.3], fontSize: 10, rowH: 0.42, highlight: [2] });
  note(s, "Shopify freezes an overdue store with no grace period and may close it after 60 days [S69]. Small sellers live off their store, so our rule is softer.", { x: M + 7.6, y: 4.95, w: CW - 7.6, h: 1.0, fontSize: 11 });
}

// A15 Three ways money can flow ----------------------------------------------------
{
  const s = appx("A15  Three ways buyer money can flow, and what we do at each stage", "Source: payments-partnership.md 1 and 2; payments.md 3.1; Stripe Connect TH pricing [S60]; xenPlatform fee about IDR 25,000 per active sub-account is unverified [S63]. Licence rows need a lawyer's opinion");
  table(s, ["", "A. Seller's own payment account", "B. Sub-account under a licensed partner", "C. We hold the money"], [
    ["Who holds the money", "The payment firm, in the seller's account", "The partner, in the seller's sub-account", "Us"],
    ["Licence for us", "Low risk; legal opinion per country", "Low to medium; the partner holds the licence", "High: PJP licence (ID), Thai licence"],
    ["Seller's effort", "Highest: unregistered sellers drop out", "Lower: we start the checks or send a link", "Lowest"],
    ["Cost to us", "None", "Stripe TH: none on \"Stripe handles pricing\"; xenPlatform ~Rp25,000 a month (unverified)", "Full compliance team"],
    ["Chargebacks, refunds", "Seller", "Stripe direct charges: seller. Xendit: unconfirmed", "Us"],
    ["Verdict", { text: "Launch", options: { bold: true, color: K.blue } }, { text: "At about 1,000 stores", options: { bold: true } }, { text: "Rejected", options: { bold: true } }],
  ], { y: 1.9, colW: [1.9, 3.48, 3.48, 3.473], fontSize: 10, rowH: 0.42 });
  note(s, [
    { text: "Launch: ", options: { bold: true, color: K.navy } },
    { text: "TH: the seller's own PromptPay QR, matched through their Omise, Stripe TH or Pay Solutions account; transfer and COD as fallbacks. ID: QRIS and virtual accounts through the seller's own Midtrans or DOKU account; COD with WhatsApp reconfirmation.", options: { breakLine: true } },
    { text: "About 1,000 stores (Oct 2028 in the base case): ", options: { bold: true, color: K.navy } },
    { text: "TH: add Stripe Connect on \"Stripe handles pricing\" (no per-account fee to us). ID: add xenPlatform or DOKU Sub-Account only after written confirmation that individuals are accepted.", options: { breakLine: true } },
    { text: "We are a platform of independent stores, not a marketplace: ", options: { bold: true, color: K.navy } },
    { text: "each seller is the merchant of record, sets prices, ships, and handles refunds. We never hold buyer money and take no cut.", options: {} },
  ], { x: M, y: 5.05, w: CW, h: 1.75, fontSize: 11, paraSpaceAfter: 5 });
}

// A16 Partners (two slides) -----------------------------------------------------------
{
  const s = appx("A16  Payment partners: Indonesia (1 of 2)", "Source: payments-partnership.md 4a [S62][S63][S64][S65][S67][S68]; payments.md 4.2. Confidence: High = primary page, Low = unconfirmed");
  table(s, ["", "Xendit xenPlatform", "DOKU (incl. Sub-Account v2)", "Midtrans"], [
    ["Accepts individuals?", "Sub-accounts: unverified. Direct accounts refuse individuals (4 Dec 2026)", "DOKU Personal: yes. Sub-accounts: not stated", "Own account: yes. No platform product found"],
    ["ID checks", "We submit documents, or send an invitation link", "Liability depends on sub-account type (docs conflict)", "Midtrans's own checks"],
    ["Fee to seller", "QRIS rate not re-checked; fees come off the sub-account", "Not stated", "QRIS 0.7%"],
    ["Fee to us", "~IDR 25,000 per active sub-account a month (unverified)", "Not stated", "None"],
    ["Payout speed", "QRIS T+1", "Pending balance, then BI-FAST; can take over a day", "3+ business days"],
    ["Billing our own fee", "Xendit Recurring: cards, e-wallets, direct debit", "Card tokens, BRI direct debit", "Card subscriptions, GoPay tokenization"],
    ["Confidence", "Low to medium", "Low", "Medium (older data)"],
  ], { y: 1.9, colW: [2.0, 3.6, 3.5, 3.233], fontSize: 11, rowH: 0.55 });
}
{
  const s = appx("A16  Payment partners: Thailand (2 of 2)", "Source: payments-partnership.md 4b [S60][S61][S66]; payments.md (GR-S11). 2C2P platform product not researched");
  table(s, ["", "Stripe Connect TH", "Omise (Opn)", "2C2P", "xenPlatform TH"], [
    ["Accepts individuals?", "Individual account type exists", "Conditional", "Registered business or sales-led", "Listed in API; unconfirmed"],
    ["Fee to seller", "PromptPay 1.65%", "PromptPay 1.65%", "–", "–"],
    ["Fee to us", "None on \"Stripe handles pricing\"; else THB 60 per active account a month + 0.25% + THB 15 per payout", "platform_fee field exists; amounts not found", "–", "Unverified"],
    ["Billing our own fee", "Cards auto-charge; PromptPay by invoice only", "Cards; PromptPay recurring unconfirmed", "–", "–"],
    ["Liability", "Direct charges keep refunds and disputes with the seller", "Not researched", "–", "–"],
    ["Confidence", "High on fees, low on checks", "Low", "Not covered", "Low"],
  ], { y: 1.9, colW: [2.0, 3.6, 2.6, 2.0, 2.133], fontSize: 11, rowH: 0.6, highlight: [2] });
}

// A17 Payment flow diagram -----------------------------------------------------------
{
  const s = appx("A17  QR payment flow, step by step (seller's own account)", "Source: payments-partnership.md 3a to 3e. Same flow with a partner sub-account at about 1,000 stores: step 2 uses our platform key plus the seller's sub-account ID");
  const lanes = ["Buyer", "Seller's store (our platform)", "Seller's payment account", "Buyer's bank app", "Seller"];
  const lx = (i) => M + 1.1 + i * 2.55;
  const top = 1.85, bot = 6.55;
  lanes.forEach((l, i) => {
    const x = lx(i);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, nameIt({ x: x - 1.05, y: top, w: 2.1, h: 0.45, rectRadius: 0.08, fill: { color: i === 1 ? K.tint : K.canvas }, line: { color: K.rule, width: 1 } }, "lane"));
    txt(s, l, { x: x - 1.05, y: top, w: 2.1, h: 0.45, fontSize: 10, bold: true, align: "center", valign: "middle", color: i === 1 ? K.blue : K.navy });
    s.addShape(pres.shapes.LINE, nameIt({ x, y: top + 0.45, w: 0, h: bot - top - 0.45, line: { color: K.rule, width: 1, dashType: "dash" } }, "lifeline"));
  });
  const msgs = [
    [0, 1, "1  Tap \"Pay\" for order 1042"],
    [1, 2, "2  Create a QR for this order and amount"],
    [2, 1, "3  QR code and payment ID"],
    [1, 0, "4  Show QR (expires in 15 minutes)"],
    [0, 3, "5  Scan the QR and confirm"],
    [3, 2, "6  Pay into the seller's account"],
    [2, 1, "7  Signed message: payment ID paid"],
    [1, 2, "8  Re-check status: paid"],
    [1, 0, "9  Receipt: order 1042 paid"],
    [1, 4, "10  LINE or WhatsApp: order 1042 paid"],
    [4, 2, "11  Withdraw to own bank, in the payment firm's app"],
  ];
  const step = (bot - top - 0.75) / msgs.length;
  msgs.forEach(([a, b, label], i) => {
    const y = top + 0.75 + i * step;
    const x1 = lx(a), x2 = lx(b), left = Math.min(x1, x2), w = Math.abs(x2 - x1);
    const back = [2, 6].includes(i) || (a === 1 && b === 0);
    const col = i === 6 ? K.blue : K.navy;
    s.addShape(pres.shapes.LINE, nameIt({ x: left, y: y + 0.24, w, h: 0, flipH: x2 < x1, line: { color: col, width: 1.25, dashType: back ? "dash" : "solid", endArrowType: "triangle" } }, "msg"));
    txt(s, label, { x: left + 0.08, y: y - 0.02, w: Math.max(w, 2.4) - 0.1, h: 0.26, fontSize: 9, color: col, bold: i === 6 });
  });
  note(s, "Money stays in the seller's payment account; we never hold it.", { x: M + 0.05, y: 6.62, w: 8, h: 0.3, fontSize: 10, bold: true, color: K.navy });
}

// A18 Licences ----------------------------------------------------------------------------
{
  const s = appx("A18  Licences and registrations we need (confirm each with a local lawyer)", "Source: payments-partnership.md 5 [S70][S71][S72]; legal-setup.md; notes [S79][S80]. Tax rows are from general knowledge and unverified");
  table(s, ["", "Indonesia", "Thailand"], [
    ["Company", "A PT. Foreign-owned (PT PMA): IDR 2.5bn paid-up capital, locked 12 months", "Thai Co., Ltd. Foreign-majority: THB 2M capital; may need a Foreign Business Licence (unverified)"],
    ["Digital service registration", "PSE registration (Komdigi), required for all private operators. Free through OSS after an NIB. Sanction: access blocking", "No equivalent found"],
    ["Payment licence", "Not needed while we never hold money (Bank Indonesia PJP only if we did)", "Not needed under our reading of the Payment Systems Act B.E. 2560; the no-funds case is not confirmed: get a legal opinion"],
    ["Data protection", "PDP Law 27/2022. We are likely a processor for buyer data and a controller for seller data", "PDPA: tell the regulator within 72 hours of a breach"],
    ["Tax on our plan fees", "VAT on digital services (PMSE) if billed from abroad (unverified)", "e-Service VAT above THB 1.8M a year if billed from abroad (unverified)"],
  ], { y: 1.9, colW: [2.2, 5.07, 5.063], fontSize: 11, rowH: 0.62 });
  note(s, "Recommended setup: a local PT in Indonesia first, then a Thai company when the Thai lead joins (Jul 2027). Option kept open: a Singapore holding company if investors ask for it (legal-setup.md 1).", { x: M, y: 5.75, w: CW, h: 0.7, fontSize: 11 });
}

// A19 Fraud and trust ------------------------------------------------------------------------
{
  const s = appx("A19  Fraud and trust controls", "Source: payments-partnership.md 6 [S60][S63] (our proposal). Xendit charges a chargeback fee from 1 Oct 2026 even if the merchant wins (search summary)");
  table(s, ["Risk", "What we do (our proposal)", "Who is liable"], [
    ["Scam stores", "Phone code sign-up; payment firm's own checks before online payments switch on; daily payment cap for new stores for 30 days; \"Report this store\" in every footer; review within 24 hours", "The seller is the merchant; we act on reports and can suspend"],
    ["Card chargebacks", "Through the seller's own account or Stripe direct charges, so disputes land on the seller", "Seller (unconfirmed for xenPlatform)"],
    ["QR disputes and refunds", "Order record and payment ID in one place; \"refund pending\" state", "Seller"],
    ["Fake COD orders", "WhatsApp or LINE reconfirmation before shipping; buyer block list; COD limit per phone number", "Seller bears the return cost"],
    ["Seller identity", "TH: national ID or company number when online payments switch on. ID: KTP and NPWP at the sub-account stage", "Depends on DOKU sub-account type"],
    ["Account takeover", "WhatsApp login codes, passkeys, alerts when payout details change", "Us"],
    ["Prohibited goods", "Category list at sign-up; keyword scan on product titles", "Seller; we suspend on notice"],
  ], { y: 1.9, colW: [2.0, 7.3, 3.033], fontSize: 10, rowH: 0.58 });
}

// A20 Go-to-market channels --------------------------------------------------------------
{
  const s = appx("A20  Go-to-market: where sellers gather, and the first 100 per country", "Source: gtm.md 2 to 4 [S74][S75][S76]; market.md 3a-3. Member counts for Thai and Indonesian seller groups were not found. Costs per paying seller are our estimates");
  table(s, ["Source", "Sellers", "How", "Cost per paying seller"], [
    ["Design partners", "8", "Sellers from the 15 interviews who say yes to a prototype session", "~$50"],
    ["Waitlist and closed beta", "30", "Fee calculator sign-ups; 50 beta stores per country", "~$30"],
    ["Seller communities", "20", "Helpful posts; live Q&As with group admins", "~$50"],
    ["Coaches, course creators", "15", "20% of plan revenue for 12 months per seller they bring", "~$40 to $60"],
    ["Referrals", "10", "One free month for both sellers", "~$35"],
    ["Payment, courier partners", "10", "Joint webinar, directory listing", "~$30"],
    ["Local-language content", "7", "TikTok and YouTube how-tos, blog", "~$40"],
    ["Paid ads (test)", "–", "$1,500 a month per country from launch; keep only if payback < 6 months", "~$100"],
  ], { y: 1.9, w: 8.1, colW: [2.1, 0.8, 3.9, 1.3], fontSize: 10, rowH: 0.47, highlight: [1] });
  const x = M + 8.4, w = CW - 8.4;
  card(s, x, 1.9, w, 4.65, K.canvas);
  txt(s, "Where they gather", { x: x + 0.25, y: 2.05, w: w - 0.5, h: 0.4, fontSize: 14, bold: true });
  txt(s, [
    { text: "Facebook seller groups (a Thai operators group of about 8,000 to 9,000 members).", options: { bullet: true, breakLine: true } },
    { text: "LINE OpenChat (TH); Telegram and WhatsApp communities (ID).", options: { bullet: true, breakLine: true } },
    { text: "Seller coaches on YouTube and TikTok; \"kelas jualan online\" trainers.", options: { bullet: true, breakLine: true } },
    { text: "Payment and courier partners: Omise, Stripe, SHIPPOP; Midtrans, DOKU, Biteship.", options: { bullet: true, breakLine: true } },
    { text: "What works for local rivals: a free plan, built-in referrals or affiliates, and being where sellers chat. Paid ads are not visible for any of them.", options: { bullet: true } },
  ], { x: x + 0.25, y: 2.5, w: w - 0.5, h: 3.9, fontSize: 11, paraSpaceAfter: 6 });
}

// A21 Funnel and launch sequence ----------------------------------------------------------
{
  const s = appx("A21  Funnel targets and launch sequence (base case)", "Source: gtm.md 5 and 6; roadmap.md (targets are our proposal; volumes are the base case). Full model: docs/strategy/cost-model.xlsx");
  table(s, ["Step", "Target", "Thailand, launch month", "Indonesia, launch month"], [
    ["Visit the landing page", "–", "~9,700", "~12,200"],
    ["Sign up", "4% of visits", "387 (200 organic + 187 ads)", "487 (300 organic + 187 ads)"],
    ["Publish a store", "40% of sign-ups", "155", "195"],
    ["First checkout within 30 days", "50% of published", "77", "97"],
    ["Pay within 60 days", "40% of those", "31", "39"],
    [{ text: "Sign-up to paying", options: { bold: true } }, { text: "8%", options: { bold: true } }, "", ""],
  ], { y: 1.9, w: 6.6, colW: [2.1, 1.4, 1.55, 1.55], fontSize: 10, rowH: 0.42, highlight: [5] });
  note(s, "Organic sign-ups grow 7% a month for 24 months. Monthly churn of paying sellers: 4% (our estimate; self-serve small-business software often runs 3 to 7%, unverified).", { x: M, y: 4.95, w: 6.6, h: 0.9, fontSize: 11 });
  table(s, ["When", "Stage", "Exit target"], [
    ["Jan to Mar 2027", "Phase 2: interviews and design; waitlist and fee calculator", "300 waitlist and 5+ design partners per country"],
    ["Apr to Sep 2027", "Phase 3: build; partner calls; Thai lead joins in Jul", "1,000 waitlist per country; 2 payment partners"],
    ["Oct to Dec 2027", "Closed beta: 50 founding sellers per country", "60% take a checkout; 30 commit to pay"],
    ["Jan 2028", "Public launch in both countries", "100 paying per country by Mar 2028"],
    ["Oct 2028", "Partner sub-accounts (about 1,000 stores)", "Written yes on individuals"],
  ], { x: M + 6.9, y: 1.9, w: CW - 6.9, colW: [1.35, 2.3, CW - 6.9 - 3.65], fontSize: 10, rowH: 0.5, highlight: [3] });
  note(s, "Lean case launches Apr 2028; fast case Dec 2027.", { x: M + 6.9, y: 5.0, w: CW - 6.9, h: 0.4, fontSize: 11 });
}

// A22 Cost model assumptions ----------------------------------------------------------------
{
  const s = appx("A22  Cost model: key assumptions (base case)", "Source: cost-model.md 3; salaries and on-costs [S79]; messaging rates [S81][S82] (third party for WhatsApp); everything else is our estimate. Full model: docs/strategy/cost-model.xlsx");
  table(s, ["Area", "Base value", "Source"], [
    ["Plans", "Starter ฿390 / Rp149,000; Pro ฿890 / Rp349,000; Growth ฿1,890 / Rp749,000; mix 70 / 22 / 8%", "business-model.md 3; mix our estimate"],
    ["Average price per paying seller", "$18.51 Thailand, $14.61 Indonesia", "Formula"],
    ["Sign-ups at launch, a month", "TH 200 organic + 187 ads; ID 300 + 187; organic +7% a month for 24 months", "gtm.md 6; our estimate"],
    ["Conversion and churn", "8% sign-up to paying; 4% monthly churn", "Our estimate"],
    ["Founding sellers", "50 per country; 60% pay at launch; 30% off for life", "gtm.md 4a"],
    ["Salaries", "Jakarta senior engineer IDR 25M, mid IDR 15M, designer IDR 16M, PM IDR 22M; Bangkok lead THB 60,000", "Salary sites; support and sales our estimate"],
    ["On-costs", "BPJS (capped) + THR in Indonesia; social security 5% capped at ฿875 + bonus in Thailand", "Notes; THR and bonus unverified"],
    ["Hosting", "$600 fixed + $0.60 per paying store; free stores at 25%", "tech-options.md 7"],
    ["Messages", "WhatsApp $0.0263 (ID); LINE ฿0.06 (TH); login codes $0.025 / $0.0113", "Notes (third party)"],
    ["Partner sub-accounts", "From Oct 2028 for 40% of paying sellers: ฿60 / Rp25,000 each a month", "payments-partnership.md 2"],
    ["Fee collection", "2.5% + $0.10 per paying seller; 5% never paid", "business-model.md 6"],
    ["Setup, go-to-market, buffer", "$21,600 company setup; ads $1,500, content $600, community $500 per country a month; 15% contingency", "legal-setup.md; gtm.md; brief"],
  ], { y: 1.85, colW: [2.4, 7.0, 2.933], fontSize: 10, rowH: 0.38 });
}

// A23 Monthly cost by phase ---------------------------------------------------------------------
{
  const s = appx("A23  Cost by phase (base case, US$, contingency included)", "Source: cost-model.xlsx, Costs tab (base case). Full model: docs/strategy/cost-model.xlsx");
  const P = [
    ["Phase 2: design + interviews", "Jan to Mar 2027", 3, 34678, 750, 0, 4850, 3860, 6621, 50758],
    ["Phase 3: build", "Apr to Sep 2027", 6, 93098, 1500, 0, 21700, 480, 17517, 134295],
    ["Closed beta", "Oct to Dec 2027", 3, 57898, 2145, 0, 4050, 7600, 10754, 82447],
    ["Launch year 1", "2028", 12, 256276, 18246, 1659, 16200, 92852, 57785, 443018],
    ["Launch year 2", "2029", 12, 289363, 38313, 12208, 16200, 89874, 66894, 512851],
  ];
  const f = (v) => "$" + Math.round(v).toLocaleString("en-US");
  table(s, ["Phase", "Months", "Team", "Hosting", "Payment partners", "Setup, admin", "Go-to-market", "Contingency", "Total", "Per month"],
    P.map(([p, m, n, ...v]) => [p + " (" + m + ")", String(n), ...v.map(f), f(v[6] / n)]),
    { y: 1.9, colW: [3.0, 0.75, 1.15, 0.95, 1.15, 1.0, 1.15, 1.1, 1.05, 1.033], fontSize: 10, rowH: 0.45 });
  slot(s, "phasecost", M, 4.75, 7.4, 1.85);
  note(s, [
    { text: "Until the lowest cash point (Jul 2030): ", options: { bold: true, color: K.navy } },
    { text: "team $914k, go-to-market $253k, contingency $204k, hosting $97k, setup $72k, payment partners $26k: $1.57M spent, $712k earned, $855k needed.", options: {} },
  ], { x: M + 7.7, y: 4.85, w: CW - 7.7, h: 1.6, fontSize: 11 });
}

// A24 Scenarios -------------------------------------------------------------------------------
{
  const s = appx("A24  Scenarios: lean, base and fast", "Source: cost-model.xlsx, Assumptions (levers) and Scenarios tabs. Choose the scenario in Assumptions!B5. Full model: docs/strategy/cost-model.xlsx");
  table(s, ["Lever", "Lean", "Base", "Fast"], [
    ["Closed beta starts", "Jan 2028", "Oct 2027", "Sep 2027"],
    ["Public launch", "Apr 2028", "Jan 2028", "Dec 2027"],
    ["Beta sellers per country", "30", "50", "80"],
    ["Organic sign-ups at launch (TH / ID)", "150 / 200", "200 / 300", "250 / 400"],
    ["Organic growth a month", "6%", "7%", "9%"],
    ["Ads per country a month", "$500", "$1,500", "$4,000"],
    ["Sign-up to paying", "8%", "8%", "9%"],
    ["Monthly churn", "4%", "4%", "3.5%"],
    ["Team at launch", "9", "13", "17"],
  ], { y: 1.9, w: 5.6, colW: [2.6, 1.0, 1.0, 1.0], fontSize: 10, rowH: 0.4, highlight: [] });
  table(s, ["Result", "Lean", "Base", "Fast"], [
    ["Money to prepare (lowest cash point)", "$750,967", "$855,082", "$804,840"],
    ["Lowest cash point", "Sep 2031", "Jul 2030", "Aug 2029"],
    ["Break-even month", "Oct 2031", "Aug 2030", "Sep 2029"],
    ["Months from launch to break-even", "43", "32", "22"],
    ["Paying sellers needed to break even", "1,828", "3,250", "3,947"],
    ["Paying sellers 24 months after launch", "1,199", "2,200", "5,024"],
    ["Monthly net revenue then", "$19.5k", "$35.7k", "$81.5k"],
    ["Burn in month 1 / launch month", "$18.4k / $36.0k", "$21.9k / $45.9k", "$21.9k / $53.4k"],
    ["Runway on $800,000", "Lasts", "34 months", "30 months"],
  ], { x: M + 5.9, y: 1.9, w: CW - 5.9, colW: [2.85, 1.2, 1.2, CW - 5.9 - 5.25], fontSize: 10, rowH: 0.4 });
  note(s, "Base in Rupiah and Baht: Rp14.11bn or ฿28.65M to prepare. Recommendation: plan for the base case and raise about $1.0M (base plus 3 to 4 months of launch burn). Test: sign-up to paying at 6% instead of 8% raises the base need to $1.11M and moves break-even 15 months later.", { x: M, y: 6.2, w: CW, h: 0.6, fontSize: 11 });
}

// A25 Unit economics ------------------------------------------------------------------------------
{
  const s = appx("A25  Unit economics per paying seller (US$ a month, base case)", "Source: cost-model.xlsx, Unit economics tab. Support = one support person's cost ÷ sellers per person. Full model: docs/strategy/cost-model.xlsx");
  const U = [
    ["Plan price", 11.64, 26.57, 56.42, 9.03, 21.15, 45.39],
    ["Hosting, email, login codes", 1.15, 1.20, 1.34, 1.26, 1.31, 1.45],
    ["Unpaid fees (5%)", 0.58, 1.33, 2.82, 0.45, 1.06, 2.27],
    ["Cost to collect our fee", 0.38, 0.73, 1.44, 0.31, 0.60, 1.18],
    ["Partner sub-account fee (40% of sellers)", 0.72, 0.72, 0.72, 0.61, 0.61, 0.61],
    ["Support", 2.24, 2.24, 2.24, 1.41, 1.41, 1.41],
    ["Cost to serve", 5.06, 6.21, 8.55, 4.04, 4.98, 6.91],
    ["Gross margin", 6.58, 20.35, 47.86, 4.99, 16.17, 38.48],
  ];
  const pct = ["57%", "77%", "85%", "55%", "76%", "85%"];
  table(s, ["", "TH Starter", "TH Pro", "TH Growth", "ID Starter", "ID Pro", "ID Growth"],
    [...U.map(([l, ...v]) => [l, ...v.map((x) => "$" + x.toFixed(2))]), ["Gross margin %", ...pct]],
    { y: 1.9, w: 8.0, colW: [2.6, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9], fontSize: 10, rowH: 0.4, highlight: [8] });
  table(s, ["Blended (12 months after launch)", "Value"], [
    ["Net revenue per paying seller", "$16.14"],
    ["Cost to serve", "$5.92"],
    ["Contribution", "$10.22"],
    ["Cost to acquire one paying seller", "$86"],
    ["Payback", "8.4 months"],
    ["Lifetime value (contribution ÷ 4% churn)", "$256"],
    ["Lifetime value ÷ cost to acquire", "3.0x"],
  ], { x: M + 8.3, y: 1.9, w: CW - 8.3, colW: [2.75, CW - 8.3 - 2.75], fontSize: 10, rowH: 0.4, highlight: [4] });
  note(s, "Starter carries most sellers and the thinnest margin, because support costs the same on every plan. The chat automation add-on (฿149 for 500 LINE messages; Rp99,000 for 150 WhatsApp messages) is priced above its message cost.", { x: M, y: 6.2, w: CW, h: 0.6, fontSize: 11 });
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
