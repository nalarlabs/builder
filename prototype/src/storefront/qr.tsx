// A convincing, order-linked QR drawn as SVG. Not scannable on purpose (editor-spec 17.2, AC-QR-8).
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function FakeQR({ seed, label }: { seed: number; label: string }) {
  const N = 29
  const r = rng(seed * 7919 + 13)
  const m: boolean[][] = Array.from({ length: N }, () => Array.from({ length: N }, () => r() > 0.52))
  const reserved = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (reserved(x, y)) m[y][x] = false
  const finder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const edge = x === 0 || y === 0 || x === 6 || y === 6
      const core = x >= 2 && x <= 4 && y >= 2 && y <= 4
      m[oy + y][ox + x] = edge || core
    }
  }
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7)
  for (let i = 8; i < N - 8; i++) { m[6][i] = i % 2 === 0; m[i][6] = i % 2 === 0 }
  let d = ''
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y][x]) d += `M${x + 2} ${y + 2}h1v1h-1z`
  return (
    <svg viewBox={`0 0 ${N + 4} ${N + 4}`} role="img" aria-label={label} className="sf-qr" shapeRendering="crispEdges">
      <rect width={N + 4} height={N + 4} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  )
}
