import { ListadoProductos } from "../ListadoProductos/ListadoProductos";
import { FormularioProducto } from "../FormularioProducto/FormularioProducto";
import { useEffect, useState } from "react";
import {
  getProducts,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../../services/productServices";
import styles from "./Gestion.module.css";

// Movemos el estado inicial fuera del componente
const estadoInicialForm = {
  id: "",
  item_name: "",
  description: "",
  price: "",
  stock: "",
  img_url: "",
  category: "",
  oferta: false,
};

export function Gestion() {
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [products, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [productoAEditar, setProductoAEditar] = useState(null);
  
  const modoEdicion = Boolean(productoAEditar);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDatosForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const producto = {
      id: datosForm.id.trim(),
      item_name: datosForm.item_name.trim(),
      description: datosForm.description.trim(),
      price: Number(datosForm.price),
      stock: Number(datosForm.stock),
      img_url: datosForm.img_url.trim(),
      category: datosForm.category.trim(),
      oferta: datosForm.oferta,
    };

    if (
      !producto.id ||
      !producto.item_name ||
      !producto.description ||
      !producto.price ||
      !Number.isFinite(producto.price) ||
      producto.price <= 0 ||
      !producto.stock ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0 ||
      !producto.img_url ||
      !producto.category
    ) {
      alert("Verifique los datos ingresados.");
      return;
    }

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto);
        setProductos((prev) =>
          prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod))
        );
        alert("Producto actualizado correctamente.");
      } else {
        const creado = await crearProducto(producto);
        if (!creado) {
          alert("Ya existe un producto con ese ID.");
          return;
        }
        setProductos((prev) => [...prev, creado]);
        alert("Producto creado correctamente.");
      }

      // Limpiamos todo tras guardar (crear o editar)
      setProductoAEditar(null);
      setDatosForm(estadoInicialForm);

    } catch (error) {
      console.error(error);
      alert("No se pudo guardar el producto.");
    }
  };

  // 1. Seteamos el formulario directamente al hacer clic en Editar
  const manejarEditar = (producto) => {
    setProductoAEditar({ ...producto });
    setDatosForm({
      id: producto.id,
      item_name: producto.item_name ?? "",
      description: producto.description ?? "",
      price: String(producto.price ?? ""),
      stock: String(producto.stock ?? ""),
      img_url: producto.img_url ?? "",
      category: producto.category ?? "",
      oferta: producto.oferta ?? false,
    });
  };

  // 2. Seteamos el formulario al estado inicial al cancelar
  const cancelarEdicion = () => {
    setProductoAEditar(null);
    setDatosForm(estadoInicialForm);
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Desea eliminar este producto? Esta acción no se puede deshacer."
    );

    if (!confirmar) return;

    try {
      await eliminarProducto(id);
      setProductos((prev) => prev.filter((prod) => prod.id !== id));

      // 3. Si el producto eliminado era el que se estaba editando, limpiamos el form
      if (productoAEditar?.id === id) {
        setProductoAEditar(null);
        setDatosForm(estadoInicialForm);
      }

      alert("Producto eliminado correctamente.");
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el producto.");
    }
  };

  // (Este useEffect se queda, ya que es para carga inicial de datos externos)
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const datos = await getProducts();
        setProductos(datos);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };
    cargarProductos();
  }, []);

  if (cargando) return <p>Cargando productos, por favor espere...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className={styles.container}>
      <h2> Gestión de Productos</h2>
      <h2> {modoEdicion ? "Editar Producto" : "Nuevo Producto"}</h2>
      <br />
      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        modoEdicion={modoEdicion}
        onCancelar={cancelarEdicion}
      />
      <h2>Lista de Productos</h2>
      <br />
      <ListadoProductos
        productos={products}
        onEditar={manejarEditar}
        onEliminar={manejarEliminar}
      />
    </div>
  );
}