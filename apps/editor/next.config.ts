import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const media = process.env.R2_PUBLIC_URL ? new URL(process.env.R2_PUBLIC_URL).origin : ''
const dev = process.env.NODE_ENV === 'development'
const csp = [
  "default-src 'self'", `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`, "style-src 'self' 'unsafe-inline'", `img-src 'self' data: blob: ${media}`.trim(),
  "font-src 'self'", `connect-src 'self'${dev ? ' ws:' : ''}`, "worker-src 'self' blob:", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ')
const config: NextConfig = {
  transpilePackages: ['@store/db', '@store/language', '@store/schema', '@store/sections', '@store/templates'],
  serverExternalPackages: ['sharp', 'postgres'],
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  devIndicators: false,
  headers: async () => [
    { source: '/(.*)', headers: [
      { key: 'Content-Security-Policy', value: csp }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'same-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }, { key: 'X-Frame-Options', value: 'DENY' },
    ] },
    { source: '/_s/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }, { key: 'Access-Control-Allow-Origin', value: '*' }] },
  ],
}
export default createNextIntlPlugin('./src/i18n.ts')(config)
