import { appUrl } from '../env'
import type { CodeSender } from './types'

/** Local development only: prints the code in the terminal instead of sending it. */
export function terminalAllowed(env: Record<string, string | undefined> = process.env, url = appUrl()): boolean {
  if (env.NODE_ENV !== 'development' && env.NODE_ENV !== 'test') return false
  if (env.VERCEL || env.VERCEL_ENV || env.CF_PAGES || env.AWS_LAMBDA_FUNCTION_NAME) return false
  try { const u = new URL(url); return u.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) } catch { return false }
}
export const terminalSender: CodeSender = {
  channel: 'email',
  async send({ to, code }) {
    if (!terminalAllowed()) throw new Error('Codes are only printed on a developer laptop')
    console.log(`\n  [dev-sign-in-code] ${to}  ${code}\n`)
  },
}
