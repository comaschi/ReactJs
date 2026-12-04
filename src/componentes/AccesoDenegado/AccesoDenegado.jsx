import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Seo } from "../Shared/Seo";

export const AccesoDenegado = () => {
  return (
    <Card className="surface-card auth-page auth-card text-center">
      <Seo title="Acceso denegado" />
      <h1>Acceso denegado</h1>
      <p>No tenés permisos para ingresar a esta sección.</p>
      <Button as={Link} to="/" variant="primary">
        Volver al inicio
      </Button>
    </Card>
  );
};
