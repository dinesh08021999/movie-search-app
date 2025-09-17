const API_KEY = "d097f8c2"; // Replace with your OMDB API key
const BASE_URL = "https://www.omdbapi.com/";

// Search movies by title, page, and type (movie, series, episode)
export async function searchMovies(query, page = 1, type = "") {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}${type ? `&type=${type}` : ""}`;
  const res = await fetch(url);
  return res.json();
}

// Get full movie details by IMDb ID
export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  return res.json();
}

