import React, { useState } from 'react'
import { register } from '../services/authService'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  const handleRegister = async () => {
    try {
      const res = await register({ username, email, password })
      localStorage.setItem('token', res.token)
      nav('/')
    } catch (e) {
      alert('Registration failed!')
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-10 p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <input className="w-full border p-2 mb-2 rounded" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="w-full border p-2 mb-2 rounded" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="w-full border p-2 mb-4 rounded" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="w-full bg-green-700 text-white py-2 rounded" onClick={handleRegister}>Register</button>
    </div>
  )
}