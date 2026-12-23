import { z } from 'zod'
import { api, parse } from '@/server/api'
import { saveDraft } from '@/server/stores'

export const PUT = api<{ storeId: string }>(async ({ seller, params, body }) => {
  const x = parse(z.strictObject({ doc: z.unknown(), base: z.number().int().positive() }), await body())
  return saveDraft(seller.id, params.storeId, x.doc, x.base)
})
