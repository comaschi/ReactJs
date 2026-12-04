import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  runTransaction,
  Timestamp,
  updateDoc,
} from "firebase/firestore/lite";
import { db } from "../firestore/config.js";

const cuponesDb = collection(db, "cupon");

const prepararCupon = ({ id, minimo, tipo, valor, vencimiento }) => {
  const codigo = typeof id === "string" ? id.trim() : "";
  const minimoCompra = Number(minimo);
  const valorDescuento = Number(valor);
  const fechaVencimiento = vencimiento?.toDate
    ? vencimiento.toDate()
    : vencimiento instanceof Date
      ? vencimiento
      : new Date(vencimiento);

  if (!codigo) {
    throw new Error("El código del cupón es obligatorio.");
  }
  if (!Number.isFinite(minimoCompra) || minimoCompra < 0) {
    throw new Error("El mínimo de compra debe ser un número mayor o igual a cero.");
  }
  if (!["porcentaje", "importe"].includes(tipo)) {
    throw new Error("El tipo de descuento no es válido.");
  }
  if (
    !Number.isFinite(valorDescuento) ||
    valorDescuento <= 0 ||
    (tipo === "porcentaje" && valorDescuento > 100)
  ) {
    throw new Error("El valor del descuento no es válido.");
  }
  if (!(fechaVencimiento instanceof Date) || Number.isNaN(fechaVencimiento.getTime())) {
    throw new Error("La fecha de vencimiento no es válida.");
  }

  return {
    id: codigo,
    datos: {
      minimo: minimoCompra,
      tipo,
      valor: valorDescuento,
      vencimiento: Timestamp.fromDate(fechaVencimiento),
    },
  };
};

export const getCupones = async () => {
  const snapshot = await getDocs(cuponesDb);
  return snapshot.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
};

export const crearCupon = async (cupon) => {
  const { id, datos } = prepararCupon(cupon);
  const referencia = doc(db, "cupon", id);
  const creado = await runTransaction(db, async (transaccion) => {
    const existente = await transaccion.get(referencia);
    if (existente.exists()) {
      return false;
    }

    transaccion.set(referencia, datos);
    return true;
  });

  return creado ? { ...datos, id } : null;
};

export const actualizarCupon = async (cupon) => {
  const { id, datos } = prepararCupon(cupon);
  await updateDoc(doc(db, "cupon", id), datos);
  return { ...datos, id };
};

export const eliminarCupon = async (id) => {
  const idLimpio = typeof id === "string" ? id.trim() : "";

  if (!idLimpio) {
    throw new Error("El código del cupón es obligatorio.");
  }

  await deleteDoc(doc(db, "cupon", idLimpio));
};
