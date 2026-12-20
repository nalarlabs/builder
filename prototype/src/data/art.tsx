// Product "photograph" stand-ins: studio shots generated as inline SVG. No text, no brands, no raster files.
// Keys: <category>-1..4, hero-<category>, story-<category>. Everything fills its box and crops with
// preserveAspectRatio="xMidYMid slice", so any image ratio from a theme can crop it.
// Look: seamless backdrop sweep, soft key light from the upper left, contact + ambient shadows,
// specular and rim light on glass/metal/ceramic, fabric/paper/wood texture via feTurbulence filters,
// blurred background props for depth of field.
import { useId, type ReactNode } from 'react'

type Pal = { wall: string; wall2: string; floor: string; floor2: string; a: string; b: string; c: string }
type Cx = Pal & { u: string }

const PAL: Record<string, Pal> = {
  beauty: { wall: '#F5E6E2', wall2: '#E9CFCA', floor: '#EAD3CD', floor2: '#D9B8B1', a: '#B76E79', b: '#8A9A5B', c: '#FBF3EE' },
  fashion: { wall: '#EDEAE5', wall2: '#DAD5CD', floor: '#D8D2C8', floor2: '#C2BAAC', a: '#2B3A55', b: '#C9B79C', c: '#F7F5F2' },
  home: { wall: '#EBE6D9', wall2: '#D9D1BB', floor: '#CDBE9F', floor2: '#B6A383', a: '#567660', b: '#C08A4B', c: '#F4F1EA' },
  food: { wall: '#FBEAD4', wall2: '#F2D3A8', floor: '#E6BE90', floor2: '#D2A06A', a: '#CB430E', b: '#3C9E64', c: '#FFF8EC' },
  modest: { wall: '#E8EAE4', wall2: '#D3D9CE', floor: '#CBD1C3', floor2: '#B3BBA9', a: '#1F5B52', b: '#C98B8B', c: '#F8F4EE' },
}
const NEUTRAL: Pal = { wall: '#EEEBE6', wall2: '#DDD8D0', floor: '#D8D3CA', floor2: '#C4BEB2', a: '#8A8378', b: '#B5AE9F', c: '#F6F4F0' }

const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => { const x = h.length === 4 ? '#' + [...h.slice(1)].map((d) => d + d).join('') : h; return [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)) }
  const A = p(a), B = p(b)
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')
}
const GOLD = '#C9A15B'

/* ---------- drawing helpers ---------- */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`

const FIL = new Set(['linen', 'paper', 'grain', 'wood', 'speck', 'crumb'])
/** A filled path with named overlays: gradients ('cyl', 'top:0.5' = opacity) or texture filters ('linen'). */
function P({ c, d, f, o = ['cyl'], op = 1, s, sw }: { c: Cx; d: string; f: string; o?: string[]; op?: number; s?: string; sw?: number }) {
  return (
    <g opacity={op}>
      <path d={d} fill={f} stroke={s} strokeWidth={sw} strokeLinejoin="round" />
      {o.map((n) => {
        const [name, a] = n.split(':')
        return FIL.has(name)
          ? <path key={n} d={d} fill="#000" filter={`url(#${c.u}${name})`} opacity={a ? +a : 1} />
          : <path key={n} d={d} fill={`url(#${c.u}${name})`} opacity={a ? +a : 1} />
      })}
    </g>
  )
}
/** Soft specular streak (glass / ceramic / metal). */
const Sp = ({ c, x, y, w, h, o = 0.8 }: { c: Cx; x: number; y: number; w: number; h: number; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={w / 2} fill={`url(#${c.u}spec)`} opacity={o} filter={`url(#${c.u}b1)`} />
)
const Ln = ({ x1, y1, x2, y2, s = '#000', o = 0.15, w = 1.5 }: { x1: number; y1: number; x2: number; y2: number; s?: string; o?: number; w?: number }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={s} strokeOpacity={o} strokeWidth={w} strokeLinecap="round" />
)
/** Contact + ambient shadow. w = half-width of the object's footprint. */
const Shd = ({ c, w = 90 }: { c: Cx; w?: number }) => (
  <g>
    <ellipse cx={w * 0.5} cy={4} rx={w * 1.45} ry={w * 0.18} fill={`url(#${c.u}sh)`} opacity={0.55} />
    <ellipse cx={w * 0.1} cy={3} rx={w * 1.1} ry={w * 0.11} fill={`url(#${c.u}sh)`} opacity={0.95} />
    <ellipse cx={0} cy={1} rx={w * 0.96} ry={4.5} fill={`url(#${c.u}shc)`} />
  </g>
)
/** Blank curved paper label with a few fine lines. */
function Lab({ c, x, y, w, h, ink, b = 4, bg = '#FBF8F2', mark = true, plain = false }: { c: Cx; x: number; y: number; w: number; h: number; ink: string; b?: number; bg?: string; mark?: boolean; plain?: boolean }) {
  const d = `M${x} ${y}Q${x + w / 2} ${y + b} ${x + w} ${y}V${y + h}Q${x + w / 2} ${y + h + b} ${x} ${y + h}Z`
  const y0 = y + h * (mark ? 0.58 : 0.3)
  const L: [number, number, number][] = [[0.62, 2.2, 0.7], [0.42, 1.4, 0.4], [0.52, 1.4, 0.25]]
  return (
    <g>
      {!plain && <P c={c} d={d} f={bg} o={['cyl:0.85', 'paper:0.4']} s="#000" sw={0.4} />}
      {mark && <circle cx={x + w / 2} cy={y + h * 0.3 + b / 2} r={Math.min(w, h) * 0.12} fill="none" stroke={ink} strokeOpacity={0.6} strokeWidth={1.6} />}
      {L.map(([f, t, o], i) => {
        const yy = y0 + i * h * 0.15
        const xa = x + (w * (1 - f)) / 2, xb = x + w - (w * (1 - f)) / 2
        const ta = (xa - x) / w, tb = (xb - x) / w
        const ya = yy + 2 * b * ta * (1 - ta), yb = yy + 2 * b * tb * (1 - tb)
        const cy = 2 * (yy + b / 2) - (ya + yb) / 2
        return <path key={i} d={`M${xa} ${ya}Q${x + w / 2} ${cy} ${xb} ${yb}`} fill="none" stroke={ink} strokeOpacity={o} strokeWidth={t} strokeLinecap="round" />
      })}
    </g>
  )
}

type Obj = (c: Cx) => ReactNode

/* ================= BEAUTY ================= */
const creamJar: Obj = (c) => {
  const rose = mix(c.a, '#EBCFA8', 0.38)
  return (
    <g>
      <Shd c={c} w={78} />
      <P c={c} d={rr(-72, -82, 144, 82, 17)} f="#F4EBE3" o={['cylS', 'top:0.5']} />
      <path d={rr(-70, -12, 140, 10, 5)} fill="#fff" opacity={0.25} />
      <Lab c={c} x={-48} y={-66} w={96} h={42} ink={c.a} b={5} />
      <rect x={-73} y={-86} width={146} height={7} fill="#000" opacity={0.22} />
      <P c={c} d={rr(-77, -118, 154, 38, 8)} f={rose} o={['metal', 'top:0.5']} />
      {Array.from({ length: 22 }).map((_, i) => <Ln key={i} x1={-70 + i * 6.4} y1={-114} x2={-70 + i * 6.4} y2={-84} o={0.1} w={1} />)}
      <ellipse cx={0} cy={-118} rx={77} ry={6.5} fill={mix(rose, '#fff', 0.35)} />
      <ellipse cx={0} cy={-118} rx={77} ry={6.5} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.2} />
      <Sp c={c} x={-64} y={-74} w={8} h={58} o={0.9} />
      <Sp c={c} x={-66} y={-112} w={6} h={26} o={0.9} />
      <Sp c={c} x={58} y={-70} w={3} h={52} o={0.5} />
    </g>
  )
}
const tonerBottle: Obj = (c) => (
  <g>
    <Shd c={c} w={56} />
    <P c={c} d="M-44 -14Q-44 0 -30 0H30Q44 0 44 -14V-150Q44 -174 26 -184L24 -198H-24L-26 -184Q-44 -174 -44 -150Z" f="#EBD2CE" o={['cylS']} op={0.96} />
    <path d="M-39 -14Q-39 -6 -30 -6H30Q39 -6 39 -14V-134Q39 -140 30 -141H-30Q-39 -140 -39 -134Z" fill="#D8949E" opacity={0.78} />
    <ellipse cx={0} cy={-139} rx={38} ry={3.4} fill="#F2C9CD" opacity={0.8} />
    <path d="M-39 -14Q-39 -6 -30 -6H30Q39 -6 39 -14V-134Q39 -140 30 -141H-30Q-39 -140 -39 -134Z" fill={`url(#${c.u}cylS)`} />
    <path d="M-44 -14Q-44 0 -30 0H30Q44 0 44 -14V-24Q0 -14 -44 -24Z" fill="#fff" opacity={0.28} />
    <Lab c={c} x={-34} y={-114} w={68} h={70} ink={c.a} b={5} />
    <P c={c} d={rr(-25, -208, 50, 14, 2)} f={GOLD} o={['metal']} />
    <P c={c} d={rr(-26, -266, 52, 60, 8)} f={c.a} o={['cyl', 'top:0.5']} />
    {Array.from({ length: 11 }).map((_, i) => <Ln key={i} x1={-22 + i * 4.4} y1={-262} x2={-22 + i * 4.4} y2={-210} o={0.12} w={1} />)}
    <Sp c={c} x={-37} y={-178} w={7} h={150} />
    <Sp c={c} x={-19} y={-258} w={5} h={42} o={0.7} />
    <Sp c={c} x={32} y={-168} w={3} h={100} o={0.5} />
  </g>
)
const serumBottle: Obj = (c) => (
  <g>
    <Shd c={c} w={56} />
    <P c={c} d={rr(-50, -128, 100, 128, 28)} f="#A8602A" o={['cylS', 'top:0.4']} />
    <path d={rr(-44, -118, 88, 108, 22)} fill="#7C400F" opacity={0.5} />
    <path d={rr(-44, -118, 88, 108, 22)} fill={`url(#${c.u}cylS)`} opacity={0.7} />
    <rect x={-3} y={-146} width={6} height={124} rx={3} fill="#fff" opacity={0.2} filter={`url(#${c.u}b1)`} />
    <Lab c={c} x={-34} y={-96} w={68} h={56} ink="#7A4A1F" b={5} />
    <P c={c} d={rr(-27, -152, 54, 26, 5)} f={GOLD} o={['metal']} />
    <rect x={-27} y={-128} width={54} height={4} fill="#000" opacity={0.25} />
    <P c={c} d="M-18 -150V-196Q-18 -236 0 -242Q18 -236 18 -196V-150Z" f={c.a} o={['cyl', 'top:0.5']} />
    <Sp c={c} x={-12} y={-232} w={5} h={64} />
    <Sp c={c} x={-43} y={-112} w={8} h={84} />
    <Sp c={c} x={38} y={-108} w={3} h={70} o={0.5} />
  </g>
)
const tube: Obj = (c) => (
  <g>
    <Shd c={c} w={50} />
    <P c={c} d="M-40 -50L-54 -194Q-54 -206 -44 -206H44Q54 -206 54 -194L40 -50Z" f={c.c} o={['cyl', 'top:0.5']} />
    <P c={c} d={rr(-55, -224, 110, 20, 3)} f="#EFE5DA" o={['cyl', 'fold']} />
    {Array.from({ length: 24 }).map((_, i) => <Ln key={i} x1={-51 + i * 4.5} y1={-222} x2={-51 + i * 4.5} y2={-206} o={0.13} w={1} />)}
    <circle cx={0} cy={-142} r={13} fill="none" stroke={c.a} strokeOpacity={0.55} strokeWidth={2} />
    <path d="M-5 -142Q0 -152 6 -146Q2 -138 -5 -142Z" fill={c.b} opacity={0.8} />
    <Ln x1={-24} y1={-110} x2={24} y2={-110} s={c.a} o={0.6} w={2.2} />
    <Ln x1={-16} y1={-99} x2={16} y2={-99} s={c.a} o={0.35} w={1.5} />
    <Ln x1={-20} y1={-88} x2={20} y2={-88} s={c.a} o={0.22} w={1.5} />
    <P c={c} d={rr(-39, -54, 78, 54, 11)} f={c.a} o={['cylS', 'top:0.4']} />
    <rect x={-39} y={-56} width={78} height={4} fill="#000" opacity={0.2} />
    <Sp c={c} x={-31} y={-198} w={7} h={142} o={0.8} />
    <Sp c={c} x={-30} y={-46} w={6} h={36} o={0.9} />
  </g>
)

