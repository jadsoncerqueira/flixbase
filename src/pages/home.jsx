import HeroBanner from "../components/HeroBanner";
import Movies from "../components/movies";
import { isApiConfigured } from "../services/tmdb";

export default function Home() {
  if (!isApiConfigured()) {
    return (
      <div className="fb-container fb-page-offset">
        <div className="fb-state-box">
          <h2>Configure a chave da API TMDb</h2>
          <p>
            Crie um arquivo <code>.env</code> na raiz do projeto com base no{" "}
            <code>.env.example</code> informando sua <code>VITE_API_KEY</code> para carregar o
            catálogo de filmes localmente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroBanner />
      <div className="fb-home-rows">
        <Movies info={{ tag: "popular", quantidade: 14, layout: "rail" }} />
        <Movies info={{ tag: "top_rated", quantidade: 14, layout: "rail" }} />
        <Movies info={{ tag: "upcoming", quantidade: 14, layout: "rail" }} />
      </div>
    </>
  );
}
