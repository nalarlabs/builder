// Icons that https://github.com/pqoqubbw/icons does not have. Same Lucide shapes (ISC licence), animated by us with the same kinds of moves.
import type { ReactNode } from 'react'
import { motion, useAnimation, type Transition, type Variants } from 'motion/react'
import { Svg, type IconProps } from './Svg'

type Controls = ReturnType<typeof useAnimation>
type Root = { variants: Variants; transition?: Transition }

const icon = (draw: (c: Controls) => ReactNode, root?: Root) =>
  function Icon(p: IconProps) {
    const c = useAnimation()
    return <Svg {...p} controls={c} root={root}>{draw(c)}</Svg>
  }

/** A line that draws itself. */
const DRAW: Variants = {
  normal: { opacity: 1, pathLength: 1 },
  animate: (i: number = 0) => ({ opacity: [0, 1], pathLength: [0, 1], transition: { duration: 0.4, delay: i * 0.1, opacity: { duration: 0.1, delay: i * 0.1 } } }),
}
/** Small parts that come back one after the other. */
const APPEAR: Variants = {
  normal: { opacity: 1 },
  animate: (i: number = 0) => ({ opacity: [0, 1], transition: { duration: 0.2, delay: i * 0.08 } }),
}
const POP: Variants = {
  normal: { scale: 1 },
  animate: (i: number = 0) => ({ scale: [1, 0.7, 1.1, 1], transition: { duration: 0.45, delay: i * 0.1 } }),
}
const shift = (move: { x?: number[]; y?: number[] }): Variants => ({
  normal: { x: 0, y: 0 },
  animate: { ...move, transition: { duration: 0.5, ease: 'easeInOut' } },
})
const swing = (rotate: number[]): Root => ({
  variants: { normal: { rotate: 0 }, animate: { rotate, transition: { duration: 0.5, ease: 'easeInOut' } } },
})
const PLUS: Variants = {
  normal: { scale: 1, rotate: 0 },
  animate: { scale: [0, 1.15, 1], rotate: [-90, 0, 0], transition: { duration: 0.45, ease: 'easeOut' } },
}

