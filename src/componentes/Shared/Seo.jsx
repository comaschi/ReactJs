import { Helmet } from "react-helmet-async";

const defaultDescription =
  "Encontrá productos seleccionados, ofertas y una experiencia de compra simple y segura.";

export function Seo({
  title,
  description = defaultDescription,
  robots = "index, follow",
}) {
  return (
    <Helmet>
      <html lang="es" />
      <title>{title ? `${title} | Tienda` : "Tienda | Productos y ofertas"}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Tienda" />
      <meta
        property="og:title"
        content={title ? `${title} | Tienda` : "Tienda | Productos y ofertas"}
      />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />
      <meta
        name="twitter:title"
        content={title ? `${title} | Tienda` : "Tienda | Productos y ofertas"}
      />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
