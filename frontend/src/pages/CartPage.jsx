import React from 'react'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const [state, dispatch] = useCart()
  const items = state.items || []

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        items.map(it => (
          <div key={it.plantId} className="border p-2 mb-2 flex justify-between">
            <div>{it.plant.name}</div>
            <div>Qty: {it.qty}</div>
          </div>
        ))
      )}
    </div>
  )
}