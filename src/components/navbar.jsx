import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useQueryClient } from "react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoFlix from "../assets/flixbase_logo.png";
import { QuerySetterContext, QueryValueContext } from "../Context";
import { fetchCategoryMovies, isApiConfigured } from "../services/tmdb";
import { CloseIcon, MenuIcon, SearchIcon } from "./Icons";

const NAV_ITEMS = [
  { title: "Início", to: "/", tag: null },
  { title: "Populares", to: "/categoria/popular", tag: "popular" },
  { title: "Mais Votados", to: "/categoria/top_rated", tag: "top_rated" },
  { title: "Em Breve", to: "/categoria/upcoming", tag: "upcoming" },
];

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const inputRef = useRef(null);
  const query = useContext(QueryValueContext);
  const setQuery = useContext(QuerySetterContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 18);
        ticking = false;
      });
    };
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

  const prefetchCategory = useCallback(
    (tag) => {
      if (!tag || !isApiConfigured()) return;
      queryClient.prefetchQuery([tag, 1], ({ signal }) =>
        fetchCategoryMovies(tag, 1, signal)
      );
    },
    [queryClient]
  );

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
        <div className="fb-nav-brand-group">
          <button
            type="button"
            className="fb-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon size={19} /> : <MenuIcon size={20} />}
          </button>

          <Link to="/" className="fb-brand" aria-label="Flixbase, ir para o início">
            <span className="fb-brand-icon" aria-hidden="true">
              <img src={logoFlix} alt="" width="20" height="20" />
            </span>
            <span className="fb-brand-text">
              <span>Flix</span>base
            </span>
          </Link>
        </div>

        <nav aria-label="Navegação principal">
          <ul className="fb-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onMouseEnter={() => prefetchCategory(item.tag)}
                    onFocus={() => prefetchCategory(item.tag)}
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
              <SearchIcon size={16} />
            </span>
            <input
              ref={inputRef}
              type="search"
              className="fb-search-input"
              placeholder="Buscar filmes... (/)"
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
                <CloseIcon size={15} />
              </button>
            )}
          </form>
        </div>
      </div>

      {mobileOpen && (
        <nav className="fb-mobile-drawer" aria-label="Menu móvel">
          <ul className="fb-mobile-list">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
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
