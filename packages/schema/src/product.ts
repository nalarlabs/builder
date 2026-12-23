import type { OwnerProduct, Product } from './types'

export const MAX_OPTIONS = 3
export const MAX_VARIANTS = 100
export const MAX_PRODUCTS = 500

/** Every combination of the options: "Red / M". */
export function variantKeys(options?: Product['options']): string[] {
  const o = (options ?? []).filter((x) => x.values.length)
  return o.length ? o.reduce<string[]>((acc, x) => (acc.length ? acc.flatMap((a) => x.values.map((v) => `${a} / ${v}`)) : [...x.values]), []) : []
}
export const variantPrice = (p: Pick<Product, 'price' | 'variantPrices'>, variant?: string) => (variant ? p.variantPrices?.[variant] ?? p.price : p.price)

/** The lowest price when prices differ between options, else null. */
export function fromPrice(p: Pick<Product, 'price' | 'variantPrices' | 'options'>): number | null {
  const keys = variantKeys(p.options)
  if (!keys.length || !p.variantPrices) return null
  const all = keys.map((k) => variantPrice(p, k))
  const min = Math.min(...all)
  return all.some((n) => n !== min) ? min : null
}
/** The price when every option costs the same (it can differ from the base price), else the base price. */
export function singlePrice(p: Pick<Product, 'price' | 'variantPrices' | 'options'>): number {
  const keys = variantKeys(p.options)
  return keys.length ? variantPrice(p, keys[0]) : p.price
}

export function soldOutState(p: Pick<OwnerProduct, 'trackStock' | 'stock' | 'variantStock' | 'options'>): { soldOut: boolean; variants: string[] } {
  if (!p.trackStock) return { soldOut: false, variants: [] }
  const keys = variantKeys(p.options)
  if (!keys.length) return { soldOut: (p.stock ?? 0) <= 0, variants: [] }
  const out = keys.filter((k) => (p.variantStock?.[k] ?? 0) <= 0)
  return { soldOut: out.length === keys.length, variants: out }
}
export const isVisible = (p: OwnerProduct) => !p.hidden && !(p.hideWhenSoldOut && soldOutState(p).soldOut)

/** The buyer's copy of a product. Named fields only: stock numbers and switches stay with the seller. */
export function publicProduct(p: OwnerProduct): Product {
  const s = soldOutState(p)
  const keys = new Set(variantKeys(p.options))
  const prices = Object.entries(p.variantPrices ?? {}).filter(([k]) => keys.has(k))
  return {
    id: p.id, code: p.code, name: p.name, description: p.description, price: p.price, photos: [...p.photos],
    ...(p.compareAt ? { compareAt: p.compareAt } : {}),
    ...(p.options?.length ? { options: p.options.map((o) => ({ name: o.name, values: [...o.values] })) } : {}),
    ...(prices.length ? { variantPrices: Object.fromEntries(prices) } : {}),
    ...(s.soldOut ? { soldOut: true } : {}),
    ...(s.variants.length ? { soldOutVariants: s.variants } : {}),
    ...(p.i18n ? { i18n: p.i18n } : {}),
  }
}
export const publicProducts = (all: OwnerProduct[]) => all.filter(isVisible).map(publicProduct)
