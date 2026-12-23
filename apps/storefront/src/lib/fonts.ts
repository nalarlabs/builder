// Only the fonts this store's template uses, plus one preload for the headings in the page's language.
import type { Locale, StoreDoc } from '@store/schema'
import { fontSlug, fontTheme, themeFonts } from '@store/templates'

const FILES = import.meta.glob<string>('../../../../packages/templates/.assets/fonts/*.css', { query: '?raw', import: 'default', eager: true })
const css = (family: string) => Object.entries(FILES).find(([path]) => path.endsWith(`/${fontSlug(family)}.css`))?.[1] ?? ''

export function fontsFor(doc: StoreDoc, locale: Locale): { css: string; preload?: string } {
  const theme = fontTheme(doc)
  const [heading] = themeFonts(theme)
  const all = [...new Set(themeFonts(theme))].map(css).join('')
  const subset = locale === 'th' ? '-thai-' : '-latin-'
  const faces = css(heading).split('@font-face').slice(1)
    .map((b) => ({ url: /url\(([^)]+\.woff2)\)/.exec(b)?.[1], weight: Number(/font-weight:(\d+)/.exec(b)?.[1]) }))
    .filter((f) => f.url?.includes(subset))
  const face = faces.find((f) => f.weight === theme.style.heading.weight) ?? faces[0]
  return { css: all, preload: face?.url }
}
