import { memo, useMemo } from "react";
import PropTypes from "prop-types";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

// O(1) sliding window pagination range generator (at most 7 visible tokens)
function buildPageRange(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("left-ellipsis");
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < total - 1) pages.push("right-ellipsis");
  pages.push(total);
  return pages;
}

const Pagination = memo(function Pagination({ page, totalPages, onChange }) {
  const items = useMemo(() => buildPageRange(page, totalPages), [page, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <nav className="fb-pagination" aria-label="Paginação">
      <button
        type="button"
        className="fb-page-btn"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        <ChevronLeftIcon size={17} />
      </button>

      {items.map((item) =>
        typeof item === "string" ? (
          <span key={item} className="fb-page-ellipsis" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={`fb-page-btn${item === page ? " active" : ""}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        className="fb-page-btn"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Próxima página"
      >
        <ChevronRightIcon size={17} />
      </button>
    </nav>
  );
});

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Pagination;
