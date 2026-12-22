// Colour sets from a palette (rules: docs/design/store-themes.md 3.3 and 3.4). Every text/background pair is fixed until it passes.
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const str = (r) => '#' + r.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase()
/** a mixed p (0..1) of the way toward b */
export const mix = (a, b, p) => str(hex(a).map((x, i) => x + (hex(b)[i] - x) * p))
const lum = (c) => { const [r, g, b] = hex(c).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
const toHsl = (c) => { const [r, g, b] = hex(c).map((x) => x / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)); const h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l] }
const fromHsl = ([h, s, l]) => { const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return str([f(0), f(8), f(4)].map((x) => x * 255)) }
export const light = (c, l) => { const h = toHsl(c); return fromHsl([h[0], h[1], l]) }
/** Moves lightness in small steps, away from the background, until every background passes. */
export function fix(c, bgs, min) {
  bgs = [].concat(bgs)
  const ok = (x) => bgs.every((b) => ratio(x, b) >= min)
  if (ok(c)) return c
  const [h, s, l0] = toHsl(c), dark = lum(bgs[0]) < 0.18
  for (let i = 1; i <= 40; i++) { const l = l0 + (dark ? 1 : -1) * i * 0.02; if (l < 0.03 || l > 0.98) break; const x = fromHsl([h, s, l]); if (ok(x)) return x }
  return null
}
const onButton = (bg, ink) => (ratio('#FFFFFF', bg) >= 4.5 ? '#FFFFFF' : ratio(ink, bg) >= 4.5 ? ink : null)
/** Button colour + label. White label first; dark label only on light colours. */
function button(c, page, ink) {
  let b = c, fixed = false
  if (ratio('#FFFFFF', b) < 4.5 && ratio('#FFFFFF', b) >= 2.6) { b = fix(b, '#FFFFFF', 4.5) ?? b; fixed = true }
  if (ratio(b, page) < 3) { const x = fix(b, page, 3); if (x) { b = x; fixed = true } }
  let t = onButton(b, ink)
  if (!t) { b = fix(b, '#FFFFFF', 4.5); t = '#FFFFFF'; fixed = true }
  return { b, t, fixed }
}
function muted(text, bg, surface) { for (const p of [0.38, 0.3, 0.22, 0.14, 0.07]) { const m = mix(text, bg, p); if (ratio(m, bg) >= 4.5 && ratio(m, surface) >= 4.5) return m } return text }
export function schemes({ primary, accent, background, text, sale, tint = 0.08 }) {
  const make = (id, name, bg, surface, tx, btn, sec) => {
    const out = {
      id, name, background: bg, surface, text: tx, textMuted: muted(tx, bg, surface), heading: tx,
      buttonPrimaryBg: btn.b, buttonPrimaryText: btn.t, buttonSecondaryText: tx, buttonSecondaryBorder: tx,
      border: mix(tx, bg, 0.84), inputBorder: fix(mix(tx, bg, 0.5), bg, 3) ?? tx, link: fix(sec, [bg, surface], 4.5) ?? tx,
      badgeBg: sale, badgeText: ratio('#FFFFFF', sale) >= 4.5 ? '#FFFFFF' : ratio(text, sale) >= 4.5 ? text : '#14121A', saleText: fix(sale, [bg, surface], 4.5) ?? tx, autoFixedButton: btn.fixed,
    }
    if (ratio(out.badgeBg, bg) < 1.6) { out.badgeBg = tx; out.badgeText = bg } // the sale label must stand out from the section
    const r = (a, b) => +ratio(a, b).toFixed(2)
    out.contrast = { text_on_background: r(tx, bg), text_on_surface: r(tx, surface), muted_on_background: r(out.textMuted, bg), muted_on_surface: r(out.textMuted, surface), button_text_on_button: r(btn.t, btn.b), link_on_background: r(out.link, bg), badge_text_on_badge: r(out.badgeText, out.badgeBg), sale_on_background: r(out.saleText, bg), input_border_on_background: r(out.inputBorder, bg), button_bg_on_background: r(btn.b, bg) }
    return out
  }
  const night = lum(background) < 0.18, lift = (c, p) => (night ? mix(c, '#FFFFFF', 0.07) : mix(c, '#FFFFFF', p))
  const s2 = night ? mix(background, '#FFFFFF', 0.09) : mix(background, primary, tint)
  const ink = night ? background : text
  const b1 = button(primary, background, ink), b2 = button(primary, s2, ink)
  // Brand section: the shop's colour as the ground
  let g = primary, gt = onButton(g, ink); if (!gt) { g = fix(primary, '#FFFFFF', 4.5); gt = '#FFFFFF' }
  const gs = gt === '#FFFFFF' ? mix(g, '#000000', 0.1) : mix(g, '#FFFFFF', 0.12)
  // Dark section
  const d = night ? mix(background, '#000000', 0.45) : light(mix(text, primary, 0.2), 0.11), dt = night ? text : background, db = ratio(accent, d) >= 4.5 ? accent : fix(accent, d, 4.5) ?? background
  return [
    make('scheme-1', 'Base', background, lift(background, 0.65), text, b1, primary),
    make('scheme-2', 'Soft tint', s2, lift(s2, 0.7), text, b2, primary),
    make('scheme-3', 'Brand', g, gs, gt, { b: gt, t: g, fixed: g !== primary }, gt),
    make('scheme-4', 'Dark', d, mix(d, '#FFFFFF', 0.07), dt, { b: db, t: ratio(d, db) >= 4.5 ? d : '#FFFFFF', fixed: db !== accent }, accent),
  ]
}
/** Every pair a buyer reads, with its minimum. Returns the failures. */
export const failures = (list) => list.flatMap((s) => Object.entries(s.contrast).filter(([k, v]) => v < (k.startsWith('input') || k.startsWith('button_bg') ? 3 : 4.5)).map(([k, v]) => `${s.id} ${k} ${v}`))
