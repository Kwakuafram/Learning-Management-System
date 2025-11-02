import React, { createContext, useContext, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export type Role = 'ADMIN' | 'TEACHER' | 'BURSAR' | 'PARENT' | 'STUDENT'

interface Auth {
  token: string | null
  role: Role | null
  login: (t: string, role: Role) => void
  logout: () => void
}

const AuthCtx = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'))
  const [role, setRole] = useState<Role | null>(() => (localStorage.getItem('role') as Role) || null)
  const nav = useNavigate()

  const login = (t: string, r: Role) => {
    setToken(t); setRole(r)
    localStorage.setItem('token', t)
    localStorage.setItem('role', r)
    nav('/')
  }
  const logout = () => {
    setToken(null); setRole(null)
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    nav('/login')
  }

  const value = useMemo(() => ({ token, role, login, logout }), [token, role])
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}