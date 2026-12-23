import { randomUUID } from 'node:crypto'
import { mediaPath, ownKey } from '@store/schema'
import { api } from '@/server/api'
import { Problem } from '@/server/errors'
import { media } from '@/server/media'
import { MAX_BYTES, makeSizes } from '@/server/media/photo'
import { addImage, mayUpload } from '@/server/stores'

export const maxDuration = 30
/** The body is the photo itself. Checked, redrawn in the store sizes, saved, and only then known to the store. */
export const POST = api<{ storeId: string }>(async ({ req, seller, params }) => {
  await mayUpload(seller.id, params.storeId)
  if (!/^image\/(jpeg|png|webp)$/.test(req.headers.get('content-type') ?? '')) throw new Problem(415, 'not_a_photo')
  if (Number(req.headers.get('content-length') ?? 0) > MAX_BYTES) throw new Problem(413, 'photo_too_big')
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const c of req.body as unknown as AsyncIterable<Uint8Array>) { size += c.length; if (size > MAX_BYTES) throw new Problem(413, 'photo_too_big'); chunks.push(c) }
  const photo = await makeSizes(Buffer.concat(chunks))
  const id = randomUUID(), path = (w: number) => mediaPath(params.storeId, id, w)
  try {
    await Promise.all(photo.files.map((f) => media.put(path(f.width), f.data)))
    await addImage(seller.id, params.storeId, { id, width: photo.width, height: photo.height, bytes: photo.files.reduce((n, f) => n + f.data.length, 0) })
  } catch (e) {
    await Promise.allSettled(photo.files.map((f) => media.remove(path(f.width)))) // our own half-saved files only
    throw e
  }
  return { key: ownKey(id, photo.width, photo.height) }
})
