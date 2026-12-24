// Picture keys. A document never holds an address, only a key:
//   own:<image id>:<width>x<height>   the seller's photo (sizes made at upload)
//   photo:<name>                      our stand-in photo, template demo only
//   <category>-1, hero-<category>...  our drawn pictures
//   '' or ph-*, *-ph                  nothing here yet
export const IMAGE_WIDTHS = [320, 640, 1080, 1600] as const
export const MAX_PHOTOS = 9
export const OWN_KEY = /^own:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}):(\d{1,5})x(\d{1,5})$/
export const ART_KEY = /^(?:(?:hero|story)-)?(?:beauty|fashion|home|food|modest)(?:-[1-4])?$/
export const PLACEHOLDER_KEY = /^(?:|ph-[1-4]|(?:hero|story)-ph)$/

export const isPlaceholder = (k?: unknown) => typeof k !== 'string' || PLACEHOLDER_KEY.test(k)
export function parseOwnKey(k?: unknown): { id: string; width: number; height: number } | null {
  const m = typeof k === 'string' ? OWN_KEY.exec(k) : null
  return m ? { id: m[1], width: Number(m[2]), height: Number(m[3]) } : null
}
export const ownKey = (id: string, width: number, height: number) => `own:${id}:${width}x${height}`
/** The sizes that exist for a photo: every step below its own width, plus the first step above it. */
export function widthsFor(width: number): number[] {
  const below = IMAGE_WIDTHS.filter((w) => w < width)
  const top = IMAGE_WIDTHS.find((w) => w >= width)
  return top ? [...below, top] : below
}
export const mediaPath = (storeId: string, imageId: string, width: number) => `stores/${storeId}/${imageId}/${width}.webp`
export const MEDIA_PATH = /^stores\/[0-9a-f-]{36}\/[0-9a-f-]{36}\/(?:320|640|1080|1600)\.webp$/
/** Shape of keys a saved document may hold. */
export const isStoredImageKey = (k: string) => PLACEHOLDER_KEY.test(k) || ART_KEY.test(k) || OWN_KEY.test(k)
