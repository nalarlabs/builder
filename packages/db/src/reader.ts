// The public store's only door to the database. Runs in Cloudflare Workers too: one short connection per request.
import type { PublicStore } from '@store/schema'
import postgres from 'postgres'

export interface LiveStore { storeId: string; version: number; publishedAt: string; store: PublicStore }
/** null = no such store. 'unpublished' = the address exists, nothing to show yet. */
export async function readLiveStore(url: string, slug: string): Promise<LiveStore | 'unpublished' | null> {
  // Hyperdrive (Cloudflare's database link) does the encryption itself, and its inside address refuses to be asked for it
  const local = /@(localhost|127\.0\.0\.1|[\w.-]+\.hyperdrive\.local)[:/]/.test(url)
  const client = postgres(url, { max: 1, prepare: false, fetch_types: false, connect_timeout: 8, idle_timeout: 5, onnotice: () => {}, ssl: local ? false : 'require' })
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
