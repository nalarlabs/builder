// file-text, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

export function FileText(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg
      {...p}
      controls={controls}
      root={{
        initial: 'normal',
        variants: {
          normal: { scale: 1 },
          animate: {
            scale: 1.05,
            transition: {
              duration: 0.3,
              ease: 'easeOut',
            },
          },
        },
      }}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />

      <motion.path
        d="M10 9H8"

        variants={{
          normal: {
            pathLength: 1,
            x1: 8,
            x2: 10,
          },
          animate: {
            pathLength: [1, 0, 1],
            x1: [8, 10, 8],
            x2: [10, 10, 10],
            transition: {
              duration: 0.7,
              delay: 0.3,
            },
          },
        }}
      />
      <motion.path
        d="M16 13H8"

        variants={{
          normal: {
            pathLength: 1,
            x1: 8,
            x2: 16,
          },
          animate: {
            pathLength: [1, 0, 1],
            x1: [8, 16, 8],
            x2: [16, 16, 16],
            transition: {
              duration: 0.7,
              delay: 0.5,
            },
          },
        }}
      />
      <motion.path
        d="M16 17H8"

        variants={{
          normal: {
            pathLength: 1,
            x1: 8,
            x2: 16,
          },
          animate: {
            pathLength: [1, 0, 1],
            x1: [8, 16, 8],
            x2: [16, 16, 16],
            transition: {
              duration: 0.7,
              delay: 0.7,
            },
          },
        }}
      />
    </Svg>
  )
}
