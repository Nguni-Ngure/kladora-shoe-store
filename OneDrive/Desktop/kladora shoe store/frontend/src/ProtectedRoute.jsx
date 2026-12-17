import { Navigate } from "react-router-dom";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

/**
 * Wrap admin-only routes with this. Redirects to /login if there's no
 * token, or if the logged-in account isn't a founder_admin.
 *
 * IMPORTANT: verify the localStorage key names below ("access" and "user")
 * match what your actual Login.jsx stores after a successful login — this
 * was written without seeing that file's exact implementation.
 */
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access");
  const user = getStoredUser();

  if (!token || !user || user.role !== "founder_admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}