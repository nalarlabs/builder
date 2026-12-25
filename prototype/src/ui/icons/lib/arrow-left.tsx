// arrow-left, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const PATH_VARIANTS: Variants = {
  normal: { d: 'm12 19-7-7 7-7', translateX: 0 },
  animate: {
    d: 'm12 19-7-7 7-7',
    translateX: [0, 3, 0],
    transition: {
      duration: 0.4,
    },
  },
}

const SECOND_PATH_VARIANTS: Variants = {
  normal: { d: 'M19 12H5' },
  animate: {
    d: ['M19 12H5', 'M19 12H10', 'M19 12H5'],
    transition: {
      duration: 0.4,
    },
  },
}

export function ArrowLeft(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls}>
      <motion.path animate={controls} d="m12 19-7-7 7-7" variants={PATH_VARIANTS} />
      <motion.path animate={controls} d="M19 12H5" variants={SECOND_PATH_VARIANTS} />
    </Svg>
  )
}
