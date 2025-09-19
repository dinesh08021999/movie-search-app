export async function fetchMovies(query) {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("OMDb API response:", data); // check in browser console

    return data.Response === "True" ? data.Search : [];
  } catch (error) {
    console.error("API fetch error:", error);
    return [];
  }
}
