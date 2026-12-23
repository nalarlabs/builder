// Headers on every page the Worker sends. Buyers' pages load only our own files and the shop's photos.
export function securityHeaders(x: { mediaOrigin?: string; https: boolean; dev?: boolean }): Record<string, string> {
  const csp = [
    "default-src 'none'",
    `img-src 'self' data:${x.mediaOrigin ? ' ' + x.mediaOrigin : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    // the dev server injects its own inline scripts and a websocket; the built app never does
    x.dev ? "script-src 'self' 'unsafe-inline'" : "script-src 'self'",
    ...(x.dev ? ["connect-src 'self' ws:"] : []),
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ')
  return {
    'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    ...(x.https ? { 'Strict-Transport-Security': 'max-age=31536000' } : {}),
  }
}
export const originOf = (url: string) => { try { return new URL(url).origin } catch { return undefined } }
