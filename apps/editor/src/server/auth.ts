import 'server-only'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { emailOTP } from 'better-auth/plugins'
import { tables as T } from '@store/db'
import { codeSender } from './codes'
import { takeCodeSend } from './codes/limits'
import { db } from './db'
import { appUrl, authSecret } from './env'
import { clientIp, trustsHost } from './ip'

export const cleanEmail = (v: unknown) => { const e = String(v ?? '').trim().toLowerCase(); return e.length <= 200 && /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[a-z0-9-]{2,}$/.test(e) ? e : null }
const localeOf = (h?: Headers | null) => { const v = /(?:^|;\s*)ui-locale=(th|id|en)/.exec(h?.get('cookie') ?? '')?.[1]; return (v ?? 'en') as 'en' | 'th' | 'id' }

const firstLine = (x: unknown) => String(x).split('\n')[0].slice(0, 160)

const create = () => betterAuth({
  appName: 'ProSeller',
  baseURL: appUrl(),
  secret: authSecret(),
  database: drizzleAdapter(db(), { provider: 'pg', schema: { user: T.users, session: T.sessions, account: T.accounts, verification: T.verifications, rateLimit: T.rateLimits } }),
  user: { additionalFields: { locale: { type: 'string', required: false, defaultValue: 'en', input: false } } },
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  emailAndPassword: { enabled: false },
  rateLimit: {
    enabled: process.env.AUTH_RATE_LIMIT !== 'off' || process.env.NODE_ENV === 'production',
    storage: 'database', window: 60, max: 100,
    customRules: { '/email-otp/send-verification-otp': { window: 60, max: 20 }, '/sign-in/email-otp': { window: 60, max: 20 } },
  },
  advanced: { ipAddress: { ipAddressHeaders: trustsHost() ? ['x-real-ip', 'x-forwarded-for'] : [] }, database: { generateId: () => crypto.randomUUID() } },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== '/email-otp/send-verification-otp') return
      const email = cleanEmail(ctx.body?.email)
      // exactly the cleaned address: otherwise a stranger could spend this person's codes on requests that never send one
      if (!email || email !== ctx.body.email || ctx.body?.type !== 'sign-in') throw new APIError('BAD_REQUEST', { code: 'BAD_EMAIL', message: 'bad email' })
      if (!(await codeSender('email'))) throw new APIError('SERVICE_UNAVAILABLE', { code: 'NO_SENDER', message: 'no email service' })
      if (!(await takeCodeSend('email', email, clientIp(ctx.headers)))) throw new APIError('TOO_MANY_REQUESTS', { code: 'TOO_MANY_CODES', message: 'too many codes' })
    }),
  },
  plugins: [emailOTP({
    otpLength: 6, expiresIn: 5 * 60, allowedAttempts: 5, storeOTP: 'hashed',
    async sendVerificationOTP({ email, otp, type }, ctx) {
      if (type !== 'sign-in') return
      const sender = await codeSender('email')
      try { if (!sender) throw new Error('no sender'); await sender.send({ to: email, code: otp, locale: localeOf(ctx?.headers) }) } catch {
        console.error('A sign-in code could not be sent') // no address, no code
        throw new APIError('SERVICE_UNAVAILABLE', { code: 'SEND_FAILED', message: 'send failed' })
      }
    },
  })],
  // a database error quotes the values it was given: keep email addresses out of the logs
  logger: { level: 'error', log: (level, message) => console.error('[auth]', level, firstLine(message)) },
  onAPIError: { onError: (e) => { if (!(e instanceof APIError) || Number(e.statusCode) >= 500) console.error('[auth] request failed:', firstLine(e instanceof Error ? e.message : e)) } },
  telemetry: { enabled: false },
})
const g = globalThis as unknown as { storeAuth?: ReturnType<typeof create> }
export const auth = () => (g.storeAuth ??= create())
/** The only sign-in addresses this app answers. Everything else the library offers stays closed. */
export const OPEN_PATHS = new Set(['/email-otp/send-verification-otp', '/sign-in/email-otp', '/sign-out', '/get-session'])
