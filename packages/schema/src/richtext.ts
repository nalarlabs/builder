// Bold and links inside long texts, kept as plain text so it stays easy to store, compare and check:
//   **bold**   [words](https://address)   a backslash before * [ ] \ keeps the sign itself
export interface Run { text: string; bold?: boolean; href?: string }
export type Line = Run[]

export function safeHref(raw: string): string | null {
  try {
    const u = new URL(raw)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch { return null }
}

export function parseRich(src: string): Line[] {
  return src.replace(/\r\n?/g, '\n').split('\n').map((line) => {
    const out: Run[] = []
    let buf = '', bold = false
    const flush = () => { if (buf) out.push({ text: buf, ...(bold ? { bold: true } : {}) }); buf = '' }
    for (let i = 0; i < line.length; i++) {
      const c = line[i]
      if (c === '\\' && /[*[\]\\]/.test(line[i + 1] ?? '')) { buf += line[++i]; continue }
      if (c === '*' && line[i + 1] === '*' && (bold || line.indexOf('**', i + 2) > 0)) { flush(); bold = !bold; i++; continue }
      if (c === '[') {
        const m = /^\[((?:\\.|[^\]\\])+)\]\(([^()\s]+)\)/.exec(line.slice(i))
        const href = m && safeHref(m[2])
        if (m && href) { flush(); out.push({ text: m[1].replace(/\\(.)/g, '$1'), ...(bold ? { bold: true } : {}), href }); i += m[0].length - 1; continue }
      }
      buf += c
    }
    flush()
    return out
  })
}
const esc = (s: string) => s.replace(/[*[\]\\]/g, '\\$&')
export function formatRich(lines: Line[]): string {
  return lines.map((l) => l.map((r) => {
    const href = r.href ? safeHref(r.href)?.replace(/\(/g, '%28').replace(/\)/g, '%29') : null
    const t = href ? `[${esc(r.text)}](${href})` : esc(r.text)
    return r.bold && r.text.trim() ? `**${t}**` : t
  }).join('')).join('\n')
}
export const plainText = (src: string) => parseRich(src).map((l) => l.map((r) => r.text).join('')).join('\n')
