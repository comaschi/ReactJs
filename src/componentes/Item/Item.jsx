import { useState } from "react";
import { Button, ButtonGroup, Card, Stack } from "react-bootstrap";
import { FiHeart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const formatearPrecio = (precio) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(Number(precio) || 0);

export function Item({ id, item_name, price, stock, img_url }) {
  const [cantidad, setCantidad] = useState(1);
  const [esFavorito, setEsFavorito] = useState(false);
  const { addToCart } = useCart();
  const stockDisponible = Math.max(0, Number(stock) || 0);

  const cambiarCantidad = (incremento) => {
    setCantidad((actual) =>
      Math.min(stockDisponible, Math.max(1, actual + incremento)),
    );
  };

  const handleAddToCart = () => {
    if (stockDisponible > 0) {
      addToCart({ id, item_name, price, stock, img_url }, cantidad);
    }
  };

  return (
    <Card className="product-card h-100">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={img_url}
          alt={item_name}
          className="product-card-image"
          loading="lazy"
          decoding="async"
        />
        <button
          type="button"
          className="favorite-button"
          onClick={() => setEsFavorito((favorito) => !favorito)}
          aria-label={esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={esFavorito}
        >
          <FiHeart
            aria-hidden="true"
            fill={esFavorito ? "currentColor" : "none"}
          />
        </button>
      </div>
      <Card.Body>
        <Card.Title>{item_name}</Card.Title>
        <Card.Text className="product-price mb-1">
          {formatearPrecio(price)}
        </Card.Text>
        <Card.Text className="product-stock mb-3">
          {stockDisponible > 0
            ? `${stockDisponible} disponibles`
            : "Sin stock"}
        </Card.Text>

        <div className="quantity-control">
          <span className="small text-muted">Cantidad</span>
          <ButtonGroup aria-label={`Cantidad de ${item_name}`}>
            <Button
              variant="outline-secondary"
              onClick={() => cambiarCantidad(-1)}
              disabled={cantidad <= 1 || stockDisponible === 0}
              aria-label="Reducir cantidad"
            >
              −
            </Button>
            <Button variant="light" disabled aria-live="polite">
              {cantidad}
            </Button>
            <Button
              variant="outline-secondary"
              onClick={() => cambiarCantidad(1)}
              disabled={cantidad >= stockDisponible}
              aria-label="Aumentar cantidad"
            >
              +
            </Button>
          </ButtonGroup>
        </div>

        <Stack gap={2} className="mt-auto">
          <Button as={Link} to={`/Productos/${id}`} variant="outline-primary">
            Ver detalles
          </Button>
          <Button
            type="button"
            onClick={handleAddToCart}
            disabled={stockDisponible === 0}
          >
            Agregar al carrito
          </Button>
        </Stack>
      </Card.Body>
    </Card>
  );
}
