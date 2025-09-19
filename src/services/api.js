export async function fetchMovies(query) {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;
  const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
  const data = await res.json();
  return data.Search || [];
}
