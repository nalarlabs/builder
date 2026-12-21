// Turn cart / chat items into order lines with the chosen variant's price (CHK-04).
import type { OrderLine, Product } from '../types'
import { isVisibleProduct, variantPrice } from '../lib/payments'

export function buildLines(products: Product[], items: { productId: string; variant?: string; qty: number }[]): OrderLine[] {
  return items.flatMap((it) => {
    const p = products.find((x) => x.id === it.productId)
    // hidden products never reach an order
    return p && isVisibleProduct(p) ? [{ productId: p.id, name: p.name, variant: it.variant, qty: it.qty, price: variantPrice(p, it.variant) }] : []
  })
}
