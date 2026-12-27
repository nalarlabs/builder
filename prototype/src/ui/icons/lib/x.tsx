// x, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const PATH_VARIANTS: Variants = {
  normal: {
    opacity: 1,
    pathLength: 1,
  },
  animate: {
    opacity: [0, 1],
    pathLength: [0, 1],
  },
}

export function X(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.path animate={controls} d="M18 6 6 18" variants={PATH_VARIANTS} />
      <motion.path animate={controls} d="m6 6 12 12" transition={{ delay: 0.2 }} variants={PATH_VARIANTS} />
    </Svg>
  )
}
