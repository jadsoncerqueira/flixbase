import { memo, useCallback, useContext } from "react";
import PropTypes from "prop-types";
import { useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import placeholderImage from "../assets/placeholder.png";
import { QuerySetterContext } from "../Context";
import {
  fetchMovieBundle,
  getImageUrl,
  getPosterSrcSet,
} from "../services/tmdb";
import { StarIcon } from "./Icons";

const MovieCard = memo(function MovieCard({ movie }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setQuery = useContext(QuerySetterContext);

  const { poster_path, vote_average, id, title, release_date } = movie;
  const posterUrl = getImageUrl(poster_path, "w342") || placeholderImage;
  const posterSrcSet = getPosterSrcSet(poster_path);
  const year = release_date ? release_date.slice(0, 4) : "";
  const score = typeof vote_average === "number" ? vote_average.toFixed(1) : "0.0";

  const handlePrefetch = useCallback(() => {
    queryClient.prefetchQuery(["movie-bundle", String(id)], ({ signal }) =>
      fetchMovieBundle(String(id), signal)
    );
  }, [id, queryClient]);

  const handleOpen = useCallback(() => {
    setQuery("");
    navigate(`/movie/detalhes/${id}`);
  }, [id, navigate, setQuery]);

  return (
    <button
      type="button"
      className="fb-card"
      onMouseEnter={handlePrefetch}
      onFocus={handlePrefetch}
      onClick={handleOpen}
      aria-label={`Ver detalhes de ${title}`}
    >
      <div className="fb-poster-wrap">
        <img
          className="fb-poster-img"
          src={posterUrl}
          srcSet={posterSrcSet}
          sizes="(max-width: 680px) 146px, 185px"
          width="342"
          height="513"
          alt={title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.srcSet = "";
            e.currentTarget.src = placeholderImage;
          }}
        />
        <span className="fb-poster-badge" aria-label={`Nota ${score}`}>
          <StarIcon size={13} />
          {score}
        </span>
      </div>

      <span className="fb-card-title">{title}</span>
      {year && <span className="fb-card-year">{year}</span>}
    </button>
  );
});

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string,
    poster_path: PropTypes.string,
    vote_average: PropTypes.number,
    release_date: PropTypes.string,
  }).isRequired,
};

export default MovieCard;
