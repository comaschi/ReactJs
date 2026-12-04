import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FiLogIn, FiLogOut, FiShoppingBag, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

const navigationLinks = [
  { label: "Inicio", to: "/", end: true },
  { label: "Productos", to: "/Productos" },
  { label: "Contactos", to: "/Contactos" },
];

function Header() {
  const { getCartQuantity } = useCart();
  const { user, logout } = useAuth();
  const cartQuantity = getCartQuantity();

  return (
    <Navbar expand="lg" className={`site-navbar ${styles.header}`}>
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="d-flex align-items-center">
          <img
            className={styles.logo}
            src="/icons.png"
            alt=""
            width="40"
            height="40"
            fetchPriority="high"
          />
          <span>Tienda</span>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="primary-navigation"
          aria-label="Abrir navegación"
        />
        <Navbar.Collapse id="primary-navigation">
          <Nav className="me-auto">
            {navigationLinks.map(({ label, to, end }) => (
              <Nav.Link
                as={NavLink}
                to={to}
                end={end}
                key={to}
              >
                {label}
              </Nav.Link>
            ))}
            {user?.rol === "admin" && (
              <>
                <Nav.Link as={NavLink} to="/gestion">
                  Gestionar productos
                </Nav.Link>
                <Nav.Link as={NavLink} to="/Cupones">
                  Cupones
                </Nav.Link>
              </>
            )}
          </Nav>
          <div className="header-actions">
            <ThemeToggle />
            <Nav.Link
              as={NavLink}
              to="/Carrito"
              className="d-inline-flex align-items-center gap-2"
              aria-label={`Carrito, ${cartQuantity} productos`}
            >
              <FiShoppingBag aria-hidden="true" />
              <span>Carrito</span>
              <span className="badge rounded-pill text-bg-primary">
                {cartQuantity}
              </span>
            </Nav.Link>
            {user ? (
              <>
                <Nav.Link as={NavLink} to="/perfil">
                  Mi perfil
                </Nav.Link>
                <span className="header-user" title={user.email}>
                  <FiUser aria-hidden="true" /> {user.email}
                </span>
                <Button
                  type="button"
                  variant="outline-secondary"
                  size="sm"
                  onClick={logout}
                >
                  <FiLogOut aria-hidden="true" className="me-1" />
                  Salir
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/registro">
                  Crear cuenta
                </Nav.Link>
                <Button as={NavLink} to="/login" variant="primary" size="sm">
                  <FiLogIn aria-hidden="true" className="me-1" />
                  Ingresar
                </Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
