import React, { useState } from 'react'
import { login } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { setUser } = useAuth()
  const nav = useNavigate()

  const handleLogin = async () => {
    try {
      const res = await login({ username, password })
      localStorage.setItem('token', res.token)
      setUser({ username })
      nav('/')
    } catch (e) {
      alert('Login failed!')
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-10 p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input className="w-full border p-2 mb-2 rounded" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="w-full border p-2 mb-4 rounded" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="w-full bg-green-700 text-white py-2 rounded" onClick={handleLogin}>Login</button>
    </div>
  )
}