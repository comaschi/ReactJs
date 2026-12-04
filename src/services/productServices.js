// import {collection, getDocs, query, where} from 'firebase/firestore';
// import {db} from '../../firestore/config.js';

import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  query,
  where,
  updateDoc,
  deleteDoc,
} from "firebase/firestore/lite";

import { db } from "../firestore/config.js";

const productsDb = collection(db, "productos");

// Read - obtener los documentos de la colección "productos"
export const getProducts = async (filterOferta) => {
  const q =
    filterOferta && filterOferta !== "ALL"
      ? query(productsDb, where("oferta", "==", filterOferta))
      : productsDb;

  const snapshot = await getDocs(q);
  //   console.log(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
};

export const getProductById = async (id) => {
  const documentRef = doc(db, "productos", id);
  const snapshot = await getDoc(documentRef);
  return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null;
};

export const getProducts2 = () => {
  return getDocs(productsDb).then((snapshot) => {
    console.log(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    return snapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id,
    }));
  });
};

//Create - crear un nuevo documento en la colección "productos"
export const crearProducto = async (producto) => {
  const { id, ...datosProducto } = producto;

  if (!id?.trim()) {
    throw new Error("El ID es obligatorio.");
  }

  const idLimpio = id.trim();
  const docRef = doc(db, "productos", idLimpio);
  const documentoExistente = await getDoc(docRef);

  if (documentoExistente.exists()) {
    return null;
  }

  await setDoc(docRef, datosProducto);

  return { ...datosProducto, id: idLimpio };
};

// Update - actualizar un documento existente en la colección "productos"
export const actualizarProducto = async (producto) => {
  const { id, ...datosProducto } = producto;

  if (!id?.trim()) {
    throw new Error("El ID es obligatorio.");
  }

  const idLimpio = id.trim();
  const docRef = doc(db, "productos", idLimpio);

  await updateDoc(docRef, datosProducto);

  return { ...datosProducto, id: idLimpio };
};

//Delete - eliminar un documento de la colección "productos"
export const eliminarProducto = async (id) => {
    const docRef = doc(db, "productos", id);

    await deleteDoc(docRef);
};