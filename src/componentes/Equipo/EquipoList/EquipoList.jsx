import styles from "./EquipoList.module.css";
import { EquipoCard } from "../EquipoCard/EquipoCard";
import { Container } from "react-bootstrap";
import { Seo } from "../../Shared/Seo";

export function EquipoList({ equipo, mensaje }) {
  return (
    <Container className={styles.container}>
      <Seo
        title="Nuestro equipo"
        description="Conocé a las personas que forman parte de nuestro equipo."
      />
      <header className="page-heading">
        <h1>{mensaje || "Conocé a nuestro equipo"}</h1>
      </header>
      <div className="team-grid">
        {equipo.map((member) => (
          <EquipoCard key={member.id} {...member} />
        ))}
      </div>
    </Container>
  );
}
