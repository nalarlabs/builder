// Product "photograph" stand-ins: calm studio shots drawn as inline SVG. No text, no brands.
// Keys: <category>-1..4, hero-<category>, story-<category>. Everything fills its box and crops with
// preserveAspectRatio="xMidYMid slice", so any image ratio from a theme can crop it.
import { useId, type ReactNode } from 'react'

type Pal = { wall: string; wall2: string; floor: string; floor2: string; a: string; b: string; c: string }
type Cx = Pal & { u: string }

const PAL: Record<string, Pal> = {
  beauty: { wall: '#F4E4E0', wall2: '#E8CDC9', floor: '#EDD7D1', floor2: '#DDBDB6', a: '#B76E79', b: '#8A9A5B', c: '#FBF3EE' },
  fashion: { wall: '#ECE9E4', wall2: '#D9D4CC', floor: '#DAD4CA', floor2: '#C4BDAF', a: '#2B3A55', b: '#C9B79C', c: '#F7F5F2' },
  home: { wall: '#EAE5D8', wall2: '#D8D0BA', floor: '#D0C3A8', floor2: '#B8A78A', a: '#567660', b: '#C08A4B', c: '#F4F1EA' },
  food: { wall: '#FBE9D2', wall2: '#F1D0A5', floor: '#E8C397', floor2: '#D5A672', a: '#CB430E', b: '#3C9E64', c: '#FFF8EC' },
  modest: { wall: '#E7E9E3', wall2: '#D2D8CD', floor: '#CDD3C6', floor2: '#B5BDAC', a: '#1F5B52', b: '#C98B8B', c: '#F8F4EE' },
}
const NEUTRAL: Pal = { wall: '#EEEBE6', wall2: '#DDD8D0', floor: '#D8D3CA', floor2: '#C4BEB2', a: '#8A8378', b: '#B5AE9F', c: '#F6F4F0' }

/* ---------- drawing helpers ---------- */
const cyl = (c: Cx) => `url(#${c.u}cyl)`
function Rc({ c, x, y, w, h, rx = 0, fill, shade = true, op = 1, stroke }: { c: Cx; x: number; y: number; w: number; h: number; rx?: number; fill: string; shade?: boolean; op?: number; stroke?: string }) {
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} />
      {shade && <rect x={x} y={y} width={w} height={h} rx={rx} fill={cyl(c)} />}
    </g>
  )
}
function Pa({ c, d, fill, shade = true, op = 1, stroke, sw }: { c: Cx; d: string; fill: string; shade?: boolean; op?: number; stroke?: string; sw?: number }) {
  return (
    <g opacity={op}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      {shade && <path d={d} fill={cyl(c)} />}
    </g>
  )
}
const Line = ({ x1, y1, x2, y2, s = '#000', o = 0.15, w = 2 }: { x1: number; y1: number; x2: number; y2: number; s?: string; o?: number; w?: number }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={s} strokeOpacity={o} strokeWidth={w} strokeLinecap="round" />
)
const Shadow = ({ c, w = 90, x = 0, y = 0 }: { c: Cx; w?: number; x?: number; y?: number }) => (
  <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.13} fill={`url(#${c.u}sh)`} />
)

/* ---------- objects: base centre at (0,0), grows upward ---------- */
type Obj = (c: Cx) => ReactNode

