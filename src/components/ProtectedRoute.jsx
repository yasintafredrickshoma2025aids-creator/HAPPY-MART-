/**
 * ProtectedRoute – guards pages by authentication and role.
 *
 * Usage:
 *   <ProtectedRoute>               ← any logged-in user
 *   <ProtectedRoute role="seller"> ← seller only
 *   <ProtectedRoute role="admin">  ← admin only
 *   <ProtectedRoute role="customer"> ← customer only
 */

import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children, role }) {
  const { isAuthenticated, user, isLoading } = useAuth()
  const location = useLocation()

  /* While localStorage is being read, show nothing (avoids flash-of-redirect) */
  if (isLoading) {
    return (
      <div className="hm-loading-center">
        <div className="hm-spinner" aria-label="Loading…" />
      </div>
    )
  }

  /* Not logged in → redirect to login, preserve intended destination */
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  /* Wrong role → redirect to their own dashboard */
  if (role && user?.role !== role) {
    const fallback =
      user?.role === 'admin'    ? '/admin' :
      user?.role === 'seller'   ? '/seller/dashboard' :
                                  '/customer/dashboard'
    return <Navigate to={fallback} replace />
  }

  return children
}
