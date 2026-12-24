import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "react-query";
import { Skeleton } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import placeholderImage from "../assets/placeholder.png";
import MovieCard from "../components/movieCard";
import {
  fetchMovieDetail,
  fetchMovieRecommendations,
  fetchMovieTrailer,
  getImageUrl,
} from "../services/tmdb";

function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return "Não informado";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
}

function formatMoney(value) {
  if (!value || value <= 0) return "Não informado";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function formatDate(dateStr) {
  if (!dateStr) return "Não informado";
  const [year, month, day] = dateStr.split("-");
  if (!year || !month || !day) return dateStr;
  return `${day}/${month}/${year}`;
}

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, error, isLoading } = useQuery(["movie", id], () =>
    fetchMovieDetail(id)
  );

  const { data: videoKey } = useQuery(["movie-trailer", id], () =>
    fetchMovieTrailer(id)
  );

  const { data: recommendations = [] } = useQuery(
    ["movie-recommendations", id],
    () => fetchMovieRecommendations(id)
  );

  if (isLoading) {
    return (
      <div className="fb-container fb-page-offset">
        <div className="fb-detail-layout">
          <Skeleton
            variant="rounded"
            sx={{
              bgcolor: "rgba(255,255,255,0.07)",
              width: "100%",
              aspectRatio: "2 / 3",
              height: "auto",
              borderRadius: "14px",
            }}
          />
          <div>
            <Skeleton
              variant="text"
              width="60%"
              height={54}
              sx={{ bgcolor: "rgba(255,255,255,0.08)", mb: 1 }}
            />
            <Skeleton
              variant="text"
              width="35%"
              height={28}
              sx={{ bgcolor: "rgba(255,255,255,0.06)", mb: 3 }}
            />
            <Skeleton
              variant="rounded"
              width="100%"
              height={120}
              sx={{ bgcolor: "rgba(255,255,255,0.06)" }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="fb-container fb-page-offset">
        <div className="fb-state-box">
          <h2>Filme não encontrado</h2>
          <p>{error?.message || "Não foi possível carregar os detalhes deste título."}</p>
          <button type="button" className="fb-btn fb-btn-primary" onClick={() => navigate("/")}>
            Voltar ao catálogo
          </button>
        </div>
      </div>
    );
  }

  const {
    backdrop_path,
    poster_path,
    title,
    overview,
    budget,
    revenue,
    runtime,
    vote_average,
    vote_count,
    release_date,
    original_title,
    genres = [],
  } = data;

  const backdropUrl = getImageUrl(backdrop_path, "w1280");
  const posterUrl = getImageUrl(poster_path, "w500") || placeholderImage;
  const year = release_date ? release_date.slice(0, 4) : "";
  const similarMovies = recommendations.filter((m) => m.poster_path).slice(0, 10);

  return (
    <article>
      <section className="fb-detail-hero">
        {backdropUrl && (
          <div
            className="fb-detail-bg"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}
        <div className="fb-detail-scrim" aria-hidden="true" />

        <div className="fb-container fb-detail-inner">
          <div className="fb-detail-top-bar">
            <button
              type="button"
              className="fb-back-btn"
              onClick={() => navigate(-1)}
            >
              <ArrowBackRoundedIcon sx={{ fontSize: 17 }} />
              Voltar
            </button>
          </div>

          <div className="fb-detail-layout">
            <div className="fb-detail-poster">
              <img
                src={posterUrl}
                alt={title}
                onError={(e) => {
                  e.currentTarget.src = placeholderImage;
                }}
              />
            </div>

            <div>
              <h1 className="fb-detail-title">{title}</h1>
              {original_title && original_title !== title && (
                <p className="fb-detail-original">Título original: {original_title}</p>
              )}

              <div className="fb-detail-stats">
                <span className="fb-stat-pill">
                  <StarRoundedIcon sx={{ color: "#f0b429", fontSize: 18 }} />
                  {Number(vote_average || 0).toFixed(1)}
                  {vote_count > 0 && (
                    <span style={{ color: "#a1a1aa", fontWeight: 400 }}>
                      ({vote_count.toLocaleString("pt-BR")})
                    </span>
                  )}
                </span>

                {year && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <CalendarTodayRoundedIcon sx={{ fontSize: 15 }} />
                    {year}
                  </span>
                )}

                {runtime > 0 && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <AccessTimeRoundedIcon sx={{ fontSize: 16 }} />
                    {formatRuntime(runtime)}
                  </span>
                )}
              </div>

              {genres.length > 0 && (
                <div className="fb-genres">
                  {genres.map((g) => (
                    <span className="fb-genre-tag" key={g.id}>
                      {g.name}
                    </span>
                  ))}
                </div>
              )}

              <div className="fb-synopsis-label">Sinopse</div>
              <p className="fb-synopsis">
                {overview || "Sinopse ainda não disponível em português para este filme."}
              </p>

              <div className="fb-facts-grid">
                <div className="fb-fact-card">
                  <div className="fb-fact-label">Lançamento</div>
                  <div className="fb-fact-value">{formatDate(release_date)}</div>
                </div>
                <div className="fb-fact-card">
                  <div className="fb-fact-label">Orçamento</div>
                  <div className="fb-fact-value">{formatMoney(budget)}</div>
                </div>
                <div className="fb-fact-card">
                  <div className="fb-fact-label">Bilheteria</div>
                  <div className="fb-fact-value">{formatMoney(revenue)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="fb-container fb-detail-body">
        {videoKey && (
          <section>
            <div className="fb-section-head">
              <div className="fb-section-title-group">
                <h2 className="fb-section-title">Trailer oficial</h2>
              </div>
            </div>
            <div className="fb-trailer-frame">
              <iframe
                src={`https://www.youtube.com/embed/${videoKey}?controls=1&rel=0`}
                title={`Trailer de ${title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {similarMovies.length > 0 && (
          <section>
            <div className="fb-section-head">
              <div className="fb-section-title-group">
                <h2 className="fb-section-title">Você também pode gostar</h2>
                <span className="fb-section-sub">Títulos relacionados selecionados pelo TMDb</span>
              </div>
            </div>
            <div className="fb-rail">
              {similarMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
