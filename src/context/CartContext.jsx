/**
 * CartContext – in-memory + localStorage shopping cart.
 *
 * Each cart item:
 *   { productId, name, price, imageUrl, shopId, shopName, quantity }
 *
 * Usage:
 *   const { items, addItem, removeItem, updateQty, clearCart, total, count } = useCart()
 */

import { createContext, useContext, useEffect, useReducer } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'hm_cart'

/* ---- Reducer ---- */
function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.payload

    case 'ADD': {
      const existing = state.find((i) => i.productId === action.item.productId)
      if (existing) {
        return state.map((i) =>
          i.productId === action.item.productId
            ? { ...i, quantity: i.quantity + (action.item.quantity ?? 1) }
            : i
        )
      }
      return [...state, { ...action.item, quantity: action.item.quantity ?? 1 }]
    }

    case 'REMOVE':
      return state.filter((i) => i.productId !== action.productId)

    case 'UPDATE_QTY':
      return state.map((i) =>
        i.productId === action.productId
          ? { ...i, quantity: Math.max(1, action.quantity) }
          : i
      )

    case 'CLEAR':
      return []

    default:
      return state
  }
}

/* ---- Provider ---- */
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [])

  /* Load from localStorage on mount */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) dispatch({ type: 'LOAD', payload: JSON.parse(stored) })
    } catch {
      /* ignore corrupted data */
    }
  }, [])

  /* Persist to localStorage on every change */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem    = (item)              => dispatch({ type: 'ADD', item })
  const removeItem = (productId)         => dispatch({ type: 'REMOVE', productId })
  const updateQty  = (productId, qty)    => dispatch({ type: 'UPDATE_QTY', productId, quantity: qty })
  const clearCart  = ()                  => dispatch({ type: 'CLEAR' })

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
