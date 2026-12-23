// The dev shortcut (code printed in the terminal) must be impossible in production. The built app is checked in production.mjs.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { available } from './setup'
import { codeSender } from '../src/server/codes'
import { resendSender } from '../src/server/codes/resend'
import { LIMITS, takeCodeSend } from '../src/server/codes/limits'
import { terminalAllowed, terminalSender } from '../src/server/codes/terminal'
import { cleanEmail } from '../src/server/auth'

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks() })

describe('printing codes in the terminal', () => {
  it('only on a developer laptop', () => {
    const local = 'http://localhost:3000'
    expect(terminalAllowed({ NODE_ENV: 'development' }, local)).toBe(true)
    for (const [env, url] of [
      [{ NODE_ENV: 'production' }, local], [{}, local], [{ NODE_ENV: 'staging' }, local], [{ NODE_ENV: 'development', VERCEL: '1' }, local], [{ NODE_ENV: 'development', VERCEL_ENV: 'preview' }, local],
      [{ NODE_ENV: 'development' }, 'https://app.example.com'], [{ NODE_ENV: 'development' }, 'http://localhost.example.com'], [{ NODE_ENV: 'development' }, 'https://localhost:3000'], [{ NODE_ENV: 'development' }, 'nonsense'],
    ] as [Record<string, string>, string][]) expect(terminalAllowed(env, url), JSON.stringify(env) + url).toBe(false)
  })
  it('in production there is no sender at all, and the terminal one refuses', async () => {
    const log = vi.spyOn(console, 'log')
    vi.stubEnv('NODE_ENV', 'production')
    expect(await codeSender('email')).toBeNull()
    await expect(terminalSender.send({ to: 'a@example.com', code: '123456', locale: 'en' })).rejects.toThrow()
    expect(log).not.toHaveBeenCalled()
  })
  it('SMS and WhatsApp have no sender yet', async () => expect([await codeSender('sms'), await codeSender('whatsapp')]).toEqual([null, null]))
})

it('the email service gets the right message (service is faked: nothing is sent)', async () => {
  const post = vi.fn(async () => new Response('{}'))
  await resendSender('k', 'Shop <no-reply@example.com>', post as never).send({ to: 'a@example.com', code: '123456', locale: 'th' })
  const [url, init] = post.mock.calls[0] as unknown as [string, RequestInit]
  expect(url).toBe('https://api.resend.com/emails')
  expect(JSON.parse(init.body as string)).toMatchObject({ to: ['a@example.com'], subject: expect.stringContaining('123456') })
  await expect(resendSender('k', 'x', (async () => new Response('', { status: 500 })) as never).send({ to: 'a@example.com', code: '1', locale: 'en' })).rejects.toThrow('500')
})

it('email addresses', () => {
  expect(cleanEmail(' Ann@Example.com ')).toBe('ann@example.com')
  for (const bad of ['', 'a', 'a@b', 'a b@example.com', 'a@example.com,b@example.com', '<a@example.com>', 'a@example.com\nbcc: x@example.com', null]) expect(cleanEmail(bad), String(bad)).toBeNull()
})

describe.skipIf(!available)('how many codes', () => {
  it('stops after three in ten minutes, also when asked at the same moment', async () => {
    const who = `${crypto.randomUUID()}@example.com`
    const stranger = crypto.randomUUID(), r = await Promise.all(Array.from({ length: 8 }, () => takeCodeSend('email', who, stranger)))
    expect(r.filter(Boolean)).toHaveLength(LIMITS.together.ten)
    // someone else asking for this person's codes does not lock the person out
    expect(await takeCodeSend('email', who, crypto.randomUUID())).toBe(true)
    const many = await Promise.all(Array.from({ length: 12 }, () => takeCodeSend('email', who, crypto.randomUUID())))
    expect(many.filter(Boolean)).toHaveLength(LIMITS.person.ten - LIMITS.together.ten - 1)
    expect(await takeCodeSend('email', `${crypto.randomUUID()}@example.com`, crypto.randomUUID())).toBe(true)
  })
})
