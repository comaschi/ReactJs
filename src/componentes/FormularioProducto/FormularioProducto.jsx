import styles from "./FormularioProducto.module.css";

// api 9783cd8b17c4e5b9fc9fcde83ef0abc4

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  onCancelar,
}) {
  return (
    <form onSubmit={manejarEnvio} className={styles.formStyle}>
      <h3>{modoEdicion ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <div>
        <label htmlFor="id">ID:</label>
        <input
          id="id"
          type="text"
          name="id"
          value={datosForm.id}
          onChange={manejarCambio}
          disabled={modoEdicion}
          required
        />
      </div>

      <div>
        <label htmlFor="item_name">Nombre: </label>
        <input
          id="item_name"
          type="text"
          placeholder="Ej: Biotin, vitamina C, etc."
          name="item_name" // Atributo clave para identificar el input
          value={datosForm.item_name}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="description">Descripción: </label>
        <textarea
          type="text"
          placeholder="Ej: Bitoin 5000mcg, 60 cápsulas"
          id="description"
          name="description"
          value={datosForm.description}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="category">Categoría: </label>
        <input
          id="category"
          type="text"
          placeholder="Ej: Suplementos, vitamina, etc."
          name="category" // Atributo clave para identificar el input
          value={datosForm.category}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label htmlFor="price">Precio: $ </label>
        <input
          type="number"
          placeholder="Ej: 19.99"
          id="price"
          name="price"
          value={datosForm.price}
          onChange={manejarCambio}
          min="0.01"
          step="0.01"
          required
        />
      </div>
      <div>
        <label htmlFor="stock">Stock: </label>
        <input
          type="number"
          placeholder="Ej: 10"
          id="stock"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
          min="0"
          step="1"
          required
        />
      </div>

      <div>
        <label htmlFor="img_url">Imagen: </label>
        <input
          type="text"
          placeholder="Ej: https://example.com/imagen.jpg"
          id="img_url"
          name="img_url"
          value={datosForm.img_url}
          onChange={manejarCambio}
        />
      </div>

      {/* <div>
        <label htmlFor="Imagen">Imagen: </label>
        <input
          type="file"
          accept="image/*"
          //   id="img_url"
          name="imagen"
          //   value={img_url}
          onChange={manejarCambioImagen}
        />
      </div> */}

      <div>
        <label htmlFor="oferta">Producto en oferta:</label>
        <input
          id="oferta"
          type="checkbox"
          name="oferta"
          checked={datosForm.oferta}
          onChange={manejarCambio}
        />
      </div>

      <button type="submit">
        {modoEdicion ? "Actualizar producto" : "Guardar producto"}
      </button>

      {modoEdicion && (
        <button type="button" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}

    </form>
  );
}
