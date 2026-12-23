'use client'
import { ApiError, call } from './api'

const MAX_SIDE = 2048, GOAL = 3_500_000
/**
 * Makes a phone photo small enough to send on 4G. Drawing it again also drops the place it was taken before it leaves the phone.
 * Throws ApiError('not_a_photo') for files the browser can't open (some HEIC files outside Safari).
 */
export async function shrinkPhoto(file: Blob): Promise<Blob> {
  const open = async () => { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }) } catch { return viaImg(file) } }
  const pic = await open()
  const w = 'naturalWidth' in pic ? pic.naturalWidth : pic.width, h = 'naturalHeight' in pic ? pic.naturalHeight : pic.height
  if (!w || !h) throw new ApiError(415, 'not_a_photo')
  let side = MAX_SIDE, quality = 0.86
  for (let i = 0; i < 5; i++) {
    const k = Math.min(1, side / Math.max(w, h)), c = document.createElement('canvas')
    c.width = Math.round(w * k); c.height = Math.round(h * k)
    const g = c.getContext('2d')
    if (!g) break
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height) // see-through pictures get a white ground, not black
    g.drawImage(pic, 0, 0, c.width, c.height)
    const out = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', quality))
    c.width = c.height = 0 // Safari keeps canvas memory otherwise
    if (out && out.size <= GOAL) { if ('close' in pic) pic.close(); return out }
    side = Math.round(side * 0.8); quality -= 0.08
  }
  throw new ApiError(413, 'photo_too_big')
}
function viaImg(file: Blob): Promise<HTMLImageElement> {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image()
    img.onload = () => { ok(img); setTimeout(() => URL.revokeObjectURL(url), 10_000) }
    img.onerror = () => { URL.revokeObjectURL(url); no(new ApiError(415, 'not_a_photo')) }
    img.src = url
  })
}
/** Shrinks and sends one photo. The answer is its key, ready to put in a product or a section. */
export async function uploadPhoto(storeId: string, file: File): Promise<string> {
  if (file.type && !file.type.startsWith('image/')) throw new ApiError(415, 'not_a_photo')
  const small = await shrinkPhoto(file)
  const send = () => call<{ key: string }>('POST', `/api/stores/${storeId}/images`, small, { timeout: 90_000 })
  try { return (await send()).key } catch (e) { if (e instanceof ApiError && e.status === 0) { await new Promise((ok) => setTimeout(ok, 1500)); return (await send()).key } throw e }
}
