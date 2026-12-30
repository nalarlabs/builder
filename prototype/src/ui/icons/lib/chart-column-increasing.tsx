// chart-column-increasing, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const LINE: Variants = {
  normal: { pathLength: 1, opacity: 1 },
  animate: (i: number) => ({ pathLength: [0, 1], opacity: [0, 1], transition: { delay: i * 0.1, duration: 0.3 } }),
}

export function ChartColumnIncreasing(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      {['M8 17v-3', 'M13 17V9', 'M18 17V5'].map((d, i) => <motion.path key={d} animate={controls} variants={LINE} custom={i} d={d} />)}
    </Svg>
  )
}
