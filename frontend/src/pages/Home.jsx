import React, { useEffect, useState } from 'react'
import { fetchPlants } from '../services/plantService'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [plants, setPlants] = useState([])

  useEffect(() => {
    fetchPlants().then(setPlants)
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Available Plants</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plants.map(p => <ProductCard key={p.id} plant={p} />)}
      </div>
    </div>
  )
}