import { memo, useState } from "react";
import PropTypes from "prop-types";
import { PlayIcon } from "./Icons";

// Click-to-play Lite YouTube Facade: saves ~700KB of third-party scripts until user clicks Play
const LiteYouTube = memo(function LiteYouTube({ videoKey, title }) {
  const [activated, setActivated] = useState(false);

  if (!videoKey) return null;

  return (
    <div className="fb-trailer-frame">
      {activated ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
          title={`Trailer de ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="fb-trailer-facade"
          onClick={() => setActivated(true)}
          aria-label={`Reproduzir trailer de ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoKey}/hqdefault.jpg`}
            alt={`Miniatura do trailer de ${title}`}
            loading="lazy"
            decoding="async"
          />
          <span className="fb-trailer-scrim" aria-hidden="true" />
          <span className="fb-trailer-play" aria-hidden="true">
            <PlayIcon size={28} />
          </span>
          <span className="fb-trailer-caption">Assistir trailer oficial</span>
        </button>
      )}
    </div>
  );
});

LiteYouTube.propTypes = {
  videoKey: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default LiteYouTube;
