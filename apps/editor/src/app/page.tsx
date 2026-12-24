import { redirect } from 'next/navigation'
import { homeOf, seller } from '@/server/session'
export default async function Start() { const s = await seller(); redirect(s ? await homeOf(s.id) : '/signin') }