/* ================= FASHION ================= */
/** One folded garment layer. */
function Fold({ c, x, y, w, h, f }: { c: Cx; x: number; y: number; w: number; h: number; f: string }) {
  return (
    <g>
      <P c={c} d={rr(x, y, w, h, 7)} f={f} o={['fold', 'linen:0.9']} />
      <rect x={x + w - 14} y={y} width={14} height={h} rx={6} fill={`url(#${c.u}cyl)`} opacity={0.7} />
      <rect x={x + 3} y={y + 1.5} width={w - 6} height={1.6} rx={1} fill="#fff" opacity={0.45} />
      <rect x={x} y={y + h - 3} width={w} height={3} rx={1.5} fill="#000" opacity={0.2} />
    </g>
  )
}
const shirtStack: Obj = (c) => (
  <g>
    <Shd c={c} w={118} />
    <Fold c={c} x={-120} y={-46} w={240} h={46} f={c.a} />
    <rect x={-118} y={-94} width={236} height={9} fill="#000" opacity={0.22} filter={`url(#${c.u}b2)`} />
    <Fold c={c} x={-118} y={-92} w={236} h={46} f={c.b} />
    <rect x={-122} y={-142} width={244} height={9} fill="#000" opacity={0.2} filter={`url(#${c.u}b2)`} />
    <Fold c={c} x={-122} y={-140} w={244} h={48} f={c.c} />
    <path d="M-26 -140L-10 -150L0 -134L10 -150L26 -140L22 -126L0 -112L-22 -126Z" fill="#F0EDE6" stroke="#000" strokeOpacity={0.14} strokeWidth={0.8} />
    <path d="M-22 -126L0 -112L22 -126L0 -118Z" fill="#000" opacity={0.14} />
    <Ln x1={0} y1={-112} x2={0} y2={-94} o={0.16} w={1.2} />
    {[-106, -98].map((y) => (
      <g key={y}><circle cx={0} cy={y} r={2.4} fill="#E4DED2" stroke="#000" strokeOpacity={0.25} strokeWidth={0.6} /><circle cx={-0.7} cy={y - 0.8} r={0.8} fill="#fff" /></g>
    ))}
    <path d="M-122 -138Q-96 -128 -92 -92L-122 -92Z" fill="#000" opacity={0.06} />
  </g>
)
const trousers: Obj = (c) => (
  <g>
    <Shd c={c} w={112} />
    <Fold c={c} x={-108} y={-62} w={216} h={62} f={c.b} />
    <rect x={-104} y={-124} width={208} height={9} fill="#000" opacity={0.22} filter={`url(#${c.u}b2)`} />
    <Fold c={c} x={-104} y={-122} w={208} h={60} f={mix(c.a, '#506080', 0.35)} />
    <rect x={-104} y={-122} width={208} height={14} rx={5} fill="#000" opacity={0.2} />
    {[-80, -30, 30, 80].map((x) => <rect key={x} x={x - 3} y={-125} width={6} height={20} rx={2} fill={mix(c.a, '#506080', 0.2)} stroke="#000" strokeOpacity={0.2} strokeWidth={0.6} />)}
    <circle cx={0} cy={-114} r={5} fill={GOLD} /><circle cx={-1.4} cy={-115.4} r={1.6} fill="#fff" opacity={0.8} />
    <Ln x1={0} y1={-106} x2={0} y2={-62} o={0.28} w={1.4} />
    <path d="M30 -104Q62 -96 70 -66" fill="none" stroke="#E9D9B0" strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="3 2.4" />
    <path d="M-30 -104Q-62 -96 -70 -66" fill="none" stroke="#E9D9B0" strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="3 2.4" />
  </g>
)
const tote: Obj = (c) => (
  <g>
    <Shd c={c} w={96} />
    <path d="M-44 -190C-46 -266 46 -266 44 -190" fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={11} strokeLinecap="round" />
    <path d="M-44 -190C-46 -266 46 -266 44 -190" fill="none" stroke={mix(c.a, '#000', 0.2)} strokeWidth={9} strokeLinecap="round" />
    <path d="M-98 0L-88 -184Q0 -198 88 -184L98 0Z" fill="#CBB98F" />
    <path d="M-88 -184Q0 -198 88 -184Q0 -170 -88 -184Z" fill="#7E6D4E" />
    <P c={c} d="M-98 0L-88 -184Q0 -170 88 -184L98 0Q0 8 -98 0Z" f="#E6D8BC" o={['cyl', 'linen', 'top:0.5']} />
    <path d="M-88 -184Q0 -170 88 -184" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    <path d="M-86 -170Q0 -156 86 -170" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={5} filter={`url(#${c.u}b2)`} />
    <path d="M-66 -40Q-30 -100 -62 -150" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={12} filter={`url(#${c.u}b4)`} />
    <path d="M52 -30Q72 -90 54 -140" fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={10} filter={`url(#${c.u}b4)`} />
    <path d="M-50 -178C-54 -250 54 -250 50 -178" fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={13} strokeLinecap="round" transform="translate(2 3)" />
    <path d="M-50 -178C-54 -250 54 -250 50 -178" fill="none" stroke={c.a} strokeWidth={12} strokeLinecap="round" />
    <path d="M-50 -178C-54 -250 54 -250 50 -178" fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} strokeLinecap="round" transform="translate(-1.5 -1)" />
    <path d="M-50 -178C-54 -250 54 -250 50 -178" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1} strokeDasharray="3 3" />
    <rect x={-34} y={-122} width={68} height={50} rx={3} fill={c.a} opacity={0.9} />
    <circle cx={0} cy={-104} r={8} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.4} />
    <Ln x1={-18} y1={-86} x2={18} y2={-86} s="#fff" o={0.8} w={1.6} />
    <Ln x1={-12} y1={-79} x2={12} y2={-79} s="#fff" o={0.45} w={1.2} />
    <path d="M-96 -8Q0 0 96 -8" fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={1.2} />
  </g>
)
/** Garment hanging on a wooden hanger. sil = silhouette path, hem = lowest y. */
function Hung({ c, sil, color, tex = 'linen', collar, buttons, hemY, sleeve }: { c: Cx; sil: string; color: string; tex?: string; collar: string; buttons: number[]; hemY: number; sleeve: string }) {
  const k = `url(#${c.u}`
  return (
    <g>
      <path d={sil} fill="#000" opacity={0.16} filter={`${k}b4)`} transform="translate(16 12)" />
      <path d="M-98 -188L0 -226L98 -188" fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" transform="translate(2 3)" />
      <path d="M-98 -188L0 -226L98 -188" fill="none" stroke="#A98456" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-98 -190L0 -228L98 -190" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 -226Q0 -236 0 -240Q-3 -258 8 -262Q16 -262 14 -254" fill="none" stroke="#8D8D8F" strokeWidth={2.6} strokeLinecap="round" />
      <P c={c} d={sil} f={color} o={['cyl', 'top:0.5', tex]} />
      <path d={sleeve} fill="#000" opacity={0.14} />
      <path d={collar} fill={mix(color, '#fff', 0.25)} stroke="#000" strokeOpacity={0.22} strokeWidth={0.8} strokeLinejoin="round" />
      <path d={collar} fill={`${k}fold)`} />
      <path d={`M-70 ${hemY - 60}Q-40 ${hemY - 90} -62 ${hemY - 120}`} fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={9} filter={`${k}b4)`} />
      <path d={`M60 ${hemY - 40}Q38 ${hemY - 80} 56 ${hemY - 130}`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={8} filter={`${k}b4)`} />
      <path d={`M-20 ${hemY - 30}Q-6 ${hemY - 70} -22 ${hemY - 112}`} fill="none" stroke="#000" strokeOpacity={0.08} strokeWidth={6} filter={`${k}b2)`} />
      <Ln x1={0} y1={-172} x2={0} y2={hemY - 4} o={0.18} w={1.2} />
      {buttons.map((y) => <g key={y}><circle cx={0} cy={y} r={3} fill={mix(color, '#fff', 0.55)} stroke="#000" strokeOpacity={0.3} strokeWidth={0.7} /><circle cx={-0.8} cy={y - 0.9} r={0.9} fill="#fff" opacity={0.9} /></g>)}
    </g>
  )
}
const hangingShirt: Obj = (c) => (
  <Hung c={c} color={c.c} hemY={0} buttons={[-150, -124, -98, -72, -46]}
    sil="M-86 -178L-30 -204Q0 -186 30 -204L86 -178L128 -104L100 -86L78 -118L78 -6Q0 8 -78 -6L-78 -118L-100 -86L-128 -104Z"
    collar="M-30 -204L-8 -176L-36 -168L-46 -192ZM30 -204L8 -176L36 -168L46 -192Z"
    sleeve="M-86 -178L-128 -104L-100 -86L-78 -118Z" />
)
const hangingTunic: Obj = (c) => (
  <Hung c={c} color="#7E8856" hemY={0} buttons={[-160, -130, -100, -70, -40]}
    sil="M-90 -186L-28 -208Q0 -192 28 -208L90 -186L136 -56L110 -44L84 -120L98 -6Q0 10 -98 -6L-84 -120L-110 -44L-136 -56Z"
    collar="M-28 -208Q0 -192 28 -208L22 -196Q0 -176 -22 -196Z"
    sleeve="M-90 -186L-136 -56L-110 -44L-84 -120ZM90 -186L136 -56L110 -44L84 -120Z" />
)

/* ================= HOME ================= */
const mug: Obj = (c) => (
  <g>
    <Shd c={c} w={78} />
    <path d="M60 -106C116 -114 118 -34 58 -26" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={19} strokeLinecap="round" transform="translate(2 3)" />
    <path d="M60 -106C116 -114 118 -34 58 -26" fill="none" stroke={c.c} strokeWidth={17} strokeLinecap="round" />
    <path d="M60 -106C116 -114 118 -34 58 -26" fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={5} strokeLinecap="round" transform="translate(2 2)" />
    <path d="M60 -108C108 -114 110 -38 58 -30" fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={2.4} strokeLinecap="round" transform="translate(0 -1)" />
    <P c={c} d="M-62 -128V-16Q-62 0 -46 0H46Q62 0 62 -16V-128Z" f={c.c} o={['cylS', 'speck:0.7']} />
    <P c={c} d="M-62 -66Q-30 -52 0 -62Q30 -74 62 -58V-16Q62 0 46 0H-46Q-62 0 -62 -16Z" f={c.a} o={['cylS', 'speck:0.5', 'top:0.3']} />
    <ellipse cx={0} cy={-128} rx={62} ry={13} fill={mix(c.c, '#fff', 0.4)} />
    <ellipse cx={0} cy={-128} rx={62} ry={13} fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={1} />
    <ellipse cx={0} cy={-127} rx={53} ry={9.5} fill="#4A3224" />
    <ellipse cx={0} cy={-127} rx={53} ry={9.5} fill={`url(#${c.u}cyl)`} opacity={0.5} />
    <path d="M-34 -132Q-8 -137 24 -134" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.6} strokeLinecap="round" />
    <Sp c={c} x={-53} y={-118} w={9} h={98} o={0.95} />
    <Sp c={c} x={-40} y={-112} w={3} h={48} o={0.5} />
    <Sp c={c} x={50} y={-110} w={3} h={88} o={0.4} />
  </g>
)
const vase: Obj = (c) => {
  const body = 'M-24 -190Q-24 -168 -48 -132Q-78 -88 -68 -46Q-62 0 -34 0H34Q62 0 68 -46Q78 -88 48 -132Q24 -168 24 -190Z'
  return (
    <g>
      <Shd c={c} w={64} />
      {/* dried stems */}
      {[[-10, -48, -250, '#8B6B3E'], [6, 18, -262, '#9A7B4A'], [2, -4, -222, '#7C8A5E']].map(([x0, x1, y1, col], i) => (
        <g key={i}>
          <path d={`M${x0} -186Q${(x0 as number) + (x1 as number) / 3} ${(y1 as number) / 2} ${x1} ${y1}`} fill="none" stroke={col as string} strokeWidth={2.2} strokeLinecap="round" />
          {i < 2 ? <ellipse cx={x1 as number} cy={(y1 as number) - 14} rx={9} ry={22} fill={col as string} opacity={0.75} filter={`url(#${c.u}b1)`} transform={`rotate(${i ? 14 : -16} ${x1} ${y1})`} /> : [0, 1, 2, 3].map((j) => <ellipse key={j} cx={(x1 as number) + (j % 2 ? 11 : -11)} cy={(y1 as number) + j * 12} rx={13} ry={5} fill={c.a} opacity={0.85} transform={`rotate(${j % 2 ? -24 : 24} ${(x1 as number) + (j % 2 ? 11 : -11)} ${(y1 as number) + j * 12})`} />)}
        </g>
      ))}
      <P c={c} d={body} f="#D9CBB0" o={['cylS', 'speck:0.8', 'top:0.5']} />
      <ellipse cx={0} cy={-190} rx={27} ry={6.5} fill="#EFE6D2" />
      <ellipse cx={0} cy={-190} rx={21} ry={4.4} fill="#4A3C2C" />
      <path d="M-70 -62Q0 -44 70 -62" fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={2.4} />
      <Sp c={c} x={-52} y={-132} w={9} h={100} o={0.8} />
      <Sp c={c} x={-18} y={-186} w={4} h={24} o={0.6} />
    </g>
  )
}
function Pillow({ c, color, tilt = 0, dx = 0, dy = 0, s = 1 }: { c: Cx; color: string; tilt?: number; dx?: number; dy?: number; s?: number }) {
  const d = 'M-112 -150Q0 -138 112 -150Q100 -75 112 0Q0 12 -112 0Q-100 -75 -112 -150Z'
  return (
    <g transform={`translate(${dx} ${dy}) rotate(${tilt} 0 -75) scale(${s})`}>
      <P c={c} d={d} f={color} o={['pill', 'linen', 'fold:0.5']} />
      {[[-108, -146, 36, -112], [108, -146, -34, -112], [-108, -4, 36, -40], [108, -4, -34, -40]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 4} ${x2} ${y2}`} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={7} strokeLinecap="round" filter={`url(#${c.u}b4)`} />
      ))}
      <path d="M-100 -142Q0 -131 100 -142Q90 -75 100 -8Q0 3 -100 -8Q-90 -75 -100 -142Z" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1} strokeDasharray="4 3" />
    </g>
  )
}
const cushions: Obj = (c) => (
  <g>
    <Shd c={c} w={116} />
    <Pillow c={c} color={c.a} tilt={-7} dx={-22} dy={-14} s={0.9} />
    <Pillow c={c} color={mix(c.b, '#fff', 0.25)} tilt={3} dx={12} />
  </g>
)
const candle: Obj = (c) => (
  <g>
    <circle cx={0} cy={-132} r={96} fill={`url(#${c.u}glow)`} />
    <Shd c={c} w={62} />
    <P c={c} d={rr(-57, -118, 114, 118, 15)} f="#E7DFCD" o={['cylS']} op={0.7} />
    <P c={c} d={rr(-50, -102, 100, 96, 9)} f="#F2E8D0" o={['cyl', 'paper:0.5']} />
    <ellipse cx={0} cy={-102} rx={50} ry={6.5} fill="#F8EFD8" />
    <ellipse cx={0} cy={-102} rx={22} ry={3.4} fill="#E5D3A6" />
    <line x1={0} y1={-103} x2={1} y2={-122} stroke="#2E241E" strokeWidth={2.4} strokeLinecap="round" />
    <path d="M0 -152C11 -136 12 -122 0 -112C-12 -122 -11 -136 0 -152Z" fill={`url(#${c.u}flame)`} />
    <path d="M0 -140C5 -132 5 -124 0 -119C-5 -124 -5 -132 0 -140Z" fill="#FFF6D6" />
    <ellipse cx={0} cy={-114} rx={4} ry={3} fill="#6AA0E8" opacity={0.7} />
    <Lab c={c} x={-34} y={-82} w={68} h={44} ink={c.a} b={4} bg="#F7F1E4" />
    <ellipse cx={0} cy={-118} rx={57} ry={6} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={1.4} />
    <path d="M-57 -14Q0 -4 57 -14V-4Q0 4 -57 -4Z" fill="#fff" opacity={0.3} />
    <Sp c={c} x={-49} y={-110} w={7} h={92} o={0.9} />
    <Sp c={c} x={42} y={-106} w={3} h={80} o={0.5} />
  </g>
)

