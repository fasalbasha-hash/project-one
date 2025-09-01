import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { AuthProvider, useAuth } from './components/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  return (
    <AuthProvider>
      <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <AuthedLinks />
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

function Home() {
  const { user } = useAuth();
  return (
    <div style={{ padding: 16 }}>
      <h2>Welcome {user ? user.name : 'Guest'}</h2>
      <p>This is a simple React + Node.js login/logout demo with JWT (httpOnly cookie).</p>
    </div>
  )
}

function AuthedLinks() {
  const { user } = useAuth();
  if (!user) return null;
  return <Link to="/dashboard">Dashboard</Link>
}
