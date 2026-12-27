// credit-card, from https://github.com/pqoqubbw/icons (MIT, see LICENSE)
import { motion, useAnimation, type Variants } from 'motion/react'
import { Svg, type IconProps } from '../Svg'

const CARD_VARIANTS: Variants = {
  normal: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 18,
    },
  },
  animate: {
    x: [0, -4, 1.5, 0],
    transition: {
      duration: 0.7,
      times: [0, 0.4, 0.75, 1],
      ease: 'easeInOut',
    },
  },
}

export function CreditCard(p: IconProps) {
  const controls = useAnimation()
  return (
    <Svg {...p} controls={controls} style={{ overflow: 'visible', ...p.style }}>
      <motion.g animate={controls} initial="normal" variants={CARD_VARIANTS}>
        <rect height="14" rx="2" width="20" x="2" y="5" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </motion.g>
    </Svg>
  )
}
