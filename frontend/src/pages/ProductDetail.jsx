import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPlant } from '../services/plantService'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [plant, setPlant] = useState(null)
  const [, dispatch] = useCart()

  useEffect(() => { getPlant(id).then(setPlant) }, [id])

  if (!plant) return <p>Loading...</p>

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <img src={plant.imageUrl || 'https://via.placeholder.com/400'} alt={plant.name} className="w-96 rounded" />
      <div>
        <h2 className="text-3xl font-bold">{plant.name}</h2>
        <p className="my-2 text-gray-700">{plant.description}</p>
        <p className="text-green-700 font-bold text-xl">₹{plant.price}</p>
        <button
          className="mt-3 bg-green-700 text-white px-4 py-2 rounded"
          onClick={() => dispatch({ type: 'ADD', item: { plantId: plant.id, qty: 1, plant } })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}