import { Navigate } from "react-router-dom";

function ProtectedAdminRoute({ children }) {
  const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn");

  if (isAdminLoggedIn !== "true") {
    return <Navigate to="/admin/login" />;
  }

  return children;
}

export default ProtectedAdminRoute;