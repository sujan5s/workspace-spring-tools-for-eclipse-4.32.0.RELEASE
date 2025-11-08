import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <nav className="bg-green-700 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-lg font-semibold">🌿 Plant Nursery</Link>
      <div className="flex gap-4 items-center">
        <Link to="/cart">🛒 Cart</Link>
        {user ? (
          <>
            <span>Hello, {user.username}</span>
            <button onClick={logout} className="bg-white text-green-700 px-2 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}