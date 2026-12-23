import { MEDIA_PATH } from '@store/schema'
import { media } from '@/server/media'

/** Photos, until the storage has its own public address. Names can't be guessed and only ever hold photos made for the store. */
export async function GET(_: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const key = (await ctx.params).path.join('/')
  if (!MEDIA_PATH.test(key)) return new Response(null, { status: 404 })
  const body = await media.get(key).catch(() => undefined)
  if (body === undefined) return new Response(null, { status: 502 })
  if (!body) return new Response(null, { status: 404 })
  return new Response(body as BodyInit, { headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff', 'cross-origin-resource-policy': 'cross-origin' } })
}
