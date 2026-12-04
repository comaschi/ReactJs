import { ListadoProductos } from "../ListadoProductos/ListadoProductos";
// import { FormularioContainer } from "../FormularioProducto/FormularioContainer";
import { FormularioProducto } from "../FormularioProducto/FormularioProducto";
import { useEffect, useState } from "react";
import {
  getProducts,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../../services/productServices";
import styles from "./Gestion.module.css";
import { Alert, Container } from "react-bootstrap";
import { LoadingState } from "../Shared/LoadingState";
import { Seo } from "../Shared/Seo";

export function Gestion() {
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

  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [products, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const modoEdicion = Boolean(productoAEditar);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;

    setDatosForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // const manejarCambioImagen = (evento) => {
  //   console.log("Archivo seleccionado:", evento.target.files[0]);
  //   setImagenFile(evento.target.files[0]);
  // };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setFeedback(null);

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
      !Number.isFinite(producto.price) ||
      producto.price <= 0 ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0 ||
      !producto.img_url ||
      !producto.category
    ) {
      setFeedback({
        tipo: "danger",
        texto: "Revisá los campos. El precio debe ser mayor a cero y el stock no puede ser negativo.",
      });
      return;
    }

    try {
      if (productoAEditar) {
        const actualizado = await actualizarProducto(producto);

        setProductos((prev) =>
          prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod)),
        );

        setProductoAEditar(null);

        setFeedback({
          tipo: "success",
          texto: "Producto actualizado correctamente.",
        });
      } else {
        const creado = await crearProducto(producto);

        if (!creado) {
          setFeedback({
            tipo: "danger",
            texto: "Ya existe un producto con ese ID.",
          });
          return;
        }

        setProductos((prev) => [...prev, creado]);
        setFeedback({
          tipo: "success",
          texto: "Producto creado correctamente.",
        });
      }

      setDatosForm(estadoInicialForm);
    } catch (error) {
      console.error(error);
      setFeedback({
        tipo: "danger",
        texto: `No se pudo guardar el producto: ${error.message}`,
      });
    }
  };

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

  const cancelarEdicion = () => {
    setProductoAEditar(null);
    setDatosForm(estadoInicialForm);
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Desea eliminar este producto? Esta acción no se puede deshacer.",
    );

    if (!confirmar) {
      return;
    }

    try {
      await eliminarProducto(id);

      setProductos((prev) => prev.filter((prod) => prod.id !== id));

      if (productoAEditar?.id === id) {
        cancelarEdicion();
      }

      setFeedback({
        tipo: "success",
        texto: "Producto eliminado correctamente.",
      });
    } catch (error) {
      console.error(error);
      setFeedback({
        tipo: "danger",
        texto: `No se pudo eliminar el producto: ${error.message}`,
      });
    }
  };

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

  if (cargando) {
    return <LoadingState label="Cargando productos..." />;
  }

  if (error) {
    return <p className="error-message text-center">No se pudieron cargar los productos: {error}</p>;
  }

  return (
    <Container className={`management-page ${styles.container}`}>
      <Seo
        title="Gestión de productos"
        description="Administrá el catálogo, precios y stock de productos."
        robots="noindex, nofollow"
      />
      <header className="page-heading text-center">
        <h1>Gestión de productos</h1>
        <p>Actualizá el catálogo y mantené el inventario al día.</p>
      </header>
      {feedback && (
        <Alert variant={feedback.tipo} role="status">
          {feedback.texto}
        </Alert>
      )}
      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        modoEdicion={modoEdicion}
        onCancelar={cancelarEdicion}
      />
      <h2 className="h4 mb-3">Productos del catálogo</h2>
      <ListadoProductos
        productos={products}
        onEditar={manejarEditar}
        onEliminar={manejarEliminar}
      />
    </Container>
  );
}
