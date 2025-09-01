import React from 'react'
import { useAuth } from '../components/AuthContext.jsx'

export default function Dashboard() {
  const { user, logout } = useAuth()
  return (
    <div style={{ padding: 16 }}>
      <h2>Dashboard</h2>
      <p>Welcome, <b>{user?.name}</b> ({user?.email})</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
