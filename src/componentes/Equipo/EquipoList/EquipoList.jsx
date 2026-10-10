import styles from "./EquipoList.module.css";
import { EquipoCard } from "../EquipoCard/EquipoCard";

export function EquipoList({ equipo, mensaje }) {
  return (
    <>
      <h1>{mensaje}</h1>
      <div className={styles.container}>
        {equipo.map((member) => (
          <EquipoCard key={member.id} {...member} />
        ))}
      </div>
    </>
  );
}
