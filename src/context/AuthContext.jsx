/**
 * AuthContext – manages the current user session.
 * Reads/writes the JWT token and user object to localStorage
 * so the session persists across page refreshes.
 *
 * Usage:
 *   const { user, token, login, logout, isLoading } = useAuth()
 */

import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(null)
  const [isLoading, setIsLoading] = useState(true) // true while reading localStorage

  /* Rehydrate session from localStorage on first render */
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('hm_token')
      const storedUser  = localStorage.getItem('hm_user')
      if (storedToken && storedUser) {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      }
    } catch {
      // corrupted storage – start fresh
      localStorage.removeItem('hm_token')
      localStorage.removeItem('hm_user')
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * Call this after a successful /api/auth/login or /api/auth/register response.
   * @param {string} newToken  - JWT returned by the backend
   * @param {object} newUser   - User object returned by the backend
   */
  function login(newToken, newUser) {
    localStorage.setItem('hm_token', newToken)
    localStorage.setItem('hm_user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  /** Clear the session */
  function logout() {
    localStorage.removeItem('hm_token')
    localStorage.removeItem('hm_user')
    setToken(null)
    setUser(null)
  }

  /** true if a valid session is present */
  const isAuthenticated = Boolean(token && user)

  /** User role shorthand helpers */
  const isSeller   = isAuthenticated && user?.role === 'seller'
  const isCustomer = isAuthenticated && user?.role === 'customer'
  const isAdmin    = isAuthenticated && user?.role === 'admin'

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated,
        isSeller,
        isCustomer,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

/** Hook – must be used inside <AuthProvider> */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