const creamJar: Obj = (c) => (
  <g>
    <Shadow c={c} w={105} />
    <Rc c={c} x={-75} y={-84} w={150} h={84} rx={16} fill={c.c} />
    <Rc c={c} x={-80} y={-118} w={160} h={38} rx={9} fill={c.a} />
    <rect x={-80} y={-86} width={160} height={5} fill="#000" opacity={0.12} />
    <rect x={-48} y={-66} width={96} height={42} rx={4} fill="#fff" opacity={0.85} />
    <Line x1={-30} y1={-52} x2={30} y2={-52} s={c.a} o={0.5} />
    <Line x1={-22} y1={-42} x2={22} y2={-42} s={c.a} o={0.3} />
    <circle cx={0} cy={-34} r={0} />
  </g>
)
const tonerBottle: Obj = (c) => (
  <g>
    <Shadow c={c} w={70} />
    <Rc c={c} x={-44} y={-195} w={88} h={195} rx={20} fill="#EADAD4" op={0.95} />
    <rect x={-38} y={-135} width={76} height={128} rx={14} fill={c.a} opacity={0.35} />
    <Rc c={c} x={-17} y={-225} w={34} h={34} rx={4} fill="#E4D3CC" />
    <Rc c={c} x={-24} y={-262} w={48} h={42} rx={8} fill={c.a} />
    <rect x={-34} y={-150} width={68} height={72} rx={4} fill="#fff" opacity={0.88} />
    <Line x1={-20} y1={-130} x2={20} y2={-130} s={c.a} o={0.55} />
    <Line x1={-14} y1={-118} x2={14} y2={-118} s={c.a} o={0.3} />
    <Line x1={-24} y1={-100} x2={24} y2={-100} s={c.a} o={0.2} />
    <rect x={-32} y={-190} width={5} height={120} rx={2.5} fill="#fff" opacity={0.55} />
  </g>
)
const serumBottle: Obj = (c) => (
  <g>
    <Shadow c={c} w={72} />
    <Rc c={c} x={-50} y={-130} w={100} h={130} rx={24} fill="#B8793E" op={0.95} />
    <rect x={-44} y={-100} width={88} height={92} rx={18} fill="#7A4A1F" opacity={0.28} />
    <Rc c={c} x={-24} y={-158} w={48} h={34} rx={6} fill={c.c} />
    <Rc c={c} x={-22} y={-168} w={44} h={14} rx={4} fill="#C9B79C" />
    <Pa c={c} d="M -17 -166 L -17 -212 Q -17 -246 0 -246 Q 17 -246 17 -212 L 17 -166 Z" fill={c.a} />
    <rect x={-32} y={-104} width={64} height={52} rx={4} fill="#fff" opacity={0.86} />
    <Line x1={-18} y1={-90} x2={18} y2={-90} s={c.a} o={0.6} />
    <Line x1={-12} y1={-78} x2={12} y2={-78} s={c.a} o={0.3} />
    <rect x={-38} y={-118} width={5} height={96} rx={2.5} fill="#fff" opacity={0.4} />
  </g>
)
const tube: Obj = (c) => (
  <g>
    <Shadow c={c} w={70} />
    <Pa c={c} d="M -40 -44 L -56 -206 L 56 -206 L 40 -44 Z" fill={c.c} />
    <Rc c={c} x={-58} y={-222} w={116} h={16} rx={3} fill="#E5DAD0" />
    {[-46, -30, -14, 2, 18, 34].map((x) => (
      <Line key={x} x1={x} y1={-221} x2={x} y2={-207} o={0.1} w={2} />
    ))}
    <Rc c={c} x={-40} y={-50} w={80} h={50} rx={9} fill={c.a} />
    <rect x={-34} y={-170} width={68} height={70} rx={6} fill={c.a} opacity={0.14} />
    <Line x1={-22} y1={-150} x2={22} y2={-150} s={c.a} o={0.6} />
    <Line x1={-14} y1={-138} x2={14} y2={-138} s={c.a} o={0.3} />
  </g>
)

