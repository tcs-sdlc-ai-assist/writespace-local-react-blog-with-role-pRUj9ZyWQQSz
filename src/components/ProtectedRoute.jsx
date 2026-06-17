import { Navigate, Outlet } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getSession } from '../utils/auth';

/**
 * Layout-route wrapper that guards child routes behind authentication.
 * When an optional `role` prop is provided, it also enforces role-based access.
 *
 * Usage (inside a router config):
 *   <Route element={<ProtectedRoute />}>        — any authenticated user
 *   <Route element={<ProtectedRoute role="admin" />}> — admin only
 */
function ProtectedRoute({ role }) {
  const session = getSession();

  /* 1. No active session → redirect to login */
  if (session === null) {
    return <Navigate to="/login" replace />;
  }

  /* 2. Admin-only route but user is not an admin → redirect to /blogs */
  if (role === 'admin' && session.role !== 'admin') {
    return <Navigate to="/blogs" replace />;
  }

  /* 3. Authorised — render the nested child routes */
  return <Outlet />;
}

ProtectedRoute.propTypes = {
  role: PropTypes.string,
};

ProtectedRoute.defaultProps = {
  role: undefined,
};

export default ProtectedRoute;
