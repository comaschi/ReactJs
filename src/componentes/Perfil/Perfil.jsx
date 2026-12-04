import { useAuth } from "../../context/AuthContext";
import { Card, Container } from "react-bootstrap";
import { Seo } from "../Shared/Seo";

export const Perfil = () => {
  const { user } = useAuth();

  return (
    <Container className="py-2">
      <Seo title="Mi perfil" robots="noindex, nofollow" />
      <Card className="surface-card mx-auto p-4" style={{ maxWidth: "38rem" }}>
        <h1 className="h3">Mi perfil</h1>
        <p>¡Hola de nuevo, {user.email}!</p>
        <p className="mb-0">
          <strong>Tu rol:</strong> {user.rol}
        </p>
      </Card>
    </Container>
  );
};

