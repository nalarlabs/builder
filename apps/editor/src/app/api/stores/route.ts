import { z } from 'zod'
import { countrySchema, normalizeHandle } from '@store/schema'
import { api, parse } from '@/server/api'
import { Problem } from '@/server/errors'
import { createStore, myStores } from '@/server/stores'

// The design itself is checked field by field in createStore.
const input = z.strictObject({ country: countrySchema, chatHandle: z.string().max(60).nullish(), doc: z.unknown() })
export const GET = api(async ({ seller }) => ({ stores: await myStores(seller.id) }))
export const POST = api(async ({ seller, body }) => {
  const x = parse(input, await body()), typed = x.chatHandle?.trim() ?? '', handle = typed ? normalizeHandle(x.country, typed) : null
  if (typed && !handle) throw new Problem(422, 'chat_bad')
  return { store: await createStore(seller.id, { country: x.country, chatHandle: handle, doc: x.doc }) }
})
