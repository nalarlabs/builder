import { z } from 'zod'
import { normalizeHandle } from '@store/schema'
import { api, parse } from '@/server/api'
import { Problem } from '@/server/errors'
import { changeStore, loadEditor } from '@/server/stores'

type P = { storeId: string }
export const GET = api<P>(({ seller, params }) => loadEditor(seller.id, params.storeId))
export const PATCH = api<P>(async ({ seller, params, body }) => {
  const x = parse(z.strictObject({ slug: z.string().max(60).optional(), chatHandle: z.string().max(60).optional() }), await body())
  let chatHandle: string | null | undefined
  if (x.chatHandle !== undefined) {
    const { store } = await loadEditor(seller.id, params.storeId)
    chatHandle = x.chatHandle.trim() ? normalizeHandle(store.country, x.chatHandle) : null
    if (x.chatHandle.trim() && !chatHandle) throw new Problem(422, 'chat_bad')
  }
  return { store: await changeStore(seller.id, params.storeId, { slug: x.slug?.trim().toLowerCase(), chatHandle }) }
})
