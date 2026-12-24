// The public store's only door to the database. Runs in Cloudflare Workers too: one short connection per request.
import type { PublicStore } from '@store/schema'
import postgres from 'postgres'

export interface LiveStore { storeId: string; version: number; publishedAt: string; store: PublicStore }
/** null = no such store. 'unpublished' = the address exists, nothing to show yet. */
export async function readLiveStore(url: string, slug: string, { hyperdrive = false } = {}): Promise<LiveStore | 'unpublished' | null> {
  // Hyperdrive (Cloudflare's database link) encrypts the way to the database itself and never answers when asked to; it also needs prepared
  // statements, which Supabase's pooled address can't have. The caller says which one it is: the link's inside address is not a promise.
  const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
  const client = postgres(url, { max: 1, prepare: hyperdrive, fetch_types: false, connect_timeout: 8, idle_timeout: 5, onnotice: () => {}, ssl: local || hyperdrive ? false : 'require' })
  try {
    const rows = await client.begin('read only', async (tx) => {
      await tx`select set_config('role', 'store_reader', true)`
      return tx`select store_id, version, published_at, snapshot from app.live_store(${slug})`
    })
    const r = rows[0]
    if (!r) return null
    if (!r.snapshot) return 'unpublished'
    return { storeId: r.store_id, version: r.version, publishedAt: new Date(r.published_at).toISOString(), store: r.snapshot as PublicStore }
  } finally { await client.end({ timeout: 1 }) }
}
