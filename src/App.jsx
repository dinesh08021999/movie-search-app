import { useState } from "react";
import { fetchMovies } from "./services/api";
import MovieList from "./components/MovieList";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a movie name");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const results = await fetchMovies(query);
      if (results.length === 0) {
        setError("No movies found");
      }
      setMovies(results);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🎬 Movies Search App</h1>

      <div className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 rounded-lg w-72 text-black"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}

      {!loading && !error && <MovieList movies={movies} />}
    </div>
  );
}

export default App;
