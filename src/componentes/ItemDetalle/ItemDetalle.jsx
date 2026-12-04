import { useEffect, useState } from "react";
import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { LoadingState } from "../Shared/LoadingState";
import { Seo } from "../Shared/Seo";
import { getProductById } from "../../services/productServices";

const formatearPrecio = (precio) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(Number(precio) || 0);

export function ItemDetalle() {
  const { id } = useParams();
  const [resultado, setResultado] = useState({
    id: null,
    product: null,
    error: "",
  });

  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        const item = await getProductById(id);
        if (!item) {
          throw new Error("No se encontró el producto solicitado.");
        }
        if (active) {
          setResultado({ id, product: item, error: "" });
        }
      } catch (loadError) {
        if (active) {
          setResultado({ id, product: null, error: loadError.message });
        }
      }
    };

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  const cargando = resultado.id !== id;
  const product = cargando ? null : resultado.product;
  const error = cargando ? "" : resultado.error;

  if (cargando) {
    return <LoadingState label="Cargando producto..." />;
  }

  if (error || !product) {
    return (
      <Container className="py-4">
        <p className="error-message text-center" role="alert">
          {error || "No se encontró el producto solicitado."}
        </p>
        <div className="text-center">
          <Button as={Link} to="/Productos" variant="outline-primary">
            Volver a productos
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-3">
      <Seo
        title={product.item_name}
        description={product.description || `Detalles de ${product.item_name}.`}
      />
      <Card className="surface-card overflow-hidden">
        <Row className="g-0 align-items-center">
          <Col md={6} className="p-3 p-md-4">
            <img
              src={product.img_url}
              className="detail-image"
              alt={product.item_name}
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
          </Col>
          <Col md={6}>
            <Card.Body className="p-4 p-lg-5">
              <Badge bg="light" text="primary" className="mb-3">
                {product.category || "Producto"}
              </Badge>
              <Card.Title as="h1" className="fs-2 mb-3">
                {product.item_name}
              </Card.Title>
              <Card.Text>{product.description}</Card.Text>
              <p className="product-price mb-2">{formatearPrecio(product.price)}</p>
              <p className="product-stock mb-4">
                {Number(product.stock) > 0
                  ? `${product.stock} unidades disponibles`
                  : "Sin stock"}
              </p>
              <Button as={Link} to="/Productos" variant="primary">
                Ver todos los productos
              </Button>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}
