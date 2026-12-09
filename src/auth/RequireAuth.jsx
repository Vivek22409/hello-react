import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth.js'

// Wrap a page with this to make it members-only. Logged-out visitors are
// sent to /login and brought back here after they log in.
export default function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}
