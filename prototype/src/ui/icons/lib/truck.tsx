// truck, from https://github.com/pqoqubbw/icons (MIT, see LICENSE). One short bump instead of the endless drive.
import { motion, useAnimation } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

export function Truck(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.g
        animate={controls}
        variants={{
          normal: { x: 0, y: 0 },
          animate: { x: [0, 2, 0], y: [0, -1, 0, -0.5, 0], transition: { duration: 0.5, ease: 'easeInOut' } },
        }}
      >
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </motion.g>
    </Svg>
  )
}
