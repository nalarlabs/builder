import { z } from 'zod'
import { MAX_PRODUCTS } from '@store/schema'
import { api, parse } from '@/server/api'
import { orderProducts } from '@/server/stores'

export const PUT = api<{ storeId: string }>(async ({ seller, params, body }) => orderProducts(seller.id, params.storeId, parse(z.strictObject({ ids: z.array(z.uuid()).max(MAX_PRODUCTS) }), await body()).ids))
