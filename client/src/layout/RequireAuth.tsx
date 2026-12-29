import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSession } from '../auth/session'

export function RequireAuth() {
  const { isAuthenticated } = useSession()
  const location = useLocation()
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
