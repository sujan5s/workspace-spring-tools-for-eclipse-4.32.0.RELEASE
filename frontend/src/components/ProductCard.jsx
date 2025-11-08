import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ plant }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition">
      <img
        src={plant.imageUrl || 'https://via.placeholder.com/200'}
        alt={plant.name}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="mt-2 text-lg font-semibold">{plant.name}</h3>
      <p className="text-green-600 font-bold">₹{plant.price}</p>
      <Link
        to={`/product/${plant.id}`}
        className="mt-2 inline-block bg-green-600 text-white px-3 py-1 rounded"
      >
        View
      </Link>
    </div>
  )
}