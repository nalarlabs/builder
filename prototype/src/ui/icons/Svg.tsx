// The <svg> every icon shares, and the one place that decides when an icon moves.
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, type SVGMotionProps, type useAnimation } from 'motion/react'

export type IconProps = { size?: number; strokeWidth?: number; color?: string; className?: string; style?: CSSProperties; 'aria-hidden'?: boolean | 'true' | 'false' }
export type IconType = (p: IconProps) => ReactNode

type Controls = ReturnType<typeof useAnimation>
type Shell = IconProps & {
  children: ReactNode
  controls: Controls
  /** Only for icons with more than the usual "animate" / "normal" pair. */
  start?: () => unknown
  stop?: () => unknown
  /** Motion for the whole picture, for icons that move as one piece. */
  root?: Pick<SVGMotionProps<SVGSVGElement>, 'variants' | 'transition' | 'initial' | 'style'>
}

const TRIGGER = 'button, a, label, summary, [role="button"], [role="radio"], [role="tab"], [role="menuitem"]'
const TAP_MS = 700

/** The button, link or row the icon sits in. An icon on its own answers to the element right around it. */
function hostOf(svg: SVGSVGElement): Element {
  let el = svg.parentElement
  for (let i = 0; el && i < 4; i++, el = el.parentElement) if (el.matches(TRIGGER)) return el
  return svg.parentElement ?? svg
}

export function Svg({ size = 24, strokeWidth = 2, color = 'currentColor', style, children, controls, start, stop, root, ...rest }: Shell) {
  const ref = useRef<SVGSVGElement>(null)
  const run = useRef({ start: () => {}, stop: () => {} })
  run.current = {
    // an icon can leave the page while it is still moving (a menu closes on click); there is nothing left to do then
    start: () => void Promise.resolve(start ? start() : controls.start('animate')).catch(() => {}),
    stop: () => void Promise.resolve(stop ? stop() : controls.start('normal')).catch(() => {}),
  }

  useEffect(() => {
    if (!ref.current) return
    const host = hostOf(ref.current)
    let timer: ReturnType<typeof setTimeout> | undefined
    const play = () => {
      clearTimeout(timer)
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) run.current.start()
    }
    const enter = (e: Event) => { if ((e as PointerEvent).pointerType === 'mouse') play() }
    const leave = (e: Event) => { if ((e as PointerEvent).pointerType === 'mouse') run.current.stop() }
    // a finger cannot hover: play once per tap
    const down = (e: Event) => {
      if ((e as PointerEvent).pointerType === 'mouse') return
      play()
      timer = setTimeout(() => run.current.stop(), TAP_MS)
    }
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    host.addEventListener('pointerdown', down)
    return () => {
      clearTimeout(timer)
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('pointerdown', down)
    }
  }, [])

  const base = { ref, width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false', ...rest } as const
  return root
    ? <motion.svg {...base} {...root} style={{ flexShrink: 0, ...root.style, ...style }} animate={controls}>{children}</motion.svg>
    : <svg {...base} style={{ flexShrink: 0, ...style }}>{children}</svg>
}
