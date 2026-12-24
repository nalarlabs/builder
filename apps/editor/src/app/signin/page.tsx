import { redirect } from 'next/navigation'
import { SignIn } from '@/onboarding/SignIn'
import { homeOf, seller } from '@/server/session'
export default async function Page() { const s = await seller(); if (s) redirect(await homeOf(s.id)); return <SignIn /> }
