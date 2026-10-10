import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

// Todo lo que pongamos dentro de <Layout> en App.jsx será el "children".
export function Layout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
      
    </div>
  );
}
