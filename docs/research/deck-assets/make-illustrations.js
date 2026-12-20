// Builds the Phase 1 deck illustrations (v2 and v3) as SVG, then PNG at 2x.
// One style: flat shapes, navy outline (3px), rounded joins, deck colours only.
// Run: node docs/research/deck-assets/make-illustrations.js
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT = __dirname;
const C = {
  navy: "#02093a", blue: "#0075de", tint: "#e6f3fe", warm: "#615d59",
  muted: "#757575", canvas: "#f6f5f4", peach: "#f6d5b8", white: "#ffffff",
};
const SW = 3; // one line weight for every drawing
const FONT = "Inter, Helvetica, Arial, sans-serif";
const st = `stroke="${C.navy}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const text = (x, y, s, size = 18, fill = C.navy, weight = 600, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

// ---------- reusable pieces ----------
function person(cx, cy, s = 1, hair = "bob", shirt = C.blue) {
  // cx,cy = head centre
  const r = 22 * s;
  let h = "";
  // body
  h += `<path d="M ${cx - 38 * s} ${cy + 92 * s} Q ${cx - 38 * s} ${cy + 34 * s} ${cx} ${cy + 34 * s} Q ${cx + 38 * s} ${cy + 34 * s} ${cx + 38 * s} ${cy + 92 * s} Z" fill="${shirt}" ${st}/>`;
  if (hair === "hijab") {
    h += `<path d="M ${cx - 30 * s} ${cy + 40 * s} Q ${cx - 34 * s} ${cy - 30 * s} ${cx} ${cy - 30 * s} Q ${cx + 34 * s} ${cy - 30 * s} ${cx + 30 * s} ${cy + 40 * s} Z" fill="${C.warm}" ${st}/>`;
    h += `<circle cx="${cx}" cy="${cy + 2 * s}" r="${r * 0.85}" fill="${C.peach}" ${st}/>`;
  } else {
    if (hair === "long") h += `<path d="M ${cx - 27 * s} ${cy + 34 * s} L ${cx - 27 * s} ${cy - 4 * s} Q ${cx} ${cy - 34 * s} ${cx + 27 * s} ${cy - 4 * s} L ${cx + 27 * s} ${cy + 34 * s} Z" fill="${C.navy}" ${st}/>`;
    if (hair === "bun") h += `<circle cx="${cx}" cy="${cy - 26 * s}" r="${11 * s}" fill="${C.navy}" ${st}/>`;
    h += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.peach}" ${st}/>`;
    if (hair === "bob" || hair === "long" || hair === "bun")
      h += `<path d="M ${cx - r - 1} ${cy + (hair === "bob" ? 8 : 2) * s} Q ${cx - r - 2} ${cy - r - 4 * s} ${cx} ${cy - r - 2 * s} Q ${cx + r + 2} ${cy - r - 4 * s} ${cx + r + 1} ${cy + (hair === "bob" ? 8 : 2) * s} Q ${cx + 6 * s} ${cy - 12 * s} ${cx - r - 1} ${cy + (hair === "bob" ? 8 : 2) * s} Z" fill="${C.navy}" ${st}/>`;
    if (hair === "short")
      h += `<path d="M ${cx - r} ${cy - 2 * s} Q ${cx - r} ${cy - r - 6 * s} ${cx} ${cy - r - 4 * s} Q ${cx + r} ${cy - r - 6 * s} ${cx + r} ${cy - 2 * s} Q ${cx} ${cy - 14 * s} ${cx - r} ${cy - 2 * s} Z" fill="${C.warm}" ${st}/>`;
  }
  // smile + eyes
  h += `<circle cx="${cx - 7 * s}" cy="${cy + 3 * s}" r="${2 * s}" fill="${C.navy}"/><circle cx="${cx + 7 * s}" cy="${cy + 3 * s}" r="${2 * s}" fill="${C.navy}"/>`;
  h += `<path d="M ${cx - 6 * s} ${cy + 11 * s} Q ${cx} ${cy + 16 * s} ${cx + 6 * s} ${cy + 11 * s}" fill="none" ${st}/>`;
  return h;
}

function awning(x, y, w, h, n, colA, colB) {
  let s = "";
  const sw = w / n;
  for (let i = 0; i < n; i++) {
    s += `<path d="M ${x + i * sw} ${y} L ${x + (i + 1) * sw} ${y} L ${x + (i + 1) * sw} ${y + h} Q ${x + i * sw + sw / 2} ${y + h + 12} ${x + i * sw} ${y + h} Z" fill="${i % 2 ? colB : colA}" ${st}/>`;
  }
  return s;
}

function phone(x, y, w, h, inner) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${C.white}" ${st}/>` +
    `<rect x="${x + w / 2 - 22}" y="${y + 12}" width="44" height="7" rx="3.5" fill="${C.navy}"/>` + inner;
}

