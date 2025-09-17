import { useState, useEffect } from "react";
import { searchMovies } from "../services/omdb.js";
import MovieCard from "../components/MovieCard.jsx";

function SearchPage() {
  const [query, setQuery] = useState("Avengers");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    fetchMovies();
  }, [query, type, page]);

  async function fetchMovies() {
    try {
      const data = await searchMovies(query, page, type);
      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(parseInt(data.totalResults));
        setError("");
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          className="border p-2 rounded w-full sm:w-2/3"
          value={query}
          onChange={(e) => { setPage(1); setQuery(e.target.value); }}
        />
        <select
          value={type}
          onChange={(e) => { setPage(1); setType(e.target.value); }}
          className="border p-2 rounded w-full sm:w-1/3"
        >
          <option value="">All</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
          <option value="episode">Episodes</option>
        </select>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {!error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
          </div>

          <div className="flex justify-center items-center gap-4 mt-6">
            <button disabled={page === 1} onClick={() => setPage(prev => prev - 1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Prev</button>
            <span>Page {page} of {totalPages || 1}</span>
            <button disabled={page === totalPages} onClick={() => setPage(prev => prev + 1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Next</button>
          </div>
        </>
      )}
    </div>
  );
}

export default SearchPage;