export const AlertTriangle = icon(
  () => (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  swing([0, -4, 4, -2, 0]),
)

export const Banknote = icon((c) => (
  <>
    <rect width="20" height="12" x="2" y="6" rx="2" />
    <motion.circle animate={c} variants={POP} cx="12" cy="12" r="2" />
    <motion.path animate={c} variants={APPEAR} custom={3} d="M6 12h.01M18 12h.01" />
  </>
))

export const Building2 = icon((c) => (
  <>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    {['M10 18h4', 'M10 14h4', 'M10 10h4', 'M10 6h4'].map((d, i) => <motion.path key={d} animate={c} variants={APPEAR} custom={i} d={d} />)}
  </>
))

export const Columns2 = icon((c) => (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <motion.path animate={c} variants={shift({ x: [0, -3, 3, 0] })} d="M12 3v18" />
  </>
))

export const FileSpreadsheet = icon((c) => (
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    {['M8 13h2', 'M14 13h2', 'M8 17h2', 'M14 17h2'].map((d, i) => <motion.path key={d} animate={c} variants={APPEAR} custom={i} d={d} />)}
  </>
))

export const Image = icon((c) => (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <motion.circle animate={c} variants={shift({ y: [0, 3, 0] })} cx="9" cy="9" r="2" />
    <motion.path animate={c} variants={DRAW} d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </>
))

export const ImagePlus = icon((c) => (
  <>
    <motion.g animate={c} variants={PLUS}>
      <path d="M16 5h6" />
      <path d="M19 2v6" />
    </motion.g>
    <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    <circle cx="9" cy="9" r="2" />
  </>
))

export const Inbox = icon((c) => (
  <>
    <motion.path animate={c} variants={DRAW} d="M22 12h-6l-2 3h-4l-2-3H2" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </>
))

export const Info = icon((c) => (
  <>
    <circle cx="12" cy="12" r="10" />
    <motion.path animate={c} variants={DRAW} d="M12 16v-4" />
    <motion.path animate={c} variants={shift({ y: [0, -1.5, 0] })} d="M12 8h.01" />
  </>
))

export const Megaphone = icon(
  () => (
    <>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </>
  ),
  swing([0, -10, 8, -5, 0]),
)

export const MessageSquareQuote = icon((c) => (
  <>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <motion.path animate={c} variants={DRAW} d="M8 12a2 2 0 0 0 2-2V8H8" />
    <motion.path animate={c} variants={DRAW} custom={2} d="M14 12a2 2 0 0 0 2-2V8h-2" />
  </>
))

export const Maximize = icon((c) => (
  <>
    <motion.path animate={c} variants={shift({ x: [0, 2, 0], y: [0, -2, 0] })} d="M15 3h6v6M21 3l-7 7" />
    <motion.path animate={c} variants={shift({ x: [0, -2, 0], y: [0, 2, 0] })} d="M9 21H3v-6M3 21l7-7" />
  </>
))

export const Monitor = icon((c) => (
  <>
    <motion.rect animate={c} variants={DRAW} width="20" height="14" x="2" y="3" rx="2" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
  </>
))

export const MoreHorizontal = icon((c) => (
  <>
    {[5, 12, 19].map((cx, i) => (
      <motion.circle
        key={cx}
        animate={c}
        variants={{ normal: { y: 0 }, animate: { y: [0, -4, 0], transition: { duration: 0.35, delay: i * 0.08 } } }}
        cx={cx}
        cy="12"
        r="1"
      />
    ))}
  </>
))

export const PanelBottom = icon((c) => (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <motion.path animate={c} variants={shift({ y: [0, -3, 0] })} d="M3 15h18" />
  </>
))

export const PanelTop = icon((c) => (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <motion.path animate={c} variants={shift({ y: [0, 3, 0] })} d="M3 9h18" />
  </>
))

export const Power = icon((c) => (
  <>
    <motion.path animate={c} variants={DRAW} d="M12 2v10" />
    <motion.path animate={c} variants={DRAW} custom={1} d="M18.4 6.6a9 9 0 1 1-12.77.04" />
  </>
))

export const QrCode = icon((c) => (
  <>
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    {['M12 3h.01', 'M12 7v3a2 2 0 0 1-2 2H7', 'M3 12h.01', 'M16 12h1', 'M21 12v.01', 'M12 16v.01', 'M12 21v-1', 'M21 16h-3a2 2 0 0 0-2 2v3', 'M21 21v.01'].map((d, i) => (
      <motion.path key={d} animate={c} variants={APPEAR} custom={i} d={d} />
    ))}
  </>
))

export const Shapes = icon((c) => (
  <>
    <motion.path animate={c} variants={POP} d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
    <motion.rect animate={c} variants={POP} custom={1} x="3" y="14" width="7" height="7" rx="1" />
    <motion.circle animate={c} variants={POP} custom={2} cx="17.5" cy="17.5" r="3.5" />
  </>
))

export const Share2 = icon((c) => (
  <>
    <motion.path animate={c} variants={DRAW} custom={1} d="M8.59 13.51 15.42 17.49" />
    <motion.path animate={c} variants={DRAW} custom={1} d="M8.59 10.49 15.41 6.51" />
    <motion.circle animate={c} variants={POP} cx="6" cy="12" r="3" />
    <motion.circle animate={c} variants={POP} custom={3} cx="18" cy="5" r="3" />
    <motion.circle animate={c} variants={POP} custom={3} cx="18" cy="19" r="3" />
  </>
))

export const Shirt = icon(
  () => (
    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
  ),
  swing([0, -8, 8, -4, 0]),
)

export const ShoppingBag = icon((c) => (
  <>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <motion.path animate={c} variants={DRAW} d="M16 10a4 4 0 0 1-8 0" />
  </>
))

export const Smartphone = icon(
  () => (
    <>
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <path d="M12 18h.01" />
    </>
  ),
  swing([0, -10, 10, -6, 6, 0]),
)

export const Star = icon(
  () => (
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
  ),
  { variants: { normal: { rotate: 0, scale: 1 }, animate: { rotate: [0, -12, 12, 0], scale: [1, 1.12, 1.12, 1], transition: { duration: 0.5, ease: 'easeInOut' } } } },
)

export const Store = icon((c) => (
  <>
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <motion.path animate={c} variants={DRAW} d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
    <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
  </>
))

export const Watch = icon((c) => (
  <>
    <circle cx="12" cy="12" r="6" />
    <motion.path
      animate={c}
      variants={{ normal: { rotate: 0 }, animate: { rotate: [0, 360], transition: { duration: 0.6, ease: 'easeInOut' } } }}
      style={{ transformBox: 'view-box', transformOrigin: '12px 12px' }}
      d="M12 10v2l1 1"
    />
    <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
    <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
  </>
))