/* ================= FOOD ================= */
const chilliJar: Obj = (c) => (
  <g>
    <Shd c={c} w={88} />
    <P c={c} d={rr(-58, -124, 116, 124, 22)} f="#EAD8CC" o={['cylS']} op={0.8} />
    <P c={c} d={rr(-52, -114, 104, 106, 17)} f="#B22408" o={['cylS', 'speck:0.9', 'grain:0.4']} />
    <path d="M-52 -114Q0 -108 52 -114V-104Q0 -96 -52 -104Z" fill="#7A1604" opacity={0.5} />
    <ellipse cx={-14} cy={-108} rx={22} ry={2.6} fill="#F0A070" opacity={0.5} />
    <P c={c} d={rr(-62, -152, 124, 32, 6)} f={GOLD} o={['metal', 'top:0.4']} />
    {Array.from({ length: 24 }).map((_, i) => <Ln key={i} x1={-58 + i * 5} y1={-148} x2={-58 + i * 5} y2={-124} o={0.11} w={1} />)}
    <rect x={-62} y={-122} width={124} height={4} fill="#000" opacity={0.25} />
    <Lab c={c} x={-40} y={-92} w={80} h={56} ink="#8E2A12" bg="#F0E2C8" mark={false} b={4} />
    <path d="M-16 -66C-4 -60 14 -62 22 -74C12 -68 0 -68 -16 -66ZM-2 -78C4 -86 12 -82 10 -76Z" fill="#C8340E" />
    <path d="M18 -74Q26 -84 30 -78" fill="none" stroke={c.b} strokeWidth={2.6} strokeLinecap="round" />
    <Sp c={c} x={-50} y={-112} w={8} h={96} o={0.9} />
    <Sp c={c} x={44} y={-108} w={3} h={84} o={0.45} />
    <g transform="translate(92 -4) rotate(-8)">
      <path d="M0 0C42 -4 52 -22 44 -40C36 -22 18 -10 -6 -8Z" fill="#C42C0B" />
      <path d="M0 0C42 -4 52 -22 44 -40C36 -22 18 -10 -6 -8Z" fill={`url(#${c.u}top)`} />
      <path d="M6 -6C26 -8 38 -16 42 -30" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeLinecap="round" filter={`url(#${c.u}b1)`} />
      <path d="M44 -40Q46 -50 54 -48" fill="none" stroke={c.b} strokeWidth={3.4} strokeLinecap="round" />
    </g>
  </g>
)
const chipsPouch: Obj = (c) => {
  const body = 'M-74 -2Q-86 -110 -76 -218H76Q86 -110 74 -2Q0 10 -74 -2Z'
  return (
    <g>
      <Shd c={c} w={76} />
      <path d={body} fill="#E1AC45" />
      <path d={body} fill={`url(#${c.u}pill)`} opacity={0.55} />
      <circle cx={0} cy={-128} r={50} fill="#FFF1D2" />
      <circle cx={0} cy={-128} r={50} fill="none" stroke={c.a} strokeOpacity={0.75} strokeWidth={3} />
      {[[-16, -150, 14], [16, -138, 15], [-8, -112, 13], [20, -108, 11]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${i * 38} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx={r + 4} ry={r} fill="#EFC45A" stroke="#BB8A2A" strokeWidth={1.2} />
          <ellipse cx={x - 3} cy={y - 3} rx={r * 0.5} ry={r * 0.3} fill="#fff" opacity={0.5} />
        </g>
      ))}
      <rect x={-58} y={-66} width={116} height={30} rx={4} fill={c.a} />
      <Ln x1={-32} y1={-55} x2={32} y2={-55} s="#fff" o={0.85} w={2.2} />
      <Ln x1={-20} y1={-46} x2={20} y2={-46} s="#fff" o={0.5} w={1.4} />
      <path d={body} fill={`url(#${c.u}foil)`} />
      <path d={body} fill={`url(#${c.u}cylS)`} />
      <P c={c} d={rr(-79, -234, 158, 20, 2)} f="#D79F38" o={['foil', 'cyl']} />
      {Array.from({ length: 26 }).map((_, i) => <Ln key={i} x1={-75 + i * 6} y1={-231} x2={-75 + i * 6} y2={-217} o={0.2} w={1} />)}
      <path d="M-78 -12Q0 6 78 -12V-2Q0 14 -78 -2Z" fill="#C48A28" />
      <path d="M-78 -12Q0 6 78 -12" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={1} />
      <path d="M-74 -224L-62 -214" stroke="#000" strokeOpacity={0.3} strokeWidth={1.2} />
    </g>
  )
}
const cookieJar: Obj = (c) => {
  const cookie = (x: number, y: number, r: number, k: number) => (
    <g key={k}>
      <circle cx={x} cy={y} r={r} fill={`url(#${c.u}cook)`} />
      <circle cx={x} cy={y} r={r} fill="#000" filter={`url(#${c.u}crumb)`} opacity={0.5} />
      {[[-0.4, -0.3], [0.35, -0.2], [0.05, 0.4], [0.5, 0.35], [-0.45, 0.3], [0, -0.05]].map(([a, b], j) => (
        <g key={j}><ellipse cx={x + a * r} cy={y + b * r} rx={r * 0.14} ry={r * 0.1} fill="#3A2417" /><ellipse cx={x + a * r - 1} cy={y + b * r - 1.5} rx={r * 0.05} ry={r * 0.03} fill="#fff" opacity={0.4} /></g>
      ))}
    </g>
  )
  return (
    <g>
      <Shd c={c} w={98} />
      <path d={rr(-70, -130, 140, 130, 20)} fill="#DCE6E4" opacity={0.3} />
      {cookie(-34, -36, 34, 0)}{cookie(36, -34, 34, 1)}{cookie(-4, -88, 36, 2)}
      <P c={c} d={rr(-70, -130, 140, 130, 20)} f="#fff" o={['cylS']} op={0.45} />
      <path d={rr(-67, -127, 134, 124, 18)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.4} />
      <Sp c={c} x={-60} y={-118} w={9} h={100} o={0.95} />
      <Sp c={c} x={52} y={-112} w={4} h={86} o={0.5} />
      <P c={c} d={rr(-76, -158, 152, 32, 8)} f="#C7A271" o={['cyl', 'wood', 'top:0.4']} />
      <path d="M-76 -134H76" stroke="#000" strokeOpacity={0.3} strokeWidth={2} />
      <path d="M-72 -128Q0 -118 72 -128" fill="none" stroke="#E9DDC2" strokeWidth={3.4} strokeDasharray="1 0" />
      <path d="M0 -126C-26 -112 -30 -96 -16 -98ZM0 -126C26 -112 30 -96 16 -98Z" fill="#E9DDC2" stroke="#000" strokeOpacity={0.2} strokeWidth={0.6} />
      {cookie(112, -22, 26, 3)}
      <g transform="translate(-118 -2)">
        <path d="M-26 0A26 26 0 1 1 8 -34L0 -14L6 0Z" fill={`url(#${c.u}cook)`} transform="translate(0 -22)" />
        <circle cx={-6} cy={-28} r={3} fill="#3A2417" /><circle cx={6} cy={-14} r={2.6} fill="#3A2417" />
      </g>
      {[[-92, 2], [-76, 4], [126, 3], [140, 1]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} fill="#8A5A2E" />)}
    </g>
  )
}
const coffeeBag: Obj = (c) => (
  <g>
    <Shd c={c} w={78} />
    <path d="M-68 -2L-72 -172H72L68 -2Q0 8 -68 -2Z" fill="#B88B58" />
    <P c={c} d="M-68 -2L-72 -172H72L68 -2Q0 8 -68 -2Z" f="#B88B58" o={['cylS', 'paper', 'top:0.4']} />
    <path d="M50 -170L72 -172L68 -2L52 -4Z" fill="#000" opacity={0.18} />
    <Lab c={c} x={-46} y={-132} w={92} h={86} ink="#2B1F18" bg="#F3EADA" mark={false} b={3} />
    <g transform="translate(0 -104) rotate(-24)">
      <ellipse rx={13} ry={9} fill="#4A2E1C" /><path d="M-12 0Q0 -5 12 0" fill="none" stroke="#F3EADA" strokeWidth={1.4} />
      <ellipse cx={-4} cy={-3} rx={4} ry={1.8} fill="#fff" opacity={0.4} />
    </g>
    <Ln x1={-26} y1={-78} x2={26} y2={-78} s="#2B1F18" o={0.7} w={2} />
    <Ln x1={-18} y1={-68} x2={18} y2={-68} s="#2B1F18" o={0.35} w={1.4} />
    <rect x={-72} y={-176} width={144} height={8} fill="#000" opacity={0.28} filter={`url(#${c.u}b2)`} />
    <P c={c} d="M-74 -170L74 -170L70 -196Q0 -204 -70 -196Z" f="#A67A48" o={['cyl', 'paper', 'fold:0.6']} />
    <path d="M-74 -170H74" stroke="#000" strokeOpacity={0.3} strokeWidth={1.6} />
    <P c={c} d={rr(-72, -190, 144, 7, 2)} f="#8D8D90" o={['metal']} />
    <path d="M-70 -196Q0 -204 70 -196" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.4} />
    {[[-96, 2], [-104, 5], [96, 3], [108, 0], [88, 6]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y - 4}) rotate(${i * 50})`}><ellipse rx={7} ry={4.6} fill="#4A2E1C" /><path d="M-6 0Q0 -2 6 0" stroke="#1F130B" strokeWidth={0.9} fill="none" /><ellipse cx={-2} cy={-1.5} rx={2.4} ry={1} fill="#fff" opacity={0.35} /></g>
    ))}
  </g>
)

/* ================= MODEST WEAR ================= */
function Scarf({ c, y, w, color, k }: { c: Cx; y: number; w: number; color: string; k: number }) {
  const d = `M${-w / 2} ${y}Q${-w / 2 - 6} ${y - 24} ${-w / 2 + 2} ${y - 44}Q0 ${y - 52 + k * 3} ${w / 2 - 2} ${y - 44}Q${w / 2 + 6} ${y - 24} ${w / 2} ${y}Q0 ${y + 8} ${-w / 2} ${y}Z`
  return (
    <g>
      <rect x={-w / 2} y={y - 48} width={w} height={8} fill="#000" opacity={0.2} filter={`url(#${c.u}b2)`} />
      <P c={c} d={d} f={color} o={['satin', 'cyl:0.8', 'fold']} />
      <path d={`M${-w / 2 + 6} ${y - 40}Q0 ${y - 46 + k * 3} ${w / 2 - 6} ${y - 40}`} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} strokeLinecap="round" filter={`url(#${c.u}b1)`} />
      <path d={`M${-w / 2 + 4} ${y - 4}Q0 ${y + 4} ${w / 2 - 4} ${y - 4}`} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={2} />
      <path d={`M${w / 2 - 26} ${y - 40}Q${w / 2 - 10} ${y - 20} ${w / 2 - 22} ${y - 2}`} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={5} filter={`url(#${c.u}b2)`} />
    </g>
  )
}
const hijabStack: Obj = (c) => (
  <g>
    <Shd c={c} w={112} />
    <Scarf c={c} y={0} w={236} color="#E5E1D3" k={0} />
    <Scarf c={c} y={-42} w={228} color={c.a} k={1} />
    <Scarf c={c} y={-84} w={222} color={mix(c.b, '#fff', 0.1)} k={2} />
    <g transform="translate(62 -112)">
      <circle r={13} fill={`url(#${c.u}gold)`} stroke="#8F6D2E" strokeWidth={0.8} />
      <circle r={8} fill="none" stroke="#8F6D2E" strokeOpacity={0.6} strokeWidth={1} />
      <circle r={5} fill={`url(#${c.u}pearl)`} />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={10 * Math.cos((a * Math.PI) / 180)} cy={10 * Math.sin((a * Math.PI) / 180)} r={1.6} fill="#fff" opacity={0.8} />)}
    </g>
  </g>
)
const pleatedSkirt: Obj = (c) => {
  const N = 16, col = '#26324B'
  return (
    <g>
      <path d="M-120 -4L-46 -222H46L120 -4Q0 14 -120 -4Z" fill="#000" opacity={0.15} filter={`url(#${c.u}b4)`} transform="translate(16 12)" />
      <path d="M0 -270Q0 -278 0 -282Q-4 -300 8 -304Q16 -302 14 -294" fill="none" stroke="#8D8D8F" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M0 -268V-250M-62 -244L0 -268L62 -244" fill="none" stroke="#8D8D8F" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-46 -222L-120 -4Q0 14 120 -4L46 -222Z" fill={col} />
      {Array.from({ length: N }).map((_, i) => {
        const a = i / N, b = (i + 1) / N
        const bx = (t: number) => -120 + t * 240, tx = (t: number) => -46 + t * 92
        const wob = (i % 3) * 2
        return <path key={i} d={`M${tx(a)} -222L${tx(b)} -222L${bx(b)} ${-4 - wob}Q${bx((a + b) / 2)} ${8 - wob} ${bx(a)} ${-4 - wob}Z`} fill={`url(#${c.u}${i % 2 ? 'pl2' : 'pl1'})`} />
      })}
      <path d="M-46 -222L-120 -4Q0 14 120 -4L46 -222Z" fill="#000" filter={`url(#${c.u}grain)`} opacity={0.35} />
      <path d="M-46 -222L-120 -4Q0 14 120 -4L46 -222Z" fill={`url(#${c.u}fold)`} />
      <path d="M-120 -4Q0 14 120 -4" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={1.4} />
      <P c={c} d={rr(-48, -240, 96, 22, 4)} f="#1A2336" o={['cyl', 'grain:0.6', 'top:0.5']} />
      <circle cx={30} cy={-229} r={4.4} fill={GOLD} stroke="#7A5C22" strokeWidth={0.6} /><circle cx={28.8} cy={-230.4} r={1.5} fill="#fff" opacity={0.85} />
      <path d="M-30 -246L-30 -240M30 -246L30 -240" stroke="#8D8D8F" strokeWidth={3} />
    </g>
  )
}
const brooch: Obj = (c) => (
  <g>
    <Shd c={c} w={92} />
    <P c={c} d="M-72 -62L-64 -156Q0 -164 64 -156L72 -62Z" f={mix(c.a, '#fff', 0.1)} o={['cyl', 'grain:0.5', 'top:0.4']} />
    <path d="M-60 -70L-54 -148Q0 -154 54 -148L60 -70Z" fill="#F1E8DB" />
    <path d="M-60 -70L-54 -148Q0 -154 54 -148L60 -70Z" fill={`url(#${c.u}satin)`} />
    <P c={c} d={rr(-82, -58, 164, 58, 10)} f={c.a} o={['cyl', 'grain:0.6', 'top:0.4']} />
    <path d="M-82 -58L-68 -84H68L82 -58Z" fill="#EADFD0" />
    <path d="M-82 -58L-68 -84H68L82 -58Z" fill={`url(#${c.u}fold)`} />
    <path d="M-62 -60L-52 -78H52L62 -60Z" fill="#CDB89C" />
    <path d="M-62 -60L-52 -78H52L62 -60Z" fill="#000" opacity={0.1} />
    <rect x={-70} y={-26} width={140} height={1.6} fill={GOLD} opacity={0.9} />
    <rect x={-82} y={-60} width={164} height={3} fill="#000" opacity={0.18} />
    <g transform="translate(0 -69) scale(0.62 0.5)">
      <ellipse cx={0} cy={12} rx={38} ry={9} fill="#000" opacity={0.25} filter={`url(#${c.u}b2)`} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-22} rx={13} ry={21} fill={`url(#${c.u}gold)`} stroke="#8F6D2E" strokeWidth={0.8} transform={`rotate(${a})`} />)}
      <circle r={13} fill={`url(#${c.u}gold)`} stroke="#8F6D2E" strokeWidth={0.8} />
      <circle r={9} fill={`url(#${c.u}pearl)`} />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={32 * Math.sin((a * Math.PI) / 180)} cy={-32 * Math.cos((a * Math.PI) / 180)} r={3.6} fill={`url(#${c.u}pearl)`} />)}
    </g>
  </g>
)