const shirtStack: Obj = (c) => (
  <g>
    <Shadow c={c} w={150} />
    <Rc c={c} x={-120} y={-46} w={240} h={46} rx={7} fill="#2B3A55" shade={false} />
    <Rc c={c} x={-118} y={-92} w={236} h={46} rx={7} fill={c.b} shade={false} />
    <Rc c={c} x={-122} y={-140} w={244} h={48} rx={8} fill={c.c} shade={false} />
    <rect x={-122} y={-140} width={244} height={48} rx={8} fill={`url(#${c.u}fold)`} />
    <path d="M -22 -140 L 0 -118 L 22 -140 Z" fill="#fff" stroke="#000" strokeOpacity={0.12} />
    {[-128, -118, -108].map((y) => (
      <circle key={y} cx={0} cy={y + 8} r={2.2} fill="#000" opacity={0.18} />
    ))}
    <Line x1={-118} y1={-92} x2={118} y2={-92} o={0.1} />
    <Line x1={-118} y1={-46} x2={118} y2={-46} o={0.14} />
  </g>
)
const trousers: Obj = (c) => (
  <g>
    <Shadow c={c} w={140} />
    <Rc c={c} x={-110} y={-62} w={220} h={62} rx={7} fill={c.b} shade={false} />
    <rect x={-110} y={-62} width={220} height={62} rx={7} fill={`url(#${c.u}fold)`} />
    <Rc c={c} x={-106} y={-122} w={212} h={62} rx={7} fill={c.a} shade={false} />
    <rect x={-106} y={-122} width={212} height={62} rx={7} fill={`url(#${c.u}fold)`} />
    <rect x={-106} y={-122} width={212} height={12} rx={5} fill="#000" opacity={0.18} />
    <Line x1={0} y1={-108} x2={0} y2={-62} o={0.18} />
    <path d="M 40 -108 Q 66 -100 70 -70" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    <circle cx={-82} cy={-116} r={3.2} fill="#fff" opacity={0.5} />
  </g>
)
const tote: Obj = (c) => (
  <g>
    <Shadow c={c} w={115} />
    <path d="M -52 -180 C -52 -270 52 -270 52 -180" fill="none" stroke={c.b} strokeWidth={11} strokeLinecap="round" />
    <path d="M -52 -180 C -52 -270 52 -270 52 -180" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={11} strokeLinecap="round" strokeDasharray="1 7" />
    <Pa c={c} d="M -98 0 L 98 0 L 88 -184 L -88 -184 Z" fill="#E3D6BD" />
    <path d="M -88 -184 L 88 -184" stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
    <rect x={-52} y={-110} width={104} height={74} rx={5} fill="#D6C6A6" stroke="#000" strokeOpacity={0.08} />
    <path d="M -52 -110 L 52 -110" stroke="#fff" strokeOpacity={0.5} strokeDasharray="4 4" />
    <circle cx={0} cy={-150} r={9} fill={c.a} opacity={0.85} />
  </g>
)
const hangingShirt: Obj = (c) => (
  <g>
    <path d="M -10 -262 Q 0 -278 10 -262 Q 14 -252 0 -246 L 0 -238" fill="none" stroke="#6B5A47" strokeWidth={3} strokeLinecap="round" />
    <path d="M -86 -208 L 0 -238 L 86 -208" fill="none" stroke="#9A8468" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -86 -178 L -30 -202 Q 0 -184 30 -202 L 86 -178 L 128 -104 L 100 -86 L 78 -118 L 78 0 L -78 0 L -78 -118 L -100 -86 L -128 -104 Z" fill="#000" opacity={0.1} transform="translate(8 9)" />
    <Pa c={c} d="M -86 -178 L -30 -202 Q 0 -184 30 -202 L 86 -178 L 128 -104 L 100 -86 L 78 -118 L 78 0 L -78 0 L -78 -118 L -100 -86 L -128 -104 Z" fill={c.c} />
    <path d="M -30 -202 Q 0 -184 30 -202 L 26 -192 Q 0 -172 -26 -192 Z" fill="#000" opacity={0.1} />
    <Line x1={0} y1={-186} x2={0} y2={-20} o={0.1} />
    {[-160, -130, -100, -70, -40].map((y) => (
      <circle key={y} cx={0} cy={y} r={2.4} fill="#000" opacity={0.2} />
    ))}
  </g>
)

