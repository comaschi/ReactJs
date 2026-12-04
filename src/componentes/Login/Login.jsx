import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (evento) => {
    evento.preventDefault();
    setError("");
    setEnviando(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (loginError) {
      console.error("Error en login:", loginError);
      setError("No se pudo iniciar sesión. Verificá el correo y la contraseña.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
};
