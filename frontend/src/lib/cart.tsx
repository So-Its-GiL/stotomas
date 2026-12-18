import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { productById } from './data'

type Line = { id: string; qty: number }
type CartCtx = {
  lines: Line[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
}

const KEY = 'sthc-cart-v1'
const Ctx = createContext<CartCtx | null>(null)

const load = (): Line[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]') as Line[]
    return raw.filter((l) => productById[l.id] && l.qty > 0)
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines))
  }, [lines])

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0)
    const subtotal = lines.reduce((a, l) => a + l.qty * productById[l.id].price, 0)
    return {
      lines,
      count,
      subtotal,
      open,
      setOpen,
      add: (id, qty = 1) =>
        setLines((prev) => {
          const found = prev.find((l) => l.id === id)
          if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
          return [...prev, { id, qty }]
        }),
      setQty: (id, qty) =>
        setLines((prev) =>
          qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l)),
        ),
      remove: (id) => setLines((prev) => prev.filter((l) => l.id !== id)),
      clear: () => setLines([]),
    }
  }, [lines, open])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart outside CartProvider')
  return c
}
