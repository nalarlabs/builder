import type { CodeMessage, CodeSender } from './types'

const TEXT: Record<CodeMessage['locale'], { subject: (c: string) => string; body: (c: string) => string }> = {
  en: { subject: (c) => `${c} is your ProSeller code`, body: (c) => `Your sign-in code is ${c}\n\nIt works for 5 minutes. If you did not ask for it, you can ignore this email.` },
  th: { subject: (c) => `${c} คือรหัส ProSeller ของคุณ`, body: (c) => `รหัสเข้าสู่ระบบของคุณคือ ${c}\n\nใช้ได้ภายใน 5 นาที หากคุณไม่ได้ขอรหัสนี้ ไม่ต้องทำอะไร` },
  id: { subject: (c) => `${c} adalah kode ProSeller kamu`, body: (c) => `Kode masuk kamu: ${c}\n\nBerlaku 5 menit. Kalau kamu tidak memintanya, abaikan email ini.` },
}
/** Sends through Resend's web API. Not used until RESEND_API_KEY and EMAIL_FROM exist. */
export const resendSender = (key: string, from: string, post: typeof fetch = fetch): CodeSender => ({
  channel: 'email',
  async send({ to, code, locale }) {
    const r = await post('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(10_000),
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: TEXT[locale].subject(code), text: TEXT[locale].body(code) }),
    })
    if (!r.ok) throw new Error(`Email service answered ${r.status}`)
  },
})
