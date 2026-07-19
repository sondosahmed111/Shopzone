import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('shopzone_user')
    if (saved) setUser(JSON.parse(saved))
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Simulate auth — in real app connect to backend
    const users = JSON.parse(localStorage.getItem('shopzone_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('shopzone_user', JSON.stringify(safeUser))
    return safeUser
  }

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('shopzone_users') || '[]')
    if (users.find(u => u.email === email)) throw new Error('Email already registered')
    const newUser = { id: Date.now(), name, email, password, avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=c026d3&color=fff` }
    users.push(newUser)
    localStorage.setItem('shopzone_users', JSON.stringify(users))
    const { password: _, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('shopzone_user', JSON.stringify(safeUser))
    return safeUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('shopzone_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
