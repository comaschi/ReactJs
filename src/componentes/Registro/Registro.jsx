import { useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Seo } from "../Shared/Seo";

export const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setEnviando(true);

    try {
      await signup(email, password);
      navigate("/");
    } catch (signupError) {
      console.error("Error en el registro:", signupError);
      setError("No se pudo crear la cuenta. Verificá los datos e intentá otra vez.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="auth-page">
      <Seo
        title="Crear cuenta"
        description="Creá una cuenta para disfrutar una experiencia de compra más simple."
        robots="noindex, nofollow"
      />
      <Card className="surface-card auth-card">
        <h1>Crear cuenta</h1>
        <p className="mb-4">Completá tus datos para registrarte.</p>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="register-email">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="register-password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              aria-describedby="password-hint"
            />
            <Form.Text id="password-hint">
              Usá al menos 6 caracteres.
            </Form.Text>
          </Form.Group>
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" className="w-100 mt-2" disabled={enviando}>
            {enviando ? "Creando cuenta..." : "Registrarme"}
          </Button>
        </Form>
      </Card>
    </main>
  );
};
