import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import {
  fetchCategoryMovies,
  fetchMovieBundle,
  getBackdropSrcSet,
  getImageUrl,
} from "../services/tmdb";
import { PlayIcon, StarIcon } from "./Icons";

export default function HeroBanner() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeIndex, setActiveIndex] = useState(0);

  const { data, isLoading, isError } = useQuery(["popular", 1], ({ signal }) =>
    fetchCategoryMovies("popular", 1, signal)
  );

  const featured = useMemo(() => {
    const list = data?.results || [];
    const output = [];
    for (let i = 0; i < list.length && output.length < 5; i += 1) {
      const m = list[i];
      if (m.backdrop_path && m.overview) {
        output.push(m);
      }
    }
    return output;
  }, [data?.results]);

  useEffect(() => {
    if (featured.length <= 1) return undefined;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((prev) => (prev + 1) % featured.length);
      }
    }, 8000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const prefetchDetail = useCallback(
    (movieId) => {
      queryClient.prefetchQuery(["movie-bundle", String(movieId)], ({ signal }) =>
        fetchMovieBundle(String(movieId), signal)
      );
    },
    [queryClient]
  );

  if (isLoading) {
    return (
      <section className="fb-hero" aria-busy="true">
        <div className="fb-container fb-hero-content">
          <div className="fb-hero-copy" style={{ width: "100%" }}>
            <div className="fb-skeleton" style={{ width: 150, height: 16, marginBottom: 14 }} />
            <div className="fb-skeleton" style={{ width: "68%", height: 52, marginBottom: 16 }} />
            <div className="fb-skeleton" style={{ width: "84%", height: 64, marginBottom: 24 }} />
            <div className="fb-skeleton" style={{ width: 200, height: 44 }} />
          </div>
        </div>
      </section>
    );
  }

  if (isError || featured.length === 0) {
    return null;
  }

  const current = featured[activeIndex] || featured[0];
  const backdropUrl = getImageUrl(current.backdrop_path, "w1280");
  const backdropSrcSet = getBackdropSrcSet(current.backdrop_path);
  const releaseYear = current.release_date ? current.release_date.slice(0, 4) : "";

  return (
    <section className="fb-hero" aria-label="Filme em destaque">
      {backdropUrl && (
        <img
          key={current.id}
          src={backdropUrl}
          srcSet={backdropSrcSet}
          sizes="100vw"
          alt=""
          className="fb-hero-img"
          loading="eager"
          decoding="async"
          // eslint-disable-next-line react/no-unknown-property
          fetchpriority="high"
        />
      )}
      <div className="fb-hero-scrim" aria-hidden="true" />

      <div className="fb-container fb-hero-content">
        <div className="fb-hero-copy">
          <span className="fb-hero-eyebrow">Em destaque no catálogo</span>
          <h1 className="fb-hero-title">{current.title}</h1>

          <div className="fb-hero-meta">
            <span className="fb-rating-inline">
              <StarIcon size={17} />
              {Number(current.vote_average || 0).toFixed(1)}
            </span>
            {releaseYear && <span>{releaseYear}</span>}
            {current.original_title && current.original_title !== current.title && (
              <span>{current.original_title}</span>
            )}
          </div>

          <p className="fb-hero-overview">{current.overview}</p>

          <div className="fb-hero-actions">
            <button
              type="button"
              className="fb-btn fb-btn-primary"
              onMouseEnter={() => prefetchDetail(current.id)}
              onFocus={() => prefetchDetail(current.id)}
              onClick={() => navigate(`/movie/detalhes/${current.id}`)}
            >
              <PlayIcon size={17} />
              Ver detalhes e trailer
            </button>
            <button
              type="button"
              className="fb-btn fb-btn-ghost"
              onClick={() => navigate("/categoria/popular")}
            >
              Explorar populares
            </button>
          </div>
        </div>

        <div className="fb-hero-thumbs" role="tablist" aria-label="Trocar destaque">
          {featured.map((movie, idx) => (
            <button
              key={movie.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Destacar ${movie.title}`}
              className={`fb-hero-thumb${idx === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <img
                src={getImageUrl(movie.poster_path, "w185")}
                alt={movie.title}
                width="58"
                height="84"
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
