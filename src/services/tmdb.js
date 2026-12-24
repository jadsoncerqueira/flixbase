const apiKey = import.meta.env.VITE_API_KEY || "";
const apiBase = import.meta.env.VITE_API || "https://api.themoviedb.org/3/movie/";
const apiSearch =
  import.meta.env.VITE_API_SEARCH || "https://api.themoviedb.org/3/search/movie";
const apiImg = import.meta.env.VITE_IMAGE || "https://image.tmdb.org/t/p/";

export function isApiConfigured() {
  return Boolean(apiKey && !apiKey.includes("SUA_CHAVE"));
}

export function getImageUrl(path, size = "w500") {
  if (!path) return null;
  return `${apiImg}${size}${path}`;
}

async function parseJson(res) {
  const data = await res.json();
  if (!res.ok || data?.success === false) {
    throw new Error(data?.status_message || "Não foi possível carregar os filmes.");
  }
  return data;
}

export async function fetchCategoryMovies(tag, page = 1) {
  const res = await fetch(
    `${apiBase}${tag}?${apiKey}&language=pt-BR&page=${page}&include_video=true`
  );
  return parseJson(res);
}

export async function fetchMovieDetail(id) {
  const res = await fetch(`${apiBase}${id}?${apiKey}&language=pt-BR`);
  return parseJson(res);
}

export async function fetchMovieTrailer(id) {
  const resPt = await fetch(`${apiBase}${id}/videos?${apiKey}&language=pt-BR`);
  const dataPt = await resPt.json();
  const ptList = Array.isArray(dataPt?.results) ? dataPt.results : [];
  const ptTrailer =
    ptList.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    ptList.find((v) => v.site === "YouTube");

  if (ptTrailer?.key) return ptTrailer.key;

  const resEn = await fetch(`${apiBase}${id}/videos?${apiKey}&language=en-US`);
  const dataEn = await resEn.json();
  const enList = Array.isArray(dataEn?.results) ? dataEn.results : [];
  const enTrailer =
    enList.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    enList.find((v) => v.site === "YouTube");

  return enTrailer?.key || "";
}

export async function fetchMovieRecommendations(id) {
  const res = await fetch(
    `${apiBase}${id}/recommendations?${apiKey}&language=pt-BR&page=1`
  );
  const data = await res.json();
  return Array.isArray(data?.results) ? data.results : [];
}

export async function searchMovies(query, page = 1) {
  const term = query?.trim();
  if (!term) {
    return fetchCategoryMovies("popular", page);
  }
  const encoded = encodeURIComponent(term);
  const res = await fetch(
    `${apiSearch}?query=${encoded}&${apiKey}&language=pt-BR&page=${page}`
  );
  return parseJson(res);
}
