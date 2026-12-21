// A real, scannable QR for a PromptPay payload (qrcode-generator draws the matrix).
import qrcode from 'qrcode-generator'
import { useMemo } from 'react'

export function QRCodeSvg({ text, label }: { text: string; label: string }) {
  const { d, n } = useMemo(() => {
    const q = qrcode(0, 'M')
    q.addData(text)
    q.make()
    const n = q.getModuleCount()
    let d = ''
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 2} ${y + 2}h1v1h-1z`
    return { d, n }
  }, [text])
  return (
    <svg viewBox={`0 0 ${n + 4} ${n + 4}`} role="img" aria-label={label} className="sf-qr" shapeRendering="crispEdges">
      <rect width={n + 4} height={n + 4} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  )
}
