const RESERVED = new Set(['www', 'app', 'api', 'admin', 'editor', 'store', 'stores', 'media', 'mail', 'help', 'support', 'static', 'assets', 'login', 'signin', 'dashboard', 'proseller', 'blog', 'shop', 'test', 'preview', 'cdn', 'status'])
export const ascii = (s: string, max = 30) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max).replace(/-+$/, '')

/** The store address made from its name. A name with no Latin letters gets "shop-xxxx". */
export function storeSlug(name: string): string {
  const a = ascii(name)
  if (a.length >= 3 && !RESERVED.has(a)) return a
  let h = 5381
  for (const ch of name.trim()) h = ((h * 33) ^ ch.codePointAt(0)!) >>> 0
  return 'shop-' + h.toString(36).padStart(4, '0').slice(-4)
}
export const isSlug = (s: string) => /^[a-z0-9](?:[a-z0-9-]{1,38})[a-z0-9]$/.test(s) && !s.includes('--') && !RESERVED.has(s)
export const isPagePath = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 48
/** The address of a new page: its name, or `fallback` when the name has no Latin letters. Never one already taken. */
export function pageSlug(title: string, taken: string[], fallback = 'page'): string {
  const a = ascii(title, 40), base = a.length >= 2 ? a : fallback
  let out = base
  for (let n = 2; taken.includes(out); n++) out = `${base}-${n}`
  return out
}
/** /p/rose-toner-k3j9x2ab: the last part finds the product, the rest is for people. */
export const productPath = (p: { name: string; code: string }) => { const a = ascii(p.name, 40); return `/p/${a ? a + '-' : ''}${p.code}` }
export const codeFromPath = (part: string) => /(?:^|-)([a-z0-9]{8})$/.exec(part)?.[1] ?? null
