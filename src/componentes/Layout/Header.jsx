import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { getCartQuantity } = useCart();
  const cartQuantity = getCartQuantity();
  const { user, logout } = useAuth();
  const links = [
    "Inicio",
    "Productos",
    "Contactos",
    "Cupones",
    `Carrito  🛒 (${cartQuantity > 0 ? cartQuantity : 0})`,
  ];

  return (
    <header className={styles.header}>
      {/* <h1>Bienvenidos a mi App React</h1> */}

      <div className={styles.headerContent}>
        <img
          className={styles.logo}
          src="/public/icons.png"
          alt="/public/icons.png"
        />

        <nav className={styles.nav}>
          {links.map((link) => (
            <Link
              key={link}
              to={link === "Inicio" ? "/" : `/${link.split(" ")[0]}`}
              className={styles.enlace}
            >
              {link}
            </Link>
          ))}

          {user ? (
            <>
              <span>¡Hola, {user.email}!</span>

              {user.rol === "admin" && (
                <Link to="/gestion">Gestionar productos</Link>
              )}

              <button onClick={logout}>Cerrar sesión</button>
            </>
          ) : (
            <Link to="/login">Iniciar sesión</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
export default Header;

//     // console.log(`${link === "Inicio" ? "" : link}`)

//   <Link to={`/${link === "Inicio" ? "" : link}`}   className={styles.enlace} >
//     {link}
//  </Link>

// <nav className={styles.nav}>
//         <Link to="/" className={styles.enlace}>
//           Inicio
//         </Link>
//         <Link to="/productos" className={styles.enlace}>
//           Productos
//         </Link>
//         <Link to="/nosotros" className={styles.enlace}>
//           Nosotros
//         </Link>
//         <Link to="/nuevo" className={styles.enlace}>
//           Nuevo Producto
//         </Link>
//         {/*<a href="#" className={styles.carrito}>
//                   🛒 Carrito
//                 </a>*/}
//       </nav>
