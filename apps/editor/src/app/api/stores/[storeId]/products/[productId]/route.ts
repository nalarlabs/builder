import { z } from 'zod'
import { productSchema } from '@store/schema'
import { api, parse } from '@/server/api'
import { changeProduct, deleteProduct, hideProduct } from '@/server/stores'

type P = { storeId: string; productId: string }
export const PUT = api<P>(async ({ seller, params, body }) => {
  const x = parse(z.strictObject({ product: productSchema, base: z.number().int().positive() }), await body())
  return { product: await changeProduct(seller.id, params.storeId, params.productId, x.product, x.base) }
})
export const PATCH = api<P>(async ({ seller, params, body }) => ({ product: await hideProduct(seller.id, params.storeId, params.productId, parse(z.strictObject({ hidden: z.boolean() }), await body()).hidden) }))
export const DELETE = api<P>(({ seller, params }) => deleteProduct(seller.id, params.storeId, params.productId))
