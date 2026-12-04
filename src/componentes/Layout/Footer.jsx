// import { EquipoContainer } from "../Equipo/EquipoContainer/EquipoContainer";

import styles from "./Footer.module.css";


function Footer() {
  return (
    <footer className={styles.footer}>
      {/* <EquipoContainer mensaje="Conoce a nuestro equipo" /> */}
      <p>&copy; 2026 - Mi Aplicación React</p>
    </footer>
  );
}
export default Footer;
