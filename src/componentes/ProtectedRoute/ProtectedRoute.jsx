import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";
import { LoadingState } from "../Shared/LoadingState";

export const ProtectedRoute = ({ children, rolesPermitidos = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingState label="Verificando sesión..." />;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;  
};
