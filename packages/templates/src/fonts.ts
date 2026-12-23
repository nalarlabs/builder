// Store fonts. All families are free (OFL) and served by us, never by a font service.
// Each stack covers Thai and Indonesian: Thai families carry their own Latin, Latin-only families are paired with a Thai one.
// `files` = "<package>/<weight>": scripts/prep.mjs copies those files and writes one CSS file per family.
export const FONTS: Record<string, { stack: string; files: string[] }> = {
  'Jost': { stack: "'Jost', 'Anuphan', system-ui, sans-serif", files: ['jost/600', 'anuphan/600'] },
  'Inter': { stack: "'Inter', 'Noto Sans Thai', system-ui, sans-serif", files: ['inter/400', 'inter/600', 'noto-sans-thai/400', 'noto-sans-thai/600'] },
  'Mulish': { stack: "'Mulish', 'Noto Sans Thai', system-ui, sans-serif", files: ['mulish/400', 'mulish/600', 'noto-sans-thai/400', 'noto-sans-thai/600'] },
  'Playfair Display': { stack: "'Playfair Display', 'Noto Serif Thai', Georgia, serif", files: ['playfair-display/600', 'noto-serif-thai/600'] },
  'Cormorant Garamond': { stack: "'Cormorant Garamond', 'Noto Serif Thai', Georgia, serif", files: ['cormorant-garamond/600', 'noto-serif-thai/600'] },
  'DM Sans': { stack: "'DM Sans', 'IBM Plex Sans Thai', system-ui, sans-serif", files: ['dm-sans/400', 'dm-sans/600', 'ibm-plex-sans-thai/400', 'ibm-plex-sans-thai/600'] },
  'Baloo 2': { stack: "'Baloo 2', 'Mitr', system-ui, sans-serif", files: ['baloo-2/700', 'mitr/500'] },
  'Nunito': { stack: "'Nunito', 'Sarabun', system-ui, sans-serif", files: ['nunito/400', 'nunito/600', 'sarabun/400', 'sarabun/600'] },
  'Plus Jakarta Sans': { stack: "'Plus Jakarta Sans', 'IBM Plex Sans Thai', system-ui, sans-serif", files: ['plus-jakarta-sans/400', 'plus-jakarta-sans/600', 'plus-jakarta-sans/700', 'ibm-plex-sans-thai/400', 'ibm-plex-sans-thai/600'] },
  'IBM Plex Sans Thai': { stack: "'IBM Plex Sans Thai', system-ui, sans-serif", files: ['ibm-plex-sans-thai/400', 'ibm-plex-sans-thai/600'] },
  'Fahkwang': { stack: "'Fahkwang', system-ui, sans-serif", files: ['fahkwang/700'] },
  'K2D': { stack: "'K2D', system-ui, sans-serif", files: ['k2d/400', 'k2d/600', 'k2d/700'] },
  'Pridi': { stack: "'Pridi', Georgia, serif", files: ['pridi/600'] },
  'Krub': { stack: "'Krub', system-ui, sans-serif", files: ['krub/400', 'krub/600', 'krub/700'] },
  'Bai Jamjuree': { stack: "'Bai Jamjuree', system-ui, sans-serif", files: ['bai-jamjuree/400', 'bai-jamjuree/600'] },
  'Kanit': { stack: "'Kanit', system-ui, sans-serif", files: ['kanit/400', 'kanit/600', 'kanit/700'] },
  'Kodchasan': { stack: "'Kodchasan', system-ui, sans-serif", files: ['kodchasan/700'] },
  'Trirong': { stack: "'Trirong', Georgia, serif", files: ['trirong/700'] },
  'Taviraj': { stack: "'Taviraj', Georgia, serif", files: ['taviraj/600'] },
  'Niramit': { stack: "'Niramit', system-ui, sans-serif", files: ['niramit/400', 'niramit/600'] },
  'Prompt': { stack: "'Prompt', system-ui, sans-serif", files: ['prompt/400', 'prompt/600', 'prompt/700'] },
  'Mali': { stack: "'Mali', system-ui, sans-serif", files: ['mali/700'] },
  'Maitree': { stack: "'Maitree', Georgia, serif", files: ['maitree/400', 'maitree/600'] },
  'Chonburi': { stack: "'Chonburi', Georgia, serif", files: ['chonburi/400'] },
  'Chakra Petch': { stack: "'Chakra Petch', system-ui, sans-serif", files: ['chakra-petch/700'] },
  'Itim': { stack: "'Itim', system-ui, sans-serif", files: ['itim/400'] },
  'Sriracha': { stack: "'Sriracha', system-ui, sans-serif", files: ['sriracha/400'] },
  'Sarabun': { stack: "'Sarabun', system-ui, sans-serif", files: ['sarabun/400', 'sarabun/600'] },
}
export const fontStack = (name: string) => FONTS[name]?.stack ?? 'system-ui, sans-serif'
export const hasFont = (name: string) => name in FONTS
export const fontSlug = (name: string) => name.toLowerCase().replace(/ /g, '-')
