import { useEffect, useState } from "react";

import { ItemList } from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";
import { getProducts } from "../../services/productServices";
// import {getFirestore, collection, getDocs, query, where} from 'firebase/firestore';
// import {collection, getDocs, query, where} from 'firebase/firestore';
// import {db} from '../../firestore/config.js';

export function ItemListContainer({ Mensaje, filterOferta }) {
  
  const [products, setProducts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    // const productsDb = collection(db, 'productos');

    // const q = filterOferta && filterOferta !== "ALL" ? 
    //            query(productsDb, where('oferta', '==', filterOferta)) : productsDb;

    getProducts(filterOferta).then((resp) => {
      // console.log(resp);
      setProducts(resp);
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