const OBJ: Record<string, { draw: Obj; h: number; w: number; hang?: boolean }> = {
  'beauty-1': { draw: creamJar, h: 120, w: 160 },
  'beauty-2': { draw: tonerBottle, h: 266, w: 92 },
  'beauty-3': { draw: serumBottle, h: 244, w: 102 },
  'beauty-4': { draw: tube, h: 226, w: 112 },
  'fashion-1': { draw: shirtStack, h: 142, w: 246 },
  'fashion-2': { draw: trousers, h: 126, w: 218 },
  'fashion-3': { draw: tote, h: 266, w: 200 },
  'fashion-4': { draw: hangingShirt, h: 262, w: 260, hang: true },
  'home-1': { draw: mug, h: 134, w: 176 },
  'home-2': { draw: vase, h: 266, w: 150 },
  'home-3': { draw: cushions, h: 176, w: 270 },
  'home-4': { draw: candle, h: 156, w: 118 },
  'food-1': { draw: chilliJar, h: 158, w: 190 },
  'food-2': { draw: chipsPouch, h: 236, w: 176 },
  'food-3': { draw: cookieJar, h: 160, w: 280 },
  'food-4': { draw: coffeeBag, h: 206, w: 190 },
  'modest-1': { draw: hijabStack, h: 136, w: 240 },
  'modest-2': { draw: hangingTunic, h: 270, w: 276, hang: true },
  'modest-3': { draw: pleatedSkirt, h: 300, w: 242, hang: true },
  'modest-4': { draw: brooch, h: 166, w: 166 },
}

