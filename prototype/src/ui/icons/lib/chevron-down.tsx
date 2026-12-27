// chevron-down, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Transition } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const DEFAULT_TRANSITION: Transition = {
  times: [0, 0.4, 1],
  duration: 0.5,
}

export function ChevronDown(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.path
        animate={controls}
        d="m6 9 6 6 6-6"
        transition={DEFAULT_TRANSITION}
        variants={{
          normal: { y: 0 },
          animate: { y: [0, 2, 0] },
        }}
      />
    </Svg>
  )
}