// ---------- 1. cover ----------
function cover() {
  let b = `<circle cx="300" cy="260" r="230" fill="${C.peach}"/>`;
  // marketplace app card behind, left
  b += `<rect x="70" y="150" width="190" height="250" rx="18" fill="${C.canvas}" ${st}/>`;
  b += `<rect x="70" y="150" width="190" height="46" rx="18" fill="${C.muted}" ${st}/>`;
  b += text(165, 181, "Marketplace", 18, C.white);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    const x = 88 + c * 82, y = 212 + r * 90;
    b += `<rect x="${x}" y="${y}" width="72" height="76" rx="8" fill="${C.white}" ${st}/>`;
    b += `<rect x="${x + 10}" y="${y + 10}" width="52" height="34" rx="4" fill="${C.canvas}" stroke="${C.muted}" stroke-width="2"/>`;
    b += `<rect x="${x + 10}" y="${y + 54}" width="36" height="7" rx="3.5" fill="${C.muted}"/>`;
  }
  // phone with own shop
  b += phone(290, 60, 230, 410, "");
  b += awning(310, 100, 190, 34, 5, C.blue, C.white);
  b += `<rect x="310" y="152" width="190" height="16" rx="8" fill="${C.navy}"/>`;
  b += text(405, 165, "My Shop", 13, C.white, 700);
  // hero product
  b += `<rect x="310" y="182" width="190" height="110" rx="12" fill="${C.tint}" ${st}/>`;
  b += `<circle cx="372" cy="238" r="30" fill="${C.peach}" ${st}/>`;
  b += `<rect x="418" y="206" width="54" height="64" rx="10" fill="${C.white}" ${st}/>`;
  b += `<rect x="430" y="196" width="30" height="14" rx="4" fill="${C.navy}"/>`;
  // two cards
  for (let i = 0; i < 2; i++) {
    const x = 310 + i * 100;
    b += `<rect x="${x}" y="306" width="90" height="90" rx="10" fill="${C.white}" ${st}/>`;
    b += `<rect x="${x + 12}" y="318" width="66" height="40" rx="6" fill="${i ? C.peach : C.tint}"/>`;
    b += `<rect x="${x + 12}" y="368" width="44" height="8" rx="4" fill="${C.navy}"/>`;
  }
  // order button
  b += `<rect x="310" y="410" width="190" height="40" rx="20" fill="${C.blue}" ${st}/>`;
  b += text(405, 436, "Order in chat", 16, C.white, 700);
  // chat bubble pop
  b += `<path d="M 470 30 h 90 a 18 18 0 0 1 18 18 v 34 a 18 18 0 0 1 -18 18 h -60 l -20 16 l 2 -16 h -12 a 18 18 0 0 1 -18 -18 v -34 a 18 18 0 0 1 18 -18 z" fill="${C.white}" ${st}/>`;
  b += `<circle cx="490" cy="65" r="6" fill="${C.blue}"/><circle cx="512" cy="65" r="6" fill="${C.blue}"/><circle cx="534" cy="65" r="6" fill="${C.blue}"/>`;
  return svg(600, 500, b);
}

