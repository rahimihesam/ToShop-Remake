import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../lib/data'
import { loadJSON, saveJSON } from '../lib/format'

const CartContext = createContext(null)
const KEY = 'toshop-cart'

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => loadJSON(KEY, []))

  useEffect(() => {
    saveJSON(KEY, lines)
  }, [lines])

  const api = useMemo(() => {
    const items = lines
      .map((l) => ({ ...l, product: getProduct(l.id) }))
      .filter((l) => l.product)
    const subtotal = items.reduce((s, l) => s + l.product.price * l.qty, 0)
    const count = items.reduce((s, l) => s + l.qty, 0)

    const add = (id, qty = 1) =>
      setLines((prev) => {
        const found = prev.find((l) => l.id === id)
        return found
          ? prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
          : [...prev, { id, qty }]
      })
    const addMany = (ids) => ids.forEach((id) => add(id, 1))
    const setQty = (id, qty) =>
      setLines((prev) =>
        qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
      )
    const remove = (id) => setLines((prev) => prev.filter((l) => l.id !== id))
    const clear = () => setLines([])

    return { items, subtotal, count, add, addMany, setQty, remove, clear }
  }, [lines])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