const mug: Obj = (c) => (
  <g>
    <Shadow c={c} w={90} />
    <path d="M 58 -104 C 112 -110 112 -34 56 -30" fill="none" stroke={c.c} strokeWidth={17} strokeLinecap="round" />
    <path d="M 58 -104 C 112 -110 112 -34 56 -30" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={17} strokeLinecap="round" strokeDasharray="0.1 400" />
    <Rc c={c} x={-62} y={-132} w={124} h={132} rx={18} fill={c.c} />
    <Pa c={c} d="M -62 -132 L 62 -132 L 62 -88 Q 40 -70 20 -84 Q 0 -98 -22 -76 Q -44 -62 -62 -82 Z" fill={c.a} shade={false} />
    <ellipse cx={0} cy={-132} rx={62} ry={13} fill="#6C5E4C" />
    <ellipse cx={0} cy={-132} rx={62} ry={13} fill="none" stroke={c.a} strokeWidth={3} />
    <rect x={-46} y={-118} width={6} height={104} rx={3} fill="#fff" opacity={0.35} />
  </g>
)
const basket: Obj = (c) => (
  <g>
    <Shadow c={c} w={125} />
    <path d="M -102 -118 C -140 -170 -90 -200 -60 -186" fill="none" stroke="#9A7B52" strokeWidth={9} strokeLinecap="round" />
    <path d="M 102 -118 C 140 -170 90 -200 60 -186" fill="none" stroke="#9A7B52" strokeWidth={9} strokeLinecap="round" />
    <Pa c={c} d="M -84 0 L 84 0 L 106 -122 L -106 -122 Z" fill="#C79F66" />
    {[-30, -60, -90].map((y) => (
      <Line key={y} x1={-100 + (y + 90) * 0.3} y1={y} x2={100 - (y + 90) * 0.3} y2={y} o={0.22} w={2.5} />
    ))}
    {Array.from({ length: 11 }).map((_, i) => (
      <Line key={i} x1={-92 + i * 18.4} y1={-118} x2={-80 + i * 16} y2={-4} o={0.1} w={2} />
    ))}
    <Rc c={c} x={-112} y={-138} w={224} h={20} rx={9} fill="#B58B52" />
    <path d="M -70 -138 Q -30 -190 10 -150 Q 40 -176 78 -138 Z" fill={c.c} />
    <path d="M -30 -150 Q -6 -170 10 -150" fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={2} />
  </g>
)
const throwStack: Obj = (c) => (
  <g>
    <Shadow c={c} w={150} />
    <Rc c={c} x={-125} y={-44} w={250} h={44} rx={8} fill={c.b} shade={false} />
    <rect x={-125} y={-44} width={250} height={44} rx={8} fill={`url(#${c.u}fold)`} />
    <Rc c={c} x={-121} y={-90} w={246} h={46} rx={8} fill={c.c} shade={false} />
    <rect x={-121} y={-90} width={246} height={46} rx={8} fill={`url(#${c.u}fold)`} />
    <Rc c={c} x={-127} y={-138} w={250} h={48} rx={8} fill={c.a} shade={false} />
    <rect x={-127} y={-138} width={250} height={48} rx={8} fill={`url(#${c.u}fold)`} />
    {[-130, -118].map((y) => (
      <Line key={y} x1={-122} y1={y} x2={118} y2={y} s="#fff" o={0.4} w={3} />
    ))}
    {Array.from({ length: 12 }).map((_, i) => (
      <Line key={i} x1={118 + 2} y1={-134 + i * 4} x2={128} y2={-134 + i * 4} s={c.a} o={0.7} w={1.4} />
    ))}
  </g>
)
const candle: Obj = (c) => (
  <g>
    <Shadow c={c} w={85} />
    <circle cx={0} cy={-158} r={64} fill={`url(#${c.u}glow)`} />
    <Rc c={c} x={-58} y={-122} w={116} h={122} rx={16} fill="#E9DFC9" op={0.92} />
    <rect x={-50} y={-102} width={100} height={92} rx={9} fill="#F3EAD2" />
    <rect x={-50} y={-102} width={100} height={92} rx={9} fill={cyl(c)} />
    <ellipse cx={0} cy={-102} rx={50} ry={7} fill="#fff" opacity={0.55} />
    <line x1={0} y1={-102} x2={0} y2={-120} stroke="#3A2F28" strokeWidth={3} strokeLinecap="round" />
    <path d="M 0 -164 C 12 -148 12 -130 0 -122 C -12 -130 -12 -148 0 -164 Z" fill="#F6B042" />
    <path d="M 0 -150 C 6 -142 6 -132 0 -128 C -6 -132 -6 -142 0 -150 Z" fill="#FFF3C4" />
    <rect x={-30} y={-70} width={60} height={34} rx={3} fill="#fff" opacity={0.85} />
    <Line x1={-16} y1={-58} x2={16} y2={-58} s={c.a} o={0.55} />
    <Line x1={-10} y1={-48} x2={10} y2={-48} s={c.a} o={0.3} />
    <rect x={-46} y={-112} width={5} height={96} rx={2.5} fill="#fff" opacity={0.35} />
  </g>
)

