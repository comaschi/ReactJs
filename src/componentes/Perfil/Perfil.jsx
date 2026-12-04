import { useAuth } from "../../context/AuthContext";

export const Perfil = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2>Mi Perfil</h2>

      <p>¡Hola de nuevo, {user.email}!</p>

      <p>Tu rol: {user.rol}</p>
    </div>
  );
};

