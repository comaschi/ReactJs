import { Badge, Button, Card, Col, Row, Stack } from "react-bootstrap";
import styles from "./ListadoProductos.module.css";

const formatearPrecio = (precio) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(Number(precio) || 0);

export function ListadoProductos({ productos, onEditar, onEliminar }) {
  if (!productos || productos.length === 0) {
    return (
      <Card className="surface-card p-4 text-center">
        <p className="mb-0">Todavía no hay productos registrados.</p>
      </Card>
    );
  }

  return (
    <Stack gap={3} className={styles.lista}>
      {productos.map((producto) => (
        <Card className="surface-card p-3" key={producto.id}>
          <Row className="g-3 align-items-center">
            <Col xs="auto">
              <img
                src={producto.img_url}
                alt=""
                className="cart-item-image"
                width="80"
                height="80"
                loading="lazy"
                decoding="async"
              />
            </Col>
            <Col>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                <h3 className="h6 mb-0">{producto.item_name}</h3>
                {producto.oferta && <Badge bg="success">En oferta</Badge>}
              </div>
              <p className="small mb-1">
                {producto.category} · Stock: {producto.stock}
              </p>
              <p className="small mb-1">{producto.description}</p>
              <strong className="product-price">
                {formatearPrecio(producto.price)}
              </strong>
            </Col>
            <Col xs={12} md="auto">
              <div className={styles.acciones}>
                <Button
                  type="button"
                  variant="outline-primary"
                  onClick={() => onEditar(producto)}
                >
                  Editar
                </Button>
                <Button
                  type="button"
                  variant="outline-danger"
                  onClick={() => onEliminar(producto.id)}
                >
                  Eliminar
                </Button>
              </div>
            </Col>
          </Row>
        </Card>
      ))}
    </Stack>
  );
}
