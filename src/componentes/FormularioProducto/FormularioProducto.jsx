import { Button, Form } from "react-bootstrap";
import styles from "./FormularioProducto.module.css";

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  onCancelar,
}) {
  return (
    <Form onSubmit={manejarEnvio} className={styles.formStyle}>
      <h2 className="h4">{modoEdicion ? "Editar producto" : "Agregar producto"}</h2>
      <Form.Group>
        <Form.Label htmlFor="id">ID del producto</Form.Label>
        <Form.Control
          id="id"
          name="id"
          value={datosForm.id}
          onChange={manejarCambio}
          disabled={modoEdicion}
          required
        />
      </Form.Group>
      <Form.Group>
        <Form.Label htmlFor="item_name">Nombre</Form.Label>
        <Form.Control
          id="item_name"
          name="item_name"
          placeholder="Ej.: Vitamina C"
          value={datosForm.item_name}
          onChange={manejarCambio}
          required
        />
      </Form.Group>
      <Form.Group>
        <Form.Label htmlFor="description">Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          id="description"
          name="description"
          placeholder="Describí el producto"
          value={datosForm.description}
          onChange={manejarCambio}
          required
        />
      </Form.Group>
      <Form.Group>
        <Form.Label htmlFor="category">Categoría</Form.Label>
        <Form.Control
          id="category"
          name="category"
          placeholder="Ej.: Suplementos"
          value={datosForm.category}
          onChange={manejarCambio}
          required
        />
      </Form.Group>
      <div className={styles.numberFields}>
        <Form.Group>
          <Form.Label htmlFor="price">Precio</Form.Label>
          <Form.Control
            type="number"
            id="price"
            name="price"
            value={datosForm.price}
            onChange={manejarCambio}
            min="0.01"
            step="0.01"
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label htmlFor="stock">Stock</Form.Label>
          <Form.Control
            type="number"
            id="stock"
            name="stock"
            value={datosForm.stock}
            onChange={manejarCambio}
            min="0"
            step="1"
            required
          />
        </Form.Group>
      </div>
      <Form.Group>
        <Form.Label htmlFor="img_url">URL de imagen</Form.Label>
        <Form.Control
          type="url"
          id="img_url"
          name="img_url"
          placeholder="https://..."
          value={datosForm.img_url}
          onChange={manejarCambio}
          required
        />
      </Form.Group>
      <Form.Check
        id="oferta"
        type="switch"
        name="oferta"
        label="Producto en oferta"
        checked={datosForm.oferta}
        onChange={manejarCambio}
      />
      <div className={styles.actions}>
        <Button type="submit">
          {modoEdicion ? "Guardar cambios" : "Crear producto"}
        </Button>
        {modoEdicion && (
          <Button type="button" variant="outline-secondary" onClick={onCancelar}>
            Cancelar
          </Button>
        )}
      </div>
    </Form>
  );
}
