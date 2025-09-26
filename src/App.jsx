import { Routes, Route, Link, useLocation } from "react-router-dom";
import SearchPage from "./pages/SearchPage.jsx";
import MovieDetailPage from "./pages/MovieDetailPage.jsx";
import Favorites from "./pages/Favorites.jsx";
import MovieGridPage from "./pages/MovieGridPage.jsx";

export default function App() {
  const loc = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-blue-600"
          >
            🎬 Movie Search
          </Link>
          <nav className="flex gap-6 text-sm font-medium">
            <Link
              to="/"
              className={`hover:text-blue-600 ${
                loc.pathname === "/" ? "text-blue-600" : "text-slate-700"
              }`}
            >
              Search
            </Link>
            <Link
              to="/favorites"
              className={`hover:text-blue-600 ${
                loc.pathname === "/favorites" ? "text-blue-600" : "text-slate-700"
              }`}
            >
              Favorites
            </Link>
            <Link
              to="/grid"
              className={`hover:text-blue-600 ${
                loc.pathname === "/grid" ? "text-blue-600" : "text-slate-700"
              }`}
            >
              Grid
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-6xl px-4 py-6 w-full">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:imdbID" element={<MovieDetailPage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/grid" element={<MovieGridPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-500">
          Powered by OMDb API
        </div>
      </footer>
    </div>
  );
}