const chilliJar: Obj = (c) => (
  <g>
    <Shadow c={c} w={110} />
    <Rc c={c} x={-62} y={-130} w={124} h={130} rx={20} fill="#F3E3D3" op={0.9} />
    <rect x={-55} y={-118} width={110} height={110} rx={15} fill="#B5280B" />
    <rect x={-55} y={-118} width={110} height={110} rx={15} fill={cyl(c)} />
    <path d="M -55 -118 L 55 -118 L 55 -100 Q 30 -88 0 -100 Q -30 -112 -55 -98 Z" fill="#8F1D06" opacity={0.55} />
    <Rc c={c} x={-66} y={-156} w={132} h={30} rx={8} fill="#D4A53C" />
    {[-52, -38, -24, -10, 4, 18, 32, 46].map((x) => (
      <Line key={x} x1={x} y1={-152} x2={x} y2={-130} o={0.1} w={2} />
    ))}
    <rect x={-44} y={-90} width={88} height={56} rx={6} fill={c.c} />
    <path d="M -14 -70 C 0 -62 18 -62 26 -76 C 16 -68 2 -68 -14 -70 Z M 0 -80 C 6 -84 10 -80 8 -76 Z" fill="#CB430E" />
    <path d="M 22 -78 Q 30 -86 34 -80" fill="none" stroke="#3C9E64" strokeWidth={3} strokeLinecap="round" />
    <Line x1={-32} y1={-48} x2={32} y2={-48} s="#CB430E" o={0.4} />
    <path d="M 100 0 C 140 -10 150 -28 138 -46 C 130 -26 112 -14 90 -10 Z" fill="#CB430E" />
    <path d="M 136 -44 Q 142 -54 150 -52" fill="none" stroke="#3C9E64" strokeWidth={4} strokeLinecap="round" />
  </g>
)
const chipsPouch: Obj = (c) => (
  <g>
    <Shadow c={c} w={95} />
    <Pa c={c} d="M -74 0 L 74 0 Q 82 -110 76 -222 L -76 -222 Q -82 -110 -74 0 Z" fill="#E6C27A" />
    <Rc c={c} x={-78} y={-232} w={156} h={16} rx={3} fill="#D9B05E" />
    <Rc c={c} x={-76} y={-14} w={152} h={14} rx={3} fill="#D9B05E" shade={false} />
    {Array.from({ length: 12 }).map((_, i) => (
      <Line key={i} x1={-72 + i * 13} y1={-230} x2={-72 + i * 13} y2={-218} o={0.12} w={2} />
    ))}
    <ellipse cx={0} cy={-132} rx={46} ry={58} fill="#FFF1C9" opacity={0.95} />
    {[[-14, -160], [14, -150], [-20, -128], [10, -122], [-6, -100], [22, -104]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={11} fill="#F2CC62" stroke="#C99A2E" strokeWidth={1.5} />
    ))}
    <rect x={-52} y={-68} width={104} height={30} rx={4} fill={c.a} opacity={0.9} />
    <Line x1={-30} y1={-53} x2={30} y2={-53} s="#fff" o={0.8} />
  </g>
)
const cookieBox: Obj = (c) => (
  <g>
    <Shadow c={c} w={145} />
    <Rc c={c} x={-102} y={-78} w={204} h={78} rx={7} fill="#2F6F73" />
    <Rc c={c} x={-108} y={-100} w={216} h={26} rx={6} fill="#3B858A" />
    <rect x={-13} y={-100} width={26} height={100} fill="#F3DFA8" opacity={0.95} />
    <path d="M 0 -100 C -30 -126 -44 -108 -22 -98 Z M 0 -100 C 30 -126 44 -108 22 -98 Z" fill="#F3DFA8" />
    <circle cx={0} cy={-100} r={6} fill="#E6C873" />
    {[[-150, 0], [-132, 18]].map(([x, y], i) => <g key={i} />)}
    {[[-135, -6, 26], [-104, -2, 24], [128, -4, 26]].map(([x, y, r], i) => (
      <g key={i}>
        <circle cx={x} cy={y - r * 0.4} r={r} fill="#D9A25B" stroke="#B57F3A" strokeWidth={2} />
        {[[-6, -4], [7, 3], [-2, 9], [8, -9]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y - r * 0.4 + dy} r={2.6} fill="#5A3A22" />)}
      </g>
    ))}
  </g>
)
const teaSet: Obj = (c) => (
  <g>
    <Shadow c={c} w={150} />
    <g transform="translate(-58 0)">
      <Pa c={c} d="M -56 0 L 56 0 Q 64 -80 58 -170 L -58 -170 Q -64 -80 -56 0 Z" fill="#D9792F" />
      <Rc c={c} x={-60} y={-182} w={120} h={14} rx={3} fill="#C86A24" />
      <rect x={-40} y={-120} width={80} height={52} rx={5} fill={c.c} />
      <Line x1={-24} y1={-104} x2={24} y2={-104} s="#D9792F" o={0.7} />
      <Line x1={-16} y1={-92} x2={16} y2={-92} s="#D9792F" o={0.4} />
    </g>
    <g transform="translate(70 0)">
      <path d="M -30 -150 L 30 -150 L 24 0 L -24 0 Z" fill="#F2E6DA" opacity={0.7} />
      <path d="M -28 -122 L 28 -122 L 23 -6 L -23 -6 Z" fill="#E7822A" opacity={0.92} />
      <path d="M -28 -122 L 28 -122 L 26 -112 Q 0 -104 -26 -112 Z" fill="#F7E6D0" />
      {[[-8, -86], [10, -66], [-6, -42]].map(([x, y], i) => (
        <rect key={i} x={x - 8} y={y - 8} width={16} height={16} rx={3} fill="#fff" opacity={0.45} transform={`rotate(${i * 20} ${x} ${y})`} />
      ))}
      <path d="M 8 -150 L 18 -200" stroke="#3C9E64" strokeWidth={5} strokeLinecap="round" />
      <path d="M -30 -150 L 30 -150 L 24 0 L -24 0 Z" fill={`url(#${c.u}cyl)`} opacity={0.6} />
    </g>
  </g>
)

