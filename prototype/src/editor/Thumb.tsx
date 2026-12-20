import { thumbRects } from './catalog'
import { themeById } from '../themes'

/** A small picture of a layout, drawn in the current template's colours. */
export function Thumb({ type, variant, themeId, scheme = 'scheme-1' }: { type: string; variant: string; themeId: string; scheme?: string }) {
  const th = themeById(themeId)
  const s = th.schemes.find((x) => x.id === scheme) ?? th.schemes[0]
  const fill = (tone: number) => (tone === 0 ? s.text : tone === 1 ? s.buttonPrimaryBg : s.buttonPrimaryBg)
  const op = (tone: number) => (tone === 0 ? 0.5 : tone === 1 ? 0.22 : 1)
  return (
    <svg viewBox="0 0 56 40" width="100%" style={{ display: 'block', background: s.background, borderRadius: 6 }} aria-hidden>
      {thumbRects(type, variant).map(([x, y, w, h, tn], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={tn === 2 ? Math.min(2.5, h / 2) : 1} fill={fill(tn)} opacity={op(tn)} />
      ))}
    </svg>
  )
}
