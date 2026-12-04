import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children, rolesPermitidos = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Verificando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;  
};
