import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../services/omdb.js";
import MovieCard from "../components/MovieCard.jsx";
import Pagination from "../components/Pagination.jsx";
import TypeFilter from "../components/TypeFilter.jsx";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [totalResults, setTotalResults] = useState(0);

  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const type = searchParams.get("type") || "";

  useEffect(() => {
    if (query) {
      searchMovies(query, page, type)
        .then((res) => {
          if (res.Response === "True") {
            setMovies(res.Search);
            setTotalResults(parseInt(res.totalResults, 10));
            setError("");
          } else {
            setMovies([]);
            setTotalResults(0);
            setError(res.Error || "No results found");
          }
        })
        .catch(() => setError("Failed to fetch movies"));
    }
  }, [query, page, type]);

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Bar + Filter */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const q = e.target.search.value;
          setSearchParams({ q, page: 1, type });
        }}
        className="flex flex-col md:flex-row gap-2 mb-6"
      >
        <input
          name="search"
          defaultValue={query}
          placeholder="Search movies..."
          className="flex-1 border rounded-lg px-4 py-2 focus:ring focus:ring-blue-300 outline-none"
        />
        <TypeFilter
          value={type}
          onChange={(val) => setSearchParams({ q: query, page: 1, type: val })}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {/* Error / Empty state */}
      {error && <p className="text-red-500">{error}</p>}
      {!error && movies?.length === 0 && query && (
        <p className="text-slate-500">No movies found.</p>
      )}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies?.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(newPage) =>
          setSearchParams({ q: query, page: newPage, type })
        }
      />
    </div>
  );
}
