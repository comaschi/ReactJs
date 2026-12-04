import { Spinner } from "react-bootstrap";

export function LoadingState({ label = "Cargando..." }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <Spinner animation="border" role="presentation" />
      <span>{label}</span>
    </div>
  );
}