/* background props, out of focus */
function Sprig({ c, x, y, s = 1, flip = false, col }: { c: Cx; x: number; y: number; s?: number; flip?: boolean; col: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={`url(#${c.u}dof)`} opacity={0.8}>
      <path d="M0 0C6 -60 -4 -120 8 -190" fill="none" stroke={col} strokeWidth={3} strokeLinecap="round" />
      {[[-4, -40, -24], [4, -62, 26], [-2, -92, -28], [6, -118, 28], [4, -150, -22], [8, -178, 20]].map(([px, py, r], i) => (
        <ellipse key={i} cx={px + (r > 0 ? 16 : -16)} cy={py} rx={20} ry={8} transform={`rotate(${r} ${px} ${py})`} fill={col} />
      ))}
    </g>
  )
}

/* Scenes */
type Placed = { k: string; x: number; y: number; s: number }
const HERO: Record<string, { items: Placed[]; deco: 'arch' | 'circle' | 'window' }> = {
  beauty: { deco: 'arch', items: [{ k: 'beauty-2', x: 290, y: 352, s: 1.02 }, { k: 'beauty-1', x: 408, y: 354, s: 1.3 }, { k: 'beauty-3', x: 528, y: 352, s: 1.05 }, { k: 'beauty-4', x: 650, y: 352, s: 0.9 }] },
  fashion: { deco: 'window', items: [{ k: 'fashion-4', x: 290, y: 338, s: 1.02 }, { k: 'fashion-3', x: 500, y: 352, s: 0.98 }, { k: 'fashion-1', x: 650, y: 352, s: 0.78 }] },
  home: { deco: 'window', items: [{ k: 'home-3', x: 160, y: 354, s: 0.62 }, { k: 'home-2', x: 310, y: 352, s: 1.02 }, { k: 'home-4', x: 450, y: 354, s: 1.4 }, { k: 'home-1', x: 590, y: 354, s: 1.15 }] },
  food: { deco: 'circle', items: [{ k: 'food-4', x: 150, y: 354, s: 0.9 }, { k: 'food-2', x: 290, y: 354, s: 1.1 }, { k: 'food-1', x: 440, y: 354, s: 1.4 }, { k: 'food-3', x: 625, y: 354, s: 0.95 }] },
  modest: { deco: 'arch', items: [{ k: 'modest-4', x: 180, y: 354, s: 0.9 }, { k: 'modest-2', x: 312, y: 330, s: 0.96 }, { k: 'modest-3', x: 484, y: 335, s: 0.9 }, { k: 'modest-1', x: 650, y: 354, s: 0.92 }] },
}
const STORY: Record<string, Placed[]> = {
  beauty: [{ k: 'beauty-3', x: 215, y: 388, s: 1.3 }, { k: 'beauty-1', x: 385, y: 390, s: 1.4 }],
  fashion: [{ k: 'fashion-3', x: 222, y: 390, s: 1.05 }, { k: 'fashion-1', x: 400, y: 392, s: 1.0 }],
  home: [{ k: 'home-1', x: 205, y: 390, s: 1.4 }, { k: 'home-4', x: 380, y: 390, s: 1.6 }],
  food: [{ k: 'food-3', x: 270, y: 392, s: 1.2 }, { k: 'food-1', x: 440, y: 392, s: 1.05 }],
  modest: [{ k: 'modest-1', x: 240, y: 392, s: 1.1 }, { k: 'modest-4', x: 430, y: 392, s: 1.3 }],
}

