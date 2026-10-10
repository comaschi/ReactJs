import styles from "./FormularioProducto.module.css";

// api 9783cd8b17c4e5b9fc9fcde83ef0abc4

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  manejarCambioImagen,
}) {
  return (
    <form onSubmit={manejarEnvio} className={styles.formStyle}>
      <h3>Agregar Nuevo Producto</h3>
      {/* <label htmlFor="nombre">Nombre:</label> */}
      <div>
        <label htmlFor="nombre">Nombre: </label>
        <input
          type="text"
          placeholder="Ej: Teclado Mecánico"
          name="item_name" // Atributo clave para identificar el input
          value={datosForm.item_name}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="descripcion">Descripción: </label>
        <input
          type="text"
          placeholder="Ej: Teclado Mecánico ...."
          id="description"
          name="description"
          value={datosForm.description}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="precio">Precio: $ </label>
        <input
          type="number"
          placeholder="Ej: 19.99"
          id="price"
          name="price"
          value={datosForm.price}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="Stock">Stock: </label>
        <input
          type="number"
          placeholder="Ej: 10"
          id="stock"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
        />
      </div>

      <div>
        <label htmlFor="Imagen">Imagen: </label>
        <input
          type="file"
          accept="image/*"
        //   id="img_url"
          name="imagen"
          //   value={img_url}
          onChange={manejarCambioImagen}
        />
      </div>

      <button type="submit" className={styles.buttonSubmit}>
        Guardar Producto
      </button>
    </form>
  );
}