const hijabPile: Obj = (c) => (
  <g>
    <Shadow c={c} w={150} />
    <path d="M -126 0 Q -128 -40 -120 -52 Q 0 -40 122 -50 Q 130 -30 126 0 Z" fill="#B7C2B5" />
    <path d="M -122 -50 Q -124 -96 -112 -104 Q 4 -90 118 -102 Q 124 -76 120 -50 Q 0 -38 -122 -50 Z" fill={c.a} />
    <path d="M -118 -102 Q -118 -146 -104 -156 Q 4 -142 108 -154 Q 118 -126 114 -102 Q 0 -88 -118 -102 Z" fill={c.b} />
    <path d="M -104 -156 Q 4 -142 108 -154" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" />
    <path d="M -118 -102 Q 0 -88 114 -102" fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={3} />
    <path d="M -122 -50 Q 0 -38 120 -50" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={3} />
    <path d="M -60 -140 Q -40 -120 -64 -108 M 20 -148 Q 40 -128 14 -112" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
    <circle cx={86} cy={-122} r={7} fill="#E6C873" stroke="#B8963F" />
  </g>
)
const longTunic: Obj = (c) => (
  <g>
    <path d="M -10 -272 Q 0 -288 10 -272 Q 14 -262 0 -256 L 0 -248" fill="none" stroke="#6B5A47" strokeWidth={3} strokeLinecap="round" />
    <path d="M -92 -216 L 0 -248 L 92 -216" fill="none" stroke="#9A8468" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -90 -190 L -28 -214 Q 0 -200 28 -214 L 90 -190 L 138 -60 L 112 -50 L 82 -126 L 96 0 L -96 0 L -82 -126 L -112 -50 L -138 -60 Z" fill="#000" opacity={0.1} transform="translate(8 9)" />
    <Pa c={c} d="M -90 -190 L -28 -214 Q 0 -200 28 -214 L 90 -190 L 138 -60 L 112 -50 L 82 -126 L 96 0 L -96 0 L -82 -126 L -112 -50 L -138 -60 Z" fill="#7C8454" />
    <path d="M -28 -214 Q 0 -200 28 -214 L 22 -204 Q 0 -186 -22 -204 Z" fill="#000" opacity={0.12} />
    <Line x1={0} y1={-196} x2={0} y2={-24} o={0.1} />
    {[-170, -140, -110, -80, -50].map((y) => (
      <circle key={y} cx={0} cy={y} r={2.2} fill="#000" opacity={0.18} />
    ))}
    <path d="M -96 -8 L 96 -8" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
  </g>
)
const pleatedSkirt: Obj = (c) => (
  <g>
    <Shadow c={c} w={125} />
    <Pa c={c} d="M -46 -214 L 46 -214 L 116 0 L -116 0 Z" fill="#26324B" />
    {Array.from({ length: 13 }).map((_, i) => {
      const t = i / 12
      return <Line key={i} x1={-46 + t * 92} y1={-210} x2={-114 + t * 228} y2={-2} s={i % 2 ? '#fff' : '#000'} o={i % 2 ? 0.12 : 0.22} w={3} />
    })}
    <Rc c={c} x={-48} y={-230} w={96} h={20} rx={4} fill="#1B2438" />
    <circle cx={0} cy={-220} r={3} fill="#C9A15B" />
  </g>
)
const innerCaps: Obj = (c) => {
  const dome = 'M -70 0 C -70 -62 -40 -92 0 -92 C 40 -92 70 -62 70 0 Z'
  return (
    <g>
      <Shadow c={c} w={125} />
      <g transform="translate(-58 0)"><Pa c={c} d={dome} fill={c.b} /></g>
      <g transform="translate(60 0)"><Pa c={c} d={dome} fill="#D9D3C4" /></g>
      <g transform="translate(0 4) scale(1.1)">
        <Pa c={c} d={dome} fill={c.a} />
        <path d="M -62 -8 Q 0 8 62 -8" fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} />
        <path d="M -30 -66 Q -12 -80 6 -78" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  )
}

const OBJ: Record<string, { draw: Obj; h: number }> = {
  'beauty-1': { draw: creamJar, h: 120 },
  'beauty-2': { draw: tonerBottle, h: 262 },
  'beauty-3': { draw: serumBottle, h: 246 },
  'beauty-4': { draw: tube, h: 222 },
  'fashion-1': { draw: shirtStack, h: 140 },
  'fashion-2': { draw: trousers, h: 122 },
  'fashion-3': { draw: tote, h: 270 },
  'fashion-4': { draw: hangingShirt, h: 262 },
  'home-1': { draw: mug, h: 132 },
  'home-2': { draw: basket, h: 200 },
  'home-3': { draw: throwStack, h: 138 },
  'home-4': { draw: candle, h: 164 },
  'food-1': { draw: chilliJar, h: 156 },
  'food-2': { draw: chipsPouch, h: 232 },
  'food-3': { draw: cookieBox, h: 100 },
  'food-4': { draw: teaSet, h: 200 },
  'modest-1': { draw: hijabPile, h: 156 },
  'modest-2': { draw: longTunic, h: 288 },
  'modest-3': { draw: pleatedSkirt, h: 230 },
  'modest-4': { draw: innerCaps, h: 100 },
}

