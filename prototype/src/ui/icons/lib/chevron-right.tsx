// chevron-right, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Transition } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const DEFAULT_TRANSITION: Transition = {
  times: [0, 0.4, 1],
  duration: 0.5,
}

export function ChevronRight(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.path
        animate={controls}
        d="m9 18 6-6-6-6"
        transition={DEFAULT_TRANSITION}
        variants={{
          normal: { x: 0 },
          animate: { x: [0, 2, 0] },
        }}
      />
    </Svg>
  )
}
