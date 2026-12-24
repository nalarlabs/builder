// grip-vertical, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const CIRCLES = [
  { cx: 9, cy: 5 },
  { cx: 9, cy: 12 },
  { cx: 9, cy: 19 },
  { cx: 15, cy: 5 },
  { cx: 15, cy: 12 },
  { cx: 15, cy: 19 },
]

const ROWS = 3

const VARIANTS: Variants = {
  normal: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, ease: 'easeOut' },
  },
  animate: (data: { index: number }) => {
    const row = data.index % ROWS
    const col = Math.floor(data.index / ROWS)
    const delay = row * 0.15 + col * (ROWS * 0.15 - 0.2)

    return {
      opacity: [1, 0.4, 1],
      scale: [1, 0.85, 1],
      transition: { delay, duration: 1, ease: 'easeInOut' },
    }
  },
}

export function GripVertical(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg
      {...p}
      controls={controls}
      start={async () => {
        await controls.start('animate')
        await controls.start('normal')
      }}
    >
      {CIRCLES.map((circle, index) => (
        <motion.circle
          animate={controls}
          custom={{ index }}
          cx={circle.cx}
          cy={circle.cy}
          initial="normal"
          key={`${circle.cx}-${circle.cy}`}
          r="1"
          variants={VARIANTS}
        />
      ))}
    </Svg>
  )
}
