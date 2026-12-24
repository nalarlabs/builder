import 'server-only'
import fs from 'node:fs/promises'
import path from 'node:path'
import { AwsClient } from 'aws4fetch'
import { MEDIA_PATH } from '@store/schema'

export interface MediaStore { put: (key: string, body: Uint8Array) => Promise<void>; get: (key: string) => Promise<ReadableStream | Uint8Array | null>; remove: (key: string) => Promise<void> }

/** Cloudflare R2 through its S3 address. */
function r2(): MediaStore {
  const { R2_ENDPOINT, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env
  if (!R2_ENDPOINT || !R2_BUCKET || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) throw new Error('Photo storage is not set up')
  const aws = new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto', retries: 2 })
  const url = (key: string) => `${R2_ENDPOINT.replace(/\/$/, '')}/${R2_BUCKET}/${key}`
  return {
    async put(key, body) {
      // signed first, then sent as plain bytes: handing over a ready-made request can lose its length, and storage then refuses it (411)
      const headers = { 'content-type': 'image/webp', 'cache-control': 'public, max-age=31536000, immutable' }
      for (let i = 0; ; i++) {
        const signed = await aws.sign(url(key), { method: 'PUT', body: body as BodyInit, headers })
        const r = await fetch(signed.url, { method: 'PUT', headers: signed.headers, body: new Uint8Array(body), cache: 'no-store' }).catch(() => null)
        await r?.body?.cancel()
        if (r?.ok) return
        if (i === 2 || (r && r.status < 500 && r.status !== 429)) throw new Error(`Photo storage answered ${r?.status ?? 'nothing'}`)
        await new Promise((ok) => setTimeout(ok, 200 * 2 ** i))
      }
    },
    async get(key) {
      const r = await aws.fetch(url(key), { cache: 'no-store' })
      if (r.status === 404) return null
      if (!r.ok) throw new Error(`Photo storage answered ${r.status}`)
      return r.body
    },
    async remove(key) { await aws.fetch(url(key), { method: 'DELETE', cache: 'no-store' }) },
  }
}
/** A folder on this machine: automated tests only. */
function disk(root: string): MediaStore {
  const at = (key: string) => path.join(root, key)
  return {
    async put(key, body) { await fs.mkdir(path.dirname(at(key)), { recursive: true }); await fs.writeFile(at(key), body) },
    get: (key) => fs.readFile(at(key)).catch(() => null),
    remove: (key) => fs.rm(at(key), { force: true }),
  }
}
let store: MediaStore | undefined
function pick(): MediaStore { return (store ??= process.env.MEDIA_DRIVER === 'disk' && process.env.MEDIA_DIR && !process.env.VERCEL ? disk(process.env.MEDIA_DIR) : r2()) }
const checked = (key: string) => { if (!MEDIA_PATH.test(key)) throw new Error('Not a photo path'); return key }
export const media: MediaStore = { put: async (k, b) => pick().put(checked(k), b), get: async (k) => pick().get(checked(k)), remove: async (k) => pick().remove(checked(k)) }
