import { api } from '@/server/api'
import { slugState } from '@/server/stores'

export const GET = api<{ storeId: string }>(async ({ req, seller, params }) => ({ state: await slugState(seller.id, params.storeId, (req.nextUrl.searchParams.get('value') ?? '').trim().toLowerCase().slice(0, 60)) }))
