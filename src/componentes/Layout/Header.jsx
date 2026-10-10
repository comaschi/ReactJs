import styles from "./Header.module.css";

function Header() {
  const links = ["Inicio", "Productos", "Contacto", "Carrito"];

  return (
    <header className={styles.header}>
      {/* <h1>Bienvenidos a mi App React</h1> */}

      <div className={styles.headerContent}>
         <img
          className={styles.logo}
          src="/public/icons.png"
          alt="Logo de React"
        />
       
      <nav className={styles.nav}>
        
        {links.map((link, index) => (
          <a key={index} className={styles.link}>
            {link}
          </a>
        ))}
      </nav>
      </div>
    </header>
  );
}
export default Header;
