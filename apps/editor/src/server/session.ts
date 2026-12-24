import 'server-only'
import { cache } from 'react'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sellerFrom } from './api'
import { storefront } from './env'
import { myStores } from './stores'

export const seller = cache(async () => sellerFrom(await headers()))
/** For pages that need a signed-in seller. */
export async function mustSeller() { return (await seller()) ?? redirect('/signin') }
/** Where a signed-in seller belongs: their store, or the questions that make one. */
export async function homeOf(id: string): Promise<string> { const [s] = await myStores(id); return s ? `/stores/${s.id}` : '/onboarding' }
/** Address of a store as buyers see it. */
export function storeAddress(slug: string) {
  const { domain, url } = storefront()
  return domain ? { url: `https://${slug}.${domain}`, host: `${slug}.${domain}` } : { url: `${url}/s/${slug}`, host: `${url.replace(/^https?:\/\//, '')}/s/${slug}` }
}
