import 'server-only'
import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { auth } from './auth'
import { appUrl } from './env'
import { Problem, notFound } from './errors'

export interface Seller { id: string; email: string; locale: 'en' | 'th' | 'id' }
export async function sellerFrom(headers: Headers): Promise<Seller | null> {
  const s = await auth().api.getSession({ headers })
  return s ? { id: s.user.id, email: s.user.email, locale: (s.user as { locale?: Seller['locale'] }).locale ?? 'en' } : null
}

const uuid = z.uuid().lowercase() // one spelling: it is also a folder name in the photo storage
type Ctx<P> = { params: Promise<P> }
type Call<P> = { req: NextRequest; seller: Seller; params: P; body: () => Promise<unknown> }

async function readJson(req: NextRequest, max: number): Promise<unknown> {
  if (!req.headers.get('content-type')?.startsWith('application/json')) throw new Problem(415, 'bad_request')
  if (Number(req.headers.get('content-length') ?? 0) > max) throw new Problem(413, 'too_big')
  const text = await req.text()
  if (text.length > max) throw new Problem(413, 'too_big')
  try { return JSON.parse(text) } catch { throw new Problem(400, 'bad_request') }
}

/**
 * Wraps every address that reads or changes a seller's data: signed in, asked from our own pages, ids that look like ids.
 * Whether the store belongs to this seller is checked again in stores.ts and once more by the database.
 */
export function api<P extends Record<string, string> = Record<string, never>>(work: (c: Call<P>) => Promise<unknown>, { max = 600_000 } = {}) {
  return async (req: NextRequest, ctx: Ctx<P>): Promise<Response> => {
    try {
      if (req.method !== 'GET' && req.headers.get('origin') !== new URL(appUrl()).origin) throw new Problem(403, 'bad_origin')
      const seller = await sellerFrom(req.headers)
      if (!seller) throw new Problem(401, 'signed_out')
      const params = (await ctx.params) ?? ({} as P) // an address without ids has none
      for (const k of ['storeId', 'productId']) if (k in params && !uuid.safeParse(params[k]).success) throw notFound()
      const out = await work({ req, seller, params, body: () => readJson(req, max) })
      return out instanceof Response ? out : NextResponse.json(out ?? { ok: true }, { headers: { 'cache-control': 'no-store' } })
    } catch (e) {
      if (e instanceof Problem) return NextResponse.json({ error: e.code, ...e.extra }, { status: e.status, headers: { 'cache-control': 'no-store' } })
      const code = (e as { code?: unknown; cause?: { code?: unknown } })?.cause?.code ?? (e as { code?: unknown })?.code
      console.error(`${req.method} ${req.nextUrl.pathname} failed`, (e as Error)?.name, code ?? '') // names only: a message can hold a seller's data
      if (process.env.NODE_ENV === 'development') console.error((e as Error)?.stack)
      return NextResponse.json({ error: 'server' }, { status: 500, headers: { 'cache-control': 'no-store' } })
    }
  }
}
export function parse<T extends z.ZodType>(schema: T, x: unknown): z.output<T> {
  const r = schema.safeParse(x)
  if (!r.success) throw new Problem(422, 'invalid', { fields: [...new Set(r.error.issues.map((i) => i.path.join('.')))].slice(0, 10) })
  return r.data
}
