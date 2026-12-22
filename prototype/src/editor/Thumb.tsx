import type { ReactNode } from 'react'
import { themeById } from '../themes'

/** #rrggbb of `a` laid over `b` at strength t. */
const mix = (a: string, b: string, t: number) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * t + parseInt(b.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, '0')).join('')

interface Scheme { background: string; surface: string; text: string; buttonPrimaryBg: string; buttonPrimaryText: string; border: string }

/** The drawing kit. Everything is drawn on an 80 x 60 sheet in the store's own colours. */
function kit(s: Scheme) {
  const bg = s.background, ink = s.text, brand = s.buttonPrimaryBg, on = s.buttonPrimaryText
  const tint = mix(brand, bg, 0.24), shade = mix(brand, bg, 0.55), soft = mix(ink, bg, 0.09), edge = mix(ink, bg, 0.22)
  const R = (x: number, y: number, w: number, h: number, fill: string, r = 0, extra?: object) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} {...extra} />
  const dot = (cx: number, cy: number, r: number, fill: string) => <circle cx={cx} cy={cy} r={r} fill={fill} />
  const path = (d: string, fill: string) => <path d={d} fill={fill} />
  /** sun and hill, inside the box x y w h: the sign for "a photo" */
  const scene = (x: number, y: number, w: number, h: number) => {
    const u = Math.min(w, h)
    return <>
      {dot(x + w * 0.72, y + h * 0.28, u * 0.11, shade)}
      {path(`M${x + w * 0.08} ${y + h * 0.86}L${x + w * 0.38} ${y + h * 0.46}L${x + w * 0.56} ${y + h * 0.68}L${x + w * 0.68} ${y + h * 0.56}L${x + w * 0.92} ${y + h * 0.86}Z`, shade)}
    </>
  }
  const photo = (x: number, y: number, w: number, h: number, r = 1.5) => <>{R(x, y, w, h, tint, r)}{scene(x, y, w, h)}</>
  const round = (cx: number, cy: number, r: number) => <>{dot(cx, cy, r, tint)}{scene(cx - r * 0.75, cy - r * 0.75, r * 1.5, r * 1.5)}</>
  const line = (x: number, y: number, w: number, color = mix(ink, bg, 0.42)) => R(x, y, w, 1.6, color, 0.8)
  const head = (x: number, y: number, w: number, h = 3.2, color = ink) => R(x, y, w, h, color, 1)
  const btn = (x: number, y: number, w = 14, h = 5.4, fill = brand) => R(x, y, w, h, fill, h / 2)
  const ghost = (x: number, y: number, w = 14, h = 5.4, color = brand) => R(x + 0.5, y + 0.5, w - 1, h - 1, 'none', (h - 1) / 2, { stroke: color, strokeWidth: 1 })
  const box = (x: number, y: number, w: number, h: number, fill = s.surface, r = 2) => R(x, y, w, h, fill, r, { stroke: edge, strokeWidth: 0.6 })
  return { bg, ink, brand, on, tint, shade, soft, edge, surface: s.surface, R, dot, path, scene, photo, round, line, head, btn, ghost, box }
}
type Kit = ReturnType<typeof kit>

const three = [4, 29, 54]
const four = [4, 23, 42, 61]

