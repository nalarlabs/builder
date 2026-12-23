'use client'
/** Something the server said no to, or could not be reached (status 0). `code` has a sentence in every language: err.<code>. */
export class ApiError extends Error {
  constructor(public status: number, public code: string, public data: Record<string, unknown> = {}) { super(code) }
}
export async function call<R = unknown>(method: string, path: string, body?: unknown, opts: { keepalive?: boolean; timeout?: number } = {}): Promise<R> {
  const raw = body instanceof Blob
  let r: Response
  try {
    r = await fetch(path, {
      method, credentials: 'same-origin', keepalive: opts.keepalive, signal: AbortSignal.timeout(opts.timeout ?? 30_000),
      headers: body === undefined ? undefined : { 'content-type': raw ? body.type : 'application/json' }, body: body === undefined ? undefined : raw ? body : JSON.stringify(body),
    })
  } catch { throw new ApiError(0, 'offline') }
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new ApiError(r.status, typeof data.error === 'string' ? data.error : typeof data.code === 'string' ? data.code.toLowerCase() : 'server', data)
  return data as R
}
export const errorKey = (e: unknown) => {
  const c = e instanceof ApiError ? e.code : 'server'
  return 'err.' + (KNOWN.has(c) ? c : 'server')
}
const KNOWN = new Set(['offline', 'signed_out', 'not_found', 'too_big', 'invalid', 'slug_bad', 'slug_taken', 'slug_locked', 'chat_bad', 'too_many_products', 'too_many_photos', 'too_many_publishes', 'not_a_photo', 'photo_too_big', 'photo_too_small', 'photo_too_narrow', 'newer_draft', 'newer_product', 'has_store', 'server',
  'bad_email', 'no_sender', 'too_many_codes', 'send_failed', 'invalid_otp', 'otp_expired', 'too_many_attempts'])
