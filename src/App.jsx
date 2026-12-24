import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./components/navbar";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <NavBar />
      <main className="fb-main">
        <Outlet />
      </main>
      <footer className="fb-footer">
        <div className="fb-container fb-footer-inner">
          <span>Flixbase · Catálogo cinematográfico em tempo real</span>
          <span>Dados e imagens fornecidos pela API oficial do TMDb</span>
        </div>
      </footer>
    </>
  );
}

export default App;
