// How a sign-in code reaches a seller. Email now; SMS (Thailand) and WhatsApp (Indonesia) later: add a sender for the
// channel here and a "phone" step to the sign-in screen. Counting and limits (limits.ts) already work per channel.
export type Channel = 'email' | 'sms' | 'whatsapp'
export interface CodeMessage { to: string; code: string; locale: 'en' | 'th' | 'id' }
export interface CodeSender { channel: Channel; send: (m: CodeMessage) => Promise<void> }
