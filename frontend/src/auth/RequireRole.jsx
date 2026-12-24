import { Navigate } from 'react-router'

// Set to true once the backend provides the signed-in user.
// While false, every route is open. This is NOT security.
const AUTH_ENABLED = false

// The backend must also check the role on every protected API request.
export default function RequireRole({ role, user = null, children }) {
  if (!AUTH_ENABLED) return children
  if (user?.role !== role) return <Navigate to={`/login?role=${role}`} replace />
  return children
}
