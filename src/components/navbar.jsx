import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import logoFlix from "../assets/flixbase_logo.png";
import { querySearchContext } from "../Context";

const NAV_ITEMS = [
  { title: "Início", to: "/", match: "/" },
  { title: "Populares", to: "/categoria/popular", match: "/categoria/popular" },
  { title: "Mais Votados", to: "/categoria/top_rated", match: "/categoria/top_rated" },
  { title: "Em Breve", to: "/categoria/upcoming", match: "/categoria/upcoming" },
];

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef(null);
  const { query, setQuery } = useContext(querySearchContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSearchChange = (e) => {
    const next = e.target.value;
    setQuery(next);
    if (location.pathname !== "/search") {
      navigate("/search");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== "/search") {
      navigate("/search");
    }
  };

  return (
    <header className={`fb-nav${scrolled ? " scrolled" : ""}`}>
      <div className="fb-container fb-nav-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button
            type="button"
            className="fb-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
          </button>

          <Link to="/" className="fb-brand" aria-label="Flixbase, ir para o início">
            <span className="fb-brand-icon" aria-hidden="true">
              <img src={logoFlix} alt="" />
            </span>
            <span className="fb-brand-text">
              <span>Flix</span>base
            </span>
          </Link>
        </div>

        <nav aria-label="Navegação principal">
          <ul className="fb-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.match;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`fb-nav-link${isActive ? " active" : ""}`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="fb-nav-right">
          <form className="fb-search-box" onSubmit={handleSubmit} role="search">
            <span className="fb-search-icon" aria-hidden="true">
              <SearchIcon sx={{ fontSize: 18 }} />
            </span>
            <input
              ref={inputRef}
              type="text"
              className="fb-search-input"
              placeholder="Buscar filmes..."
              aria-label="Buscar filmes"
              value={query}
              onFocus={() => {
                if (location.pathname !== "/search") {
                  navigate("/search");
                }
              }}
              onChange={handleSearchChange}
            />
            {query && (
              <button
                type="button"
                className="fb-search-clear"
                onClick={() => setQuery("")}
                aria-label="Limpar busca"
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </button>
            )}
          </form>
        </div>
      </div>

      {mobileOpen && (
        <nav className="fb-mobile-drawer" aria-label="Menu móvel">
          <ul className="fb-mobile-list">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.match;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`fb-mobile-link${isActive ? " active" : ""}`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
