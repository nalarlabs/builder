import { mediaPath, parseOwnKey, widthsFor } from '@store/schema'
import { assetPath } from '@store/templates'
/** Address of any picture key for the seller's screens. */
export function pictureUrl(mediaBase: string, storeId: string, key: string | undefined, width: number): string | undefined {
  if (!key) return undefined
  const own = parseOwnKey(key)
  if (!own) return assetPath(key, width)
  const all = widthsFor(own.width)
  return `${mediaBase}/${mediaPath(storeId, own.id, all.find((w) => w >= width) ?? all[all.length - 1])}`
}
