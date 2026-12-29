'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Planta } from '../mockData/plantas'
import { macetas, type MacetaId } from '../lib/catalogo'

export type CartLine = { key: string; planta: Planta; maceta: MacetaId; quantity: number }

type CartContextValue = {
  lines: CartLine[]
  addItem: (planta: Planta, opts?: { maceta?: MacetaId; quantity?: number }) => void
  removeLine: (key: string) => void
  setQuantity: (key: string, quantity: number) => void
  clearCart: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  totalItems: number
  totalPrice: number
  lastAdded: string | null
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'herbaria-carrito'

export const precioLinea = (l: CartLine) =>
  (l.planta.precio + (macetas.find((m) => m.id === l.maceta)?.extra ?? 0)) * l.quantity

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)

  // El carrito se guarda en el navegador para no perderlo al recargar.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      // Sincroniza con un sistema externo (localStorage) una sola vez, al montar.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setLines(JSON.parse(saved))
    } catch {
      /* si el dato guardado está roto, se empieza vacío */
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines, hydrated])

  const addItem = useCallback<CartContextValue['addItem']>((planta, opts) => {
    const maceta = opts?.maceta ?? 'blanca'
    const quantity = opts?.quantity ?? 1
    const key = `${planta.id}-${maceta}`
    setLines((prev) => {
      const i = prev.findIndex((l) => l.key === key)
      if (i >= 0) {
        const next = [...prev]
        next[i] = { ...next[i], quantity: next[i].quantity + quantity }
        return next
      }
      return [...prev, { key, planta, maceta, quantity }]
    })
    setLastAdded(planta.nombreCotidiano)
    setIsOpen(true)
  }, [])

  // Al quitar o cambiar cantidades, el aviso "Agregaste…" ya no corresponde.
  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
    setLastAdded(null)
  }, [])

  const setQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity < 1) return removeLine(key)
      setLines((prev) => prev.map((l) => (l.key === key ? { ...l, quantity } : l)))
      setLastAdded(null)
    },
    [removeLine]
  )

  const clearCart = useCallback(() => setLines([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => {
    setIsOpen(false)
    setLastAdded(null)
  }, [])

  const totalItems = useMemo(() => lines.reduce((s, l) => s + l.quantity, 0), [lines])
  const totalPrice = useMemo(() => lines.reduce((s, l) => s + precioLinea(l), 0), [lines])

  const value = useMemo(
    (): CartContextValue => ({
      lines,
      addItem,
      removeLine,
      setQuantity,
      clearCart,
      isOpen,
      openCart,
      closeCart,
      totalItems,
      totalPrice,
      lastAdded,
    }),
    [lines, addItem, removeLine, setQuantity, clearCart, isOpen, openCart, closeCart, totalItems, totalPrice, lastAdded]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
