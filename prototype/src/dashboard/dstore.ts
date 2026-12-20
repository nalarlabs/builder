// Small store for dashboard and onboarding state that the shared store does not hold.
// Fake data only. Persisted so a refresh keeps the demo state.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type DomainStatus = 'none' | 'waiting' | 'securing' | 'connected'
export interface StaffMember { id: string; name: string; contact: string; role: 'manager' | 'orders' }
export interface VariantData { key: string; price: number; stock: number }
export interface OrderMeta { tracking?: string; courier?: string; cancelReason?: string; refundNote?: string; slipSeen?: boolean }

interface DState {
  onboardingStartedAt?: string
  signedIn: boolean
  demoKit?: boolean // interview mode: keep the demo payments and delivery when onboarding builds the store
  phone: string
  domain: { name: string; status: DomainStatus }
  staff: StaffMember[]
  annual: boolean
  billMethod: 'invoice' | 'auto'
  pendingPlan?: { plan: string; at: string }
  dismissed: string[]
  orderMeta: Record<string, OrderMeta>
  variants: Record<string, VariantData[]>
  set: (p: Partial<DState>) => void
  setMeta: (id: string, m: OrderMeta) => void
  dismiss: (key: string) => void
  resetDash: () => void
}

const fresh = () => ({
  domain: { name: '', status: 'none' as DomainStatus },
  staff: [] as StaffMember[],
  annual: false,
  billMethod: 'invoice' as 'invoice' | 'auto',
  pendingPlan: undefined as DState['pendingPlan'],
  dismissed: [] as string[],
  orderMeta: {} as Record<string, OrderMeta>,
  variants: {} as Record<string, VariantData[]>,
})

export const useD = create<DState>()(
  persist(
    (set) => ({
      onboardingStartedAt: undefined,
      signedIn: false,
      phone: '',
      ...fresh(),
      set: (p) => set(p),
      setMeta: (id, m) => set((s) => ({ orderMeta: { ...s.orderMeta, [id]: { ...s.orderMeta[id], ...m } } })),
      dismiss: (key) => set((s) => ({ dismissed: [...s.dismissed, key] })),
      resetDash: () => set({ ...fresh() }),
    }),
    { name: 'proseller-dashboard-v1' },
  ),
)
