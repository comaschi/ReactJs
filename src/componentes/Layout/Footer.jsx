import { Container } from "react-bootstrap";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={`site-footer ${styles.footer}`}>
      <Container>
        <p>&copy; {new Date().getFullYear()} Tienda. Todos los derechos reservados.</p>
      </Container>
    </footer>
  );
}
export default Footer;
