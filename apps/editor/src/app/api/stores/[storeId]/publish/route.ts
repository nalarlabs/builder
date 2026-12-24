import { z } from 'zod'
import { api, parse } from '@/server/api'
import { publish } from '@/server/stores'

const line = z.strictObject({ key: z.string().regex(/^[a-z_]{1,40}$/i), values: z.record(z.string().max(20), z.union([z.string().max(80), z.number()])).optional() })
export const POST = api<{ storeId: string }>(async ({ seller, params, body }) => {
  const x = parse(z.strictObject({ base: z.number().int().positive(), summary: z.array(line).max(20).default([]) }), await body())
  return publish(seller.id, params.storeId, x.base, x.summary)
})