// ---------- 2. stay put ----------
function stay() {
  let b = "";
  // ground
  b += `<line x1="20" y1="330" x2="880" y2="330" ${st}/>`;
  // marketplace building (left)
  b += `<rect x="60" y="150" width="250" height="180" fill="${C.canvas}" ${st}/>`;
  b += awning(50, 110, 270, 44, 6, C.muted, C.white);
  b += text(185, 100, "Marketplace", 22);
  b += `<rect x="150" y="230" width="70" height="100" rx="6" fill="${C.white}" ${st}/>`;
  b += `<rect x="80" y="180" width="54" height="44" rx="6" fill="${C.white}" ${st}/><rect x="236" y="180" width="54" height="44" rx="6" fill="${C.white}" ${st}/>`;
  // fees going up badge
  b += `<rect x="236" y="20" width="120" height="58" rx="29" fill="${C.blue}" ${st}/>`;
  b += text(278, 59, "Fees", 20, C.white, 700);
  b += `<path d="M 322 62 L 322 34 M 310 46 L 322 34 L 334 46" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  // seller standing next to marketplace
  b += person(380, 222, 1.05, "bob", C.blue);
  b += `<line x1="358" y1="320" x2="358" y2="330" ${st}/><line x1="402" y1="320" x2="402" y2="330" ${st}/>`;
  // empty road towards own website (right)
  b += `<path d="M 470 330 L 600 330 L 700 260 L 640 260 Z" fill="${C.canvas}" stroke="none"/>`;
  b += `<path d="M 470 330 L 640 260 M 600 330 L 700 260" fill="none" stroke="${C.muted}" stroke-width="${SW}" stroke-linecap="round"/>`;
  b += `<path d="M 535 330 L 545 322 M 575 304 L 590 294 M 615 284 L 628 275 M 650 268 L 660 262" stroke="${C.muted}" stroke-width="${SW}" stroke-linecap="round"/>`;
  // own website, far and faint
  b += `<rect x="640" y="140" width="220" height="140" rx="12" fill="${C.white}" stroke="${C.muted}" stroke-width="${SW}" stroke-dasharray="10 8"/>`;
  b += `<line x1="640" y1="172" x2="860" y2="172" stroke="${C.muted}" stroke-width="${SW}" stroke-dasharray="10 8"/>`;
  b += `<circle cx="660" cy="156" r="5" fill="${C.muted}"/><circle cx="678" cy="156" r="5" fill="${C.muted}"/>`;
  b += text(750, 236, "Own website", 22, C.muted);
  return svg(900, 360, b);
}

// ---------- 3. chat to order, fake slip ----------
function chat() {
  let b = "";
  b += phone(20, 20, 250, 400, "");
  // buyer bubble
  b += `<rect x="40" y="70" width="170" height="54" rx="16" fill="${C.canvas}" ${st}/>`;
  b += text(54, 103, "2 shirts, size M?", 16, C.navy, 500, "start");
  // seller bubble
  b += `<rect x="80" y="140" width="170" height="54" rx="16" fill="${C.tint}" ${st}/>`;
  b += text(236, 173, "Transfer 590 pls", 16, C.navy, 500, "end");
  // buyer sends slip
  b += `<rect x="40" y="210" width="130" height="150" rx="16" fill="${C.canvas}" ${st}/>`;
  b += `<rect x="58" y="226" width="94" height="118" rx="6" fill="${C.white}" ${st}/>`;
  for (let i = 0; i < 4; i++) b += `<rect x="70" y="${244 + i * 18}" width="${i === 3 ? 40 : 70}" height="7" rx="3.5" fill="${C.muted}"/>`;
  b += `<rect x="70" y="318" width="46" height="12" rx="3" fill="${C.navy}"/>`;
  // "fake?" stamp
  b += `<g transform="rotate(-14 140 250)"><rect x="104" y="228" width="92" height="40" rx="20" fill="${C.blue}" ${st}/>` + text(150, 255, "fake?", 20, C.white, 700) + `</g>`;
  // arrow
  b += `<path d="M 300 220 L 370 220 M 352 204 L 372 220 L 352 236" fill="none" ${st}/>`;
  // handwritten order sheet
  b += `<rect x="400" y="80" width="200" height="270" rx="10" fill="${C.white}" ${st}/>`;
  b += `<rect x="400" y="80" width="200" height="40" rx="10" fill="${C.canvas}" ${st}/>`;
  b += text(500, 107, "Orders", 18);
  for (let i = 0; i < 6; i++) {
    const y = 146 + i * 34;
    b += `<rect x="420" y="${y - 12}" width="18" height="18" rx="4" fill="${i < 2 ? C.navy : C.white}" ${st}/>`;
    b += `<path d="M 452 ${y - 2} q 20 -10 40 0 t 40 0 t ${i % 2 ? 20 : 40} 0" fill="none" stroke="${C.muted}" stroke-width="${SW}" stroke-linecap="round"/>`;
  }
  return svg(620, 440, b);
}

// ---------- 4. flow icons (each 200x200) ----------
const icoBg = (fill = C.tint) => `<circle cx="100" cy="100" r="92" fill="${fill}"/>`;
const icons = {
  seller: () => svg(200, 200, `<defs><clipPath id="c"><circle cx="100" cy="100" r="92"/></clipPath></defs>` + icoBg() + `<g clip-path="url(#c)">` + person(100, 74, 1.25, "bob", C.blue) + `</g>`),
  store: () => svg(200, 200, icoBg() +
    `<rect x="40" y="62" width="120" height="96" rx="10" fill="${C.white}" ${st}/>` +
    awning(40, 50, 120, 26, 4, C.blue, C.white) +
    `<rect x="56" y="96" width="38" height="44" rx="6" fill="${C.peach}" ${st}/><rect x="106" y="96" width="38" height="44" rx="6" fill="${C.tint}" ${st}/>`),
  chat: () => svg(200, 200, icoBg() +
    `<path d="M 44 54 h 96 a 16 16 0 0 1 16 16 v 44 a 16 16 0 0 1 -16 16 h -60 l -24 20 l 4 -20 h -16 a 16 16 0 0 1 -16 -16 v -44 a 16 16 0 0 1 16 -16 z" fill="${C.white}" ${st}/>` +
    `<circle cx="70" cy="92" r="8" fill="${C.blue}"/><circle cx="96" cy="92" r="8" fill="${C.blue}"/><circle cx="122" cy="92" r="8" fill="${C.blue}"/>`),
  paid: () => svg(200, 200, icoBg() +
    `<path d="M 56 40 h 88 v 124 l -11 -8 l -11 8 l -11 -8 l -11 8 l -11 -8 l -11 8 l -11 -8 l -11 8 z" fill="${C.white}" ${st}/>` +
    `<rect x="72" y="62" width="56" height="8" rx="4" fill="${C.muted}"/><rect x="72" y="80" width="40" height="8" rx="4" fill="${C.muted}"/>` +
    `<circle cx="100" cy="122" r="22" fill="${C.blue}" ${st}/><path d="M 89 122 L 97 130 L 112 114" fill="none" stroke="${C.white}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
  courier: () => svg(200, 200, icoBg() +
    `<rect x="30" y="70" width="88" height="62" rx="6" fill="${C.white}" ${st}/>` +
    `<path d="M 118 86 h 30 l 22 24 v 22 h -52 z" fill="${C.blue}" ${st}/>` +
    `<path d="M 128 94 h 16 l 12 14 h -28 z" fill="${C.tint}" ${st}/>` +
    `<rect x="52" y="84" width="40" height="30" rx="4" fill="${C.peach}" ${st}/>` +
    `<circle cx="62" cy="138" r="13" fill="${C.navy}" ${st}/><circle cx="146" cy="138" r="13" fill="${C.navy}" ${st}/>`),
  // payment methods
  qr: () => {
    let s = icoBg() + `<rect x="50" y="50" width="100" height="100" rx="10" fill="${C.white}" ${st}/>`;
    const sq = (x, y) => `<rect x="${x}" y="${y}" width="28" height="28" rx="4" fill="${C.white}" ${st}/><rect x="${x + 8}" y="${y + 8}" width="12" height="12" fill="${C.navy}"/>`;
    s += sq(62, 62) + sq(110, 62) + sq(62, 110);
    [[110, 110], [126, 110], [118, 122], [110, 132], [130, 132], [98, 98]].forEach(([x, y]) => (s += `<rect x="${x}" y="${y}" width="9" height="9" fill="${C.blue}"/>`));
    return svg(200, 200, s);
  },
  bank: () => svg(200, 200, icoBg() +
    `<path d="M 40 80 L 100 44 L 160 80 Z" fill="${C.blue}" ${st}/>` +
    [58, 86, 114, 142].map((x) => `<rect x="${x - 8}" y="88" width="16" height="50" rx="3" fill="${C.white}" ${st}/>`).join("") +
    `<rect x="40" y="142" width="120" height="16" rx="4" fill="${C.white}" ${st}/>`),
  cash: () => svg(200, 200, icoBg() +
    `<rect x="36" y="76" width="118" height="66" rx="8" fill="${C.white}" ${st}/>` +
    `<rect x="46" y="62" width="118" height="66" rx="8" fill="${C.white}" ${st}/>` +
    `<circle cx="105" cy="95" r="18" fill="${C.blue}" ${st}/><rect x="58" y="90" width="14" height="10" rx="3" fill="${C.muted}"/><rect x="138" y="90" width="14" height="10" rx="3" fill="${C.muted}"/>`),
};

