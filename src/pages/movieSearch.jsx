import { useContext, useEffect, useState } from "react";
import { useQuery, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import MovieCard from "../components/movieCard";
import Pagination from "../components/Pagination";
import { ArrowLeftIcon } from "../components/Icons";
import { QuerySetterContext, QueryValueContext } from "../Context";
import { searchMovies } from "../services/tmdb";

export default function MovieSearch() {
  const query = useContext(QueryValueContext);
  const setQuery = useContext(QuerySetterContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, debouncedQuery]);

  const { data, error, isLoading } = useQuery(
    ["search", debouncedQuery, page],
    ({ signal }) => searchMovies(debouncedQuery, page, signal),
    { keepPreviousData: true }
  );

  const results = data?.results || [];
  const totalPages = Math.min(500, data?.total_pages || 1);
  const totalResults = data?.total_results || 0;

  useEffect(() => {
    if (page < totalPages) {
      const nextPage = page + 1;
      queryClient.prefetchQuery(["search", debouncedQuery, nextPage], ({ signal }) =>
        searchMovies(debouncedQuery, nextPage, signal)
      );
    }
  }, [debouncedQuery, page, totalPages, queryClient]);

  return (
    <section className="fb-container fb-page-offset">
      <div className="fb-page-header">
        <div>
          <h1 className="fb-page-title">
            {debouncedQuery.trim() ? (
              <>
                Resultados para <span>&ldquo;{debouncedQuery.trim()}&rdquo;</span>
              </>
            ) : (
              "Explorar catálogo"
            )}
          </h1>
          <p className="fb-section-sub">
            {isLoading
              ? "Buscando títulos..."
              : debouncedQuery.trim()
                ? `${totalResults.toLocaleString("pt-BR")} títulos encontrados`
                : "Digite no campo de busca acima para encontrar qualquer filme"}
          </p>
        </div>

        <button
          type="button"
          className="fb-back-btn"
          onClick={() => {
            setQuery("");
            navigate("/");
          }}
        >
          <ArrowLeftIcon size={16} />
          Voltar ao início
        </button>
      </div>

      {error ? (
        <div className="fb-state-box">
          <h2>Erro ao realizar a busca</h2>
          <p>{error.message || "Tente novamente em alguns instantes."}</p>
        </div>
      ) : isLoading ? (
        <div className="fb-grid" aria-busy="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}>
              <div className="fb-skeleton fb-skeleton-poster" />
              <div className="fb-skeleton fb-skeleton-line" />
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="fb-state-box">
          <h2>Nenhum filme encontrado</h2>
          <p>
            Não encontramos resultados com pôster para &ldquo;{debouncedQuery.trim()}&rdquo;. Tente
            outro título ou o nome original em inglês.
          </p>
          <button
            type="button"
            className="fb-btn fb-btn-ghost"
            onClick={() => setQuery("")}
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <>
          <div className="fb-grid">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}
