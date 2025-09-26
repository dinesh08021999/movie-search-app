// src/api.js
const API_KEY = "d097f8c2"; // ⬅️ replace with your OMDb key
const API_URL = "https://www.omdbapi.com/";

// Search movies
export async function fetchMovies({ q = "", type = "", page = 1 }) {
  if (!q) return { data: [], total: 0 }; // no search term, return empty

  const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(q)}${type ? `&type=${type}` : ""}&page=${page}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.Response === "False") {
    return { data: [], total: 0 };
  }

  return {
    data: data.Search.map(m => ({
      id: m.imdbID,
      title: m.Title,
      year: m.Year,
      type: m.Type,
      poster: m.Poster !== "N/A" ? m.Poster : null,
    })),
    total: parseInt(data.totalResults, 10) || 0,
  };
}

// Fetch movie details
export async function fetchMovieDetail(id) {
  const url = `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.Response === "False") {
    return null;
  }

  return {
    id: data.imdbID,
    title: data.Title,
    year: data.Year,
    genre: data.Genre ? data.Genre.split(",").map(g => g.trim()) : [],
    plot: data.Plot,
    type: data.Type,
    ratings: data.imdbRating,
    cast: data.Actors ? data.Actors.split(",").map(a => a.trim()) : [],
    poster: data.Poster !== "N/A" ? data.Poster : null,
  };
}

// Filter types (fixed list because OMDb only supports 3 types)
export async function fetchTypes() {
  return ["movie", "series", "episode"];
}
