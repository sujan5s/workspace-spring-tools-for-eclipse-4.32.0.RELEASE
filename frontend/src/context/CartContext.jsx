import React, { createContext, useContext, useReducer } from 'react'

const CartContext = createContext()
const initialState = { items: [] }

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      const existing = state.items.find(i => i.plantId === action.item.plantId)
      if (existing) {
        return { items: state.items.map(i => i.plantId === action.item.plantId ? { ...i, qty: i.qty + 1 } : i) }
      }
      return { items: [...state.items, action.item] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <CartContext.Provider value={[state, dispatch]}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)