// workflow, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const DRAW: Variants = {
  normal: { pathLength: 1, opacity: 1 },
  animate: (i: number) => ({ pathLength: [0, 1], opacity: [0, 1], transition: { delay: i * 0.1, duration: 0.3 } }),
}

export function Workflow(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.rect animate={controls} variants={DRAW} custom={0} width="8" height="8" x="3" y="3" rx="2" />
      <motion.path animate={controls} variants={DRAW} custom={1} d="M7 11v4a2 2 0 0 0 2 2h4" />
      <motion.rect animate={controls} variants={DRAW} custom={2} width="8" height="8" x="13" y="13" rx="2" />
    </Svg>
  )
}
