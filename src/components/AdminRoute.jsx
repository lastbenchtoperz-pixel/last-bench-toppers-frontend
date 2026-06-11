import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const role = localStorage.getItem("role");

  console.log("AdminRoute role =", role);

  if (role !== "admin") {
    console.log("Access denied");
    return <Navigate to="/dashboard" replace />;
  }

  console.log("Access granted");
  return children;
}

export default AdminRoute;