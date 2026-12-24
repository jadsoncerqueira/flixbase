import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { Pagination, Skeleton, createTheme } from "@mui/material";
import { ThemeProvider } from "@emotion/react";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MovieCard from "./movieCard";
import { fetchCategoryMovies } from "../services/tmdb";

// eslint-disable-next-line react-refresh/only-export-components
export const paginationTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#e52e3d",
    },
  },
  components: {
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: "#a1a1aa",
          borderColor: "rgba(255,255,255,0.12)",
          "&.Mui-selected": {
            backgroundColor: "#e52e3d",
            color: "#ffffff",
            fontWeight: 700,
          },
          "&:hover": {
            backgroundColor: "rgba(255,255,255,0.08)",
            color: "#ffffff",
          },
        },
      },
    },
  },
});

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
  const railRef = useRef(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [tag]);

  useEffect(() => {
    if (layout === "grid") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page, layout]);

  const { data, error, isLoading } = useQuery(
    [tag, page],
    () => fetchCategoryMovies(tag, page),
    { keepPreviousData: true }
  );

  const meta = CATEGORY_META[tag] || { title: tag, sub: "" };
  const isRail = layout === "rail";

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = Math.max(320, railRef.current.clientWidth * 0.78);
    railRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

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

  const results = (data?.results || [])
    .filter((movie) => Boolean(movie.poster_path))
    .slice(0, quantidade);

  const totalPages = Math.min(500, data?.total_pages || 1);
  const skeletons = Array.from({ length: isRail ? 8 : 14 });

  return (
    <section className="fb-container">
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
              <ChevronLeftRoundedIcon fontSize="small" />
            </button>
            <button
              type="button"
              className="fb-scroll-btn"
              onClick={() => scrollRail(1)}
              aria-label={`Rolar ${meta.title} para a direita`}
            >
              <ChevronRightRoundedIcon fontSize="small" />
            </button>
            <button
              type="button"
              className="fb-see-all"
              onClick={() => navigate(`/categoria/${tag}`)}
            >
              Ver todos
              <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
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
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} />
            Voltar ao início
          </button>
        </div>
      )}

      {isLoading ? (
        <div className={isRail ? "fb-rail" : "fb-grid"}>
          {skeletons.map((_, i) => (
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
                width="80%"
                sx={{ bgcolor: "rgba(255,255,255,0.06)" }}
              />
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

      {!isRail && !isLoading && totalPages > 1 && (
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
