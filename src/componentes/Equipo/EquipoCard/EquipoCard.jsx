import styles from './EquipoCard.module.css';

export function EquipoCard( {name,email,position,image}) {

  return (
    <article   className={styles.equipoCard}>
      <img className={styles.equipoImage} 
        src={image}
           alt={name} />

        <div className={styles.equipoContenido}>
            <h3>{name}</h3>
            <p>{position}</p>
            <p>{email}</p>
        </div>

    </article>
    
  );
}
