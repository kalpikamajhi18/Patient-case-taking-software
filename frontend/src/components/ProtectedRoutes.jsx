import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes({ allowedRole }) {
  // Temporary demo authentication
  const user = JSON.parse(localStorage.getItem("user"));

  // User login nahi hai
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User ka role allowed nahi hai
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoutes;