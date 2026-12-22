// Store fonts load only when a template that uses them is shown, so 24 templates cost nothing up front.
// All families are free (OFL). Each stack covers Thai and Indonesian: Thai families carry their own Latin,
// Latin-only families are paired with a Thai one.
type Load = () => Promise<unknown>
const F: Record<string, { stack: string; load: Load[] }> = {
  Jost: { stack: "'Jost', 'Anuphan', system-ui, sans-serif", load: [() => import('@fontsource/jost/600.css'), () => import('@fontsource/anuphan/600.css')] },
  Inter: { stack: "'Inter', 'Noto Sans Thai', system-ui, sans-serif", load: [() => import('@fontsource/noto-sans-thai/400.css'), () => import('@fontsource/noto-sans-thai/600.css')] },
  Mulish: { stack: "'Mulish', 'Noto Sans Thai', system-ui, sans-serif", load: [() => import('@fontsource/mulish/400.css'), () => import('@fontsource/mulish/600.css'), () => import('@fontsource/noto-sans-thai/400.css'), () => import('@fontsource/noto-sans-thai/600.css')] },
  'Playfair Display': { stack: "'Playfair Display', 'Noto Serif Thai', Georgia, serif", load: [() => import('@fontsource/playfair-display/600.css'), () => import('@fontsource/noto-serif-thai/600.css')] },
  'Cormorant Garamond': { stack: "'Cormorant Garamond', 'Noto Serif Thai', Georgia, serif", load: [() => import('@fontsource/cormorant-garamond/600.css'), () => import('@fontsource/noto-serif-thai/600.css')] },
  'DM Sans': { stack: "'DM Sans', 'IBM Plex Sans Thai', system-ui, sans-serif", load: [() => import('@fontsource/dm-sans/400.css'), () => import('@fontsource/dm-sans/600.css')] },
  'Baloo 2': { stack: "'Baloo 2', 'Mitr', system-ui, sans-serif", load: [() => import('@fontsource/baloo-2/700.css'), () => import('@fontsource/mitr/500.css')] },
  Nunito: { stack: "'Nunito', 'Sarabun', system-ui, sans-serif", load: [() => import('@fontsource/nunito/400.css'), () => import('@fontsource/nunito/600.css'), () => import('@fontsource/sarabun/400.css'), () => import('@fontsource/sarabun/600.css')] },
  'Plus Jakarta Sans': { stack: "'Plus Jakarta Sans', 'IBM Plex Sans Thai', system-ui, sans-serif", load: [() => import('@fontsource/plus-jakarta-sans/400.css'), () => import('@fontsource/plus-jakarta-sans/600.css'), () => import('@fontsource/plus-jakarta-sans/700.css')] },
  'IBM Plex Sans Thai': { stack: "'IBM Plex Sans Thai', system-ui, sans-serif", load: [] }, // already loaded for the editor
  Fahkwang: { stack: "'Fahkwang', system-ui, sans-serif", load: [() => import('@fontsource/fahkwang/700.css')] },
  K2D: { stack: "'K2D', system-ui, sans-serif", load: [() => import('@fontsource/k2d/400.css'), () => import('@fontsource/k2d/600.css'), () => import('@fontsource/k2d/700.css')] },
  Pridi: { stack: "'Pridi', Georgia, serif", load: [() => import('@fontsource/pridi/600.css')] },
  Krub: { stack: "'Krub', system-ui, sans-serif", load: [() => import('@fontsource/krub/400.css'), () => import('@fontsource/krub/600.css'), () => import('@fontsource/krub/700.css')] },
  'Bai Jamjuree': { stack: "'Bai Jamjuree', system-ui, sans-serif", load: [() => import('@fontsource/bai-jamjuree/400.css'), () => import('@fontsource/bai-jamjuree/600.css')] },
  Kanit: { stack: "'Kanit', system-ui, sans-serif", load: [() => import('@fontsource/kanit/400.css'), () => import('@fontsource/kanit/600.css'), () => import('@fontsource/kanit/700.css')] },
  Kodchasan: { stack: "'Kodchasan', system-ui, sans-serif", load: [() => import('@fontsource/kodchasan/700.css')] },
  Trirong: { stack: "'Trirong', Georgia, serif", load: [() => import('@fontsource/trirong/700.css')] },
  Taviraj: { stack: "'Taviraj', Georgia, serif", load: [() => import('@fontsource/taviraj/600.css')] },
  Niramit: { stack: "'Niramit', system-ui, sans-serif", load: [() => import('@fontsource/niramit/400.css'), () => import('@fontsource/niramit/600.css')] },
  Prompt: { stack: "'Prompt', system-ui, sans-serif", load: [() => import('@fontsource/prompt/400.css'), () => import('@fontsource/prompt/600.css'), () => import('@fontsource/prompt/700.css')] },
  Mali: { stack: "'Mali', system-ui, sans-serif", load: [() => import('@fontsource/mali/700.css')] },
  Maitree: { stack: "'Maitree', Georgia, serif", load: [() => import('@fontsource/maitree/400.css'), () => import('@fontsource/maitree/600.css')] },
  Chonburi: { stack: "'Chonburi', Georgia, serif", load: [() => import('@fontsource/chonburi/400.css')] },
  'Chakra Petch': { stack: "'Chakra Petch', system-ui, sans-serif", load: [() => import('@fontsource/chakra-petch/700.css')] },
  Itim: { stack: "'Itim', system-ui, sans-serif", load: [() => import('@fontsource/itim/400.css')] },
  Sriracha: { stack: "'Sriracha', system-ui, sans-serif", load: [() => import('@fontsource/sriracha/400.css')] },
  Sarabun: { stack: "'Sarabun', system-ui, sans-serif", load: [() => import('@fontsource/sarabun/400.css'), () => import('@fontsource/sarabun/600.css')] },
}
export const fontStack = (name: string) => F[name]?.stack ?? 'system-ui, sans-serif'
export const hasFont = (name: string) => name in F
const done = new Set<string>()
export function loadFonts(names: string[]) {
  return Promise.all(names.filter((n) => F[n] && !done.has(n)).flatMap((n) => { done.add(n); return F[n].load.map((l) => l().catch(() => done.delete(n))) }))
}
