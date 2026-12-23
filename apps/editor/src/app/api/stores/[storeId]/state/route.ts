import { api } from '@/server/api'
import { revisions } from '@/server/stores'

export const GET = api<{ storeId: string }>(({ seller, params }) => revisions(seller.id, params.storeId))
