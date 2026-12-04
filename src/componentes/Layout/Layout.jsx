import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router-dom";
import styled from "styled-components";
import { Seo } from "../Shared/Seo";

const AppShell = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
`;

export function Layout() {
  return (
    <AppShell>
      <Seo />
      <Header />
      <main className="app-content container-fluid">
        <Outlet />
      </main>
      <Footer />
    </AppShell>
  );
}
