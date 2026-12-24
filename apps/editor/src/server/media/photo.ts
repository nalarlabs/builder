import 'server-only'
import sharp from 'sharp'
import { widthsFor } from '@store/schema'
import { Problem } from '../errors'

export const MAX_BYTES = 4_300_000 // Vercel refuses bigger requests; the browser shrinks photos first
const TYPES = new Set(['jpeg', 'png', 'webp'])
sharp.concurrency(2)

/**
 * Checks that the file really is a photo (its content, not its name) and makes the store sizes.
 * Every size is drawn again from the pixels, so location, camera and anything hidden in the file is gone.
 */
export async function makeSizes(file: Uint8Array): Promise<{ width: number; height: number; files: { width: number; data: Buffer }[] }> {
  const open = () => sharp(file, { limitInputPixels: 50_000_000, failOn: 'error', pages: 1 })
  let width = 0, height = 0
  try {
    const m = await open().metadata()
    if (!m.format || !TYPES.has(m.format)) throw new Error('type')
    ;({ width, height } = m.autoOrient)
  } catch { throw new Problem(415, 'not_a_photo') }
  if (width < 50 || height < 50) throw new Problem(422, 'photo_too_small')
  if (Math.max(width, height) / Math.min(width, height) > 8) throw new Problem(422, 'photo_too_narrow')
  try {
    const files = await Promise.all(widthsFor(width).map(async (w) => ({ width: w, data: await open().rotate().resize({ width: w, withoutEnlargement: true }).toColourspace('srgb').webp({ quality: w <= 640 ? 74 : 78, effort: 4 }).toBuffer() })))
    return { width, height, files }
  } catch { throw new Problem(415, 'not_a_photo') } // starts like a photo, breaks half way
}
