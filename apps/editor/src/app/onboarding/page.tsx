import { redirect } from 'next/navigation'
import { Onboarding } from '@/onboarding/Onboarding'
import { homeOf, mustSeller } from '@/server/session'
export default async function Page() { const s = await mustSeller(), home = await homeOf(s.id); if (home !== '/onboarding') redirect(home); return <Onboarding /> }
