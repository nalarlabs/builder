import { z } from 'zod'
import { api, parse } from '@/server/api'
import { restore } from '@/server/stores'

export const POST = api<{ storeId: string; number: string }>(async ({ seller, params, body }) =>
  restore(seller.id, params.storeId, parse(z.coerce.number().int().positive().max(1e9), params.number), parse(z.strictObject({ base: z.number().int().positive() }), await body()).base))
