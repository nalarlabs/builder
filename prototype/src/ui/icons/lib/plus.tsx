// plus, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

export function Plus(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg
      {...p}
      controls={controls}
      root={{
        transition: { type: 'spring', stiffness: 100, damping: 15 },
        variants: {
          normal: {
            rotate: 0,
          },
          animate: {
            rotate: 180,
          },
        },
      }}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Svg>
  )
}
