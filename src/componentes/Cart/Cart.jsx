import { Button, Card, Col, Container, Row, Stack } from "react-bootstrap";
import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { Seo } from "../Shared/Seo";

const formatearPrecio = (precio) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(Number(precio) || 0);

export const Cart = () => {
  const { cart, getCartQuantity, getCartTotal, clearCart, removeFromCart } =
    useCart();

  return (
    <Container className="py-2">
      <Seo title="Carrito de compras" />
      <header className="page-heading">
        <h1>Tu carrito</h1>
        <p>
          {cart.length
            ? `${getCartQuantity()} productos en tu carrito`
            : "Revisá tus productos antes de finalizar."}
        </p>
      </header>

      {cart.length === 0 ? (
        <Card className="surface-card p-4 p-md-5 text-center">
          <Card.Body>
            <h2 className="h4">Tu carrito está vacío</h2>
            <p>Explorá el catálogo y agregá tus productos favoritos.</p>
            <Button as={Link} to="/Productos" variant="primary">
              Explorar productos
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row className="g-4 align-items-start">
          <Col lg={8}>
            <Stack gap={3}>
              {cart.map((item) => (
                <Card className="surface-card p-3" key={item.id}>
                  <Row className="g-3 align-items-center">
                    <Col xs="auto">
                      <img
                        src={item.img_url}
                        alt=""
                        className="cart-item-image"
                        width="80"
                        height="80"
                        loading="lazy"
                        decoding="async"
                      />
                    </Col>
                    <Col>
                      <h2 className="h6 mb-1">{item.item_name}</h2>
                      <p className="small mb-1">
                        Cantidad: {item.quantity} · {formatearPrecio(item.price)} c/u
                      </p>
                      <strong>{formatearPrecio(item.price * item.quantity)}</strong>
                    </Col>
                    <Col xs="auto">
                      <Button
                        type="button"
                        variant="outline-danger"
                        aria-label={`Quitar ${item.item_name} del carrito`}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <FiTrash2 aria-hidden="true" />
                      </Button>
                    </Col>
                  </Row>
                </Card>
              ))}
            </Stack>
          </Col>
          <Col lg={4}>
            <Card className="surface-card p-3 p-md-4">
              <Card.Body>
                <h2 className="h5 mb-4">Resumen</h2>
                <Stack direction="horizontal" className="justify-content-between">
                  <span className="text-muted">Productos</span>
                  <span>{getCartQuantity()}</span>
                </Stack>
                <hr />
                <Stack
                  direction="horizontal"
                  className="justify-content-between mb-4"
                >
                  <strong>Total</strong>
                  <strong className="product-price">
                    {formatearPrecio(getCartTotal())}
                  </strong>
                </Stack>
                <Button as={Link} to="/Productos" className="w-100 mb-2">
                  Seguir comprando
                </Button>
                <Button
                  type="button"
                  variant="outline-danger"
                  className="w-100"
                  onClick={clearCart}
                >
                  Vaciar carrito
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};