function Sprig({ x, y, s = 1, flip = false, c }: { x: number; y: number; s?: number; flip?: boolean; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M 0 0 C 6 -60 -4 -120 8 -190" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
      {[[-4, -40, -24], [4, -62, 26], [-2, -92, -28], [6, -118, 28], [4, -150, -22], [8, -178, 20]].map(([px, py, r], i) => (
        <ellipse key={i} cx={px + (r > 0 ? 16 : -16)} cy={py} rx={20} ry={8} transform={`rotate(${r} ${px} ${py})`} fill={c} opacity={0.82} />
      ))}
    </g>
  )
}

/* Scenes */
type Placed = { k: string; x: number; y: number; s: number }
const HERO: Record<string, { items: Placed[]; deco: 'arch' | 'circle' | 'window' | 'none' }> = {
  beauty: { deco: 'arch', items: [{ k: 'beauty-2', x: 270, y: 368, s: 1.05 }, { k: 'beauty-1', x: 420, y: 372, s: 1.5 }, { k: 'beauty-3', x: 540, y: 368, s: 1.15 }, { k: 'beauty-4', x: 660, y: 366, s: 0.9 }] },
  fashion: { deco: 'window', items: [{ k: 'fashion-4', x: 300, y: 380, s: 1.2 }, { k: 'fashion-3', x: 520, y: 384, s: 1.05 }, { k: 'fashion-1', x: 670, y: 384, s: 0.8 }] },
  home: { deco: 'window', items: [{ k: 'home-2', x: 330, y: 382, s: 1.25 }, { k: 'home-4', x: 505, y: 382, s: 1.5 }, { k: 'home-1', x: 625, y: 384, s: 1.2 }, { k: 'home-3', x: 150, y: 384, s: 0.7 }] },
  food: { deco: 'circle', items: [{ k: 'food-2', x: 280, y: 380, s: 1.2 }, { k: 'food-1', x: 440, y: 384, s: 1.5 }, { k: 'food-3', x: 610, y: 384, s: 1.1 }, { k: 'food-4', x: 140, y: 386, s: 0.75 }] },
  modest: { deco: 'arch', items: [{ k: 'modest-2', x: 330, y: 396, s: 1.25 }, { k: 'modest-3', x: 480, y: 392, s: 1.2 }, { k: 'modest-1', x: 640, y: 386, s: 1.05 }, { k: 'modest-4', x: 170, y: 386, s: 0.9 }] },
}
const STORY: Record<string, Placed[]> = {
  beauty: [{ k: 'beauty-3', x: 210, y: 390, s: 1.5 }, { k: 'beauty-1', x: 400, y: 394, s: 1.6 }],
  fashion: [{ k: 'fashion-1', x: 300, y: 400, s: 1.3 }, { k: 'fashion-2', x: 300, y: 262, s: 1.0 }],
  home: [{ k: 'home-1', x: 200, y: 396, s: 1.6 }, { k: 'home-4', x: 395, y: 396, s: 1.6 }],
  food: [{ k: 'food-3', x: 290, y: 404, s: 1.7 }, { k: 'food-1', x: 440, y: 392, s: 1.3 }],
  modest: [{ k: 'modest-1', x: 290, y: 404, s: 1.6 }, { k: 'modest-4', x: 440, y: 396, s: 1.4 }],
}

