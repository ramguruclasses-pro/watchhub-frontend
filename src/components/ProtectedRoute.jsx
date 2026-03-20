import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ allowedRoles }) {
  const { user, isLoggedIn } = useAuth()

  // Login nahi hai
  if (!isLoggedIn) return <Navigate to="/login" replace />

  // Role check
  if (allowedRoles.includes('admin') && !allowedRoles.includes('user')) {
    // Sirf admin allowed
    if (!user?.isAdmin) return <Navigate to="/" replace />
  }

  if (allowedRoles.includes('user') && !allowedRoles.includes('admin')) {
    // Sirf user allowed — admin bhi allowed nahi
    // (admin ka apna dashboard hai)
  }

  return <Outlet />
}

export default ProtectedRoute