/** One picture per layout, keyed "type:layout". Each shows the real structure of that layout. */
const DRAW: Record<string, (k: Kit) => ReactNode> = {
  'announcement-bar:static': (k) => <>{k.R(0, 22, 80, 14, k.brand)}{k.line(8, 28, 18, k.on)}{k.line(31, 28, 18, k.on)}{k.line(54, 28, 18, k.on)}</>,
  'announcement-bar:rotating': (k) => <>{k.R(0, 19, 80, 14, k.brand)}{k.line(24, 25, 32, k.on)}{k.dot(32, 41, 2, k.brand)}{k.dot(40, 41, 2, k.edge)}{k.dot(48, 41, 2, k.edge)}</>,

  'header:logo-left': (k) => <>{k.R(5, 24, 17, 8, k.brand, 2)}{k.line(28, 27, 9)}{k.line(40, 27, 9)}{k.line(52, 27, 9)}{k.dot(72, 28, 3, k.ink)}{k.R(0, 40, 80, 0.8, k.edge)}</>,
  'header:logo-center': (k) => <>{k.line(5, 27, 7)}{k.line(15, 27, 7)}{k.R(31, 24, 18, 8, k.brand, 2)}{k.dot(72, 28, 3, k.ink)}{k.R(0, 40, 80, 0.8, k.edge)}</>,
  'header:stacked': (k) => <>{k.R(29, 14, 22, 9, k.brand, 2)}{k.dot(72, 18, 3, k.ink)}{k.R(5, 29, 70, 0.8, k.edge)}{k.line(17, 35, 13)}{k.line(34, 35, 13)}{k.line(51, 35, 13)}{k.R(0, 44, 80, 0.8, k.edge)}</>,

  'hero:half': (k) => <>{k.head(6, 16, 26, 4)}{k.head(6, 22, 18, 4)}{k.line(6, 30, 26)}{k.line(6, 34, 20)}{k.btn(6, 40, 16)}{k.photo(41, 0, 39, 60, 0)}</>,
  'hero:cover': (k) => <>{k.photo(0, 0, 80, 60, 0)}{k.R(0, 26, 80, 34, 'url(#tfade)')}{k.head(6, 33, 40, 4.4, '#fff')}{k.line(6, 41, 30, '#fff')}{k.btn(6, 47, 17)}{k.ghost(26, 47, 17, 5.4, '#fff')}</>,
  'hero:frame': (k) => <>{k.R(56, 0, 24, 60, k.tint)}{k.head(6, 16, 28, 4)}{k.head(6, 22, 20, 4)}{k.line(6, 30, 26)}{k.line(6, 34, 22)}{k.btn(6, 40, 16)}
    {k.R(44, 8, 29, 44, '#00000026', 1)}{k.R(43, 7, 29, 44, '#fff', 1)}{k.photo(47, 11, 21, 30, 0)}</>,
  'hero:shelf': (k) => <>{k.head(4, 5, 34, 4)}{k.line(48, 5, 28)}{k.btn(48, 10, 14)}
    {four.map((x, i) => { const y = i % 2 ? 29 : 22; return <g key={x}>{k.photo(x, y, 15, 45 - y, 0)}{k.R(x, 45, 15, 2.4, k.brand)}{k.line(x, 50, 13)}{k.line(x, 54, 8, k.ink)}</g> })}</>,
  'hero:words': (k) => <>{k.head(4, 5, 72, 10)}{k.head(4, 18, 52, 10)}{k.line(4, 37, 28)}{k.line(4, 41, 22)}{k.btn(4, 48, 16)}{k.photo(42, 34, 34, 22)}</>,
  'hero:product-spotlight': (k) => <>{k.head(6, 13, 28, 4)}{k.head(6, 19, 18, 4)}{k.line(6, 27, 26)}{k.head(6, 33, 14, 3.4, k.brand)}{k.btn(6, 42, 16)}{k.round(58, 27, 18)}{k.btn(46, 46, 24, 6, k.ink)}{k.line(50, 48.2, 16, k.bg)}</>,

  'trust-strip:icons-row': (k) => <>{[14, 40, 66].map((x) => <g key={x}>{k.dot(x, 22, 7, k.tint)}{k.dot(x, 22, 2.6, k.brand)}{k.head(x - 9, 34, 18, 2.4)}{k.line(x - 7, 39, 14)}</g>)}</>,
  'trust-strip:compact-bar': (k) => <>{k.R(0, 21, 80, 0.8, k.edge)}{k.R(0, 39, 80, 0.8, k.edge)}{[4, 31, 58].map((x) => <g key={x}>{k.dot(x + 3, 30, 3, k.brand)}{k.head(x + 8, 28.8, 12, 2.4)}</g>)}</>,

  'product-grid:grid': (k) => <>{k.head(27, 3, 26, 3)}{[10, 36].map((y) => four.map((x) => <g key={x + '-' + y}>{k.photo(x, y, 15, 17)}{k.line(x, y + 19, 13)}{k.line(x, y + 22, 8, k.ink)}</g>))}</>,
  'product-grid:grid-large': (k) => <>{k.head(27, 3, 26, 3)}{[4, 42].map((x) => <g key={x}>{k.photo(x, 10, 34, 38)}{k.line(x, 51, 26)}{k.line(x, 55, 12, k.ink)}</g>)}</>,
  'product-grid:carousel': (k) => <>{k.head(4, 5, 26, 3)}{[4, 32, 60].map((x) => <g key={x}>{k.photo(x, 13, 25, 31)}{k.line(x, 47, 18)}{k.line(x, 51, 10, k.ink)}</g>)}{k.dot(72, 29, 5.5, k.brand)}{k.path('M70.8 26L74 29L70.8 32Z', k.on)}</>,
  'product-grid:lead': (k) => <>{k.photo(4, 4, 36, 43)}{k.head(4, 50, 24, 2.6)}{k.line(4, 55, 12, k.ink)}{[43, 62].map((x) => [4, 32].map((y) => <g key={x + '-' + y}>{k.photo(x, y, 15, 19)}{k.line(x, y + 21, 13)}{k.line(x, y + 24, 8, k.ink)}</g>))}</>,
  'product-grid:campaign': (k) => <>{k.R(3, 8, 74, 44, k.brand, 2)}{k.head(8, 15, 17, 3.4, k.on)}{k.head(8, 21, 11, 3.4, k.on)}{[30, 51, 72].map((x, i) => <g key={x}>{k.R(x, 13, i === 2 ? 5 : 18, 34, k.bg, 1)}{i < 2 && <>{k.photo(x, 13, 18, 21, 1)}{k.line(x + 2, 38, 12)}{k.line(x + 2, 42, 7, k.ink)}</>}</g>)}</>,
  'product-grid:list': (k) => <>{[5, 23, 41].map((y) => <g key={y}>{k.photo(4, y, 13, 13)}{k.head(21, y + 1, 30, 2.6)}{k.line(21, y + 5.8, 38)}{k.line(21, y + 10, 12, k.ink)}{k.dot(70, y + 6.5, 4.5, k.brand)}{k.R(67.6, y + 6, 4.8, 1, k.on)}{k.R(69.5, y + 4.1, 1, 4.8, k.on)}{k.R(4, y + 15.5, 72, 0.6, k.edge)}</g>)}</>,

  'featured-product:side-by-side': (k) => <>{k.photo(5, 7, 33, 46)}{k.head(44, 14, 30, 3.6)}{k.line(44, 22, 30)}{k.line(44, 26, 24)}{k.head(44, 32, 12, 3, k.brand)}{k.btn(44, 40, 30, 6)}</>,
  'featured-product:stacked': (k) => <>{k.photo(22, 3, 36, 28)}{k.head(23, 35, 34, 3.4)}{k.line(19, 41, 42)}{k.head(34, 45, 12, 2.6, k.brand)}{k.btn(26, 51, 28, 6)}</>,
  'featured-product:band': (k) => <>{k.R(0, 0, 80, 18, k.soft)}{k.photo(6, 5, 31, 49)}{k.head(43, 24, 30, 3.6)}{k.line(43, 31, 30)}{k.line(43, 35, 24)}{k.btn(43, 43, 30, 6)}</>,
  'featured-product:poster': (k) => <>{k.head(4, 4, 72, 11)}{k.photo(4, 19, 38, 37)}<g transform="rotate(-8 38 49)">{k.R(27, 45, 22, 9, k.shade, 4.5)}{k.head(31, 48.2, 14, 2.6)}</g>{k.line(52, 30, 24)}{k.line(52, 34, 20)}{k.btn(52, 41, 24, 6)}{k.line(52, 51, 14, k.ink)}</>,

  'collection-list:tiles': (k) => <>{k.head(27, 5, 26, 3)}{three.map((x) => <g key={x}>{k.photo(x, 13, 22, 32)}{k.head(x + 3, 49, 16, 2.6)}</g>)}</>,
  'collection-list:panels': (k) => <>{k.head(27, 3, 26, 3)}{[4, 28, 52].map((x, i) => <g key={x}>{k.R(x, 10, 24, 46, i % 2 ? k.soft : k.tint)}{k.scene(x, 14, 24, 28)}{k.R(x, 44, 18, 7, k.bg)}{k.head(x + 3, 46.2, 11, 2.6)}</g>)}</>,
  'collection-list:circles': (k) => <>{k.head(27, 10, 26, 3)}{[15, 40, 65].map((x) => <g key={x}>{k.round(x, 29, 10)}{k.head(x - 7, 43, 14, 2.6)}</g>)}</>,

  'image-with-text:image-left': (k) => <>{k.photo(4, 9, 36, 42)}{k.head(46, 17, 28, 3.6)}{k.line(46, 25, 30)}{k.line(46, 29, 30)}{k.line(46, 33, 20)}{k.ghost(46, 39, 16)}</>,
  'image-with-text:image-right': (k) => <>{k.photo(40, 9, 36, 42)}{k.head(4, 17, 28, 3.6)}{k.line(4, 25, 30)}{k.line(4, 29, 30)}{k.line(4, 33, 20)}{k.ghost(4, 39, 16)}</>,
  'image-with-text:overlay': (k) => <>{k.photo(0, 0, 80, 60, 0)}{k.box(42, 11, 33, 38, k.bg)}{k.head(46, 17, 22, 3.4)}{k.line(46, 25, 25)}{k.line(46, 29, 25)}{k.line(46, 33, 16)}{k.ghost(46, 39, 15)}</>,
  'image-with-text:overlap': (k) => <>{k.photo(4, 4, 50, 42)}{k.box(42, 20, 34, 36)}{k.head(46, 25, 24, 3.4)}{k.line(46, 33, 26)}{k.line(46, 37, 26)}{k.line(46, 41, 16)}{k.ghost(46, 46, 15)}</>,
  'image-with-text:window': (k) => <>{k.path('M9 55V22A15 15 0 0 1 39 22V55Z', k.tint)}{k.scene(11, 20, 26, 32)}{k.head(46, 17, 28, 3.6)}{k.line(46, 25, 30)}{k.line(46, 29, 30)}{k.line(46, 33, 20)}{k.ghost(46, 39, 16)}</>,
  'image-with-text:letter': (k) => <>{k.head(24, 6, 32, 3.6)}{k.line(12, 16, 56, k.ink)}{k.line(14, 22, 52, k.ink)}{k.line(12, 28, 56, k.ink)}{k.line(22, 34, 36, k.ink)}{k.round(27, 48, 6)}{k.head(37, 46.5, 20, 3, k.brand)}</>,

  'testimonials:cards': (k) => <>{k.head(27, 5, 26, 3)}{[4, 42].map((x) => <g key={x}>{k.box(x, 14, 34, 36)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{k.dot(x + 6 + i * 4.4, 21, 1.6, k.brand)}</g>)}{k.line(x + 4, 27, 26)}{k.line(x + 4, 31, 22)}{k.line(x + 4, 35, 26)}{k.head(x + 4, 42, 14, 2.4)}</g>)}</>,
  'testimonials:quote-single': (k) => <>{[0, 1, 2, 3, 4].map((i) => <g key={i}>{k.dot(32 + i * 4, 9, 1.6, k.brand)}</g>)}{k.head(10, 17, 60, 4.4)}{k.head(15, 25, 50, 4.4)}{k.head(24, 33, 32, 4.4)}{k.line(31, 43, 18)}{k.dot(36, 52, 1.8, k.brand)}{k.dot(42, 52, 1.8, k.edge)}{k.dot(48, 52, 1.8, k.edge)}</>,
  'testimonials:carousel': (k) => <>{k.head(27, 3, 26, 3)}{[4, 38, 72].map((x) => <g key={x}>{k.box(x, 11, 31, 31)}{k.dot(x + 6, 18, 1.6, k.brand)}{k.dot(x + 11, 18, 1.6, k.brand)}{k.line(x + 4, 24, 22)}{k.line(x + 4, 28, 18)}{k.head(x + 4, 35, 12, 2.4)}</g>)}{[31, 49].map((x, i) => <g key={x}>{k.dot(x, 51, 5, k.soft)}{k.path(i ? 'M47.8 48L51.4 51L47.8 54Z' : 'M32.2 48L28.6 51L32.2 54Z', k.ink)}</g>)}</>,

  'faq:accordion': (k) => <>{k.head(27, 4, 26, 3)}{[13, 24, 35, 46].map((y) => <g key={y}>{k.head(11, y + 2, 36, 2.4)}<path d={`M64 ${y + 2}l2.5 2.5l2.5 -2.5`} fill="none" stroke={k.ink} strokeWidth="1.2" />{k.R(10, y + 8, 60, 0.7, k.edge)}</g>)}</>,
  'faq:two-column': (k) => <>{k.head(4, 8, 22, 4)}{k.head(4, 15, 15, 4)}{[6, 23, 40].map((y) => <g key={y}>{k.head(34, y, 34, 2.6)}{k.line(34, y + 5, 42)}{k.line(34, y + 9, 34)}</g>)}</>,

  'chat-order-banner:bar': (k) => <>{k.R(0, 17, 80, 26, k.soft)}{k.head(5, 23, 36, 3.6)}{k.line(5, 31, 32)}{k.btn(52, 25, 23, 9)}{k.dot(57, 29.5, 1.8, k.on)}{k.line(61, 28.7, 10, k.on)}</>,
  'chat-order-banner:card': (k) => <>{k.R(12, 3, 56, 54, k.soft, 3)}{k.dot(40, 14, 6, k.brand)}{k.dot(40, 14, 2.2, k.on)}{k.head(23, 25, 34, 3.6)}{k.line(25, 33, 30)}{k.btn(27, 41, 26, 8)}</>,
  'chat-order-banner:floating-button': (k) => <>{k.photo(4, 4, 22, 26)}{k.photo(29, 4, 22, 26)}{k.photo(54, 4, 22, 26)}{k.line(4, 34, 18)}{k.line(29, 34, 18)}{k.line(54, 34, 18)}{k.dot(67, 48, 9, k.brand)}{k.R(62.5, 44, 9, 7, k.on, 1.5)}{k.path('M64 50L64 54L68 50Z', k.on)}</>,

  'gallery:grid': (k) => <>{[4, 31].map((y) => three.map((x) => <g key={x + '-' + y}>{k.photo(x, y, 22, 25)}</g>))}</>,
  'gallery:strip': (k) => <>{[4, 29, 54, 79].map((x) => <g key={x}>{k.photo(x, 14, 22, 32)}</g>)}</>,
  'gallery:mosaic': (k) => <>{k.photo(4, 4, 35, 52)}{[42, 60].map((x) => [4, 31].map((y) => <g key={x + '-' + y}>{k.photo(x, y, 16, 25)}</g>))}</>,

  'footer:columns': (k) => <>{k.R(0, 8, 80, 52, k.soft)}{k.head(5, 17, 20, 3.6)}{k.line(5, 25, 22)}{k.line(5, 29, 18)}{[17, 23, 29].map((y) => <g key={y}>{k.line(34, y, 14, k.ink)}{k.line(56, y, 19)}</g>)}{k.R(5, 45, 70, 0.7, k.edge)}{k.line(5, 50, 16)}</>,
  'footer:simple': (k) => <>{k.R(0, 8, 80, 52, k.soft)}{k.head(5, 16, 24, 3.6)}{k.line(5, 25, 12, k.ink)}{k.line(20, 25, 12, k.ink)}{k.line(35, 25, 12, k.ink)}{k.line(5, 32, 30)}{k.R(5, 45, 70, 0.7, k.edge)}{k.line(5, 50, 16)}</>,
  'footer:centered': (k) => <>{k.R(0, 8, 80, 52, k.soft)}{k.head(22, 15, 36, 5)}{k.line(20, 25, 40)}{k.line(19, 32, 12, k.ink)}{k.line(34, 32, 12, k.ink)}{k.line(49, 32, 12, k.ink)}{k.line(28, 38, 24)}{k.R(5, 45, 70, 0.7, k.edge)}{k.line(32, 50, 16)}</>,

  // product cards: two cards side by side
  'card:plain': (k) => <>{[5, 43].map((x) => <g key={x}>{k.photo(x, 4, 32, 40)}{k.head(x, 48, 24, 2.8)}{k.line(x, 54, 13, k.ink)}</g>)}</>,
  'card:boxed': (k) => <>{[5, 43].map((x) => <g key={x}>{k.box(x, 3, 32, 54)}{k.photo(x + 0.4, 3.4, 31.2, 30, 0)}{k.head(x + 3, 37, 23, 2.8)}{k.line(x + 3, 42.5, 13, k.ink)}{k.btn(x + 3, 48, 26, 6)}</g>)}</>,
  'card:tag': (k) => <>{[5, 43].map((x) => <g key={x}>{k.photo(x, 4, 32, 45)}{k.path(`M${x} 33H${x + 17}L${x + 21} 37.5L${x + 17} 42H${x}Z`, k.brand)}{k.line(x + 3, 36.7, 11, k.on)}{k.dot(x + 26, 42.5, 4.5, k.brand)}{k.R(x + 23.6, 42, 4.8, 1, k.on)}{k.R(x + 25.5, 40.1, 1, 4.8, k.on)}{k.head(x, 53, 22, 2.8)}</g>)}</>,
  'card:caption': (k) => <>{[5, 43].map((x) => <g key={x}>{k.photo(x, 6, 32, 42)}{k.line(x, 52.4, 17, k.ink)}{k.head(x + 23, 52, 9, 2.6)}</g>)}</>,
  'card:strip': (k) => <>{[5, 43].map((x) => <g key={x}>{k.R(x, 4, 32, 52, k.ink, 2)}{k.photo(x, 4, 32, 36, 0)}{k.dot(x + 26, 34, 4.5, k.brand)}{k.R(x + 23.6, 33.5, 4.8, 1, k.on)}{k.R(x + 25.5, 31.6, 1, 4.8, k.on)}{k.head(x + 3, 44, 22, 2.8, k.bg)}{k.line(x + 3, 50, 13, k.bg)}</g>)}</>,
  'card:center': (k) => <>{[5, 43].map((x) => <g key={x}>{k.photo(x, 3, 32, 32)}{k.head(x + 5, 39, 22, 2.8)}{k.line(x + 10, 44.5, 12, k.ink)}{k.btn(x, 50, 32, 7)}</g>)}</>,

  // product page: the whole page
  'product-page:side': (k) => <>{k.photo(4, 4, 36, 42)}{[4, 14, 24].map((x) => <g key={x}>{k.photo(x, 48, 8, 8, 1)}</g>)}{k.head(46, 8, 30, 3.6)}{k.line(46, 16, 30)}{k.line(46, 20, 24)}{k.head(46, 27, 12, 3, k.brand)}{k.btn(46, 35, 30, 6.5)}{k.ghost(46, 44, 30, 6.5)}</>,
  'product-page:wall': (k) => <>{[4, 26].map((x) => [4, 31].map((y) => <g key={x + '-' + y}>{k.photo(x, y, 20, 25)}</g>))}{k.head(52, 8, 24, 3.6)}{k.line(52, 16, 24)}{k.line(52, 20, 18)}{k.head(52, 27, 12, 3, k.brand)}{k.btn(52, 35, 24, 6.5)}</>,
  'product-page:sheet': (k) => <>{k.photo(3, 3, 47, 54)}{k.box(36, 11, 41, 40)}{k.head(41, 17, 28, 3.6)}{k.line(41, 25, 31)}{k.line(41, 29, 24)}{k.head(41, 35, 12, 3, k.brand)}{k.btn(41, 42, 31, 6)}</>,
  'product-page:center': (k) => <>{k.head(3, 18, 18, 3.6)}{k.head(3, 24, 11, 3, k.brand)}{k.line(3, 32, 19)}{k.line(3, 36, 16)}{k.photo(25, 4, 30, 52)}{k.line(59, 22, 16, k.ink)}{k.btn(59, 28, 18, 6.5)}{k.ghost(59, 37, 18, 6.5)}</>,
}

/** A small picture of a layout, drawn in the colours of the given template (pass the store's palette). */
export function Thumb({ type, variant, themeId, scheme = 'scheme-1' }: { type: string; variant: string; themeId: string; scheme?: string }) {
  const th = themeById(themeId)
  const s = th.schemes.find((x) => x.id === scheme) ?? th.schemes[0]
  const k = kit(s)
  const draw = DRAW[`${type}:${variant}`]
  return (
    <svg viewBox="0 0 80 60" width="100%" style={{ display: 'block', background: s.background, borderRadius: 6, boxShadow: `0 0 0 1px ${k.edge}` }} aria-hidden data-pic={`${type}:${variant}`}>
      <defs><linearGradient id="tfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17130f" stopOpacity="0" /><stop offset=".5" stopColor="#17130f" stopOpacity=".85" /><stop offset="1" stopColor="#17130f" stopOpacity=".92" /></linearGradient></defs>
      {draw?.(k)}
    </svg>
  )
}

export const hasThumb = (type: string, variant: string) => !!DRAW[`${type}:${variant}`]
