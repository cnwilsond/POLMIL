import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const autenticado =
    localStorage.getItem("token");

  return autenticado
    ? children
    : <Navigate to="/" />;
}

export default ProtectedRoute;