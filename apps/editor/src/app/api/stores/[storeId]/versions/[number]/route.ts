import { z } from 'zod'
import { api, parse } from '@/server/api'
import { nameVersion, versionSnapshot } from '@/server/stores'

type P = { storeId: string; number: string }
const num = (v: string) => parse(z.coerce.number().int().positive().max(1e9), v)
export const GET = api<P>(async ({ seller, params }) => ({ snapshot: await versionSnapshot(seller.id, params.storeId, num(params.number)) }))
export const PATCH = api<P>(async ({ seller, params, body }) => nameVersion(seller.id, params.storeId, num(params.number), parse(z.strictObject({ name: z.string().trim().max(60) }), await body()).name || null))