// spot icons for risks and actions
Object.assign(icons, {
  demand: () => svg(200, 200, icoBg() + // empty cart
    `<path d="M 40 58 h 20 l 16 64 h 70 l 14 -48 h -94" fill="none" ${st}/>` +
    `<path d="M 66 74 h 94 l -14 48 h -70 z" fill="${C.white}" ${st}/>` +
    `<circle cx="84" cy="146" r="10" fill="${C.navy}"/><circle cx="138" cy="146" r="10" fill="${C.navy}"/>` +
    `<path d="M 100 88 q 14 -14 22 0 q 4 10 -10 16 v 6" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="116" r="3.5" fill="${C.blue}"/>`),
  price: () => svg(200, 200, icoBg() +
    `<path d="M 50 60 L 104 60 L 156 112 L 110 158 L 50 98 Z" fill="${C.white}" ${st}/>` +
    `<circle cx="76" cy="84" r="9" fill="${C.tint}" ${st}/>` +
    `<path d="M 96 118 L 122 92" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/><circle cx="98" cy="98" r="6" fill="${C.blue}"/><circle cx="120" cy="114" r="6" fill="${C.blue}"/>`),
  rules: () => svg(200, 200, icoBg() + // scales
    `<line x1="100" y1="46" x2="100" y2="150" ${st}/><line x1="54" y1="64" x2="146" y2="64" ${st}/>` +
    `<path d="M 54 64 L 36 108 h 36 z" fill="${C.white}" ${st}/><path d="M 146 64 L 128 108 h 36 z" fill="${C.blue}" ${st}/>` +
    `<rect x="70" y="148" width="60" height="12" rx="4" fill="${C.white}" ${st}/>`),
  platform: () => svg(200, 200, icoBg() + // chain link
    `<rect x="34" y="80" width="78" height="40" rx="20" fill="none" ${st}/>` +
    `<rect x="88" y="80" width="78" height="40" rx="20" fill="none" stroke="${C.blue}" stroke-width="${SW + 2}"/>`),
  interviews: () => svg(200, 200, icoBg() +
    `<rect x="32" y="50" width="92" height="56" rx="16" fill="${C.white}" ${st}/><path d="M 52 106 l -6 18 l 22 -18" fill="${C.white}" ${st}/>` +
    `<rect x="78" y="96" width="92" height="56" rx="16" fill="${C.blue}" ${st}/><path d="M 150 152 l 6 18 l -22 -18" fill="${C.blue}" ${st}/>` +
    `<rect x="50" y="70" width="56" height="7" rx="3.5" fill="${C.muted}"/><rect x="96" y="116" width="56" height="7" rx="3.5" fill="${C.white}"/>`),
  email: () => svg(200, 200, icoBg() +
    `<rect x="38" y="58" width="124" height="86" rx="10" fill="${C.white}" ${st}/>` +
    `<path d="M 40 62 L 100 110 L 160 62" fill="none" ${st}/>` +
    `<circle cx="152" cy="62" r="16" fill="${C.blue}" ${st}/>`),
  apply: () => svg(200, 200, icoBg() +
    `<rect x="54" y="38" width="92" height="124" rx="10" fill="${C.white}" ${st}/>` +
    `<rect x="72" y="62" width="56" height="8" rx="4" fill="${C.muted}"/><rect x="72" y="80" width="40" height="8" rx="4" fill="${C.muted}"/>` +
    `<circle cx="100" cy="124" r="20" fill="${C.blue}" ${st}/><path d="M 90 124 L 97 131 L 111 117" fill="none" stroke="${C.white}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
  trials: () => svg(200, 200, icoBg() +
    `<circle cx="88" cy="88" r="38" fill="${C.white}" ${st}/><circle cx="88" cy="88" r="24" fill="${C.tint}" stroke="none"/>` +
    `<line x1="116" y1="116" x2="156" y2="156" stroke="${C.blue}" stroke-width="12" stroke-linecap="round"/>`),
  design: () => svg(200, 200, icoBg() +
    `<rect x="38" y="52" width="124" height="96" rx="10" fill="${C.white}" ${st}/>` +
    `<rect x="52" y="66" width="96" height="22" rx="4" fill="${C.tint}" ${st}/>` +
    `<rect x="52" y="98" width="44" height="36" rx="4" fill="${C.peach}" ${st}/><rect x="104" y="98" width="44" height="36" rx="4" fill="${C.blue}" ${st}/>`),
});

// ---------- 5. avatars ----------
const clip = (bg, body) => `<defs><clipPath id="c"><circle cx="100" cy="100" r="92"/></clipPath></defs><circle cx="100" cy="100" r="92" fill="${bg}"/><g clip-path="url(#c)">${body}</g><circle cx="100" cy="100" r="92" fill="none" ${st}/>`;
const avatars = {
  "avatar-ploy": () => svg(200, 200, clip(C.tint, person(100, 82, 1.35, "bob", C.blue))),
  "avatar-ning": () => svg(200, 200, clip(C.peach, person(100, 82, 1.35, "long", C.white))),
  "avatar-sekar": () => svg(200, 200, clip(C.tint, person(100, 82, 1.35, "bun", C.navy))),
  "avatar-rina": () => svg(200, 200, clip(C.peach, person(100, 82, 1.35, "hijab", C.blue))),
  "avatar-pete": () => svg(200, 200, clip(C.canvas, person(100, 82, 1.35, "short", C.warm))),
};

// ---------- 6. map ----------
function map() {
  const k = 16, X = (lon) => (lon - 92) * k, Y = (lat) => (22 - lat) * k;
  const poly = (pts, fill, stroke = C.navy) =>
    `<path d="M ${pts.map(([lo, la]) => `${X(lo).toFixed(1)} ${Y(la).toFixed(1)}`).join(" L ")} Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
  const G = C.canvas; // rest of SEA: warm canvas with a muted outline
  const grey = [
    [[92.2, 22], [99.5, 22], [100.1, 21.4], [100.1, 20.4], [98.5, 20.3], [97.5, 18.5], [97.6, 16.8], [98.5, 16.0], [98.2, 15.2], [98.4, 14.6], [99.1, 13.5], [99.2, 12.0], [98.7, 10.5], [98.5, 10.0], [98.1, 12.0], [97.7, 15.5], [97.2, 16.6], [96.0, 16.8], [95.2, 15.8], [94.3, 16.0], [94.5, 18.5], [93.2, 19.9], [92.3, 20.8]],
    [[100.1, 21.4], [101.8, 22], [102.5, 22], [103, 20.8], [104.3, 20.4], [104.0, 19.2], [105.0, 18.6], [106.5, 17.0], [107.6, 15.4], [107.5, 14.4], [106, 14.0], [105.6, 15.5], [104.8, 16.0], [104.0, 17.5], [103.0, 18.0], [102.1, 18.2], [101.0, 18.0], [101.2, 19.6], [100.5, 19.5], [100.1, 20.4]],
    [[102.5, 12.2], [103.0, 14.3], [105.2, 14.3], [106, 14.0], [107.5, 14.4], [107.5, 12.3], [106.4, 11.2], [105.1, 10.4], [104.4, 10.4], [103.1, 11.0]],
    [[102.5, 22], [106.7, 22], [107.8, 21.5], [106.6, 20.4], [105.7, 19.0], [106.5, 17.5], [107.5, 16.3], [108.8, 15.4], [109.3, 13.4], [109.2, 11.6], [108.0, 10.7], [106.8, 10.4], [105.1, 8.6], [104.8, 9.6], [104.4, 10.4], [105.1, 10.4], [106.4, 11.2], [107.5, 12.3], [107.5, 14.4], [107.6, 15.4], [106.5, 17.0], [105.0, 18.6], [104.0, 19.2], [104.3, 20.4], [103, 20.8]],
    [[100.1, 6.5], [101.1, 5.7], [102.1, 6.2], [103.4, 4.8], [103.4, 3.4], [104.2, 1.5], [103.5, 1.3], [102.0, 2.2], [101.3, 2.9], [100.6, 4.0], [100.3, 5.5]],
    [[109.6, 2.0], [111, 1.7], [113, 3.1], [114.2, 4.6], [115.5, 5.2], [116.8, 6.9], [117.7, 6.4], [119.2, 5.3], [118.3, 4.3], [117.6, 4.2], [115.6, 4.1], [114.8, 2.0], [114, 1.0], [112.5, 1.4], [111, 1.0]],
    [[120.0, 18.5], [122.2, 18.5], [122.0, 16.0], [121.5, 15.0], [122.1, 14.0], [124.1, 13.0], [123.0, 13.0], [121.7, 13.9], [120.9, 13.6], [120.6, 14.6], [119.8, 15.6], [120.4, 16.5]],
    [[122, 7], [123, 8.5], [124.8, 8.9], [125.5, 9.8], [126.5, 8.3], [126.3, 6.3], [125.3, 5.6], [124.0, 6.5], [123.3, 7.5], [122.1, 6.9]],
    [[122.4, 11.8], [123.2, 10.6], [124.0, 10.0], [125.2, 10.8], [125.6, 12.4], [124.4, 12.4], [123.2, 12.0]],
    [[117.2, 8.4], [118.0, 8.6], [119.6, 10.6], [119.4, 11.2], [118.6, 10.2]],
    [[141, -2.6], [144.5, -3.8], [146, -5.5], [147.5, -6.2], [148, -8], [150.5, -10.5], [147, -10.2], [145, -7.8], [143.4, -8.3], [143, -9.0], [141, -9.1]],
    [[108.6, 19.2], [110.0, 20.1], [111.0, 19.6], [110.2, 18.4], [109.0, 18.4]],
  ];
  const th = [[97.5, 18.5], [98.5, 20.3], [100.1, 20.4], [100.5, 19.5], [101.2, 19.6], [101.0, 18.0], [102.1, 18.2], [103.0, 18.0], [104.0, 17.5], [104.8, 16.0], [105.6, 15.5], [105.2, 14.3], [103.0, 14.3], [102.5, 12.2], [102.0, 12.4], [100.9, 12.7], [100.9, 13.5], [100.0, 13.4], [99.2, 10.5], [99.3, 9.2], [100.3, 8.4], [100.5, 7.2], [101.0, 6.9], [102.1, 6.2], [101.1, 5.7], [100.1, 6.5], [99.7, 6.9], [98.5, 8.0], [98.3, 9.0], [98.7, 10.5], [99.2, 12.0], [99.1, 13.5], [98.4, 14.6], [98.2, 15.2], [98.5, 16.0], [97.6, 16.8]];
  const id = [
    [[95.3, 5.6], [97.5, 5.2], [100.3, 2.7], [101.5, 2.0], [103.5, 0.5], [104.5, -1.0], [106.0, -3.2], [105.9, -5.8], [104.5, -5.9], [102.3, -4.0], [101.0, -2.5], [100.3, -0.8], [99.0, 0.5], [98.6, 1.7], [97.0, 3.2], [95.5, 4.5]],
    [[105.2, -6.8], [106.0, -5.9], [108.5, -6.4], [110.5, -6.8], [112.6, -6.9], [114.5, -7.7], [114.4, -8.7], [112, -8.4], [110, -8.1], [108, -7.8], [106.4, -7.4]],
    [[109.0, 1.0], [109.6, 2.0], [111, 1.0], [112.5, 1.4], [114, 1.0], [114.8, 2.0], [115.6, 4.1], [117.6, 4.2], [117.6, 3.6], [118.0, 2.3], [119.0, 0.9], [117.6, 0.4], [117.5, -0.8], [116.6, -1.5], [116.2, -3.8], [114.6, -4.1], [113, -3.2], [111.7, -3.0], [110.2, -2.9], [110.1, -1.7], [109.0, -0.3]],
    [[118.9, -3.0], [119.5, -5.6], [120.4, -5.5], [120.4, -3.0], [121.2, -2.8], [122.2, -4.6], [123.2, -4.1], [121.6, -1.8], [123.3, -1.0], [121.0, -0.8], [120.3, 0.6], [121.0, 1.2], [124.5, 1.0], [125.1, 1.6], [124.5, 0.4], [120.8, 0.3], [119.8, -0.2], [119.4, -1.0]],
    [[131, -0.9], [132.5, -0.4], [134.1, -0.9], [135, -3.3], [137.7, -1.5], [141, -2.6], [141, -9.1], [139.5, -8.1], [138, -8.4], [137.6, -7.5], [138.6, -6.8], [137.8, -5.2], [135.3, -4.4], [133.5, -4.0], [132.8, -4.0], [132.0, -2.8], [133.2, -2.2], [131.9, -1.6]],
    [[115.0, -8.1], [115.7, -8.4], [115.2, -8.8]],
    [[116.0, -8.3], [116.7, -8.3], [116.5, -8.9]],
    [[116.8, -8.5], [119.0, -8.2], [118.8, -8.8], [117.0, -9.0]],
    [[119.8, -8.4], [123.0, -8.2], [122.8, -8.8], [120.0, -8.9]],
    [[127.4, 1.7], [128.6, 1.4], [128.0, 0.2], [127.5, -0.6], [127.6, 0.9]],
    [[126.0, -3.1], [127.2, -3.2], [126.8, -3.8], [126.0, -3.6]],
    [[128.0, -3.0], [130.8, -3.0], [130.6, -3.9], [128.3, -3.6]],
    [[124.0, -9.3], [125.1, -9.0], [123.6, -10.3]],
  ];
  let b = grey.map((p) => poly(p, G, C.muted)).join("");
  b += poly(th, C.blue);
  b += id.map((p) => poly(p, C.blue)).join("");
  return svg(Math.round(X(151)), Math.round(Y(-11)), b);
}

// ---------- 7. money flow ----------
function money() {
  let b = "";
  // buyer
  b += `<circle cx="90" cy="170" r="82" fill="${C.tint}"/>` + person(90, 148, 1.15, "short", C.white);
  b += text(90, 290, "Customer", 20);
  // seller
  b += `<circle cx="610" cy="170" r="82" fill="${C.peach}"/>` + person(610, 148, 1.15, "bob", C.blue);
  b += text(610, 290, "Seller", 20);
  // direct arrow (blue)
  b += `<path d="M 190 180 L 500 180" stroke="${C.blue}" stroke-width="10" stroke-linecap="round"/>`;
  b += `<path d="M 482 156 L 512 180 L 482 204" fill="none" stroke="${C.blue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  // indirect route through us (grey, dashed, crossed out)
  b += `<path d="M 170 110 Q 250 30 310 34 M 390 34 Q 450 30 530 110" fill="none" stroke="${C.muted}" stroke-width="${SW + 1}" stroke-dasharray="10 9" stroke-linecap="round"/>`;
  b += `<rect x="310" y="10" width="80" height="48" rx="12" fill="${C.white}" stroke="${C.muted}" stroke-width="${SW}"/>`;
  b += text(350, 42, "Us", 20, C.muted);
  b += `<circle cx="226" cy="58" r="22" fill="${C.white}" ${st}/><path d="M 216 48 L 236 68 M 236 48 L 216 68" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/>`;
  b += `<circle cx="474" cy="58" r="22" fill="${C.white}" ${st}/><path d="M 464 48 L 484 68 M 484 48 L 464 68" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/>`;
  return svg(700, 310, b);
}


// ---------- 8. v3: monthly plan (buyer pays seller; seller pays us a plan) ----------
function plan() {
  let b = "";
  b += `<circle cx="90" cy="170" r="82" fill="${C.tint}"/>` + person(90, 148, 1.15, "short", C.white);
  b += text(90, 290, "Customer", 20);
  b += `<circle cx="380" cy="170" r="82" fill="${C.peach}"/>` + person(380, 148, 1.15, "bob", C.blue);
  b += text(380, 290, "Seller", 20);
  // customer -> seller: thick blue
  b += `<path d="M 186 170 L 270 170" stroke="${C.blue}" stroke-width="10" stroke-linecap="round"/>`;
  b += `<path d="M 254 148 L 282 170 L 254 192" fill="none" stroke="${C.blue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  // "Us" card with a checkout meter
  b += `<rect x="560" y="96" width="170" height="150" rx="16" fill="${C.white}" ${st}/>`;
  b += text(645, 134, "Us", 22);
  b += `<rect x="584" y="156" width="122" height="18" rx="9" fill="${C.canvas}" ${st}/>`;
  b += `<rect x="584" y="156" width="90" height="18" rx="9" fill="${C.blue}" ${st}/>`;
  b += text(645, 206, "112 / 150", 18, C.navy, 700);
  b += text(645, 230, "checkouts", 15, C.warm, 600);
  // seller -> us: thinner navy
  b += `<path d="M 470 170 L 540 170" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11"/>`;
  b += `<path d="M 530 160 L 544 170 L 530 180" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(760, 310, b);
}

// ---------- 9. v3 icons ----------
Object.assign(icons, {
  phone: () => svg(200, 200, icoBg() +
    `<rect x="62" y="34" width="76" height="132" rx="14" fill="${C.white}" ${st}/>` +
    `<rect x="88" y="44" width="24" height="5" rx="2.5" fill="${C.navy}"/>` +
    `<rect x="76" y="64" width="48" height="48" rx="6" fill="${C.tint}" ${st}/>` +
    `<rect x="84" y="72" width="12" height="12" fill="${C.navy}"/><rect x="104" y="72" width="12" height="12" fill="${C.navy}"/><rect x="84" y="92" width="12" height="12" fill="${C.navy}"/><rect x="106" y="94" width="8" height="8" fill="${C.blue}"/>` +
    `<rect x="76" y="126" width="48" height="16" rx="8" fill="${C.blue}" ${st}/>`),
  bell: () => svg(200, 200, icoBg() +
    `<path d="M 62 132 Q 70 120 70 96 Q 70 62 100 58 Q 130 62 130 96 Q 130 120 138 132 Z" fill="${C.white}" ${st}/>` +
    `<path d="M 88 140 Q 100 156 112 140" fill="none" ${st}/>` +
    `<circle cx="138" cy="62" r="18" fill="${C.blue}" ${st}/><path d="M 130 62 L 136 68 L 147 56" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  wallet: () => svg(200, 200, icoBg() +
    `<rect x="38" y="62" width="124" height="88" rx="12" fill="${C.white}" ${st}/>` +
    `<path d="M 50 62 L 126 40 L 134 62" fill="${C.peach}" ${st}/>` +
    `<rect x="116" y="92" width="46" height="28" rx="8" fill="${C.blue}" ${st}/><circle cx="130" cy="106" r="5" fill="${C.white}"/>`),
  community: () => svg(200, 200, `<defs><clipPath id="c"><circle cx="100" cy="100" r="92"/></clipPath></defs>` + icoBg() + `<g clip-path="url(#c)">` +
    person(58, 96, 0.7, "short", C.white) + person(142, 96, 0.7, "long", C.white) + person(100, 84, 0.85, "bob", C.blue) + `</g>`),
  coach: () => svg(200, 200, `<defs><clipPath id="c"><circle cx="100" cy="100" r="92"/></clipPath></defs>` + icoBg() + `<g clip-path="url(#c)">` +
    `<rect x="92" y="40" width="80" height="58" rx="8" fill="${C.white}" ${st}/><path d="M 104 84 L 122 66 L 136 78 L 160 54" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
    person(64, 92, 0.85, "bun", C.blue) + `</g>`),
  referral: () => svg(200, 200, icoBg() +
    `<rect x="52" y="84" width="96" height="70" rx="8" fill="${C.white}" ${st}/>` +
    `<rect x="44" y="66" width="112" height="24" rx="6" fill="${C.blue}" ${st}/>` +
    `<line x1="100" y1="66" x2="100" y2="154" ${st}/>` +
    `<path d="M 100 66 Q 80 36 70 52 Q 64 66 100 66 Q 136 66 130 52 Q 120 36 100 66" fill="${C.peach}" ${st}/>`),
  partner: () => svg(200, 200, icoBg() +
    `<circle cx="78" cy="100" r="40" fill="${C.white}" ${st}/>` +
    `<circle cx="122" cy="100" r="40" fill="${C.blue}" ${st}/>` +
    `<path d="M 100 67 A 40 40 0 0 1 100 133 A 40 40 0 0 1 100 67 Z" fill="${C.tint}" ${st}/>`),
  content: () => svg(200, 200, icoBg() +
    `<rect x="40" y="54" width="120" height="86" rx="12" fill="${C.white}" ${st}/>` +
    `<path d="M 88 78 L 120 97 L 88 116 Z" fill="${C.blue}" ${st}/>` +
    `<rect x="70" y="148" width="60" height="8" rx="4" fill="${C.navy}"/>`),
  flag: () => svg(200, 200, icoBg() +
    `<line x1="64" y1="40" x2="64" y2="164" ${st}/>` +
    `<path d="M 64 46 L 148 46 L 128 72 L 148 98 L 64 98 Z" fill="${C.blue}" ${st}/>`),
  rocket: () => svg(200, 200, icoBg() +
    `<path d="M 100 34 Q 136 62 128 124 L 72 124 Q 64 62 100 34 Z" fill="${C.white}" ${st}/>` +
    `<circle cx="100" cy="78" r="14" fill="${C.tint}" ${st}/>` +
    `<path d="M 72 104 L 52 132 L 74 126 Z" fill="${C.blue}" ${st}/><path d="M 128 104 L 148 132 L 126 126 Z" fill="${C.blue}" ${st}/>` +
    `<path d="M 86 128 Q 100 166 114 128 Z" fill="${C.peach}" ${st}/>`),
  slow: () => svg(200, 200, icoBg() +
    `<path d="M 40 150 L 160 150 M 40 150 L 40 46" fill="none" ${st}/>` +
    `<path d="M 50 136 L 86 112 L 114 118 L 150 102" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M 50 136 L 150 52" fill="none" stroke="${C.muted}" stroke-width="4" stroke-dasharray="6 8" stroke-linecap="round"/>`),
  meter: () => svg(200, 200, icoBg() +
    `<path d="M 40 128 A 60 60 0 0 1 160 128" fill="none" stroke="${C.white}" stroke-width="22" stroke-linecap="round"/>` +
    `<path d="M 40 128 A 60 60 0 0 1 160 128" fill="none" ${st}/>` +
    `<path d="M 40 128 A 60 60 0 0 1 128 76" fill="none" stroke="${C.blue}" stroke-width="10" stroke-linecap="round"/>` +
    `<line x1="100" y1="128" x2="132" y2="88" stroke="${C.navy}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="128" r="9" fill="${C.navy}"/>`),
  legal: () => svg(200, 200, icoBg() +
    `<rect x="56" y="38" width="88" height="120" rx="10" fill="${C.white}" ${st}/>` +
    `<rect x="72" y="60" width="56" height="7" rx="3.5" fill="${C.muted}"/><rect x="72" y="76" width="56" height="7" rx="3.5" fill="${C.muted}"/><rect x="72" y="92" width="36" height="7" rx="3.5" fill="${C.muted}"/>` +
    `<circle cx="124" cy="136" r="20" fill="${C.blue}" ${st}/><path d="M 116 136 L 122 142 L 133 130" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
});

// ---------- write ----------
const all = {
  "cover": cover, "stay": stay, "chat": chat, "map": map, "money": money, "plan": plan,
  ...Object.fromEntries(Object.entries(icons).map(([k, f]) => ["icon-" + k, f])),
  ...avatars,
};
(async () => {
  for (const [name, fn] of Object.entries(all)) {
    const s = fn();
    fs.writeFileSync(path.join(OUT, name + ".svg"), s);
    const w = Number(/width="(\d+)"/.exec(s)[1]);
    await sharp(Buffer.from(s), { density: 144 }).resize({ width: w * 2 }).png().toFile(path.join(OUT, "png", name + ".png"));
  }
  console.log("wrote", Object.keys(all).length, "illustrations");
})();
