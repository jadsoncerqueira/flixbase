import { useContext, useEffect, useState } from "react";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { Pagination, Skeleton } from "@mui/material";
import { ThemeProvider } from "@emotion/react";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MovieCard from "../components/movieCard";
import { paginationTheme } from "../components/movies";
import { querySearchContext } from "../Context";
import { searchMovies } from "../services/tmdb";

export default function MovieSearch() {
  const { query, setQuery } = useContext(querySearchContext);
  const navigate = useNavigate();
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, debouncedQuery]);

  const { data, error, isLoading } = useQuery(
    ["search", debouncedQuery, page],
    () => searchMovies(debouncedQuery, page),
    { keepPreviousData: true }
  );

  const results = (data?.results || []).filter((movie) => Boolean(movie.poster_path));
  const totalPages = Math.min(500, data?.total_pages || 1);
  const totalResults = data?.total_results || 0;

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
          <ArrowBackRoundedIcon sx={{ fontSize: 17 }} />
          Voltar ao início
        </button>
      </div>

      {error ? (
        <div className="fb-state-box">
          <h2>Erro ao realizar a busca</h2>
          <p>{error.message || "Tente novamente em alguns instantes."}</p>
        </div>
      ) : isLoading ? (
        <div className="fb-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}>
              <Skeleton
                variant="rounded"
                sx={{
                  bgcolor: "rgba(255,255,255,0.07)",
                  width: "100%",
                  aspectRatio: "2 / 3",
                  height: "auto",
                  borderRadius: "10px",
                  mb: 1,
                }}
              />
              <Skeleton
                variant="text"
                width="75%"
                sx={{ bgcolor: "rgba(255,255,255,0.06)" }}
              />
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="fb-state-box">
          <h2>Nenhum filme encontrado</h2>
          <p>
            Não encontramos resultados com pôster para &ldquo;{debouncedQuery.trim()}&rdquo;. Tente outro
            título ou o nome original em inglês.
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

          {totalPages > 1 && (
            <div className="fb-pagination">
              <ThemeProvider theme={paginationTheme}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_e, value) => setPage(value)}
                  variant="outlined"
                  shape="rounded"
                />
              </ThemeProvider>
            </div>
          )}
        </>
      )}
    </section>
  );
}
