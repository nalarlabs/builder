// Pages shown when there is no store to draw: unknown address, not open yet, database away.
// They know nothing about any store, so they say the same three lines to everyone.
import { WORDS } from './words'

const LANGS = ['en', 'th', 'id'] as const
export function plainPage(kind: 'noStore' | 'soon' | 'down'): string {
  const lines = LANGS.map((l) => {
    const w = WORDS[l]
    const [title, text] = kind === 'soon' ? [w.soonTitle, w.soonText] : kind === 'down' ? [w.downTitle, w.downText] : [w.notFoundTitle, w.noStore]
    return `<section lang="${l}"><h2>${title}</h2><p>${text}</p></section>`
  }).join('')
  const title = kind === 'soon' ? WORDS.en.soonTitle : kind === 'down' ? WORDS.en.downTitle : WORDS.en.notFoundTitle
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:24px;padding:24px;text-align:center;font:16px/1.7 system-ui,sans-serif;background:#faf9f7;color:#1f1d1a}h2{font-size:20px;margin:0}p{margin:4px 0 0;color:#5f5b55}</style></head><body><main>${lines}</main></body></html>`
}
