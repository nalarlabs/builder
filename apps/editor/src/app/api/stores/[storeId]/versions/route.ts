import { api } from '@/server/api'
import { versions } from '@/server/stores'

export const GET = api<{ storeId: string }>(async ({ seller, params }) => ({ versions: await versions(seller.id, params.storeId) }))
