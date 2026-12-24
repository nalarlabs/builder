'use client'
// Sign in by a code sent to an email address. New and returning sellers take the same step.
// SMS and WhatsApp codes come later: they add a way to say who you are, the code step stays the same.
import { useEffect, useRef, useState } from 'react'
import { call, errorKey } from '@/lib/api'
import { useReady } from '@/lib/ready'
import { useT } from '@/lib/words'
import { Field } from '@/ui/kit'
import { Card, Shell } from './Shell'

const AGAIN = 45
export function SignIn() {
  const t = useT(), ready = useReady(), box = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState(''), [sentTo, setSentTo] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  useEffect(() => { if (box.current?.value) setEmail(box.current.value) }, []) // typed before the page was ready
  useEffect(() => {
    const pop = () => { if (!window.history.state?.code) setSentTo('') }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  const send = async () => {
    if (busy) return
    const to = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[a-z0-9-]{2,}$/.test(to)) return setErr(t('err.bad_email'))
    setBusy(true); setErr('')
    try { await sendCode(to); window.history.pushState({ code: 1 }, ''); setSentTo(to) } catch (e) { setErr(t(errorKey(e))) } finally { setBusy(false) }
  }
  if (sentTo) return <Shell><CodeStep email={sentTo} onBack={() => window.history.back()} /></Shell>
  return (
    <Shell>
      <Card>
        <div className="onb-hero"><h1>{t('onb.welcome.h')}</h1><p className="onb-lead">{t('onb.welcome.lead')}</p></div>
        <form className="onb-stack" style={{ gap: 16 }} noValidate onSubmit={(e) => { e.preventDefault(); void send() }}>
          <Field label={t('in.email.label')} error={err} help={t('in.email.help')}>
            <input ref={box} className={`input ${err ? 'error' : ''}`} type="email" name="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={200} value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} placeholder="you@example.com" />
          </Field>
          <button className="btn btn-primary btn-lg" disabled={busy || !ready}>{t('onb.sendCode')}</button>
        </form>
        <p className="t-helper onb-note">{t('in.same')}</p>
      </Card>
    </Shell>
  )
}
const sendCode = (email: string) => call('POST', '/api/auth/email-otp/send-verification-otp', { email, type: 'sign-in' })

function CodeStep({ email, onBack }: { email: string; onBack: () => void }) {
  const t = useT()
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''))
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [wait, setWait] = useState(AGAIN), [again, setAgain] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => { refs.current[0]?.focus() }, [])
  useEffect(() => { if (!wait) return; const id = setTimeout(() => setWait(wait - 1), 1000); return () => clearTimeout(id) }, [wait])

  const check = async (code: string) => {
    setBusy(true); setErr('')
    try {
      await call('POST', '/api/auth/sign-in/email-otp', { email, otp: code })
      location.replace('/') // a full load, so every page sees the new sign-in
    } catch (e) {
      setErr(t(errorKey(e))); setBusy(false); setDigits(Array(6).fill(''))
      setTimeout(() => refs.current[0]?.focus())
    }
  }
  const put = (i: number, v: string) => {
    const clean = v.replace(/\D/g, '')
    if (!clean) return setDigits((d) => d.map((x, j) => (j === i ? '' : x)))
    // a pasted or auto-filled code fills every box; typing over a filled box replaces it
    const many = clean.length > 2, at = many ? 0 : i, put = many ? clean.slice(0, 6) : clean.slice(-1)
    const nd = [...digits]
    put.split('').forEach((c, k) => { if (at + k < 6) nd[at + k] = c })
    setDigits(nd); setErr('')
    refs.current[Math.min(5, at + put.length)]?.focus()
    if (nd.every(Boolean)) void check(nd.join(''))
  }
  const resend = async () => { setErr(''); try { await sendCode(email); setWait(AGAIN); setAgain(true) } catch (e) { setErr(t(errorKey(e))) } }
  return (
    <Card>
      <div><h1 className="onb-h">{t('onb.code.h')}</h1><p className="onb-lead">{t('in.code.lead', { email })}</p></div>
      <div className="onb-code" role="group" aria-label={t('onb.code.h')}>
        {digits.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el }} value={d} disabled={busy} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={i === 0 ? 6 : 2} aria-label={t('in.code.digit', { n: i + 1 })} aria-invalid={!!err}
            onFocus={(e) => e.target.select()} onChange={(e) => put(i, e.target.value)} onPaste={(e) => { e.preventDefault(); put(0, e.clipboardData.getData('text').replace(/\D/g, '').padEnd(3, '')) }}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus() }} />
        ))}
      </div>
      <div role="status" aria-live="polite">
        {busy ? <span className="row"><span className="onb-spin" />{t('onb.code.checking')}</span> : err ? <span className="err">{err}</span> : <span className="t-helper">{again ? t('in.code.sent') + '. ' : ''}{t('in.code.spam')}</span>}
      </div>
      <div className="row" style={{ flexWrap: 'wrap' }}>
        <button className="btn btn-secondary btn-sm" disabled={wait > 0 || busy} onClick={resend}>{wait > 0 ? t('in.code.wait', { s: wait }) : t('in.code.again')}</button>
        <button className="btn btn-text btn-sm" disabled={busy} onClick={onBack}>{t('in.code.change')}</button>
      </div>
    </Card>
  )
}
