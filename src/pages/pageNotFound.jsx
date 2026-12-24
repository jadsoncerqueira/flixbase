import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <div className="fb-container fb-page-offset">
      <div className="fb-state-box">
        <p style={{ color: "#e52e3d", fontWeight: 700, marginBottom: 8 }}>404</p>
        <h2>Página não encontrada</h2>
        <p>O endereço que você tentou acessar não existe ou foi movido.</p>
        <Link to="/" className="fb-btn fb-btn-primary">
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}
