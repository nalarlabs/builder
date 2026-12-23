import { defineMiddleware } from 'astro:middleware'
import { MEDIA_BASE_URL } from 'astro:env/server'
import { DEFAULT_MEDIA } from './lib/images'
import { plainPage } from './lib/plain'
import { originOf, securityHeaders } from './lib/security'

export const onRequest = defineMiddleware(async (context, next) => {
  let response: Response
  try {
    response = await next()
  } catch (e) {
    // the message can hold addresses or queries, so only the kind of error is logged
    console.error('page failed', (e as Error)?.name)
    response = new Response(plainPage('down'), { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '30', 'cache-control': 'no-store' } })
  }
  const headers = new Headers(response.headers)
  const extra = securityHeaders({ mediaOrigin: originOf(MEDIA_BASE_URL || DEFAULT_MEDIA), https: context.url.protocol === 'https:', dev: import.meta.env.DEV })
  for (const [k, v] of Object.entries(extra)) headers.set(k, v)
  if (headers.get('content-type') === 'text/html') headers.set('content-type', 'text/html; charset=utf-8')
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
})
