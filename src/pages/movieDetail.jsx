import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "react-query";
import placeholderImage from "../assets/placeholder.png";
import MovieCard from "../components/movieCard";
import LiteYouTube from "../components/LiteYouTube";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
  StarIcon,
} from "../components/Icons";
import {
  fetchMovieBundle,
  getBackdropSrcSet,
  getImageUrl,
  getPosterSrcSet,
} from "../services/tmdb";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return "Não informado";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
}

function formatMoney(value) {
  if (!value || value <= 0) return "Não informado";
  return currencyFormatter.format(value);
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

  // Single HTTP request returns details + videos + recommendations!
  const { data, error, isLoading } = useQuery(["movie-bundle", id], ({ signal }) =>
    fetchMovieBundle(id, signal)
  );

  if (isLoading) {
    return (
      <div className="fb-container fb-page-offset" aria-busy="true">
        <div className="fb-detail-layout">
          <div className="fb-skeleton fb-skeleton-poster" />
          <div>
            <div className="fb-skeleton" style={{ width: "62%", height: 48, marginBottom: 14 }} />
            <div className="fb-skeleton" style={{ width: "36%", height: 24, marginBottom: 24 }} />
            <div className="fb-skeleton" style={{ width: "100%", height: 112 }} />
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
    trailerKey = "",
    similarMovies = [],
  } = data;

  const backdropUrl = getImageUrl(backdrop_path, "w1280");
  const backdropSrcSet = getBackdropSrcSet(backdrop_path);
  const posterUrl = getImageUrl(poster_path, "w500") || placeholderImage;
  const posterSrcSet = getPosterSrcSet(poster_path);
  const year = release_date ? release_date.slice(0, 4) : "";

  return (
    <article>
      <section className="fb-detail-hero">
        {backdropUrl && (
          <img
            src={backdropUrl}
            srcSet={backdropSrcSet}
            sizes="100vw"
            alt=""
            className="fb-detail-bg-img"
            loading="eager"
            decoding="async"
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority="high"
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
              <ArrowLeftIcon size={16} />
              Voltar
            </button>
          </div>

          <div className="fb-detail-layout">
            <div className="fb-detail-poster">
              <img
                src={posterUrl}
                srcSet={posterSrcSet}
                sizes="(max-width: 680px) 220px, 270px"
                width="342"
                height="513"
                alt={title}
                loading="eager"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.srcSet = "";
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
                  <StarIcon size={16} />
                  {Number(vote_average || 0).toFixed(1)}
                  {vote_count > 0 && (
                    <span className="fb-vote-count">
                      ({vote_count.toLocaleString("pt-BR")})
                    </span>
                  )}
                </span>

                {year && (
                  <span className="fb-meta-inline">
                    <CalendarIcon size={15} />
                    {year}
                  </span>
                )}

                {runtime > 0 && (
                  <span className="fb-meta-inline">
                    <ClockIcon size={15} />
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
        {trailerKey && (
          <section>
            <div className="fb-section-head">
              <div className="fb-section-title-group">
                <h2 className="fb-section-title">Trailer oficial</h2>
              </div>
            </div>
            <LiteYouTube key={trailerKey} videoKey={trailerKey} title={title} />
          </section>
        )}

        {similarMovies.length > 0 && (
          <section className="fb-row-section">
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
