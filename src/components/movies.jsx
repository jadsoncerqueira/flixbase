import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useQuery, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import MovieCard from "./movieCard";
import Pagination from "./Pagination";
import { fetchCategoryMovies } from "../services/tmdb";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./Icons";

const CATEGORY_META = {
  popular: {
    title: "Populares agora",
    sub: "Os títulos mais assistidos no momento",
  },
  top_rated: {
    title: "Mais votados",
    sub: "Aclamados pela crítica e pelo público",
  },
  upcoming: {
    title: "Em breve nos cinemas",
    sub: "Estreias e próximos lançamentos",
  },
};

export default function Movies({ info }) {
  const { tag, quantidade, layout = "rail" } = info;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const railRef = useRef(null);
  const [page, setPage] = useState(1);

  const isRail = layout === "rail";

  useEffect(() => {
    setPage(1);
  }, [tag]);

  useEffect(() => {
    if (!isRail) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page, isRail]);

  const { data, error, isLoading } = useQuery(
    [tag, page],
    ({ signal }) => fetchCategoryMovies(tag, page, signal),
    { keepPreviousData: true }
  );

  const totalPages = Math.min(500, data?.total_pages || 1);

  // Prefetch next page in background for zero-wait pagination
  useEffect(() => {
    if (!isRail && page < totalPages) {
      const nextPage = page + 1;
      queryClient.prefetchQuery([tag, nextPage], ({ signal }) =>
        fetchCategoryMovies(tag, nextPage, signal)
      );
    }
  }, [isRail, page, totalPages, tag, queryClient]);

  const results = useMemo(() => {
    const list = data?.results || [];
    return list.length > quantidade ? list.slice(0, quantidade) : list;
  }, [data?.results, quantidade]);

  const scrollRail = useCallback((direction) => {
    if (!railRef.current) return;
    const distance = Math.max(320, railRef.current.clientWidth * 0.78);
    railRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }, []);

  const meta = CATEGORY_META[tag] || { title: tag, sub: "" };

  if (error) {
    return (
      <section className="fb-container">
        <div className="fb-state-box">
          <h2>Não foi possível carregar os filmes</h2>
          <p>{error.message || "Verifique sua conexão ou a chave da API TMDb."}</p>
        </div>
      </section>
    );
  }

  const skeletonCount = isRail ? 8 : 14;

  return (
    <section className={`fb-container${isRail ? " fb-row-section" : ""}`}>
      {isRail ? (
        <div className="fb-section-head">
          <div className="fb-section-title-group">
            <h2 className="fb-section-title">{meta.title}</h2>
            {meta.sub && <span className="fb-section-sub">{meta.sub}</span>}
          </div>

          <div className="fb-section-controls">
            <button
              type="button"
              className="fb-scroll-btn"
              onClick={() => scrollRail(-1)}
              aria-label={`Rolar ${meta.title} para a esquerda`}
            >
              <ChevronLeftIcon size={17} />
            </button>
            <button
              type="button"
              className="fb-scroll-btn"
              onClick={() => scrollRail(1)}
              aria-label={`Rolar ${meta.title} para a direita`}
            >
              <ChevronRightIcon size={17} />
            </button>
            <button
              type="button"
              className="fb-see-all"
              onClick={() => navigate(`/categoria/${tag}`)}
            >
              Ver todos
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </div>
      ) : (
        <div className="fb-page-header">
          <div>
            <h1 className="fb-page-title">{meta.title}</h1>
            {meta.sub && <p className="fb-section-sub">{meta.sub}</p>}
          </div>
          <button
            type="button"
            className="fb-back-btn"
            onClick={() => navigate("/")}
          >
            <ArrowLeftIcon size={16} />
            Voltar ao início
          </button>
        </div>
      )}

      {isLoading ? (
        <div className={isRail ? "fb-rail" : "fb-grid"} aria-busy="true">
          {Array.from({ length: skeletonCount }).map((_, i) => (
            <div key={i}>
              <div className="fb-skeleton fb-skeleton-poster" />
              <div className="fb-skeleton fb-skeleton-line" />
            </div>
          ))}
        </div>
      ) : (
        <div ref={isRail ? railRef : undefined} className={isRail ? "fb-rail" : "fb-grid"}>
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {!isRail && !isLoading && (
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      )}
    </section>
  );
}

Movies.propTypes = {
  info: PropTypes.shape({
    tag: PropTypes.string.isRequired,
    quantidade: PropTypes.number.isRequired,
    layout: PropTypes.oneOf(["rail", "grid"]),
  }).isRequired,
};
