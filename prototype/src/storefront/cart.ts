// Buyer's cart for the prototype. Separate from the main store so the editor never touches it.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartLine { productId: string; variant?: string; qty: number }
interface CartState {
  lines: CartLine[]
  add: (l: CartLine) => void
  setQty: (i: number, qty: number) => void
  remove: (i: number) => void
  clear: () => void
}
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (l) => set((s) => {
        const i = s.lines.findIndex((x) => x.productId === l.productId && x.variant === l.variant)
        if (i >= 0) return { lines: s.lines.map((x, j) => (j === i ? { ...x, qty: x.qty + l.qty } : x)) }
        return { lines: [...s.lines, l] }
      }),
      setQty: (i, qty) => set((s) => ({ lines: s.lines.map((x, j) => (j === i ? { ...x, qty: Math.max(1, qty) } : x)) })),
      remove: (i) => set((s) => ({ lines: s.lines.filter((_, j) => j !== i) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'proseller-cart-v1' },
  ),
)
export const useCartCount = () => useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0))
