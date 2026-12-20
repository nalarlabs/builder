import { useEffect, useState } from 'react'

export function useWinWidth() {
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

export function slugify(name: string) {
  const s = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return s.length >= 3 ? s : 'my-store'
}

/** A decorative QR look-alike. Not scannable: the prototype never makes real codes. */
export function FakeQr({ seed, size = 132 }: { seed: string; size?: number }) {
  const N = 25
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296)
  const cells: JSX.Element[] = []
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push(<rect key={x + '-' + y} x={x} y={y} width={1} height={1} />)
  const finder = (x: number, y: number) => (
    <g key={x + ',' + y}>
      <rect x={x} y={y} width={7} height={7} /><rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" /><rect x={x + 2} y={y + 2} width={3} height={3} />
    </g>
  )
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} style={{ background: '#fff', borderRadius: 8, border: '1px solid var(--color-border)' }} aria-hidden>
      {cells}{finder(0, 0)}{finder(N - 7, 0)}{finder(0, N - 7)}
    </svg>
  )
}

export function copyText(t: string) {
  try { navigator.clipboard?.writeText(t) } catch { /* demo */ }
}
