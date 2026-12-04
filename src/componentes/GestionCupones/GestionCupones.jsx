import { useEffect, useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import {
  actualizarCupon,
  crearCupon,
  eliminarCupon,
  getCupones,
} from "../../services/cuponServices.js";
import styles from "./GestionCupones.module.css";
import { LoadingState } from "../Shared/LoadingState";
import { Seo } from "../Shared/Seo";

const estadoInicial = {
  id: "",
  minimo: "",
  tipo: "porcentaje",
  valor: "",
  vencimiento: "",
};

const convertirAFechaLocal = (fecha) => {
  const fechaComoDate = fecha?.toDate ? fecha.toDate() : new Date(fecha);

  if (Number.isNaN(fechaComoDate.getTime())) {
    return "";
  }

  const desfase = fechaComoDate.getTimezoneOffset() * 60000;
  return new Date(fechaComoDate.getTime() - desfase)
    .toISOString()
    .slice(0, 16);
};

export function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [datosForm, setDatosForm] = useState(estadoInicial);
  const [cuponAEditar, setCuponAEditar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    let activo = true;

    const cargarCupones = async () => {
      try {
        const datos = await getCupones();
        if (activo) {
          setCupones(datos);
        }
      } catch (errorCarga) {
        if (activo) {
          setError(`No se pudieron cargar los cupones: ${errorCarga.message}`);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarCupones();
    return () => {
      activo = false;
    };
  }, []);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm((actual) => ({ ...actual, [name]: value }));
    setError("");
    setMensaje("");
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");
    setMensaje("");

    const cupon = {
      id: datosForm.id.trim(),
      minimo: Number(datosForm.minimo),
      tipo: datosForm.tipo,
      valor: Number(datosForm.valor),
      vencimiento: new Date(datosForm.vencimiento),
    };

    if (
      !cupon.id ||
      !Number.isFinite(cupon.minimo) ||
      cupon.minimo < 0 ||
      !["porcentaje", "importe"].includes(cupon.tipo) ||
      !Number.isFinite(cupon.valor) ||
      cupon.valor <= 0 ||
      (cupon.tipo === "porcentaje" && cupon.valor > 100) ||
      !datosForm.vencimiento ||
      Number.isNaN(cupon.vencimiento.getTime())
    ) {
      setError("Verifica el código, mínimo, tipo, valor y vencimiento del cupón.");
      return;
    }

    setProcesando(true);
    try {
      if (cuponAEditar) {
        const actualizado = await actualizarCupon(cupon);
        setCupones((actuales) =>
          actuales.map((item) => (item.id === actualizado.id ? actualizado : item)),
        );
        setMensaje("Cupón actualizado correctamente.");
      } else {
        const creado = await crearCupon(cupon);
        if (!creado) {
          setError("Ya existe un cupón con ese código.");
          return;
        }
        setCupones((actuales) => [...actuales, creado]);
        setMensaje("Cupón creado correctamente.");
      }

      setDatosForm(estadoInicial);
      setCuponAEditar(null);
    } catch (errorGuardado) {
      setError(`No se pudo guardar el cupón: ${errorGuardado.message}`);
    } finally {
      setProcesando(false);
    }
  };

  const manejarEditar = (cupon) => {
    setCuponAEditar(cupon);
    setDatosForm({
      id: cupon.id,
      minimo: String(cupon.minimo ?? ""),
      tipo: cupon.tipo ?? "porcentaje",
      valor: String(cupon.valor ?? ""),
      vencimiento: convertirAFechaLocal(cupon.vencimiento),
    });
    setError("");
    setMensaje("");
  };

  const cancelarEdicion = () => {
    setCuponAEditar(null);
    setDatosForm(estadoInicial);
    setError("");
    setMensaje("");
  };

  const manejarEliminar = async (id) => {
    if (!window.confirm(`¿Eliminar el cupón "${id}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    setProcesando(true);
    setError("");
    setMensaje("");
    try {
      await eliminarCupon(id);
      setCupones((actuales) => actuales.filter((cupon) => cupon.id !== id));
      if (cuponAEditar?.id === id) {
        cancelarEdicion();
      }
      setMensaje("Cupón eliminado correctamente.");
    } catch (errorEliminacion) {
      setError(`No se pudo eliminar el cupón: ${errorEliminacion.message}`);
    } finally {
      setProcesando(false);
    }
  };

  return (
    <Container as="main" className={`coupon-page ${styles.container}`}>
      <Seo
        title="Gestión de cupones"
        description="Administrá códigos, descuentos y vencimientos de cupones."
        robots="noindex, nofollow"
      />
      <header className="page-heading text-center">
        <h1>Gestión de cupones</h1>
        <p>Creá y administrá códigos de descuento para tus clientes.</p>
      </header>
      <Form className={styles.formulario} onSubmit={manejarEnvio}>
        <h2 className="h4">{cuponAEditar ? "Editar cupón" : "Nuevo cupón"}</h2>
        <Form.Group>
          <Form.Label htmlFor="coupon-id">Código del cupón</Form.Label>
          <Form.Control
            id="coupon-id"
            name="id"
            value={datosForm.id}
            onChange={manejarCambio}
            disabled={Boolean(cuponAEditar) || procesando}
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label htmlFor="coupon-minimum">Mínimo de compra</Form.Label>
          <Form.Control
            id="coupon-minimum"
            name="minimo"
            type="number"
            min="0"
            step="any"
            value={datosForm.minimo}
            onChange={manejarCambio}
            disabled={procesando}
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label htmlFor="coupon-type">Tipo de descuento</Form.Label>
          <Form.Select
            id="coupon-type"
            name="tipo"
            value={datosForm.tipo}
            onChange={manejarCambio}
            disabled={procesando}
          >
            <option value="porcentaje">Porcentaje</option>
            <option value="importe">Importe</option>
          </Form.Select>
        </Form.Group>
        <Form.Group>
          <Form.Label htmlFor="coupon-value">Valor del descuento</Form.Label>
          <Form.Control
            id="coupon-value"
            name="valor"
            type="number"
            min="0.01"
            max={datosForm.tipo === "porcentaje" ? "100" : undefined}
            step="any"
            value={datosForm.valor}
            onChange={manejarCambio}
            disabled={procesando}
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label htmlFor="coupon-expiration">Vencimiento</Form.Label>
          <Form.Control
            id="coupon-expiration"
            name="vencimiento"
            type="datetime-local"
            value={datosForm.vencimiento}
            onChange={manejarCambio}
            disabled={procesando}
            required
          />
        </Form.Group>
        <div className={styles.accionesFormulario}>
          <Button type="submit" disabled={procesando}>
            {procesando
              ? "Guardando..."
              : cuponAEditar
                ? "Actualizar cupón"
                : "Crear cupón"}
          </Button>
          {cuponAEditar && (
            <Button
              type="button"
              variant="outline-secondary"
              onClick={cancelarEdicion}
              disabled={procesando}
            >
              Cancelar
            </Button>
          )}
        </div>
      </Form>

      {error && <Alert variant="danger" role="alert">{error}</Alert>}
      {mensaje && <Alert variant="success" role="status">{mensaje}</Alert>}
      <section className={styles.listado}>
        <h2>Cupones registrados</h2>
        {cargando ? (
          <LoadingState label="Cargando cupones..." />
        ) : cupones.length === 0 ? (
          <p>No hay cupones registrados.</p>
        ) : (
          <div className={styles.tablaContenedor}>
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Mínimo de compra</th>
                  <th>Tipo</th>
                  <th>Valor</th>
                  <th>Vencimiento</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cupones.map((cupon) => (
                  <tr key={cupon.id}>
                    <td>{cupon.id}</td>
                    <td>{cupon.minimo}</td>
                    <td>{cupon.tipo}</td>
                    <td>
                      {cupon.valor}
                      {cupon.tipo === "porcentaje" ? "%" : ""}
                    </td>
                    <td>
                      {convertirAFechaLocal(cupon.vencimiento).replace("T", " ") || "—"}
                    </td>
                    <td className={styles.accionesFila}>
                      <Button
                        size="sm"
                        variant="outline-primary"
                        type="button"
                        onClick={() => manejarEditar(cupon)}
                        disabled={procesando}
                      >
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        type="button"
                        onClick={() => manejarEliminar(cupon.id)}
                        disabled={procesando}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Container>
  );
}
