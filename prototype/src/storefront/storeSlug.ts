// The published address uses the store name: ASCII letters and digits of the name,
// else "shop-xxxx" from a short hash of the name. Never a shared fallback like "my-store".
export function storeSlug(name: string): string {
  const ascii = name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-+$/, '')
  if (ascii.length >= 3) return ascii
  let h = 5381
  for (const ch of name.trim()) h = ((h * 33) ^ ch.codePointAt(0)!) >>> 0
  return 'shop-' + h.toString(36).padStart(4, '0').slice(-4)
}
