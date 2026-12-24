import { mediaPath, parseOwnKey, widthsFor } from '@store/schema'
import { assetPath } from '@store/templates'

export const DEFAULT_MEDIA = 'http://localhost:3000/media'
/** The seller's photos live at the media address; drawn art ships with the app. */
export function imageFor(storeId: string, mediaBase: string) {
  const base = mediaBase.replace(/\/+$/, '')
  return (key: string, width: number): string | undefined => {
    const own = parseOwnKey(key)
    if (!own) return assetPath(key, width)
    const sizes = widthsFor(own.width)
    const size = sizes.find((w) => w >= width) ?? sizes[sizes.length - 1]
    return `${base}/${mediaPath(storeId, own.id, size)}`
  }
}
