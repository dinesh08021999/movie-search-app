import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdb";

export default function MovieDetailPage() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(imdbID).then(setMovie);
  }, [imdbID]);

  if (!movie) return <p className="text-center">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow rounded-lg overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          className="w-full md:w-1/3 object-cover"
        />
        <div className="p-6 flex-1">
          <h2 className="text-2xl font-bold text-slate-800">{movie.Title}</h2>
          <p className="text-sm text-slate-500 mb-2">{movie.Year}</p>
          <p className="mb-4 text-slate-700">{movie.Plot}</p>
          <p><span className="font-semibold">Genre:</span> {movie.Genre}</p>
          <p><span className="font-semibold">Actors:</span> {movie.Actors}</p>
          <p><span className="font-semibold">IMDB Rating:</span> {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}
