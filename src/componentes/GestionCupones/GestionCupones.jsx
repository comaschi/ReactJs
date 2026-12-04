import { useEffect, useState } from "react";
import {
  actualizarCupon,
  crearCupon,
  eliminarCupon,
  getCupones,
} from "../../services/cuponServices.js";
import styles from "./GestionCupones.module.css";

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
    <main className={styles.container}>
      <h1>Gestión de cupones</h1>
      <form className={styles.formulario} onSubmit={manejarEnvio}>
        <h2>{cuponAEditar ? "Editar cupón" : "Nuevo cupón"}</h2>
        <label>
          Código del cupón (ID)
          <input
            name="id"
            value={datosForm.id}
            onChange={manejarCambio}
            disabled={Boolean(cuponAEditar) || procesando}
            required
          />
        </label>
        <label>
          Mínimo de compra
          <input
            name="minimo"
            type="number"
            min="0"
            step="any"
            value={datosForm.minimo}
            onChange={manejarCambio}
            disabled={procesando}
            required
          />
        </label>
        <label>
          Tipo de descuento
          <select
            name="tipo"
            value={datosForm.tipo}
            onChange={manejarCambio}
            disabled={procesando}
          >
            <option value="porcentaje">Porcentaje</option>
            <option value="importe">Importe</option>
          </select>
        </label>
        <label>
          Valor del descuento
          <input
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
        </label>
        <label>
          Vencimiento
          <input
            name="vencimiento"
            type="datetime-local"
            value={datosForm.vencimiento}
            onChange={manejarCambio}
            disabled={procesando}
            required
          />
        </label>
        <div className={styles.accionesFormulario}>
          <button type="submit" disabled={procesando}>
            {procesando
              ? "Guardando..."
              : cuponAEditar
                ? "Actualizar cupón"
                : "Crear cupón"}
          </button>
          {cuponAEditar && (
            <button type="button" onClick={cancelarEdicion} disabled={procesando}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && <p className={styles.error} role="alert">{error}</p>}
      {mensaje && <p className={styles.mensaje} role="status">{mensaje}</p>}
      <section className={styles.listado}>
        <h2>Cupones registrados</h2>
        {cargando ? (
          <p>Cargando cupones...</p>
        ) : cupones.length === 0 ? (
          <p>No hay cupones registrados.</p>
        ) : (
          <div className={styles.tablaContenedor}>
            <table>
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
                      <button
                        type="button"
                        onClick={() => manejarEditar(cupon)}
                        disabled={procesando}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className={styles.eliminar}
                        onClick={() => manejarEliminar(cupon.id)}
                        disabled={procesando}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