function Defs({ c }: { c: Cx }) {
  const u = c.u
  return (
    <defs>
      <linearGradient id={`${u}cyl`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity="0.2" />
        <stop offset="0.22" stopColor="#000" stopOpacity="0" />
        <stop offset="0.38" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="0.52" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.26" />
      </linearGradient>
      <linearGradient id={`${u}fold`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.14" />
      </linearGradient>
      <radialGradient id={`${u}sh`}>
        <stop offset="0" stopColor="#2A1F1A" stopOpacity="0.34" />
        <stop offset="1" stopColor="#2A1F1A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${u}glow`}>
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.5" />
        <stop offset="1" stopColor="#FFD58A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${u}light`} cx="0.25" cy="0.15" r="0.9">
        <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${u}wall`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={c.wall} />
        <stop offset="1" stopColor={c.wall2} />
      </linearGradient>
      <linearGradient id={`${u}floor`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={c.floor} />
        <stop offset="1" stopColor={c.floor2} />
      </linearGradient>
    </defs>
  )
}

function Backdrop({ c, W, H, floorY, deco }: { c: Cx; W: number; H: number; floorY: number; deco?: string }) {
  return (
    <g>
      <rect width={W} height={H} fill={`url(#${c.u}wall)`} />
      {deco === 'arch' && <path d={`M ${W * 0.36} ${floorY} L ${W * 0.36} ${H * 0.34} A ${W * 0.14} ${W * 0.14} 0 0 1 ${W * 0.64} ${H * 0.34} L ${W * 0.64} ${floorY} Z`} fill={c.a} opacity={0.12} />}
      {deco === 'circle' && <circle cx={W * 0.52} cy={H * 0.46} r={H * 0.36} fill={c.a} opacity={0.1} />}
      {deco === 'window' && (
        <g opacity={0.5}>
          <rect x={W * 0.08} y={H * 0.1} width={W * 0.2} height={H * 0.5} fill="#fff" opacity={0.35} />
          <line x1={W * 0.18} y1={H * 0.1} x2={W * 0.18} y2={H * 0.6} stroke={c.wall2} strokeWidth={4} />
          <line x1={W * 0.08} y1={H * 0.35} x2={W * 0.28} y2={H * 0.35} stroke={c.wall2} strokeWidth={4} />
        </g>
      )}
      <rect y={floorY} width={W} height={H - floorY} fill={`url(#${c.u}floor)`} />
      <rect y={floorY - 2} width={W} height={4} fill="#000" opacity={0.05} />
      <rect width={W} height={H} fill={`url(#${c.u}light)`} />
    </g>
  )
}

function Placed({ c, p }: { c: Cx; p: Placed }) {
  const o = OBJ[p.k]
  if (!o) return null
  return <g transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>{o.draw(c)}</g>
}

export function Art({ k, className }: { k: string; className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '')
  const m = /^(hero|story)-(\w+)$/.exec(k)
  const cat = m ? m[2] : k.split('-')[0]
  const pal = PAL[cat] ?? NEUTRAL
  const c: Cx = { ...pal, u }
  const common = { className, preserveAspectRatio: 'xMidYMid slice', style: { display: 'block', width: '100%', height: '100%' }, role: 'img' as const, 'aria-hidden': true }

  if (m && PAL[cat]) {
    if (m[1] === 'hero') {
      const h = HERO[cat]
      const W = 800, H = 450, fy = 330
      return (
        <svg viewBox={`0 0 ${W} ${H}`} {...common}>
          <Defs c={c} />
          <Backdrop c={c} W={W} H={H} floorY={fy} deco={h.deco} />
          <Sprig x={720} y={fy + 14} s={1.1} c={c.b} />
          <Sprig x={90} y={fy + 20} s={0.8} flip c={c.b} />
          {h.items.map((p) => <Placed key={p.k} c={c} p={p} />)}
        </svg>
      )
    }
    const W = 600, H = 500, fy = 330
    return (
      <svg viewBox={`0 0 ${W} ${H}`} {...common}>
        <Defs c={c} />
        <Backdrop c={c} W={W} H={H} floorY={fy} deco={cat === 'fashion' ? 'none' : 'circle'} />
        {cat !== 'fashion' && <rect x={60} y={fy + 26} width={480} height={26} rx={13} fill="#000" opacity={0.06} />}
        <Sprig x={520} y={fy + 20} s={1.25} c={c.b} />
        {STORY[cat].map((p) => <Placed key={p.k} c={c} p={p} />)}
      </svg>
    )
  }

  const obj = OBJ[k]
  const W = 400, H = 400, fy = 270
  if (!obj) {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} {...common}>
        <Defs c={c} />
        <Backdrop c={c} W={W} H={H} floorY={fy} />
        <circle cx={200} cy={190} r={62} fill={c.a} opacity={0.18} />
        <Shadow c={c} w={90} x={200} y={330} />
      </svg>
    )
  }
  const s = Math.min(1.15, 250 / obj.h)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} {...common}>
      <Defs c={c} />
      <Backdrop c={c} W={W} H={H} floorY={fy} />
      {k === 'beauty-1' || k === 'food-4' ? null : null}
      <g transform={`translate(200 ${k === 'fashion-4' || k === 'modest-2' ? 322 : 328}) scale(${s})`}>{obj.draw(c)}</g>
      {(cat === 'beauty' || cat === 'home') && <Sprig x={332} y={338} s={0.55} c={c.b} />}
    </svg>
  )
}
