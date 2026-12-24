import { useContext } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import placeholderImage from "../assets/placeholder.png";
import { querySearchContext } from "../Context";
import { getImageUrl } from "../services/tmdb";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const { setQuery } = useContext(querySearchContext);

  const { poster_path, vote_average, id, title, release_date } = movie;
  const posterUrl = getImageUrl(poster_path, "w500") || placeholderImage;
  const year = release_date ? release_date.slice(0, 4) : "";
  const score = typeof vote_average === "number" ? vote_average.toFixed(1) : "0.0";

  return (
    <button
      type="button"
      className="fb-card"
      onClick={() => {
        setQuery("");
        navigate(`/movie/detalhes/${id}`);
      }}
      aria-label={`Ver detalhes de ${title}`}
    >
      <div className="fb-poster-wrap">
        <img
          className="fb-poster-img"
          src={posterUrl}
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = placeholderImage;
          }}
        />
        <span className="fb-poster-badge" aria-label={`Nota ${score}`}>
          <StarRoundedIcon sx={{ color: "#f0b429", fontSize: 15 }} />
          {score}
        </span>
      </div>

      <span className="fb-card-title">{title}</span>
      {year && <span className="fb-card-year">{year}</span>}
    </button>
  );
}

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string,
    poster_path: PropTypes.string,
    vote_average: PropTypes.number,
    release_date: PropTypes.string,
  }).isRequired,
};
