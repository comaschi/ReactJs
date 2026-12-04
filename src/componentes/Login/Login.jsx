import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Form } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import { Seo } from "../Shared/Seo";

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
    <main className="auth-page">
      <Seo
        title="Iniciar sesión"
        description="Ingresá a tu cuenta para administrar tu perfil y tus compras."
        robots="noindex, nofollow"
      />
      <Card className="surface-card auth-card">
        <h1>Qué bueno verte</h1>
        <p className="mb-4">Ingresá a tu cuenta para continuar.</p>
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="login-email">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="login-password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Form.Group>
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" className="w-100 mt-2" disabled={enviando}>
            {enviando ? "Ingresando..." : "Iniciar sesión"}
          </Button>
        </Form>
      </Card>
    </main>
  );
};
