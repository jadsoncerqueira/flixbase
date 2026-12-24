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

export function getPosterSrcSet(path) {
  if (!path) return undefined;
  return `${apiImg}w342${path} 342w, ${apiImg}w500${path} 500w`;
}

export function getBackdropSrcSet(path) {
  if (!path) return undefined;
  return `${apiImg}w780${path} 780w, ${apiImg}w1280${path} 1280w`;
}

// Single-pass O(N) deduplication & poster validation
export function normalizeMovies(rawList = [], limit = Infinity) {
  if (!Array.isArray(rawList) || rawList.length === 0) return [];
  const seen = new Set();
  const output = [];

  for (let i = 0; i < rawList.length && output.length < limit; i += 1) {
    const movie = rawList[i];
    if (!movie || !movie.id || !movie.poster_path || seen.has(movie.id)) {
      continue;
    }
    seen.add(movie.id);
    output.push(movie);
  }
  return output;
}

// Single-pass O(N) trailer selector preferring PT-BR official YouTube trailers, then EN
export function pickBestTrailerKey(videos = []) {
  if (!Array.isArray(videos) || videos.length === 0) return "";
  let bestKey = "";
  let bestScore = -1;

  for (let i = 0; i < videos.length; i += 1) {
    const v = videos[i];
    if (!v || v.site !== "YouTube" || !v.key) continue;

    let score = 1;
    if (v.type === "Trailer") score += 10;
    else if (v.type === "Teaser") score += 4;
    if (v.official) score += 3;
    if (v.iso_639_1 === "pt") score += 6;
    else if (v.iso_639_1 === "en") score += 2;

    if (score > bestScore) {
      bestScore = score;
      bestKey = v.key;
    }
  }
  return bestKey;
}

async function fetchJson(url, signal) {
  const res = await fetch(url, { signal });
  const data = await res.json();
  if (!res.ok || data?.success === false) {
    throw new Error(data?.status_message || "Não foi possível carregar os filmes.");
  }
  return data;
}

export async function fetchCategoryMovies(tag, page = 1, signal) {
  const data = await fetchJson(
    `${apiBase}${tag}?${apiKey}&language=pt-BR&page=${page}&include_video=true`,
    signal
  );
  return {
    ...data,
    results: normalizeMovies(data.results),
  };
}

// Single HTTP round-trip fetching detail + videos (PT-BR & EN) + recommendations at once!
export async function fetchMovieBundle(id, signal) {
  const data = await fetchJson(
    `${apiBase}${id}?${apiKey}&language=pt-BR&append_to_response=videos,recommendations&include_video_language=pt,en,null`,
    signal
  );

  return {
    ...data,
    trailerKey: pickBestTrailerKey(data.videos?.results),
    similarMovies: normalizeMovies(data.recommendations?.results, 12),
  };
}

export async function searchMovies(query, page = 1, signal) {
  const term = query?.trim();
  if (!term) {
    return fetchCategoryMovies("popular", page, signal);
  }
  const encoded = encodeURIComponent(term);
  const data = await fetchJson(
    `${apiSearch}?query=${encoded}&${apiKey}&language=pt-BR&page=${page}`,
    signal
  );
  return {
    ...data,
    results: normalizeMovies(data.results),
  };
}
