import PropTypes from "prop-types";

function IconBase({ size = 18, children, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

IconBase.propTypes = {
  size: PropTypes.number,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export function SearchIcon({ size = 17 }) {
  return (
    <IconBase size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  );
}

export function CloseIcon({ size = 17 }) {
  return (
    <IconBase size={size}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconBase>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <IconBase size={size}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  );
}

export function PlayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 5.2v13.6c0 .9.97 1.45 1.75.98l11.1-6.8c.74-.45.74-1.51 0-1.96l-11.1-6.8C7.97 3.75 7 4.3 7 5.2Z" />
    </svg>
  );
}

export function StarIcon({ size = 15, color = "#f0b429" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2.4 14.92 8.3l6.52.95-4.72 4.6 1.11 6.5L12 17.27 6.17 20.35l1.11-6.5-4.72-4.6 6.52-.95L12 2.4Z" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 18 }) {
  return (
    <IconBase size={size}>
      <path d="m15 18-6-6 6-6" />
    </IconBase>
  );
}

export function ChevronRightIcon({ size = 18 }) {
  return (
    <IconBase size={size}>
      <path d="m9 18 6-6-6-6" />
    </IconBase>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <IconBase size={size}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconBase>
  );
}

export function ArrowLeftIcon({ size = 16 }) {
  return (
    <IconBase size={size}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </IconBase>
  );
}

export function ClockIcon({ size = 15 }) {
  return (
    <IconBase size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  );
}

export function CalendarIcon({ size = 15 }) {
  return (
    <IconBase size={size}>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
    </IconBase>
  );
}

SearchIcon.propTypes = { size: PropTypes.number };
CloseIcon.propTypes = { size: PropTypes.number };
MenuIcon.propTypes = { size: PropTypes.number };
PlayIcon.propTypes = { size: PropTypes.number };
StarIcon.propTypes = { size: PropTypes.number, color: PropTypes.string };
ChevronLeftIcon.propTypes = { size: PropTypes.number };
ChevronRightIcon.propTypes = { size: PropTypes.number };
ArrowRightIcon.propTypes = { size: PropTypes.number };
ArrowLeftIcon.propTypes = { size: PropTypes.number };
ClockIcon.propTypes = { size: PropTypes.number };
CalendarIcon.propTypes = { size: PropTypes.number };
