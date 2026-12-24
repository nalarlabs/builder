import { productSchema } from '@store/schema'
import { api, parse } from '@/server/api'
import { addProduct } from '@/server/stores'

export const POST = api<{ storeId: string }>(async ({ seller, params, body }) => ({ product: await addProduct(seller.id, params.storeId, parse(productSchema, await body())) }))
