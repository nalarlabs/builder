import type { Modifier } from '@dnd-kit/core'
/** Lists only move up and down. */
export const restrictToVertical: Modifier = ({ transform }) => ({ ...transform, x: 0 })
