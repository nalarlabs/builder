import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { z } from 'zod'
import { Problem } from '@/server/errors'
import { mediaBase } from '@/server/env'
import { mustSeller, storeAddress } from '@/server/session'
import { loadEditor } from '@/server/stores'
import { StoreApp } from '@/state/StoreApp'

/** Loads the seller's store once. Moving between its screens keeps it, with unsaved work and undo steps. */
export default async function StoreLayout({ children, params }: { children: ReactNode; params: Promise<{ storeId: string }> }) {
  const [seller, { storeId }] = await Promise.all([mustSeller(), params])
  if (!z.uuid().safeParse(storeId).success) notFound()
  const state = await loadEditor(seller.id, storeId).catch((e) => { if (e instanceof Problem && e.status === 404) notFound(); throw e })
  const at = storeAddress('{slug}')
  return <StoreApp state={state} email={seller.email} site={{ mediaBase: mediaBase(), storeUrl: at.url, storeHost: at.host }}>{children}</StoreApp>
}
