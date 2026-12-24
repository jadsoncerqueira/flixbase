import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { fetchCategoryMovies, getImageUrl } from "../services/tmdb";

export default function HeroBanner() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  const { data, isLoading, isError } = useQuery(["popular", 1], () =>
    fetchCategoryMovies("popular", 1)
  );

  const featured = (data?.results || [])
    .filter((m) => m.backdrop_path && m.poster_path && m.overview)
    .slice(0, 5);

  useEffect(() => {
    if (featured.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featured.length]);

  if (isLoading) {
    return (
      <section className="fb-hero">
        <div className="fb-container fb-hero-content">
          <div className="fb-hero-copy" style={{ width: "100%" }}>
            <Skeleton
              variant="text"
              width={140}
              height={24}
              sx={{ bgcolor: "rgba(255,255,255,0.08)", mb: 1 }}
            />
            <Skeleton
              variant="text"
              width="70%"
              height={62}
              sx={{ bgcolor: "rgba(255,255,255,0.08)", mb: 1 }}
            />
            <Skeleton
              variant="rounded"
              width="85%"
              height={68}
              sx={{ bgcolor: "rgba(255,255,255,0.06)", mb: 3 }}
            />
            <Skeleton
              variant="rounded"
              width={190}
              height={44}
              sx={{ bgcolor: "rgba(255,255,255,0.1)" }}
            />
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
  const releaseYear = current.release_date ? current.release_date.slice(0, 4) : "";

  return (
    <section className="fb-hero" aria-label="Filme em destaque">
      <div
        className="fb-hero-bg"
        style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : "none" }}
      />
      <div className="fb-hero-scrim" aria-hidden="true" />

      <div className="fb-container fb-hero-content">
        <div className="fb-hero-copy">
          <span className="fb-hero-eyebrow">Em destaque no catálogo</span>
          <h1 className="fb-hero-title">{current.title}</h1>

          <div className="fb-hero-meta">
            <span className="fb-rating-inline">
              <StarRoundedIcon sx={{ color: "#f0b429", fontSize: 19 }} />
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
              onClick={() => navigate(`/movie/detalhes/${current.id}`)}
            >
              <PlayArrowRoundedIcon sx={{ fontSize: 20 }} />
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
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
