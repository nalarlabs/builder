// Shop details entered once (TRU-05): shown on the store's About / footer / checkout. Own small persisted store
// because the shared store has no field for it. Fold into dstore.ts if preferred.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type LinkKey = 'shopee' | 'lazada' | 'tokopedia' | 'tiktok' | 'instagram' | 'facebook' | 'line'
export type ReturnPreset = 'none' | 'days7' | 'exchange' | 'noReturn' | 'custom'

export interface ShopDetails {
  businessName: string
  ownerName: string
  phone: string
  city: string
  address: string
  links: Partial<Record<LinkKey, string>>
  returnPreset: ReturnPreset
  returnCustom: string
}

export const EMPTY_DETAILS: ShopDetails = { businessName: '', ownerName: '', phone: '', city: '', address: '', links: {}, returnPreset: 'none', returnCustom: '' }

export const useShopDetails = create<{ details: ShopDetails; setDetails: (d: ShopDetails) => void }>()(
  persist((set) => ({ details: EMPTY_DETAILS, setDetails: (details) => set({ details }) }), { name: 'proseller-shop-details-v1' }),
)