function Defs({ c }: { c: Cx }) {
  const u = c.u
  const st = (o: number, col: string, a: number) => <stop offset={o} stopColor={col} stopOpacity={a} />
  const light = (id: string, freq: string, oct: number, seed: number, k: number, off: number) => (
    <filter id={`${u}${id}`} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
      {id === 'linen' ? (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="0.1 1.5" numOctaves={1} seed={seed} result="a" />
          <feTurbulence type="fractalNoise" baseFrequency="1.5 0.1" numOctaves={1} seed={seed + 3} result="b" />
          <feComposite in="a" in2="b" operator="arithmetic" k2={0.5} k3={0.5} />
        </>
      ) : <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={oct} seed={seed} />}
      <feColorMatrix values={`0 0 0 0 0.28  0 0 0 0 0.22  0 0 0 0 0.17  ${k} 0 0 0 ${off}`} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  )
  const noise = (id: string, freq: string, oct: number, seed: number, rgb: string, k: number, off: number) => (
    <filter id={`${u}${id}`} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={oct} seed={seed} />
      <feColorMatrix values={`0 0 0 0 ${rgb.split(' ')[0]}  0 0 0 0 ${rgb.split(' ')[1]}  0 0 0 0 ${rgb.split(' ')[2]}  ${k} 0 0 0 ${off}`} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  )
  const blur = (id: string, r: number) => <filter id={`${u}${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={r} /></filter>
  return (
    <defs>
      <linearGradient id={`${u}cyl`} x1="0" x2="1" y1="0" y2="0">
        {st(0, '#000', 0.3)}{st(0.1, '#000', 0.08)}{st(0.27, '#fff', 0.3)}{st(0.42, '#fff', 0.06)}{st(0.66, '#000', 0.06)}{st(0.86, '#000', 0.26)}{st(0.945, '#000', 0.32)}{st(0.985, '#fff', 0.22)}{st(1, '#fff', 0.1)}
      </linearGradient>
      <linearGradient id={`${u}cylS`} x1="0" x2="1" y1="0" y2="0">
        {st(0, '#000', 0.5)}{st(0.07, '#000', 0.2)}{st(0.22, '#fff', 0.2)}{st(0.4, '#000', 0.02)}{st(0.7, '#000', 0.14)}{st(0.9, '#000', 0.36)}{st(0.955, '#000', 0.42)}{st(0.99, '#fff', 0.3)}{st(1, '#fff', 0.15)}
      </linearGradient>
      <linearGradient id={`${u}top`} x1="0" x2="0" y1="0" y2="1">
        {st(0, '#fff', 0.3)}{st(0.18, '#fff', 0)}{st(0.8, '#000', 0)}{st(1, '#000', 0.24)}
      </linearGradient>
      <linearGradient id={`${u}fold`} x1="0" x2="0" y1="0" y2="1">
        {st(0, '#fff', 0.2)}{st(0.5, '#fff', 0)}{st(1, '#000', 0.16)}
      </linearGradient>
      <linearGradient id={`${u}metal`} x1="0" x2="1" y1="0" y2="0">
        {st(0, '#000', 0.42)}{st(0.16, '#fff', 0.5)}{st(0.3, '#000', 0.08)}{st(0.5, '#fff', 0.3)}{st(0.72, '#000', 0.26)}{st(0.9, '#fff', 0.34)}{st(1, '#000', 0.45)}
      </linearGradient>
      <linearGradient id={`${u}satin`} x1="0" x2="1" y1="0" y2="0.35">
        {st(0, '#000', 0.2)}{st(0.18, '#fff', 0.45)}{st(0.3, '#fff', 0)}{st(0.5, '#000', 0.14)}{st(0.66, '#fff', 0.4)}{st(0.8, '#fff', 0)}{st(1, '#000', 0.3)}
      </linearGradient>
      <linearGradient id={`${u}foil`} x1="0" x2="1" y1="0" y2="0.5">
        {st(0, '#fff', 0)}{st(0.12, '#fff', 0.5)}{st(0.2, '#fff', 0)}{st(0.45, '#000', 0.14)}{st(0.58, '#fff', 0.38)}{st(0.66, '#fff', 0)}{st(1, '#000', 0.18)}
      </linearGradient>
      <linearGradient id={`${u}spec`} x1="0" x2="0" y1="0" y2="1">
        {st(0, '#fff', 0)}{st(0.14, '#fff', 1)}{st(0.8, '#fff', 0.55)}{st(1, '#fff', 0)}
      </linearGradient>
      <linearGradient id={`${u}pl1`} x1="0" x2="1" y1="0" y2="0">{st(0, '#000', 0.28)}{st(0.55, '#fff', 0.12)}{st(1, '#000', 0.02)}</linearGradient>
      <linearGradient id={`${u}pl2`} x1="0" x2="1" y1="0" y2="0">{st(0, '#000', 0.02)}{st(0.45, '#fff', 0.1)}{st(1, '#000', 0.3)}</linearGradient>
      <linearGradient id={`${u}flame`} x1="0" x2="0" y1="0" y2="1">{st(0, '#FFF1B8', 1)}{st(0.45, '#FFB93C', 1)}{st(1, '#E8641E', 0.9)}</linearGradient>
      <linearGradient id={`${u}gobo`} x1="0" x2="1" y1="0" y2="0">{st(0, '#fff', 0)}{st(0.25, '#fff', 0.5)}{st(0.75, '#fff', 0.5)}{st(1, '#fff', 0)}</linearGradient>
      <radialGradient id={`${u}gold`} cx="0.35" cy="0.3" r="0.8">{st(0, '#FBE6A8', 1)}{st(0.5, GOLD, 1)}{st(1, '#8F6D2E', 1)}</radialGradient>
      <radialGradient id={`${u}pearl`} cx="0.35" cy="0.3" r="0.75">{st(0, '#fff', 1)}{st(0.6, '#EFE8E0', 1)}{st(1, '#BFB4A8', 1)}</radialGradient>
      <radialGradient id={`${u}cook`} cx="0.4" cy="0.35" r="0.75">{st(0, '#E8B574', 1)}{st(0.65, '#CF9552', 1)}{st(1, '#9A6532', 1)}</radialGradient>
      <radialGradient id={`${u}pill`} cx="0.5" cy="0.45" r="0.65">{st(0, '#fff', 0.2)}{st(0.7, '#000', 0.02)}{st(1, '#000', 0.3)}</radialGradient>
      <radialGradient id={`${u}sh`}>{st(0, '#2A1A14', 0.42)}{st(0.6, '#2A1A14', 0.12)}{st(1, '#2A1A14', 0)}</radialGradient>
      <radialGradient id={`${u}shc`}>{st(0, '#140A06', 0.7)}{st(0.7, '#140A06', 0.3)}{st(1, '#140A06', 0)}</radialGradient>
      <radialGradient id={`${u}glow`}>{st(0, '#FFD58A', 0.55)}{st(0.5, '#FFD58A', 0.14)}{st(1, '#FFD58A', 0)}</radialGradient>
      <radialGradient id={`${u}lite`} cx="0.28" cy="0.12" r="0.85">{st(0, '#fff', 0.6)}{st(0.55, '#fff', 0.08)}{st(1, '#fff', 0)}</radialGradient>
      <radialGradient id={`${u}vig`} cx="0.5" cy="0.5" r="0.75">{st(0.55, '#000', 0)}{st(1, '#2A1A14', 0.3)}</radialGradient>
      <radialGradient id={`${u}flr`} cx="0.5" cy="0.5" r="0.5">{st(0, '#fff', 0.3)}{st(1, '#fff', 0)}</radialGradient>
      {blur('b1', 1.1)}{blur('b2', 2.4)}{blur('b4', 5)}{blur('dof', 5.5)}
      {light('linen', '', 1, 3, 1.0, -0.4)}
      {light('paper', '0.7', 3, 7, 0.9, -0.38)}
      {light('wood', '0.012 0.25', 3, 5, 2.2, -1.0)}
      {noise('grain', '0.9', 2, 4, '0.1 0.07 0.05', 2.2, -0.85)}
      {noise('speck', '0.45', 1, 11, '0.25 0.15 0.1', 20, -14.6)}
      {noise('crumb', '0.3', 3, 2, '0.3 0.17 0.08', 3.4, -1.3)}
    </defs>
  )
}

function Backdrop({ c, W, H, fy, deco }: { c: Cx; W: number; H: number; fy: number; deco?: string }) {
  const u = c.u, p = fy / H
  return (
    <g>
      <linearGradient id={`${u}bg`} x1="0" x2="0" y1="0" y2="1">
        <stop offset={0} stopColor={mix(c.wall, '#fff', 0.2)} />
        <stop offset={Math.max(0.05, p - 0.12)} stopColor={c.wall} />
        <stop offset={p - 0.02} stopColor={c.wall2} />
        <stop offset={p + 0.08} stopColor={mix(c.wall2, c.floor, 0.65)} />
        <stop offset={Math.min(0.95, p + 0.3)} stopColor={c.floor} />
        <stop offset={1} stopColor={c.floor2} />
      </linearGradient>
      <rect width={W} height={H} fill={`url(#${u}bg)`} />
      {deco === 'arch' && <path d={`M ${W * 0.34} ${fy + 4} V ${H * 0.34} A ${W * 0.16} ${W * 0.16} 0 0 1 ${W * 0.66} ${H * 0.34} V ${fy + 4} Z`} fill={c.a} opacity={0.13} filter={`url(#${u}b2)`} />}
      {deco === 'circle' && <circle cx={W * 0.52} cy={H * 0.44} r={H * 0.34} fill={c.a} opacity={0.1} filter={`url(#${u}b4)`} />}
      {deco === 'window' && (
        <g opacity={0.55} filter={`url(#${u}b2)`}>
          {[0.06, 0.2].map((x, i) => <rect key={i} x={W * x} y={H * 0.04} width={W * 0.12} height={H * 0.62} fill={`url(#${u}gobo)`} transform={`skewX(-14) translate(${H * 0.1} 0)`} />)}
        </g>
      )}
      <rect y={fy - 40} width={W} height={80} fill={c.wall2} opacity={0.0} />
      <rect width={W} height={H} fill={`url(#${u}lite)`} />
      <ellipse cx={W * 0.5} cy={fy + (H - fy) * 0.55} rx={W * 0.45} ry={(H - fy) * 0.5} fill={`url(#${u}flr)`} />
      {c.u && deco !== undefined && null}
      <rect width={W} height={H} fill={`url(#${u}vig)`} />
      <rect width={W} height={H} fill="#000" filter={`url(#${u}grain)`} opacity={0.12} />
    </g>
  )
}

const Place = ({ c, p }: { c: Cx; p: Placed }) => {
  const o = OBJ[p.k]
  if (!o) return null
  return <g transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>{o.draw(c)}</g>
}

export function Art({ k, className }: { k: string; className?: string }) {
  const u = 'a' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const m = /^(hero|story)-(\w+)$/.exec(k)
  const cat = m ? m[2] : k.split('-')[0]
  const pal = PAL[cat] ?? NEUTRAL
  const c: Cx = { ...pal, u }
  const common = { className, preserveAspectRatio: 'xMidYMid slice', style: { display: 'block', width: '100%', height: '100%' }, role: 'img' as const, 'aria-hidden': true }

  if (m && PAL[cat]) {
    if (m[1] === 'hero') {
      const h = HERO[cat]
      const W = 800, H = 450, fy = 282
      return (
        <svg viewBox={`0 0 ${W} ${H}`} {...common}>
          <Defs c={c} />
          <Backdrop c={c} W={W} H={H} fy={fy} deco={h.deco} />
          <Sprig c={c} x={742} y={fy + 20} s={1.1} col={c.b} />
          <Sprig c={c} x={66} y={fy + 26} s={0.9} flip col={c.b} />
          {h.items.map((p) => <Place key={p.k} c={c} p={p} />)}
        </svg>
      )
    }
    const W = 600, H = 500, fy = 292
    return (
      <svg viewBox={`0 0 ${W} ${H}`} {...common}>
        <Defs c={c} />
        <Backdrop c={c} W={W} H={H} fy={fy} deco="circle" />
        <Sprig c={c} x={540} y={fy + 28} s={1.2} col={c.b} />
        {STORY[cat].map((p) => <Place key={p.k} c={c} p={p} />)}
      </svg>
    )
  }

  const obj = OBJ[k]
  const W = 400, H = 400
  if (!obj) {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} {...common}>
        <Defs c={c} />
        <Backdrop c={c} W={W} H={H} fy={230} />
        <circle cx={200} cy={190} r={62} fill={c.a} opacity={0.18} />
      </svg>
    )
  }
  const s = Math.min(1.6, 196 / obj.h, 262 / obj.w)
  const base = obj.hang ? 300 : 302
  return (
    <svg viewBox={`0 0 ${W} ${H}`} {...common}>
      <Defs c={c} />
      <Backdrop c={c} W={W} H={H} fy={obj.hang ? 340 : 226} />
      {(cat === 'beauty' || cat === 'home') && !obj.hang && <Sprig c={c} x={338} y={base - 10} s={0.62} col={c.b} />}
      <g transform={`translate(200 ${base}) scale(${s})`}>{obj.draw(c)}</g>
    </svg>
  )
}
