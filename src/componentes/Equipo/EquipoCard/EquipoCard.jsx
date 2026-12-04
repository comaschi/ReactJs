import { Card } from "react-bootstrap";

export function EquipoCard({ name, email, position, image }) {
  return (
    <Card className="surface-card team-card">
      <Card.Body>
        <img
          src={image}
          alt=""
          width="112"
          height="112"
          loading="lazy"
          decoding="async"
        />
        <Card.Title as="h2" className="h5">
          {name}
        </Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{position}</Card.Subtitle>
        <Card.Link href={`mailto:${email}`}>{email}</Card.Link>
      </Card.Body>
    </Card>
  );
}
