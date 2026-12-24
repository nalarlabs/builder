import 'server-only'
import { resendSender } from './resend'
import type { Channel, CodeSender } from './types'

/** The sender for a channel, or null when none is set up: then sign-in says so instead of pretending. */
export async function codeSender(channel: Channel): Promise<CodeSender | null> {
  if (channel !== 'email') return null
  const { RESEND_API_KEY: key, EMAIL_FROM: from } = process.env
  if (key && from) return resendSender(key, from)
  // Next replaces NODE_ENV when it builds, so this block and the file it loads are not in a production build at all
  // (checked by test/production.mjs). terminalAllowed() is the second lock.
  if (process.env.NODE_ENV !== 'production') {
    const { terminalAllowed, terminalSender } = await import('./terminal')
    if (terminalAllowed()) return terminalSender
  }
  return null
}
