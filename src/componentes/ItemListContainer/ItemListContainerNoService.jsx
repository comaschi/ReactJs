import { useEffect, useState } from "react";

import { ItemList } from "../ItemList/ItemList.jsx";
import styles from "./ItemListContainer.module.css";
// import {getFirestore, collection, getDocs, query, where} from 'firebase/firestore';
import {collection, getDocs, query, where} from 'firebase/firestore';
import {db} from '../../firestore/config.js';

export function ItemListContainerNoService({ Mensaje, filterOferta }) {
  //   const productos = [
  //     { id: "1234", nombre: "Notebook Pro", precio: 12000, stock: 15 },
  //     { id: "2344", nombre: "Monitor Curvo", precio: 450000, stock: 25 },
  //     { id: "2545", nombre: "Teclado Mecánico", precio: 15000, stock: 50 },
  //   ];
  //   return (
  //     <div>
  //       <h2 className={styles.subtitulo}>{Mensaje}</h2>
  //       <div className={styles.productos}>
  //         <ItemList productos={productos} />
  //       </div>
  //     </div>
  //   );

  const [products, setProducts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const productsDb = collection(db, 'productos');

    const q = filterOferta && filterOferta !== "ALL" ? 
               query(productsDb, where('oferta', '==', filterOferta)) : productsDb;

    getDocs(q).then((resp) => {
      // const filteredProducts = resp.docs.map((doc) => doc.data());
      // setProducts(resp.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setProducts(resp.docs.map((doc) => {return {...doc.data(), id: doc.id}}));
    })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
 });

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    console.log(filterOferta),
    (
      <div>
        <h2 className={styles.subtitulo}>{Mensaje}</h2>
        <div className={styles.container}>
          <ItemList productos={products} />
        </div>
      </div>
    )
  );
}
